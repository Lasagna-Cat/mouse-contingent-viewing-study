/**
 * Custom jsPsych plugin: question-start
 * --------------------------------------
 * Shows the question inside an empty frame that has exactly the same size
 * and on-screen position as the image frame of the following image-reveal
 * trial, with a "Show image" button in the centre of that frame.
 *
 * Why: the browser only learns where the cursor is once it moves or clicks.
 * Starting every image with a click in the same place therefore gives every
 * trajectory a known, identical starting point (the centre of the image),
 * which keeps trajectories comparable across trials and participants.
 * The click position is passed on to the image-reveal trial, which logs it
 * as the first sample of the mouse path.
 *
 * Layout contract: this page and the image-reveal page both consist of
 *   .reveal-wrap > [frame of container_width x container_height] + p.reveal-instructions
 * so jsPsych's vertical centering puts both frames in the same place.
 *
 * Trial parameters:
 *   question         - question text (HTML allowed)
 *   label            - [optional] small label above the question, e.g. "Practice"
 *   button_label     - [optional, default "Show image"]
 *   container_width  - [optional, default 700] must match the image-reveal trial
 *   container_height - [optional, default 500] must match the image-reveal trial
 *
 * Trial data recorded:
 *   rt, start_client_x, start_client_y (viewport px of the click),
 *   start_x, start_y (px relative to the frame, i.e. image coordinates)
 */
class QuestionStartPlugin {
  constructor(jsPsych) {
    this.jsPsych = jsPsych;
  }

  trial(display_element, trial) {
    const w = trial.container_width ?? 700;
    const h = trial.container_height ?? 500;
    const startTime = performance.now();

    display_element.innerHTML = `
      <div class="reveal-wrap">
        <div class="question-frame" id="question-frame" style="width:${w}px;height:${h}px;">
          <div class="question-frame-text">
            ${trial.label ? `<p class="question-label">${trial.label}</p>` : ""}
            <p class="question-text">${trial.question}</p>
          </div>
          <button type="button" class="jspsych-btn start-btn" id="start-btn">${trial.button_label ?? "Show image"}</button>
        </div>
        <p class="reveal-instructions">Read the question, then click <strong>Show image</strong>.</p>
      </div>
    `;

    const frame = display_element.querySelector("#question-frame");
    const btn = display_element.querySelector("#start-btn");

    btn.addEventListener("click", (e) => {
      const r = frame.getBoundingClientRect();
      // Keyboard activation of the button (Space/Enter while focused) reports
      // clientX/Y = 0; fall back to the button centre in that case.
      const keyboard = e.detail === 0;
      const b = btn.getBoundingClientRect();
      const cx = keyboard ? b.left + b.width / 2 : e.clientX;
      const cy = keyboard ? b.top + b.height / 2 : e.clientY;
      display_element.innerHTML = "";
      this.jsPsych.finishTrial({
        rt: Math.round(performance.now() - startTime),
        start_client_x: Math.round(cx),
        start_client_y: Math.round(cy),
        start_x: Math.round(cx - r.left),
        start_y: Math.round(cy - r.top),
        start_by_keyboard: keyboard
      });
    });
  }
}

QuestionStartPlugin.info = {
  name: "question-start",
  version: "1.0.0",
  parameters: {
    question: { type: jsPsychModule.ParameterType.HTML_STRING, default: undefined },
    label: { type: jsPsychModule.ParameterType.STRING, default: null },
    button_label: { type: jsPsychModule.ParameterType.STRING, default: "Show image" },
    container_width: { type: jsPsychModule.ParameterType.INT, default: 700 },
    container_height: { type: jsPsychModule.ParameterType.INT, default: 500 }
  },
  data: {
    rt: { type: jsPsychModule.ParameterType.INT },
    start_client_x: { type: jsPsychModule.ParameterType.INT },
    start_client_y: { type: jsPsychModule.ParameterType.INT },
    start_x: { type: jsPsychModule.ParameterType.INT },
    start_y: { type: jsPsychModule.ParameterType.INT },
    start_by_keyboard: { type: jsPsychModule.ParameterType.BOOL }
  }
};

window.QuestionStartPlugin = QuestionStartPlugin;
