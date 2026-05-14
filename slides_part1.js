"use strict";
const { COLORS, FONT, addSlideBackground, addSectionTitle, add3DCard, iconToBase64Png } = require("./helpers");
const { FaSyncAlt } = require("react-icons/fa");
const { MdPlayCircleOutline } = require("react-icons/md");
const { BiBrain } = require("react-icons/bi");

function addFooter(slide, slideNum, totalSlides) {
  const footerY = 5.35;
  slide.addText("Mohamed Gharieb & Aya", { x: 0.4, y: footerY + 0.05, w: 3, h: 0.2, fontSize: 10, color: COLORS.textMuted, fontFace: FONT, valign: "middle", margin: 0 });
  slide.addText("Overthinking: The Mind Trap", { x: 3.5, y: footerY + 0.05, w: 3, h: 0.2, fontSize: 10, color: COLORS.textMuted, fontFace: FONT, align: "center", valign: "middle", margin: 0 });
  if (slideNum && totalSlides) {
    slide.addText(`${slideNum} / ${totalSlides}`, { x: 8.6, y: footerY + 0.05, w: 1, h: 0.2, fontSize: 10, color: COLORS.textMuted, fontFace: FONT, align: "right", valign: "middle", margin: 0 });
  }
}

async function buildSlidesPart1(pres) {
  const brainIconBg = await iconToBase64Png(BiBrain, `#${COLORS.accent3}`, 512);
  const playIcon = await iconToBase64Png(MdPlayCircleOutline, `#${COLORS.accent1}`, 256);
  const loopIcon = await iconToBase64Png(FaSyncAlt, `#${COLORS.accent2}`, 128);

  // ── SLIDE 1 — Hook & Title ──────────────────────────────────────────────
  const s1 = pres.addSlide();
  addSlideBackground(s1, pres);
  s1.addImage({ data: brainIconBg, x: 5.5, y: -0.5, w: 6.5, h: 6.5, transparency: 94 });
  
  s1.addShape("roundRect", { x: 0.8, y: 1.4, w: 2.2, h: 0.35, fill: { color: COLORS.surfaceL }, line: { color: COLORS.accent1, width: 1 }, rectRadius: 0.05 });
  s1.addText("AWARENESS TALK", { x: 0.8, y: 1.4, w: 2.2, h: 0.35, fontSize: 10, bold: true, color: COLORS.accent1, fontFace: FONT, align: "center", margin: 0 });
  
  s1.addText("OVERTHINKING", { x: 0.8, y: 1.9, w: 8, h: 1.4, fontSize: 64, bold: true, color: COLORS.textMain, fontFace: FONT, charSpacing: 4, margin: 0 });
  s1.addShape("rect", { x: 0.85, y: 3.3, w: 5, h: 0.02, fill: { color: COLORS.accent3 }, line: { width: 0 } });
  s1.addText("Understanding the Mind Trap\nand How to Break It", { x: 0.8, y: 3.4, w: 7, h: 0.9, fontSize: 24, color: COLORS.textMain, fontFace: FONT, margin: 0 });
  
  add3DCard(s1, 0.8, 4.4, 6.0, 0.8, COLORS.accent1);
  s1.addText("Mohamed Gharieb & Aya", { x: 1.0, y: 4.5, w: 5.7, h: 0.3, fontSize: 14, bold: true, color: COLORS.textMain, fontFace: FONT, margin: 0 });
  s1.addText("Presenters", { x: 1.0, y: 4.8, w: 5.7, h: 0.3, fontSize: 12, color: COLORS.textMuted, fontFace: FONT, margin: 0 });

  // ── SLIDE 2 — Presentation Outline ──────────────────────────────
  const s2 = pres.addSlide();
  addSlideBackground(s2, pres);
  addSectionTitle(s2, "Presentation Outline", "Our roadmap for today's session");
  addFooter(s2, 2, 16);

  const outline = [
    { num: "01", title: "Understanding the Loop", desc: "What overthinking is and why our brains do it" },
    { num: "02", title: "The Hidden Impact", desc: "How it affects us mentally, physically, and socially" },
    { num: "03", title: "A Shift in Perspective", desc: "Recognizing the pattern and the reality of our thoughts" },
    { num: "04", title: "Breaking the Cycle", desc: "Practical, actionable tools to stop the spiral" }
  ];

  outline.forEach((item, i) => {
    const y = 1.6 + i * 0.9;
    add3DCard(s2, 1.0, y, 8.0, 0.7, COLORS.accent2);
    s2.addText(item.num, { x: 1.2, y: y + 0.1, w: 0.6, h: 0.5, fontSize: 24, bold: true, color: COLORS.accent1, fontFace: FONT, margin: 0 });
    s2.addText(item.title, { x: 1.8, y: y + 0.1, w: 6.0, h: 0.3, fontSize: 18, bold: true, color: COLORS.textMain, fontFace: FONT, margin: 0 });
    s2.addText(item.desc, { x: 1.8, y: y + 0.4, w: 6.0, h: 0.2, fontSize: 13, color: COLORS.textMuted, fontFace: FONT, margin: 0 });
  });

  // ── SLIDE 3 — Introduction ──────────────────────────────
  const s3 = pres.addSlide();
  addSlideBackground(s3, pres);
  addSectionTitle(s3, "The War Within", "When your mind becomes your worst enemy");
  addFooter(s3, 3, 16);
  
  add3DCard(s3, 0.5, 1.4, 9.0, 1.5, COLORS.accent1);
  s3.addText('"Sometimes the hardest war in life is not with people... it\'s with our own mind."', {
    x: 0.7, y: 1.6, w: 8.6, h: 1.0, fontSize: 24, italic: true, bold: true, color: COLORS.textMain, fontFace: FONT, margin: 0, align: "center"
  });
  
  add3DCard(s3, 0.5, 3.2, 4.3, 1.4, COLORS.accent3);
  s3.addText("A Quiet Danger", { x: 0.7, y: 3.4, w: 3.9, h: 0.3, fontSize: 16, bold: true, color: COLORS.accent3, fontFace: FONT, margin: 4 });
  s3.addText("Nobody sees it. But inside your head, everything becomes louder. One thought becomes ten. Ten become a full story.", { x: 0.7, y: 3.7, w: 3.9, h: 0.8, fontSize: 14, color: COLORS.textMuted, fontFace: FONT, margin: 4 });

  add3DCard(s3, 5.2, 3.2, 4.3, 1.4, COLORS.accent2);
  s3.addText("The Illusion of Threat", { x: 5.4, y: 3.4, w: 3.9, h: 0.3, fontSize: 16, bold: true, color: COLORS.accent2, fontFace: FONT, margin: 4 });
  s3.addText("You imagine future problems. The worst part? Most of the things we fear never actually happen.", { x: 5.4, y: 3.7, w: 3.9, h: 0.8, fontSize: 14, color: COLORS.textMuted, fontFace: FONT, margin: 4 });

  // ── SLIDE 4 — First Video (Dedicated) ────────────────────
  const s4 = pres.addSlide();
  addSlideBackground(s4, pres);
  addSectionTitle(s4, "The Mental Spiral", "Visualizing the anxiety loop");
  addFooter(s4, 4, 16);

  add3DCard(s4, 1.5, 1.5, 7.0, 3.2, COLORS.accent1);
  s4.addImage({ data: playIcon, x: 4.0, y: 2.1, w: 2.0, h: 2.0 });
  s4.addText("Click to Play Short Film", { x: 1.5, y: 4.1, w: 7.0, h: 0.4, fontSize: 16, bold: true, color: COLORS.textMain, fontFace: FONT, align: "center", margin: 0 });
  
  s4.addText("Has anyone here ever replayed a conversation in their head a hundred times?", {
    x: 0.5, y: 4.9, w: 9, h: 0.4, fontSize: 16, italic: true, color: COLORS.accent1, fontFace: FONT, align: "center", margin: 0
  });

  // ── SLIDE 5 — What Is Overthinking? ───────────────────────────────────────
  const s5 = pres.addSlide();
  addSlideBackground(s5, pres);
  addSectionTitle(s5, "What Is Overthinking?", "Endless thinking, not deep thinking");
  addFooter(s5, 5, 16);

  s5.addShape("rect", { x: 4.98, y: 1.5, w: 0.04, h: 3.2, fill: { color: COLORS.surfaceL }, line: { width: 0 } });

  s5.addShape("roundRect", { x: 0.5, y: 1.5, w: 4.2, h: 0.5, fill: { color: COLORS.surface }, line: { width: 0 }, rectRadius: 0.05 });
  s5.addText("Normal Thinking", { x: 0.5, y: 1.5, w: 4.2, h: 0.5, fontSize: 18, bold: true, color: COLORS.accent2, fontFace: FONT, align: "center", margin: 0 });
  add3DCard(s5, 0.5, 2.2, 4.2, 2.0, COLORS.accent2);
  s5.addText("Helps us plan, learn, and make smart decisions. It leads directly to action.", { x: 0.7, y: 2.4, w: 3.8, h: 1.6, fontSize: 16, color: COLORS.textMain, fontFace: FONT, margin: 0 });

  s5.addShape("roundRect", { x: 5.3, y: 1.5, w: 4.2, h: 0.5, fill: { color: COLORS.surface }, line: { width: 0 }, rectRadius: 0.05 });
  s5.addText("Overthinking", { x: 5.3, y: 1.5, w: 4.2, h: 0.5, fontSize: 18, bold: true, color: COLORS.gold, fontFace: FONT, align: "center", margin: 0 });
  add3DCard(s5, 5.3, 2.2, 4.2, 2.0, COLORS.gold);
  s5.addText("A mental loop. You think... then rethink... analyzing every detail. It keeps you stuck in the same place.", { x: 5.5, y: 2.4, w: 3.8, h: 1.6, fontSize: 16, color: COLORS.textMain, fontFace: FONT, margin: 0 });

  s5.addText("“Overthinking is not deep thinking... it's endless thinking.”", {
    x: 0.5, y: 4.6, w: 9, h: 0.5, fontSize: 16, italic: true, bold: true, color: COLORS.accent1, fontFace: FONT, align: "center", margin: 0
  });

  // ── SLIDE 6 — Why Do People Overthink? ──────────────────────────────
  const s6 = pres.addSlide();
  addSlideBackground(s6, pres);
  addSectionTitle(s6, "Why Do People Overthink?", "The root causes behind the mental loops");
  addFooter(s6, 6, 16);

  [
    { label: "Fear",          detail: "Fear of failure. Fear of rejection. Fear of making the wrong choice." },
    { label: "Protection",    detail: "Our brain wants to protect us. 'What if something goes wrong?'" },
    { label: "Social Media",  detail: "Comparing our real lives to other people's perfect moments." },
    { label: "Self-Doubt",    detail: "Feeling not successful enough, not smart enough, not good enough." },
  ].forEach((c, i) => {
    const y = 1.6 + i * 0.9;
    add3DCard(s6, 0.5, y, 4.3, 0.8, COLORS.accent3);
    s6.addText(c.label, { x: 0.7, y: y + 0.15, w: 3.8, h: 0.25, fontSize: 16, bold: true, color: COLORS.textMain, fontFace: FONT, margin: 0 });
    s6.addText(c.detail, { x: 0.7, y: y + 0.45, w: 3.8, h: 0.3, fontSize: 12, color: COLORS.textMuted, fontFace: FONT, margin: 0 });
  });
  
  add3DCard(s6, 5.2, 1.6, 4.3, 3.5, COLORS.accent2);
  s6.addChart(pres.charts.DOUGHNUT, [{ name: "Triggers", labels: ["Fear", "Protection", "Social Media", "Self-Doubt"], values: [40, 25, 20, 15] }], {
    x: 5.3, y: 1.7, w: 4.1, h: 3.3, showLegend: true, legendPos: "b", showValue: true, showPercent: true,
    dataLabelColor: "FFFFFF", dataLabelFontSize: 10, dataLabelFontFace: FONT, chartColors: [COLORS.accent2, COLORS.accent3, COLORS.accent1, COLORS.gold], holeSize: 60,
    title: "Primary Triggers", showTitle: true, titleFontSize: 14, titleColor: COLORS.textMuted
  });

  // ── SLIDE 7 — How Does It Affect Us? ────────────────────────────
  const s7 = pres.addSlide();
  addSlideBackground(s7, pres);
  addSectionTitle(s7, "How Does It Affect Us?", "The real cost of a busy mind");
  addFooter(s7, 7, 16);

  [
    { label: "Mentally", color: COLORS.accent2, text: "Anxiety, sleep problems, and decision paralysis — you think so much you do nothing." },
    { label: "Emotionally", color: COLORS.accent3, text: "Exhausted, stressed, or disconnected — even when nothing bad has happened." },
    { label: "Physically", color: COLORS.gold, text: "Headaches, fatigue, a weakened immune system — the body responds like a physical threat." },
    { label: "Socially", color: COLORS.accent1, text: "You withdraw, misread intentions, and strain relationships." }
  ].forEach((sec, i) => {
    const col = 0.5 + (i % 2) * 4.6;
    const row = 1.6 + Math.floor(i / 2) * 1.8;
    add3DCard(s7, col, row, 4.4, 1.5, sec.color);
    s7.addText(sec.label, { x: col + 0.2, y: row + 0.2, w: 4.0, h: 0.3, fontSize: 18, bold: true, color: sec.color, fontFace: FONT, margin: 0 });
    s7.addText(sec.text, { x: col + 0.2, y: row + 0.6, w: 4.0, h: 0.7, fontSize: 14, color: COLORS.textMain, fontFace: FONT, margin: 0 });
  });

  // ── SLIDE 8 — The Reality (Funny Part) ───────────────────────────
  const s8 = pres.addSlide();
  addSlideBackground(s8, pres);
  addSectionTitle(s8, "The Reality of Overthinking", "When your brain becomes a Netflix series");
  addFooter(s8, 8, 16);

  add3DCard(s8, 0.5, 1.4, 9.0, 1.0, COLORS.accent1);
  s8.addText('"Overthinkers are creative people. Give them one word like \'Okay\'... and they\'ll create a whole Netflix series from it."', {
    x: 0.7, y: 1.6, w: 8.6, h: 0.6, fontSize: 18, italic: true, bold: true, color: COLORS.textMain, fontFace: FONT, margin: 0, align: "center"
  });

  add3DCard(s8, 1.0, 2.8, 3.8, 1.8, COLORS.accent2);
  s8.addText("Your brain during the day:", { x: 1.2, y: 3.0, w: 3.4, h: 0.4, fontSize: 14, color: COLORS.textMuted, fontFace: FONT, align: "center", margin: 0 });
  s8.addText('"Everything is fine."', { x: 1.2, y: 3.5, w: 3.4, h: 0.6, fontSize: 20, bold: true, color: COLORS.textMain, fontFace: FONT, align: "center", margin: 0 });

  s8.addImage({ data: loopIcon, x: 4.6, y: 3.3, w: 0.8, h: 0.8 });

  add3DCard(s8, 5.2, 2.8, 3.8, 1.8, COLORS.gold);
  s8.addText("Your brain at night:", { x: 5.4, y: 3.0, w: 3.4, h: 0.4, fontSize: 14, color: COLORS.textMuted, fontFace: FONT, align: "center", margin: 0 });
  s8.addText('"Remember that awkward thing you said five years ago?"', { x: 5.4, y: 3.5, w: 3.4, h: 0.6, fontSize: 18, bold: true, color: COLORS.textMain, fontFace: FONT, align: "center", margin: 0 });
}

module.exports = { buildSlidesPart1 };
