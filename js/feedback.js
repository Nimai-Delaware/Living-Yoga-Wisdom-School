/* ============================================================
   Living Yoga Wisdom School: course feedback box

   Every course page loads this file and shows the box on its
   Up Next slide. To change the wording or the link for ALL
   courses, edit the FEEDBACK settings below and upload this file.
   ============================================================ */
(function () {
  const FEEDBACK = {
    heading: "Feedback",
    message: "If you could spare some time to give us feedback, we would truly appreciate it.",
    button:  "Share Feedback",
    link:    "https://docs.google.com/forms/d/e/1FAIpQLSeURpiFTPz2NzG_9DxGfF2qUvfQGUpghWM1dXS3o1ytQWQTRQ/viewform"
  };

  /* Pre-filling the form. The entry numbers are the form's question IDs,
     and each block name must match the form's Block dropdown exactly.
     If you replace the form or rename a dropdown choice, update these too. */
  const BLOCK_ENTRY  = "1299283673";   // "Which block of courses?"
  const COURSE_ENTRY = "787467008";    // "Which course?"
  const BLOCKS = {
    1: "Block 1: Introduction to Bhakti Yoga",
    2: "Block 2: Applied Philosophy I: The Four Questions",
    3: "Block 3: Going Deeper into the Practice I",
    4: "Block 4: Philosophy I: The Architecture of Reality",
    5: "Block 5: Applied Philosophy II: The Four Pillars of Dharma",
    6: "Block 6: Philosophy II: Context, Revelation, and Ultimate Reality",
    7: "Block 7: Going Deeper into Practice II",
    8: "Block 8: Relationships & Community",
    9: "Block 9: Leadership & Service"
  };

  const CSS = `
.feedback-box { padding: 20px 24px; margin: 24px 0; border-radius: 10px; font-size: 19px;
  background: #fdeef5; border-left: 4px solid #e0569b; }
.feedback-box strong { display: block; margin-bottom: 8px; font-size: 12.5px; letter-spacing: 0.1em;
  text-transform: uppercase; font-family: Arial, sans-serif; color: #b8336f; }
.feedback-box p { margin: 0 0 4px; }
.feedback-box .feedback-btn-row { text-align: center; }
.feedback-box .feedback-btn { display: inline-flex; align-items: center; margin-top: 14px; padding: 11px 20px;
  font-size: 14.5px; font-family: Georgia, serif; color: #fff; background: #d9488f;
  border: 1.5px solid #b8336f; border-radius: 8px; text-decoration: none;
  transition: background 0.15s, transform 0.15s, box-shadow 0.15s; }
.feedback-box .feedback-btn:hover { background: #c73a7f; transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(217,72,143,0.3); }`;

  function formLink(slot) {
    const parts = ["usp=pp_url"];
    const m = location.pathname.match(/\/block-(\d+)\//);
    if (m && BLOCKS[m[1]]) parts.push("entry." + BLOCK_ENTRY + "=" + encodeURIComponent(BLOCKS[m[1]]));
    const course = slot.getAttribute("data-course");
    if (course) parts.push("entry." + COURSE_ENTRY + "=" + encodeURIComponent(course));
    return FEEDBACK.link + "?" + parts.join("&");
  }

  function build() {
    const slot = document.getElementById("lyws-feedback");
    if (!slot) return;
    const style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    slot.className = "feedback-box";
    const h = document.createElement("strong"); h.textContent = FEEDBACK.heading;
    const p = document.createElement("p");      p.textContent = FEEDBACK.message;
    const row = document.createElement("div");  row.className = "feedback-btn-row";
    const a = document.createElement("a");
    a.className = "feedback-btn"; a.textContent = FEEDBACK.button;
    a.href = formLink(slot); a.target = "_blank"; a.rel = "noopener";
    row.appendChild(a);
    slot.replaceChildren(h, p, row);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
