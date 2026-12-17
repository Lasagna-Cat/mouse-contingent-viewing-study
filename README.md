# Mouse-tracking image reveal study -- scaffold

A jsPsych experiment: after consent and a short questionnaire about the
participant, each item goes: read the question and click **Show image**
(a button in the centre of where the image will appear) -> the image starts
blurred and a hard-edged circle around the cursor reveals it -> press Enter
-> type the answer and press Enter. Repeats for every item, then saves data
via DataPipe to Zenodo.

There are two **stimulus groups**, and each participant sees one of them.
Both show the same 30 MS-COCO images from RACQUET-GENERAL, each image once:

- 15 **referentially ambiguous** questions, verbatim from `racquet_general.jsonl`
  -- identical in both groups
- 15 **disambiguated** questions -- 5 spatial, 5 semantic, 5 relational cues.
  Group B asks about a *different referent* in the same image than group A
  (still 5 / 5 / 5 by cue type).

Images are in `images/group_a/` (used by both groups), the item lists are
`STIMULI_A` and `STIMULI_B` in `js/stimuli.js`, and full item metadata is in
`stimuli/group_a.json` and `stimuli/group_b.json`. The practice trial uses
its own image (`images/practice/`), so participants never preview a study
image.

**Group assignment.** DataPipe's condition assignment gives participants
conditions 0, 1, 0, 1, ... in turn (0 = group A, 1 = group B), so the groups
fill up in roughly equal numbers. This must be switched on in the DataPipe
dashboard (experiment page -> condition assignment ON, number of conditions
2). If DataPipe cannot be reached within 8 s, or condition assignment is off,
the group is drawn at random instead. Every data row records
`stimulus_group`, `group_assignment` (`datapipe`, `random_fallback` or
`url_parameter`) and `datapipe_condition`. To try a specific group, open
`index.html?group=A` or `index.html?group=B` (this does not use DataPipe's
counter).

## Try it locally

Just open `index.html` in a browser -- no build step, no server needed for
a local try-out (though see "Hosting" below for actually running the
study with real participants).

## Before running a real session, you need to:

1. **Connect Zenodo to DataPipe and get an experiment ID.**
   Go to <https://pipe.jspsych.org/admin> -> "New Experiment" -> choose
   Zenodo as the storage provider -> create the experiment. Copy the
   experiment ID it gives you into `DATAPIPE_EXPERIMENT_ID` at the top of
   `js/experiment.js`.

2. **Check the stimuli.**
   `js/stimuli.js` holds the 30 items of each group. Each row's `condition`,
   `disambiguation_type`, `source_id`, `target_candidate` and the question
   text are saved with every trial, together with `stimulus_group`.
   Keep `item_id` unique -- it ties a participant's question / image-view /
   response trials together in the exported data.

3. **Fill in the consent text and write the debrief.**
   `CONSENT_HTML` and `INSTRUCTIONS_HTML` in `js/stimuli.js` are written;
   fill in every `[bracketed]` field in the consent text (project, contact,
   duration, compensation, ethics) and check it against your ethics
   requirements. `DEBRIEF_HTML` is still a placeholder.

4. **Decide on the reveal parameters.**
   `REVEAL_RADIUS_PX`, `BLUR_AMOUNT_PX`, `IMAGE_CONTAINER_W/H` are at the
   top of `js/experiment.js`. The container size is deliberately fixed
   (not responsive) so that mouse coordinates mean the same thing across
   every participant's browser window -- don't make it responsive without
   thinking through what that does to your analysis.

## What's already wired up

- **Before the task**: consent -> questionnaire (`QUESTIONNAIRE_HTML`:
  age band, gender, first languages, English level (CEFR A1-C2)
  for non-native speakers, input device, vision, colour vision)
  -> instructions -> one practice item.
- **Trial sequence per item**: question page (click "Show image") ->
  blurred image with mouse reveal (press Enter) -> one-line answer (press
  Enter or click Submit). The "Show image" button sits exactly at the
  centre of the image frame (`js/jspsych-plugin-question-start.js`), and
  its click position is passed to the reveal plugin, so every mouse path
  starts at a known point: `start_x`/`start_y`, also logged as the first
  `mouse_path` sample (t = 0). On the answer page, Enter is ignored for the
  first 500 ms (no skipping by a double press) and blank answers are
  rejected.
  Built once as a template (`item_question_trial`, `item_image_trial`,
  `item_response_trial` in `js/experiment.js`) and repeated over your
  group's item list via jsPsych's `timeline_variables`.
- **Item order randomization** -- `RANDOMIZE_ITEM_ORDER` (shuffles which
  item comes in which position; the question -> image -> response order
  *within* an item is always fixed). This is a simple shuffle, not full
  counterbalancing -- if your design needs counterbalanced orders across
  participants (e.g. Latin square), that needs more structure than this
  scaffold has; ask if you want that built in.
- **One practice item** before the real trials, using the same mechanics,
  not included in the saved main-item data.
- **Image preloading** (`jsPsychPreload`) so the first mouse movement on
  trial 1 isn't laggy while the browser is still fetching the image.
- **Mouse-tracking data**: the custom plugin in
  `js/jspsych-plugin-image-reveal.js` logs `{x, y, t, inside}` once per
  animation frame (capped at the display's refresh rate, not logged on
  every raw browser mousemove event) for the whole image-viewing trial,
  plus `view_duration_ms` and `n_mouse_samples`. It's stored per trial as
  a JSON string in the `mouse_path` field.
- **DataPipe integration** via `@jspsych/extension-pipe`, registered once
  in `initJsPsych(...)` in `js/experiment.js`. Each trial that includes
  `extensions: [{ type: jsPsychExtensionPipe }]` streams its data to
  DataPipe (and on to Zenodo) as soon as that trial finishes, not only at
  the very end of the session -- so a participant closing the tab partway
  through doesn't lose everything.
- **Local backup download (off)**: setting `LOCAL_BACKUP_DOWNLOAD = true`
  in `js/experiment.js` makes the browser download a JSON copy of the
  participant's data at the end, as a safety net in case the network save
  failed. It is switched off, so data go to DataPipe only.
- **Data format is JSON, not CSV** (`format: "json"` in the extension
  config) because the mouse path is a nested array per trial, which
  doesn't flatten cleanly into CSV rows.

## Swapping storage providers later

Everything that talks to DataPipe lives in one place: the `extensions`
block inside `initJsPsych({...})` near the top of `js/experiment.js`. If
you ever need to move off DataPipe/Zenodo entirely (e.g. to a university
server), that block is what changes -- replace it with your own
`on_finish`/per-trial save call, and the rest of the experiment (timeline,
plugin, stimuli) doesn't need to change.

## Hosting for real participants

This is a static site (HTML/CSS/JS + images, no backend of your own) --
upload the whole folder as-is to GitHub Pages, your university's web
space, or similar static hosting. The DataPipe extension's own network
call handles getting data to Zenodo; you don't need a backend for that
part.

## Known simplifications in this scaffold (worth revisiting before a real study)

- No attention checks.
- No completion-code screen for participant-recruitment platforms
  (Prolific/MTurk/SONA) -- add one to `debrief` if you need it.
- Item order is randomized but not counterbalanced across participants.
- No handling of touch devices (mouse-only interaction, as the mechanic
  implies) -- worth an explicit note in your consent/instructions if you
  recruit on a platform where some participants might be on mobile.
