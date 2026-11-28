import {
  DEFAULT_BRIEF,
  roles,
  needs,
  stages,
  offers,
  findById,
  resolveOfferId,
  resolveStartText,
  computeBriefCode,
  briefSentence,
  briefLinks,
} from "../data/work-with-me.js";
import { prefersReducedMotion } from "./utils/reduced-motion.js";
import { copyToClipboard } from "./clipboard.js";

const measureCanvas = typeof document !== "undefined" ? document.createElement("canvas") : null;

function isExternalHref(href) {
  return href.startsWith("http") || href.endsWith(".pdf");
}

function fitSelect(select) {
  if (!measureCanvas) return;
  if (window.matchMedia("(max-width: 719px)").matches) {
    select.style.width = "100%";
    return;
  }
  const label = select.options[select.selectedIndex]?.text || "";
  const context = measureCanvas.getContext("2d");
  if (!context) return;
  const style = getComputedStyle(select);
  const fontString =
    style.font && style.font.trim()
      ? style.font
      : `${style.fontStyle || "italic"} ${style.fontWeight || "600"} ${style.fontSize || "32px"} ${style.fontFamily || "serif"}`;
  context.font = fontString;
  const textWidth = context.measureText(label).width;
  const fontSize = parseFloat(style.fontSize) || 28;
  const padAndChevron = fontSize * 1.15 + 12;
  select.style.width = `${Math.ceil(textWidth + padAndChevron)}px`;
}

function fitSelects(section) {
  section.querySelectorAll(".workwith__blank").forEach((select) => fitSelect(select));
}

function renderList(listEl, items) {
  listEl.replaceChildren(
    ...items.map((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    })
  );
}

function renderProof(listEl, proofItems) {
  listEl.replaceChildren(
    ...proofItems.map((item) => {
      const li = document.createElement("li");
      const anchor = document.createElement("a");
      anchor.className = "workwith__proof-link";
      anchor.href = item.href;
      const external = isExternalHref(item.href);
      if (external) {
        anchor.target = "_blank";
        anchor.rel = "noopener";
      }

      const top = document.createElement("span");
      top.className = "workwith__proof-top";

      const label = document.createElement("span");
      label.className = "workwith__proof-label";
      label.textContent = item.label;

      const arrow = document.createElement("span");
      arrow.className = "workwith__proof-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = external ? "↗" : "→";

      top.append(label, arrow);

      const note = document.createElement("span");
      note.className = "workwith__proof-note";
      note.textContent = item.note;

      anchor.append(top, note);
      li.append(anchor);
      return li;
    })
  );
}

export function initBriefBuilder(root = document) {
  const section = root.querySelector("[data-brief]");
  if (!section) return;

  const roleSelect = section.querySelector("[data-brief-role]");
  const needSelect = section.querySelector("[data-brief-need]");
  const stageSelect = section.querySelector("[data-brief-stage]");
  const slip = section.querySelector("[data-brief-slip]");
  if (!roleSelect || !needSelect || !stageSelect || !slip) return;

  const codeEl = section.querySelector("[data-brief-code]");
  const statusEl = section.querySelector("[data-brief-status]");
  const kickerEl = slip.querySelector("[data-brief-kicker]");
  const badgeEl = slip.querySelector("[data-brief-badge]");
  const titleEl = slip.querySelector("[data-brief-title]");
  const summaryEl = slip.querySelector("[data-brief-summary]");
  const getsEl = slip.querySelector("[data-brief-gets]");
  const startEl = slip.querySelector("[data-brief-start]");
  const studentNoteEl = slip.querySelector("[data-brief-student-note]");
  const proofEl = slip.querySelector("[data-brief-proof]");
  const bookLink = slip.querySelector("[data-brief-book]");
  const bookLabelEl = slip.querySelector("[data-brief-book-label]");
  const mailLink = slip.querySelector("[data-brief-mail]");
  const copyBtn = slip.querySelector("[data-brief-copy]");
  const copyLabelEl = slip.querySelector("[data-brief-copy-label]");
  const langButtons = Array.from(section.querySelectorAll("[data-brief-lang]"));

  let currentLang = DEFAULT_BRIEF.langId;
  let currentNotes = "";
  let needTouched = false;
  let stageTouched = false;
  let copyTimer = null;

  function applyBrief(announce) {
    const role = findById(roles, roleSelect.value);
    const need = findById(needs, needSelect.value);
    const stage = findById(stages, stageSelect.value);
    if (!role || !need || !stage) return;

    const offer = findById(offers, resolveOfferId(role.id, need.id));
    if (!offer) return;

    const sentence = briefSentence(role, need, stage);
    const links = briefLinks(sentence, offer, currentLang);
    currentNotes = links.notes;

    slip.setAttribute("data-offer", offer.id);
    if (codeEl) codeEl.textContent = computeBriefCode(role.id, need.id, stage.id, currentLang);
    if (kickerEl) kickerEl.textContent = offer.kicker;
    if (badgeEl) badgeEl.textContent = offer.badge;
    if (titleEl) titleEl.textContent = offer.title;
    if (summaryEl) summaryEl.textContent = offer.summary;
    if (getsEl) renderList(getsEl, offer.gets);
    if (startEl) startEl.textContent = resolveStartText(offer, stage.id);

    if (studentNoteEl) {
      const showNote = role.id === "student" && Boolean(offer.studentNote);
      studentNoteEl.hidden = !showNote;
      studentNoteEl.textContent = showNote ? offer.studentNote : "";
    }

    if (proofEl) renderProof(proofEl, offer.proof);
    if (bookLink) bookLink.href = links.cal;
    if (bookLabelEl) bookLabelEl.textContent = offer.bookLabel;
    if (mailLink) mailLink.href = links.mailto;

    section.querySelectorAll("[data-preset-need]").forEach((el) => {
      const sameNeed = el.getAttribute("data-preset-need") === need.id;
      const sameOffer = el.getAttribute("data-preset-offer") === offer.id;
      el.setAttribute("aria-current", sameNeed && sameOffer ? "true" : "false");
    });

    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-brief-lang") === currentLang ? "true" : "false");
    });

    if (announce && statusEl) {
      statusEl.textContent = `${offer.title}. ${links.sentence}`;
    }

    fitSelects(section);
  }

  section.querySelector("form")?.addEventListener("submit", (event) => {
    event.preventDefault();
  });

  section.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target === roleSelect) {
      if (roleSelect.value === "hiring" && !needTouched) {
        needSelect.value = "hire";
        if (!stageTouched) stageSelect.value = "hire";
      }
      applyBrief(true);
      return;
    }

    if (target === needSelect) {
      needTouched = true;
      if (needSelect.value === "hire" && !stageTouched) {
        stageSelect.value = "hire";
      }
      applyBrief(true);
      return;
    }

    if (target === stageSelect) {
      stageTouched = true;
      applyBrief(true);
    }
  });

  section.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const langBtn = target.closest("[data-brief-lang]");
    if (langBtn && section.contains(langBtn)) {
      const nextLang = langBtn.getAttribute("data-brief-lang");
      if (nextLang && nextLang !== currentLang) {
        currentLang = nextLang;
        applyBrief(true);
      }
      return;
    }

    const preset = target.closest("[data-preset-need]");
    if (preset && section.contains(preset)) {
      event.preventDefault();
      const roleId = preset.getAttribute("data-preset-role");
      const needId = preset.getAttribute("data-preset-need");
      const stageId = preset.getAttribute("data-preset-stage");
      if (roleId) roleSelect.value = roleId;
      if (needId) needSelect.value = needId;
      if (stageId) stageSelect.value = stageId;
      needTouched = true;
      stageTouched = true;
      applyBrief(true);

      slip.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  });

  copyBtn?.addEventListener("click", async () => {
    await copyToClipboard(currentNotes, "Brief copied to clipboard ✓");
    if (copyLabelEl) {
      copyLabelEl.textContent = "Copied ✓";
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyLabelEl.textContent = "Copy brief";
      }, 2000);
    }
  });

  bookLink?.addEventListener("click", () => {
    copyToClipboard(currentNotes, "Brief copied — paste in Cal.com notes if needed ✓");
  });

  applyBrief(false);
  section.classList.add("is-live");

  window.addEventListener("resize", () => fitSelects(section), { passive: true });
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => fitSelects(section));
  }
}
