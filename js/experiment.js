/* ======================================================================
 * CONFIGURATION -- the values you're most likely to want to change.
 * Everything that talks to DataPipe lives in ONE place (the `extensions`
 * block inside initJsPsych below) so switching storage providers later
 * -- Zenodo to a different DataPipe provider, or off DataPipe entirely to
 * your own server -- means editing that one block, not the rest of the file.
 * ==================================================================== */
const DATAPIPE_EXPERIMENT_ID = "YgWLJd47aJRp"; // from pipe.jspsych.org, after connecting Zenodo
const REVEAL_RADIUS_PX = 70;    // radius of the sharp "spotlight" circle, in px
const BLUR_AMOUNT_PX = 30;      // blur strength applied to the rest of the image, in px
const IMAGE_CONTAINER_W = 700;  // fixed display size for every image --
const IMAGE_CONTAINER_H = 500;  // keep this constant across trials/participants so that
                                 // mouse coordinates are comparable across the whole dataset
const RANDOMIZE_ITEM_ORDER = true;

// Download a copy of the data file to the participant's computer at the end
// (backup in case the DataPipe upload failed). Off: data go to DataPipe only.
const LOCAL_BACKUP_DOWNLOAD = false;

// Stimulus group assignment. DataPipe hands out condition numbers in turn
// (0, 1, 0, 1, ...), so groups A and B fill up in (roughly) equal numbers.
// This needs "condition assignment" switched ON with 2 conditions in the
// DataPipe dashboard. If DataPipe cannot be reached, the group is drawn at
// random instead (and the method is saved, so these cases can be found).
// For testing, a URL parameter forces a group: index.html?group=A or ?group=B
const GROUP_FOR_CONDITION = ["A", "B"];   // DataPipe condition 0 -> A, 1 -> B
const CONDITION_TIMEOUT_MS = 8000;       // fall back to random after this long

/* ====================================================================== */

function generateParticipantId(len = 10) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  let out = "";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}
const PARTICIPANT_ID = generateParticipantId();

async function assignStimulusGroup() {
  const forced = (new URLSearchParams(window.location.search).get("group") || "").toUpperCase();
  if (STIMULUS_GROUPS[forced]) {
    return { group: forced, method: "url_parameter", datapipe_condition: null };
  }
  try {
    const timeout = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("timed out")), CONDITION_TIMEOUT_MS)
    );
    const condition = await Promise.race([
      jsPsychExtensionPipe.getCondition(DATAPIPE_EXPERIMENT_ID),
      timeout
    ]);
    const group = GROUP_FOR_CONDITION[condition % GROUP_FOR_CONDITION.length];
    return { group: group, method: "datapipe", datapipe_condition: condition };
  } catch (error) {
    console.warn("Group assignment via DataPipe failed, drawing at random:", error);
    const group = GROUP_FOR_CONDITION[Math.floor(Math.random() * GROUP_FOR_CONDITION.length)];
    return { group: group, method: "random_fallback", datapipe_condition: null };
  }
}

const jsPsych = initJsPsych({
  extensions: [
    {
      // --- DataPipe/Zenodo save step. This is the one block to change if
      // you ever swap storage providers. ---
      type: jsPsychExtensionPipe,
      params: {
        experiment_id: DATAPIPE_EXPERIMENT_ID,
        filename: () => `${PARTICIPANT_ID}.json`,
        // JSON, not CSV: the mouse-tracking path is a nested array per
        // trial, which does not flatten cleanly into CSV rows.
        format: "json"
      }
    }
  ],
  on_finish: () => {
    // Optional local backup download in the participant's own browser, in
    // case the network save to DataPipe failed. Switched off: set
    // LOCAL_BACKUP_DOWNLOAD = true (top of this file) to turn it back on,
    // and mention it in the consent text if you do.
    if (LOCAL_BACKUP_DOWNLOAD) {
      jsPsych.data.get().localSave("json", `${PARTICIPANT_ID}_backup.json`);
    }
    document.body.innerHTML = `
      <div class="debrief-text">
        <h2>Session complete</h2>
        <p>Thank you for participating. You may now close this window.</p>
      </div>`;
  }
});

/* ---------------------------------------------------------------------
 * Fixed screens
 * ------------------------------------------------------------------- */

const consent = {
  type: jsPsychHtmlButtonResponse,
  stimulus: CONSENT_HTML,
  choices: ["I consent to participate"],
  data: { trial_phase: "consent" }
};

/* Participant questionnaire, before the task. Every question is required:
 * the browser will not let participants continue until all are answered.
 * The English-level question only appears (and is only required) for
 * participants whose first languages do not include English. */
const questionnaire = {
  type: jsPsychSurveyHtmlForm,
  html: QUESTIONNAIRE_HTML,
  button_label: "Continue",
  autofocus: "",
  on_load: () => {
    const form = document.querySelector("#jspsych-survey-html-form");

    // English level: shown and required only if English is not a first language.
    const block = document.getElementById("q-l2-block");
    const l2Fields = block.querySelectorAll("input, select");
    const updateL2 = () => {
      const nonNative = form.querySelector('input[name="english_first_language"][value="no"]').checked;
      block.hidden = !nonNative;
      l2Fields.forEach((f) => {
        f.required = nonNative;
        if (!nonNative) f.value = "";
      });
    };
    form.querySelectorAll('input[name="english_first_language"]').forEach((el) =>
      el.addEventListener("change", updateL2)
    );
    updateL2();

    // Text fields: spaces alone do not count as an answer.
    form.querySelectorAll('input[type="text"]').forEach((input) => {
      const check = () =>
        input.setCustomValidity(input.value.trim() ? "" : "Please fill out this field.");
      input.addEventListener("input", check);
      check();
    });
  },
  data: { trial_phase: "questionnaire" }
};

const instructions = {
  type: jsPsychHtmlButtonResponse,
  stimulus: INSTRUCTIONS_HTML,
  choices: ["Start practice"],
  data: { trial_phase: "instructions" }
};

const debrief = {
  type: jsPsychHtmlButtonResponse,
  stimulus: DEBRIEF_HTML,
  choices: ["Finish"],
  data: { trial_phase: "debrief" }
};

/* ---------------------------------------------------------------------
 * Building blocks of one item:
 *   question page  -> click "Show image" (in the centre of the image frame)
 *   image view     -> starts at the click position; Enter ends viewing
 *   answer page    -> one-line answer; Enter (or Submit) continues
 * ------------------------------------------------------------------- */

const ENTER_GUARD_MS = 500; // ignore Enter this long after the answer page opens

// Start position = where the participant clicked "Show image".
const lastStart = (key) => () => jsPsych.data.getLastTrialData().values()[0]?.[key] ?? null;

function answerQuestions(prompt) {
  return [{ prompt: prompt, name: "answer", rows: 1, columns: 50, required: true }];
}

// Answer page: Enter submits (one-line field), whitespace-only answers are
// rejected, and an Enter pressed right after the image view (e.g. a double
// press) is ignored so the page cannot be skipped by accident.
function answerOnLoad() {
  const opened = performance.now();
  const form = document.querySelector("#jspsych-survey-text-form");
  const input = form.querySelector('input[type="text"]');
  input.setAttribute("autocomplete", "off");
  input.focus();
  const check = () =>
    input.setCustomValidity(input.value.trim() ? "" : "Please type an answer.");
  input.addEventListener("input", check);
  check();
  form.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Enter" && performance.now() - opened < ENTER_GUARD_MS) e.preventDefault();
    },
    true
  );
}

/* ---------------------------------------------------------------------
 * One practice item (always the same image, not part of the study set).
 * ------------------------------------------------------------------- */

const practice_question = {
  type: QuestionStartPlugin,
  question: PRACTICE.question,
  label: "Practice",
  container_width: IMAGE_CONTAINER_W,
  container_height: IMAGE_CONTAINER_H,
  data: { trial_phase: "practice_question", item_id: "practice" }
};

const practice_image = {
  type: ImageRevealPlugin,
  image: PRACTICE.image,
  item_id: "practice",
  reveal_radius: REVEAL_RADIUS_PX,
  blur_amount: BLUR_AMOUNT_PX,
  container_width: IMAGE_CONTAINER_W,
  container_height: IMAGE_CONTAINER_H,
  start_client_x: lastStart("start_client_x"),
  start_client_y: lastStart("start_client_y"),
  data: { trial_phase: "practice_image_view", item_id: "practice" }
};

const practice_response = {
  type: jsPsychSurveyText,
  preamble: "<p class=\"answer-hint\">Practice &middot; type your answer and press Enter</p>",
  questions: answerQuestions(PRACTICE.question),
  button_label: "Submit",
  on_load: answerOnLoad,
  data: { trial_phase: "practice_response", item_id: "practice" }
};

/* ---------------------------------------------------------------------
 * Main trial loop: one (question -> image view -> response) sequence per
 * item, repeated over the group's items via timeline_variables. randomize_order
 * shuffles the ITEM order; the order within an item stays fixed.
 *
 * Every trial carries `extensions: [{ type: jsPsychExtensionPipe }]` so its
 * data are staged at DataPipe as the session runs.
 * ------------------------------------------------------------------- */

const itemData = (phase) => ({
  trial_phase: phase,
  item_id: jsPsych.timelineVariable("item_id"),
  condition: jsPsych.timelineVariable("condition"),
  disambiguation_type: jsPsych.timelineVariable("disambiguation_type"),
  source_id: jsPsych.timelineVariable("source_id"),
  target_candidate: jsPsych.timelineVariable("target_candidate"),
  question_text: jsPsych.timelineVariable("question")
});

const item_question_trial = {
  type: QuestionStartPlugin,
  question: jsPsych.timelineVariable("question"),
  container_width: IMAGE_CONTAINER_W,
  container_height: IMAGE_CONTAINER_H,
  data: itemData("question"),
  extensions: [{ type: jsPsychExtensionPipe }]
};

const item_image_trial = {
  type: ImageRevealPlugin,
  image: jsPsych.timelineVariable("image"),
  item_id: jsPsych.timelineVariable("item_id"),
  reveal_radius: REVEAL_RADIUS_PX,
  blur_amount: BLUR_AMOUNT_PX,
  container_width: IMAGE_CONTAINER_W,
  container_height: IMAGE_CONTAINER_H,
  start_client_x: lastStart("start_client_x"),
  start_client_y: lastStart("start_client_y"),
  data: itemData("image_view"),
  extensions: [{ type: jsPsychExtensionPipe }]
};

const item_response_trial = {
  type: jsPsychSurveyText,
  preamble: "<p class=\"answer-hint\">Type your answer and press Enter</p>",
  questions: () => answerQuestions(jsPsych.evaluateTimelineVariable("question")),
  button_label: "Submit",
  on_load: answerOnLoad,
  data: itemData("response"),
  extensions: [{ type: jsPsychExtensionPipe }]
};

/* ---------------------------------------------------------------------
 * Run it: assign the stimulus group first, then build and start the
 * timeline with that group's items. The group and how it was assigned are
 * saved on every data row (stimulus_group, group_assignment,
 * datapipe_condition).
 * ------------------------------------------------------------------- */

async function start() {
  const loading = document.createElement("p");
  loading.className = "loading";
  loading.textContent = "Loading the study\u2026";
  document.body.appendChild(loading);
  const assignment = await assignStimulusGroup();
  loading.remove();
  const stimuli = STIMULUS_GROUPS[assignment.group];

  jsPsych.data.addProperties({
    participant_id: PARTICIPANT_ID,
    stimulus_group: assignment.group,
    group_assignment: assignment.method,
    datapipe_condition: assignment.datapipe_condition
  });

  const preload = {
    type: jsPsychPreload,
    images: [PRACTICE.image, ...stimuli.map((s) => s.image)]
  };

  const main_timeline = {
    timeline: [item_question_trial, item_image_trial, item_response_trial],
    timeline_variables: stimuli,
    randomize_order: RANDOMIZE_ITEM_ORDER
  };

  jsPsych.run([
    preload,
    consent,
    questionnaire,
    instructions,
    practice_question,
    practice_image,
    practice_response,
    main_timeline,
    debrief
  ]);
}

start();
