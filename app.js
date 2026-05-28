/* MAKO AI Fundamentals — interactive bits */

/* =========================================================
   1) Scroll reveal
========================================================= */
(() => {
  const targets = document.querySelectorAll(
    ".section-head, .card, .takeaway, .iter-step, .stat-card, .callout, .checklist, .code-card, .prompt-builder, .contact-card, .iter-arrow, .sub-h"
  );
  targets.forEach((el, i) => {
    el.classList.add("reveal");
    if (i % 3 === 1) el.classList.add("delay-1");
    if (i % 3 === 2) el.classList.add("delay-2");
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  targets.forEach((el) => io.observe(el));
})();

/* =========================================================
   2) Token predictor demo
========================================================= */
(() => {
  // Each step: list of candidate next tokens with rough probabilities.
  // Sentence: "The best way to learn AI is to ..."
  const steps = [
    {
      sentence: ["use", "AI", "tools"],
      options: [
        { word: "use", pct: 62, best: true },
        { word: "study", pct: 14 },
        { word: "watch", pct: 9 },
        { word: "build", pct: 8 },
        { word: "talk", pct: 7 },
      ],
    },
    {
      sentence: ["AI"],
      options: [
        { word: "AI", pct: 71, best: true },
        { word: "the", pct: 14 },
        { word: "smart", pct: 8 },
        { word: "modern", pct: 7 },
      ],
    },
    {
      sentence: ["tools"],
      options: [
        { word: "tools", pct: 58, best: true },
        { word: "apps", pct: 18 },
        { word: "models", pct: 14 },
        { word: "chatbots", pct: 10 },
      ],
    },
    {
      sentence: ["every"],
      options: [
        { word: "every", pct: 41, best: true },
        { word: "with", pct: 24 },
        { word: "in", pct: 19 },
        { word: "for", pct: 16 },
      ],
    },
    {
      sentence: ["day"],
      options: [
        { word: "day", pct: 64, best: true },
        { word: "week", pct: 18 },
        { word: "task", pct: 12 },
        { word: "meeting", pct: 6 },
      ],
    },
    {
      // terminator
      sentence: ["."],
      options: [
        { word: ".", pct: 78, best: true },
        { word: "—", pct: 12 },
        { word: ", honestly.", pct: 10 },
      ],
    },
  ];

  const lineEl = document.getElementById("tokenLine");
  const optsEl = document.getElementById("tokenOptions");
  const tipEl  = document.getElementById("tokenTip");
  const resetBtn = document.getElementById("tokenReset");
  let idx = 0;

  function render() {
    if (idx >= steps.length) {
      optsEl.innerHTML = `<span class="token-tip" style="color:var(--orange);font-weight:600">That's the trick. Tokenization, all the way down.</span>`;
      tipEl.textContent = "Reset to try again.";
      return;
    }
    const step = steps[idx];
    optsEl.innerHTML = "";
    step.options
      .slice()
      .sort((a, b) => b.pct - a.pct)
      .forEach((opt) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "token-chip" + (opt.best ? " best" : "");
        b.innerHTML = `${opt.word}<span class="pct">${opt.pct}%</span>`;
        b.addEventListener("click", () => choose(step, opt));
        optsEl.appendChild(b);
      });
    tipEl.textContent =
      idx === 0
        ? "Click a chip to extend the sentence. The tool picks the most likely next word."
        : "Keep going — each click is one prediction.";
  }

  function choose(step, opt) {
    // Append the chosen word(s)
    const display = opt.best ? step.sentence.join(" ") : opt.word;
    const span = document.createElement("span");
    const needsSpace = !display.startsWith(".") && !display.startsWith(",");
    span.textContent = (needsSpace ? " " : "") + display;
    lineEl.appendChild(span);
    idx++;
    render();
  }

  resetBtn.addEventListener("click", () => {
    idx = 0;
    lineEl.innerHTML = "";
    render();
  });

  render();
})();

/* =========================================================
   3) Common tasks grid
========================================================= */
(() => {
  const tasks = [
    {
      icon: svgIcon("pen"),
      title: "Content Creation",
      desc: "Drafting emails, reports, presentations, or marketing copy.",
      extra: "Try: \"Draft a 250-word LinkedIn post in my voice.\"",
    },
    {
      icon: svgIcon("bulb"),
      title: "Brainstorming",
      desc: "Ideas for projects, campaigns, or thorny problems.",
      extra: "Try: \"Give me 20 unconventional angles for X.\"",
    },
    {
      icon: svgIcon("broom"),
      title: "Organizing",
      desc: "Cleaning up messy thinking and stream-of-consciousness drafts.",
      extra: "Try: \"Turn this brain dump into a clean memo.\"",
    },
    {
      icon: svgIcon("book"),
      title: "Research",
      desc: "Summarizing articles, extracting key points, synthesizing across sources.",
      extra: "Try: \"Summarize this 40-page PDF into a 1-pager.\"",
    },
    {
      icon: svgIcon("chart"),
      title: "Data Analysis",
      desc: "Interpreting data, generating insights, and lightweight viz.",
      extra: "Try: \"What patterns are in this CSV?\"",
    },
    {
      icon: svgIcon("grad"),
      title: "Training & Learning",
      desc: "Explanations, training materials, simulated practice scenarios.",
      extra: "Try: \"Quiz me on this material until I know it cold.\"",
    },
    {
      icon: svgIcon("scale"),
      title: "Decision Support",
      desc: "Pros and cons, options analysis, strategic plan drafts.",
      extra: "Try: \"Make me a decision matrix for these 3 options.\"",
    },
    {
      icon: svgIcon("gear"),
      title: "Routine Automation",
      desc: "Templates, document formatting, repetitive text tasks.",
      extra: "Try: \"Write me a reusable template for X.\"",
    },
  ];

  const grid = document.getElementById("taskGrid");
  tasks.forEach((t) => {
    const el = document.createElement("article");
    el.className = "task-card";
    el.innerHTML = `
      <div class="task-icon">${t.icon}</div>
      <h3>${t.title}</h3>
      <p>${t.desc}</p>
      <p class="task-extra">${t.extra}</p>
    `;
    el.addEventListener("click", () => el.classList.toggle("is-open"));
    grid.appendChild(el);
  });

  function svgIcon(name) {
    const map = {
      pen:   `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,
      bulb:  `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.4 1 1 1 1.7V18h6v-1.6c0-.7.4-1.3 1-1.7A7 7 0 0 0 12 2z"/></svg>`,
      broom: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l4.5-4.5"/><path d="M19 5l-9.5 9.5"/><path d="M14 5l5 5"/><path d="M21 3l-3 3"/></svg>`,
      book:  `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22.5V4.5z"/><path d="M9 7h7"/><path d="M9 11h5"/></svg>`,
      chart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 14l4-4 4 4 5-6"/></svg>`,
      grad:  `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 4 2 10l10 6 10-6z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>`,
      scale: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 21h14"/><path d="M3 9l4-6 4 6"/><path d="M13 9l4-6 4 6"/><path d="M3 9c0 2 2 3 4 3s4-1 4-3"/><path d="M13 9c0 2 2 3 4 3s4-1 4-3"/></svg>`,
      gear:  `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    };
    return map[name] || "";
  }
})();

/* =========================================================
   4) Prompt builder
========================================================= */
(() => {
  const elements = [
    {
      key: "role",
      label: "Role",
      desc: "Tell the AI who to be.",
      text: "You're an expert content strategist with 15 years of experience helping small businesses grow.",
      on: true,
    },
    {
      key: "task",
      label: "Task",
      desc: "Say exactly what you want done.",
      text: "Write a 3-email welcome sequence for new newsletter subscribers.",
      on: true,
    },
    {
      key: "information",
      label: "Information",
      desc: "Context the AI couldn't guess.",
      text: "We're a coffee roaster in Branson, MO. Our voice is warm, a little nerdy, never corporate. Our subscribers found us through a local food festival.",
      on: true,
    },
    {
      key: "format",
      label: "Format",
      desc: "Specify the structure.",
      text: "Return three emails with subject lines, preview text, and body copy. Format as markdown with H2 headings for each email.",
      on: false,
    },
    {
      key: "constraints",
      label: "Constraints",
      desc: "Length, tone, things to avoid.",
      text: "Keep each email under 150 words. Friendly but not cheesy. Don't use the words \"journey\" or \"unleash\".",
      on: false,
    },
    {
      key: "examples",
      label: "Examples",
      desc: "Show, don't only tell.",
      text: "Match the tone of this previous email: \"Hey friend — pulled a fresh batch of our Ethiopian Yirgacheffe this morning…\"",
      on: false,
    },
    {
      key: "questions",
      label: "Questions",
      desc: "Ask the AI to clarify before answering.",
      text: "Before you draft, ask me up to three questions about audience, timing, or anything you'd need to know to nail the tone.",
      on: false,
    },
  ];

  const togglesEl = document.getElementById("promptToggles");
  const textEl    = document.getElementById("promptText");
  const copyBtn   = document.getElementById("promptCopy");

  function renderToggles() {
    togglesEl.innerHTML = "";
    elements.forEach((e, i) => {
      const t = document.createElement("button");
      t.type = "button";
      t.className = "prompt-toggle" + (e.on ? " is-on" : "");
      t.innerHTML = `
        <span class="switch" aria-hidden="true"></span>
        <span class="text">
          <span class="label">${e.label}</span>
          <span class="desc">${e.desc}</span>
        </span>
      `;
      t.addEventListener("click", () => {
        e.on = !e.on;
        t.classList.toggle("is-on", e.on);
        renderPrompt();
      });
      togglesEl.appendChild(t);
    });
  }

  function renderPrompt() {
    const parts = [];
    elements
      .filter((e) => e.on)
      .forEach((e) => {
        parts.push(
          `<span class="seg-${e.key}"><strong>${e.label}:</strong> ${escapeHtml(
            e.text
          )}</span>`
        );
      });
    if (parts.length === 0) {
      textEl.innerHTML = `<span style="opacity:.5">Toggle elements on the left to assemble a prompt.</span>`;
      return;
    }
    textEl.innerHTML = parts.join("\n\n");
  }

  function escapeHtml(s) {
    return s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  }

  copyBtn.addEventListener("click", () => {
    const txt = elements
      .filter((e) => e.on)
      .map((e) => `${e.label}: ${e.text}`)
      .join("\n\n");
    navigator.clipboard?.writeText(txt).then(() => {
      const original = copyBtn.textContent;
      copyBtn.textContent = "Copied";
      setTimeout(() => (copyBtn.textContent = original), 1400);
    });
  });

  renderToggles();
  renderPrompt();
})();

/* =========================================================
   5) Custom Instructions copy
========================================================= */
(() => {
  const btn = document.getElementById("ciCopy");
  const text = document.getElementById("ciText");
  if (!btn || !text) return;
  btn.addEventListener("click", () => {
    navigator.clipboard?.writeText(text.textContent).then(() => {
      const orig = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => (btn.textContent = orig), 1400);
    });
  });
})();

/* =========================================================
   6) 49% stat — count-up when in view
========================================================= */
(() => {
  const el = document.getElementById("statNum");
  if (!el) return;
  const target = 49;
  let ran = false;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !ran) {
        ran = true;
        const t0 = performance.now();
        const dur = 1200;
        function tick(now) {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased);
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }
    });
  });
  io.observe(el);
})();

/* =========================================================
   7) Custom podcast player
========================================================= */
(() => {
  const audio = document.getElementById("podcastAudio");
  const playBtn = document.getElementById("podcastPlay");
  const progress = document.getElementById("podcastProgress");
  const bar = document.getElementById("podcastBar");
  const time = document.getElementById("podcastTime");
  if (!audio || !playBtn) return;

  function fmt(s) {
    if (!isFinite(s)) return "0:00";
    s = Math.max(0, Math.floor(s));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  }

  function updateTime() {
    const cur = audio.currentTime || 0;
    const dur = audio.duration || 1094;
    time.textContent = fmt(cur) + " / " + fmt(dur);
    bar.style.width = (cur / dur) * 100 + "%";
  }

  function play() {
    const p = audio.play();
    if (p && p.then) p.then(() => playBtn.classList.add("is-playing")).catch(() => {});
    else playBtn.classList.add("is-playing");
  }
  function pause() {
    audio.pause();
    playBtn.classList.remove("is-playing");
  }

  playBtn.addEventListener("click", () => {
    if (audio.paused) play(); else pause();
  });

  audio.addEventListener("timeupdate", updateTime);
  audio.addEventListener("loadedmetadata", updateTime);
  audio.addEventListener("ended", () => playBtn.classList.remove("is-playing"));
  audio.addEventListener("play", () => playBtn.classList.add("is-playing"));
  audio.addEventListener("pause", () => playBtn.classList.remove("is-playing"));

  progress.addEventListener("click", (e) => {
    const r = progress.getBoundingClientRect();
    const pct = (e.clientX - r.left) / r.width;
    const dur = audio.duration || 1094;
    audio.currentTime = Math.max(0, Math.min(dur, pct * dur));
    updateTime();
  });

  // Hero/anchor CTA — scroll to section then start playback
  document.querySelectorAll('a[href="#podcast"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = document.getElementById("podcast");
      if (target) {
        e.preventDefault();
        // Force-reveal anything inside the podcast section in case the
        // IntersectionObserver hasn't fired yet.
        target.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      // Direct user gesture — should satisfy autoplay policy
      play();
    });
  });
})();
