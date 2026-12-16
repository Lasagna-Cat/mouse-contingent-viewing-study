/**
 * Stimuli and participant-facing text.
 *
 * Two stimulus groups; each participant sees ONE group (assigned in
 * js/experiment.js). Both groups use the same 30 images (images/group_a/),
 * one image per item, no image repeats within a participant:
 *   - 15 referentially ambiguous questions, taken verbatim from
 *     racquet_general.jsonl -- identical in groups A and B
 *   - 15 disambiguated questions (5 spatial, 5 semantic, 5 relational cues).
 *     Group B asks about ANOTHER referent in the same image than group A.
 *
 * Fields per item (all copied into the saved trial data):
 *   item_id              "<group>_<source_id>", e.g. "A_8", "B_8"
 *   image                path under images/group_a/
 *   question             the question shown to the participant
 *   condition            "ambiguous" | "disambiguated"
 *   disambiguation_type  "spatial" | "semantic" | "relational" -- for ambiguous items, the
 *                        cue type planned for a possible disambiguated version
 *   source_id            id of the question-image pair in racquet_general.jsonl
 *   target_candidate     the annotated referent the disambiguated question picks out
 * Full metadata is in stimuli/group_a.json and stimuli/group_b.json.
 */

const STIMULI_A = [
  {"item_id": "A_8", "image": "images/group_a/8.jpg", "question": "Where is the couch with the gray pillow?", "condition": "disambiguated", "disambiguation_type": "semantic", "source_id": 8, "target_candidate": "c1"},
  {"item_id": "A_207", "image": "images/group_a/207.jpg", "question": "What is the man wearing?", "condition": "disambiguated", "disambiguation_type": "semantic", "source_id": 207, "target_candidate": "c1"},
  {"item_id": "A_416", "image": "images/group_a/416.jpg", "question": "What is the hair color of the boy?", "condition": "disambiguated", "disambiguation_type": "semantic", "source_id": 416, "target_candidate": "c2"},
  {"item_id": "A_490", "image": "images/group_a/490.jpg", "question": "What color is the jacket of the child?", "condition": "disambiguated", "disambiguation_type": "semantic", "source_id": 490, "target_candidate": "c2"},
  {"item_id": "A_461", "image": "images/group_a/461.jpg", "question": "What is the standing player wearing?", "condition": "disambiguated", "disambiguation_type": "semantic", "source_id": 461, "target_candidate": "c1"},
  {"item_id": "A_353", "image": "images/group_a/353.jpg", "question": "What color is the left man in the foreground wearing?", "condition": "disambiguated", "disambiguation_type": "relational", "source_id": 353, "target_candidate": "c1"},
  {"item_id": "A_256", "image": "images/group_a/256.jpg", "question": "Does the man catching the frisbee wear a hat?", "condition": "disambiguated", "disambiguation_type": "relational", "source_id": 256, "target_candidate": "c2"},
  {"item_id": "A_164", "image": "images/group_a/164.jpg", "question": "What is the person standing in front of the German flag wearing?", "condition": "disambiguated", "disambiguation_type": "relational", "source_id": 164, "target_candidate": "c1"},
  {"item_id": "A_395", "image": "images/group_a/395.jpg", "question": "What is the left boy in the foreground wearing?", "condition": "disambiguated", "disambiguation_type": "relational", "source_id": 395, "target_candidate": "c1"},
  {"item_id": "A_340", "image": "images/group_a/340.jpg", "question": "What color is the bike that stands between the tent and the other bike?", "condition": "disambiguated", "disambiguation_type": "relational", "source_id": 340, "target_candidate": "c2"},
  {"item_id": "A_212", "image": "images/group_a/212.jpg", "question": "What is the man on the left wearing?", "condition": "disambiguated", "disambiguation_type": "spatial", "source_id": 212, "target_candidate": "c1"},
  {"item_id": "A_424", "image": "images/group_a/424.jpg", "question": "What color is the bunch of fruit at the top?", "condition": "disambiguated", "disambiguation_type": "spatial", "source_id": 424, "target_candidate": "c1"},
  {"item_id": "A_227", "image": "images/group_a/227.jpg", "question": "What is the person on the right wearing?", "condition": "disambiguated", "disambiguation_type": "spatial", "source_id": 227, "target_candidate": "c2"},
  {"item_id": "A_479", "image": "images/group_a/479.jpg", "question": "What is the person on the left wearing?", "condition": "disambiguated", "disambiguation_type": "spatial", "source_id": 479, "target_candidate": "c1"},
  {"item_id": "A_177", "image": "images/group_a/177.jpg", "question": "What color is the t-shirt in the middle?", "condition": "disambiguated", "disambiguation_type": "spatial", "source_id": 177, "target_candidate": "c1"},
  {"item_id": "A_476", "image": "images/group_a/476.jpg", "question": "What color is the cap?", "condition": "ambiguous", "disambiguation_type": "semantic", "source_id": 476, "target_candidate": "c1"},
  {"item_id": "A_498", "image": "images/group_a/498.jpg", "question": "What is the person wearing?", "condition": "ambiguous", "disambiguation_type": "semantic", "source_id": 498, "target_candidate": "c1"},
  {"item_id": "A_465", "image": "images/group_a/465.jpg", "question": "What is she wearing?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 465, "target_candidate": "c3"},
  {"item_id": "A_289", "image": "images/group_a/289.jpg", "question": "What color is the stuffed toy?", "condition": "ambiguous", "disambiguation_type": "relational", "source_id": 289, "target_candidate": "c2"},
  {"item_id": "A_407", "image": "images/group_a/407.jpg", "question": "What color is his t-shirt?", "condition": "ambiguous", "disambiguation_type": "relational", "source_id": 407, "target_candidate": "c2"},
  {"item_id": "A_485", "image": "images/group_a/485.jpg", "question": "What color are the shorts?", "condition": "ambiguous", "disambiguation_type": "relational", "source_id": 485, "target_candidate": "c1"},
  {"item_id": "A_210", "image": "images/group_a/210.jpg", "question": "What is she wearing?", "condition": "ambiguous", "disambiguation_type": "relational", "source_id": 210, "target_candidate": "c1"},
  {"item_id": "A_171", "image": "images/group_a/171.jpg", "question": "What is the child wearing?", "condition": "ambiguous", "disambiguation_type": "relational", "source_id": 171, "target_candidate": "c1"},
  {"item_id": "A_445", "image": "images/group_a/445.jpg", "question": "What is the person wearing?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 445, "target_candidate": "c2"},
  {"item_id": "A_146", "image": "images/group_a/146.jpg", "question": "What color is her hair?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 146, "target_candidate": "c2"},
  {"item_id": "A_411", "image": "images/group_a/411.jpg", "question": "What's on the plate?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 411, "target_candidate": "c2"},
  {"item_id": "A_314", "image": "images/group_a/314.jpg", "question": "What color are his shoes?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 314, "target_candidate": "c2"},
  {"item_id": "A_225", "image": "images/group_a/225.jpg", "question": "What is there on the screen?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 225, "target_candidate": "c2"},
  {"item_id": "A_487", "image": "images/group_a/487.jpg", "question": "What is the child wearing?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 487, "target_candidate": "c1"},
  {"item_id": "A_304", "image": "images/group_a/304.jpg", "question": "What color is his t-shirt?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 304, "target_candidate": "c1"}
];

const STIMULI_B = [
  {"item_id": "B_8", "image": "images/group_a/8.jpg", "question": "Where is the couch with the brown pillow?", "condition": "disambiguated", "disambiguation_type": "semantic", "source_id": 8, "target_candidate": "c2"},
  {"item_id": "B_207", "image": "images/group_a/207.jpg", "question": "What is the boy wearing?", "condition": "disambiguated", "disambiguation_type": "semantic", "source_id": 207, "target_candidate": "c2"},
  {"item_id": "B_416", "image": "images/group_a/416.jpg", "question": "What is the hair color of the woman?", "condition": "disambiguated", "disambiguation_type": "semantic", "source_id": 416, "target_candidate": "c1"},
  {"item_id": "B_490", "image": "images/group_a/490.jpg", "question": "What color is the jacket of the man next to the child?", "condition": "disambiguated", "disambiguation_type": "relational", "source_id": 490, "target_candidate": "c1"},
  {"item_id": "B_461", "image": "images/group_a/461.jpg", "question": "What is the player lying on the ground wearing?", "condition": "disambiguated", "disambiguation_type": "relational", "source_id": 461, "target_candidate": "c2"},
  {"item_id": "B_353", "image": "images/group_a/353.jpg", "question": "What color is the right man in the foreground wearing?", "condition": "disambiguated", "disambiguation_type": "spatial", "source_id": 353, "target_candidate": "c2"},
  {"item_id": "B_256", "image": "images/group_a/256.jpg", "question": "Does the running man wear a hat?", "condition": "disambiguated", "disambiguation_type": "semantic", "source_id": 256, "target_candidate": "c1"},
  {"item_id": "B_164", "image": "images/group_a/164.jpg", "question": "What is the woman wearing?", "condition": "disambiguated", "disambiguation_type": "semantic", "source_id": 164, "target_candidate": "c2"},
  {"item_id": "B_395", "image": "images/group_a/395.jpg", "question": "What is the boy on the rail wearing?", "condition": "disambiguated", "disambiguation_type": "relational", "source_id": 395, "target_candidate": "c2"},
  {"item_id": "B_340", "image": "images/group_a/340.jpg", "question": "What color is the bike to the left of the tent?", "condition": "disambiguated", "disambiguation_type": "relational", "source_id": 340, "target_candidate": "c1"},
  {"item_id": "B_212", "image": "images/group_a/212.jpg", "question": "What is the man standing behind the man in the white t-shirt wearing?", "condition": "disambiguated", "disambiguation_type": "relational", "source_id": 212, "target_candidate": "c2"},
  {"item_id": "B_424", "image": "images/group_a/424.jpg", "question": "What color is the bunch of fruit at the bottom?", "condition": "disambiguated", "disambiguation_type": "spatial", "source_id": 424, "target_candidate": "c2"},
  {"item_id": "B_227", "image": "images/group_a/227.jpg", "question": "What is the person on the left wearing?", "condition": "disambiguated", "disambiguation_type": "spatial", "source_id": 227, "target_candidate": "c1"},
  {"item_id": "B_479", "image": "images/group_a/479.jpg", "question": "What is the person on the right wearing?", "condition": "disambiguated", "disambiguation_type": "spatial", "source_id": 479, "target_candidate": "c2"},
  {"item_id": "B_177", "image": "images/group_a/177.jpg", "question": "What color is the t-shirt on the right?", "condition": "disambiguated", "disambiguation_type": "spatial", "source_id": 177, "target_candidate": "c2"},
  {"item_id": "B_476", "image": "images/group_a/476.jpg", "question": "What color is the cap?", "condition": "ambiguous", "disambiguation_type": "semantic", "source_id": 476, "target_candidate": "c1"},
  {"item_id": "B_498", "image": "images/group_a/498.jpg", "question": "What is the person wearing?", "condition": "ambiguous", "disambiguation_type": "semantic", "source_id": 498, "target_candidate": "c1"},
  {"item_id": "B_465", "image": "images/group_a/465.jpg", "question": "What is she wearing?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 465, "target_candidate": "c3"},
  {"item_id": "B_289", "image": "images/group_a/289.jpg", "question": "What color is the stuffed toy?", "condition": "ambiguous", "disambiguation_type": "relational", "source_id": 289, "target_candidate": "c2"},
  {"item_id": "B_407", "image": "images/group_a/407.jpg", "question": "What color is his t-shirt?", "condition": "ambiguous", "disambiguation_type": "relational", "source_id": 407, "target_candidate": "c2"},
  {"item_id": "B_485", "image": "images/group_a/485.jpg", "question": "What color are the shorts?", "condition": "ambiguous", "disambiguation_type": "relational", "source_id": 485, "target_candidate": "c1"},
  {"item_id": "B_210", "image": "images/group_a/210.jpg", "question": "What is she wearing?", "condition": "ambiguous", "disambiguation_type": "relational", "source_id": 210, "target_candidate": "c1"},
  {"item_id": "B_171", "image": "images/group_a/171.jpg", "question": "What is the child wearing?", "condition": "ambiguous", "disambiguation_type": "relational", "source_id": 171, "target_candidate": "c1"},
  {"item_id": "B_445", "image": "images/group_a/445.jpg", "question": "What is the person wearing?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 445, "target_candidate": "c2"},
  {"item_id": "B_146", "image": "images/group_a/146.jpg", "question": "What color is her hair?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 146, "target_candidate": "c2"},
  {"item_id": "B_411", "image": "images/group_a/411.jpg", "question": "What's on the plate?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 411, "target_candidate": "c2"},
  {"item_id": "B_314", "image": "images/group_a/314.jpg", "question": "What color are his shoes?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 314, "target_candidate": "c2"},
  {"item_id": "B_225", "image": "images/group_a/225.jpg", "question": "What is there on the screen?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 225, "target_candidate": "c2"},
  {"item_id": "B_487", "image": "images/group_a/487.jpg", "question": "What is the child wearing?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 487, "target_candidate": "c1"},
  {"item_id": "B_304", "image": "images/group_a/304.jpg", "question": "What color is his t-shirt?", "condition": "ambiguous", "disambiguation_type": "spatial", "source_id": 304, "target_candidate": "c1"}
];

const STIMULUS_GROUPS = { A: STIMULI_A, B: STIMULI_B };

// Practice item: an image that is NOT part of the study, so participants
// never preview a study image before its real trial.
const PRACTICE = {
  image: "images/practice/practice.jpg",
  question: "What color is the fruit on the left?"
};

/* ----------------------------------------------------------------------
 * Consent and instructions. Text in [square brackets] must be filled in
 * by the researcher (and checked against your ethics requirements).
 * -------------------------------------------------------------------- */

const CONSENT_HTML = `
  <div class="consent-text">
    <h2>Information and consent</h2>

    <p><strong>What is this study about?</strong><br>
    This study is part of a master's thesis at LMU that investigates how humans and Vision Language Models look at images given a question,
    conducted under Dr. Diego Frassinelli.</p>

    <p><strong>What will you do?</strong><br>
    You will answer 30 short questions about photographs. Each image is shown blurred,
    and you reveal parts of it by moving your mouse. The study takes about
    20 minutes. Some questions may be difficult to understand without further context. How would you respond if you were asked such a question?</p>

    <p><strong>What do I need?</strong><br>
    A desktop or laptop computer with a mouse (a trackpad works, but a mouse is
    preferred). The study does not work on phones or tablets. Please use a full-screen
    browser window and complete the study in one sitting.</p>

    <p><strong>What kind of data is recorded?</strong><br>
    A few questions about you (age range, gender, language background, the input device
    you use, and your vision), the position of your
    mouse cursor while you look at each image, how long each step takes, and the
    answers you type. We do not ask for your name or other identifying
    information; your data is stored under a random code. At the end, your browser
    will also save a copy of your data file to your computer as a backup.</p>

    <p><strong>What happens to my data?</strong><br>
    The anonymous data will be published in an open research data repository called Zenodo,
    where other researchers can access and reuse them.</p>

    <p><strong>Is participation voluntary?</strong><br>
    Yes. You can stop at any time by closing the browser window, without giving a
    reason and without any disadvantage.</p>

    <p><strong>Questions?</strong><br>
    If you have questions, contact me at Lau.Niemann@campus.lmu.de.</p>

    <p>By clicking the button below, you confirm that you are at least 18 years old,
    that you have read this information, and that you agree to take part and to the
    anonymous publication of your data.</p>
  </div>
`;

const QUESTIONNAIRE_HTML = `
  <div class="consent-text questionnaire">
    <h2>About you</h2>
    <p>Before we start, please answer a few short questions.</p>

    <label class="q-label" for="q-age">Age</label>
    <select id="q-age" name="age_band" required>
      <option value="" selected disabled>Please choose</option>
      <option>18-24</option><option>25-34</option><option>35-44</option>
      <option>45-54</option><option>55-64</option><option>65+</option>
    </select>

    <fieldset>
      <legend class="q-label">Gender</legend>
      <label><input type="radio" name="gender" value="woman" required> Woman</label>
      <label><input type="radio" name="gender" value="man"> Man</label>
      <label><input type="radio" name="gender" value="another"> Another gender</label>
      <label><input type="radio" name="gender" value="prefer_not_to_say"> Prefer not to say</label>
    </fieldset>

    <label class="q-label" for="q-l1">Your first language(s)</label>
    <input type="text" id="q-l1" name="first_languages" required placeholder="e.g. German" autocomplete="off">

    <fieldset>
      <legend class="q-label">Is English one of your first languages?</legend>
      <label><input type="radio" name="english_first_language" value="yes" required> Yes</label>
      <label><input type="radio" name="english_first_language" value="no"> No</label>
    </fieldset>

    <div id="q-l2-block" hidden>
      <label class="q-label" for="q-cefr">What is your level of English?
        <span class="q-hint">Common European Framework of Reference (CEFR)</span></label>
      <select id="q-cefr" name="english_cefr_level">
        <option value="" selected disabled>Please choose</option>
        <option value="A1">A1 (Beginner)</option>
        <option value="A2">A2 (Elementary)</option>
        <option value="B1">B1 (Intermediate)</option>
        <option value="B2">B2 (Upper intermediate)</option>
        <option value="C1">C1 (Advanced)</option>
        <option value="C2">C2 (Proficient)</option>
      </select>
    </div>

    <fieldset>
      <legend class="q-label">What are you using to move the cursor right now?</legend>
      <label><input type="radio" name="input_device" value="mouse" required> Mouse</label>
      <label><input type="radio" name="input_device" value="trackpad"> Trackpad / touchpad</label>
      <label><input type="radio" name="input_device" value="other"> Other</label>
    </fieldset>

    <fieldset>
      <legend class="q-label">Your vision</legend>
      <label><input type="radio" name="vision" value="normal" required> Normal</label>
      <label><input type="radio" name="vision" value="corrected"> Corrected to normal (glasses or contact lenses)</label>
      <label><input type="radio" name="vision" value="other"> Other</label>
    </fieldset>

    <fieldset>
      <legend class="q-label">Do you have a colour vision deficiency (colour blindness)?</legend>
      <label><input type="radio" name="colour_vision_deficiency" value="no" required> No</label>
      <label><input type="radio" name="colour_vision_deficiency" value="yes"> Yes</label>
      <label><input type="radio" name="colour_vision_deficiency" value="dont_know"> I don't know</label>
    </fieldset>
  </div>
`;

const INSTRUCTIONS_HTML = `
  <div class="consent-text">
    <h2>Instructions</h2>
    <p>In this study you will see 30 questions, each about a photograph.
    Every question follows the same steps:</p>
    <ol>
      <li><strong>Read the question</strong>, then click <strong>Show image</strong>.
      The button is always in the middle of where the image will appear.</li>
      <li><strong>Look at the image.</strong> It starts out blurred. A sharp circle
      follows your mouse cursor, so <strong>move the mouse to wherever you want to
      look</strong>. When you are ready to answer, press <strong>Enter</strong>.</li>
      <li><strong>Type your answer</strong> and press <strong>Enter</strong> (or click
      Submit). Imagine someone asked you this question about the picture in a chat,
      and reply the way you naturally would.</li>
    </ol>
    <p>You cannot go back to the image once you have pressed Enter, so take the time
    you need while looking. There are no trick questions and no time limit.</p>
    <p>We will start with one practice question so you can get used to the controls.</p>
  </div>
`;

const DEBRIEF_HTML = `
  <div class="debrief-text">
    <h2>Thank you!</h2>
    <p>We are very grateful for your contribution to our research. As a backup in case data collection doesn't work, your mouse-tracking data will automatically be downloaded now. You can send it to us at Lau.Niemann@campus.lmu.de</p>
  </div>
`;
