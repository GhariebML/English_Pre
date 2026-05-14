"use strict";
const { COLORS, FONT, addSlideBackground, addSectionTitle, add3DCard, iconToBase64Png } = require("./helpers");
const { FaRegCheckCircle, FaLeaf, FaLightbulb, FaRegSmile } = require("react-icons/fa");
const { MdTrendingFlat, MdTimer, MdRocketLaunch, MdPlayCircleOutline } = require("react-icons/md");

function addFooter(slide, slideNum, totalSlides) {
  const footerY = 5.35;
  slide.addText("Mohamed Gharieb & Aya", { x: 0.4, y: footerY + 0.05, w: 3, h: 0.2, fontSize: 10, color: COLORS.textMuted, fontFace: FONT, valign: "middle", margin: 0 });
  slide.addText("Overthinking: The Mind Trap", { x: 3.5, y: footerY + 0.05, w: 3, h: 0.2, fontSize: 10, color: COLORS.textMuted, fontFace: FONT, align: "center", valign: "middle", margin: 0 });
  if (slideNum && totalSlides) {
    slide.addText(`${slideNum} / ${totalSlides}`, { x: 8.6, y: footerY + 0.05, w: 1, h: 0.2, fontSize: 10, color: COLORS.textMuted, fontFace: FONT, align: "right", valign: "middle", margin: 0 });
  }
}

async function buildSlidesPart2(pres) {
  // Icons
  const arrowIcon = await iconToBase64Png(MdTrendingFlat, `#${COLORS.accent1}`, 64);
  const timerIcon = await iconToBase64Png(MdTimer, `#${COLORS.gold}`, 128);
  const checkIcon = await iconToBase64Png(FaRegCheckCircle, `#${COLORS.accent2}`, 128);
  const releaseIcon = await iconToBase64Png(FaLeaf, `#${COLORS.accent1}`, 128);
  const bulbIcon = await iconToBase64Png(FaLightbulb, `#${COLORS.gold}`, 128);
  const rocketIcon = await iconToBase64Png(MdRocketLaunch, `#${COLORS.accent3}`, 128);
  const smileIcon = await iconToBase64Png(FaRegSmile, `#${COLORS.accent1}`, 256);
  const playIcon = await iconToBase64Png(MdPlayCircleOutline, `#${COLORS.accent1}`, 256);

  // ── SLIDE 9 — Positives & Negatives ───────────────────────────────────
  const s9 = pres.addSlide();
  addSlideBackground(s9, pres);
  addSectionTitle(s9, "Positives & Negatives", "The double-edged sword of an active mind");
  addFooter(s9, 9, 16);

  // Positives
  add3DCard(s9, 0.5, 1.6, 4.3, 3.0, COLORS.accent2);
  s9.addText("The Positives", { x: 0.5, y: 1.8, w: 4.3, h: 0.6, fontSize: 20, bold: true, color: COLORS.accent1, fontFace: FONT, align: "center", margin: 0 });
  s9.addText("Overthinkers are usually thoughtful people. They notice details, analyze deeply, and care a lot.", {
    x: 0.7, y: 2.6, w: 3.9, h: 1.0, fontSize: 16, color: COLORS.textMain, fontFace: FONT, margin: 0
  });

  // Negatives
  add3DCard(s9, 5.2, 1.6, 4.3, 3.0, COLORS.gold);
  s9.addText("The Negatives", { x: 5.2, y: 1.8, w: 4.3, h: 0.6, fontSize: 20, bold: true, color: COLORS.gold, fontFace: FONT, align: "center", margin: 0 });
  s9.addText("When thinking becomes too much, it steals energy, creates anxiety, and stops people from taking opportunities. You lose beautiful moments trapped in thought.", {
    x: 5.4, y: 2.6, w: 3.9, h: 1.5, fontSize: 16, color: COLORS.textMain, fontFace: FONT, margin: 0
  });

  // ── SLIDE 10 — A Shift in Perspective ──────────────────────────
  const s10 = pres.addSlide();
  addSlideBackground(s10, pres);
  addSectionTitle(s10, "A Shift in Perspective", "Reframing our anxiety");
  addFooter(s10, 10, 16);

  add3DCard(s10, 0.5, 1.6, 9.0, 2.5, COLORS.accent3);
  s10.addText("The crucial shift is moving from:", {
    x: 0.5, y: 1.8, w: 9, h: 0.4, fontSize: 18, color: COLORS.textMuted, fontFace: FONT, align: "center", margin: 0
  });
  s10.addText('"What if everything goes wrong?"', {
    x: 0.5, y: 2.3, w: 9, h: 0.6, fontSize: 28, bold: true, color: COLORS.gold, fontFace: FONT, align: "center", margin: 0
  });
  s10.addText("TO", {
    x: 0.5, y: 2.9, w: 9, h: 0.4, fontSize: 16, bold: true, color: COLORS.accent1, fontFace: FONT, align: "center", margin: 0
  });
  s10.addText('"What can I actually do right now?"', {
    x: 0.5, y: 3.3, w: 9, h: 0.6, fontSize: 28, bold: true, color: COLORS.accent2, fontFace: FONT, align: "center", margin: 0
  });

  // ── SLIDE 11 — Second Video (Dedicated) ──────────────────────────
  const s11 = pres.addSlide();
  addSlideBackground(s11, pres);
  addSectionTitle(s11, "Reframing Reality", "A visual perspective");
  addFooter(s11, 11, 16);

  add3DCard(s11, 1.5, 1.5, 7.0, 3.2, COLORS.accent2);
  s11.addImage({ data: playIcon, x: 4.0, y: 2.1, w: 2.0, h: 2.0 });
  s11.addText("Click to Play Short Film", { x: 1.5, y: 4.1, w: 7.0, h: 0.4, fontSize: 16, bold: true, color: COLORS.textMain, fontFace: FONT, align: "center", margin: 0 });
  
  s11.addText("It's not magic. It's a skill you build.", {
    x: 0.5, y: 4.9, w: 9, h: 0.4, fontSize: 16, italic: true, color: COLORS.accent1, fontFace: FONT, align: "center", margin: 0
  });

  // ── SLIDE 12 — Solutions 1 & 2 ────────────────────────────────
  const s12 = pres.addSlide();
  addSlideBackground(s12, pres);
  addSectionTitle(s12, "Practical Solutions", "Tools that actually work (Part 1)");
  addFooter(s12, 12, 16);

  add3DCard(s12, 0.5, 1.4, 9.0, 1.6, COLORS.accent2);
  s12.addText("1. The 5-Minute Rule", { x: 0.7, y: 1.6, w: 8.6, h: 0.4, fontSize: 20, bold: true, color: COLORS.accent1, fontFace: FONT, margin: 0 });
  s12.addText("Give yourself exactly 5 minutes to think with full intensity. Worry, analyze, consider every angle — but when the timer goes off, you take an action. Action reduces anxiety and breaks the cycle.", {
    x: 0.7, y: 2.0, w: 8.6, h: 0.8, fontSize: 14, color: COLORS.textMain, fontFace: FONT, margin: 0
  });

  add3DCard(s12, 0.5, 3.2, 9.0, 1.6, COLORS.accent3);
  s12.addText("2. Name It to Tame It", { x: 0.7, y: 3.4, w: 8.6, h: 0.4, fontSize: 20, bold: true, color: COLORS.accent2, fontFace: FONT, margin: 0 });
  s12.addText("When you catch yourself spiraling, say out loud or write: 'I'm overthinking right now.' Naming the pattern creates distance between you and the thought.", {
    x: 0.7, y: 3.8, w: 8.6, h: 0.8, fontSize: 14, color: COLORS.textMain, fontFace: FONT, margin: 0
  });

  // ── SLIDE 13 — Solutions 3 & 4 ───────────────
  const s13 = pres.addSlide();
  addSlideBackground(s13, pres);
  addSectionTitle(s13, "Practical Solutions", "Tools that actually work (Part 2)");
  addFooter(s13, 13, 16);

  add3DCard(s13, 0.5, 1.4, 9.0, 1.6, COLORS.gold);
  s13.addText("3. Ask the Right Question", { x: 0.7, y: 1.6, w: 8.6, h: 0.4, fontSize: 20, bold: true, color: COLORS.gold, fontFace: FONT, margin: 0 });
  s13.addText("Instead of 'What could go wrong?' ask 'What do I actually know for certain right now?' Most of our overthinking is built on assumptions, not facts.", {
    x: 0.7, y: 2.0, w: 8.6, h: 0.8, fontSize: 14, color: COLORS.textMain, fontFace: FONT, margin: 0
  });

  add3DCard(s13, 0.5, 3.2, 9.0, 1.6, COLORS.accent1);
  s13.addText("4. Body First", { x: 0.7, y: 3.4, w: 8.6, h: 0.4, fontSize: 20, bold: true, color: COLORS.accent1, fontFace: FONT, margin: 0 });
  s13.addText("Go for a walk. Breathe slowly. Splash cold water on your face. Your body can interrupt your mind when your mind can't interrupt itself.", {
    x: 0.7, y: 3.8, w: 8.6, h: 0.8, fontSize: 14, color: COLORS.textMain, fontFace: FONT, margin: 0
  });

  // ── SLIDE 14 — Solution 5 & Healthy Mindset ───────────────────────────────────
  const s14 = pres.addSlide();
  addSlideBackground(s14, pres);
  addSectionTitle(s14, "The Two-Question Check", "Tying it all together");
  addFooter(s14, 14, 16);

  add3DCard(s14, 0.5, 1.4, 9.0, 1.6, COLORS.accent2);
  s14.addText("5. The Two-Question Check", { x: 0.7, y: 1.6, w: 8.6, h: 0.4, fontSize: 20, bold: true, color: COLORS.accent1, fontFace: FONT, margin: 0 });
  s14.addText("Ask yourself: 'Is this thought useful?' and 'Can I do something about this right now?' If the answer to both is NO — you have full permission to let it go.", {
    x: 0.7, y: 2.0, w: 8.6, h: 0.8, fontSize: 14, color: COLORS.textMain, fontFace: FONT, margin: 0
  });

  s14.addText("Healthy Mindset Principles:", { x: 0.5, y: 3.2, w: 9.0, h: 0.4, fontSize: 18, bold: true, color: COLORS.accent1, fontFace: FONT, margin: 0 });

  const points = [
    { text: "Not every thought you have is true." },
    { text: "You do not need to control everything." },
    { text: "Progress is always better than perfection." },
    { text: "Rest is productive too." }
  ];
  
  points.forEach((p, i) => {
    const y = 3.6 + Math.floor(i / 2) * 0.7;
    const x = 0.5 + (i % 2) * 4.6;
    add3DCard(s14, x, y, 4.4, 0.6, COLORS.accent3);
    s14.addText(p.text, { x: x + 0.3, y: y + 0.1, w: 4.0, h: 0.4, fontSize: 13, bold: true, color: COLORS.textMain, fontFace: FONT, valign: "middle", margin: 0 });
  });

  // ── SLIDE 15 — Key Takeaways ─────────────────────────────────────
  const s15 = pres.addSlide();
  addSlideBackground(s15, pres);
  addSectionTitle(s15, "Key Takeaways", "What to remember after today");
  addFooter(s15, 15, 16);

  s15.addImage({ data: bulbIcon, x: 1.0, y: 2.0, w: 2.5, h: 2.5, transparency: 20 });

  const takeaways = [
    "Overthinking is a mental loop, not real problem-solving.",
    "It increases stress and delays action.",
    "Awareness is always the first step.",
    "Small, concrete actions will interrupt the loop.",
    "A calm mind consistently makes much better decisions.",
  ];
  
  takeaways.forEach((t, i) => {
    const y = 1.6 + i * 0.75;
    add3DCard(s15, 4.0, y, 5.5, 0.6, COLORS.accent1);
    s15.addText(t, { x: 4.3, y: y + 0.1, w: 5.0, h: 0.4, fontSize: 14, color: COLORS.textMain, fontFace: FONT, valign: "middle", margin: 0 });
  });

  // ── SLIDE 16 — Closing Slide ─────────────────────────────────────
  const s16 = pres.addSlide();
  addSlideBackground(s16, pres);
  
  s16.addImage({ data: smileIcon, x: 4.5, y: -0.5, w: 7, h: 7, transparency: 95 });
  
  s16.addText("Thank You", {
    x: 0.5, y: 1.5, w: 9, h: 1.2, fontSize: 72, bold: true, color: COLORS.textMain, fontFace: FONT, align: "center", margin: 0
  });
  
  s16.addShape("roundRect", { x: 3.5, y: 2.7, w: 3, h: 0.04, fill: { color: COLORS.gold }, line: { width: 0 } });
  
  s16.addText('"You don\'t have to control your thoughts. You just have to stop letting them control you."', {
    x: 0.5, y: 2.9, w: 9, h: 0.6, fontSize: 18, italic: true, bold: true, color: COLORS.accent1, fontFace: FONT, align: "center", margin: 0
  });
  
  s16.addText("Mohamed Gharieb & Aya", {
    x: 0.5, y: 4.0, w: 9, h: 0.4, fontSize: 16, bold: true, color: COLORS.textMuted, fontFace: FONT, align: "center", margin: 0
  });
  s16.addText("Questions & Discussion", {
    x: 0.5, y: 4.6, w: 9, h: 0.4, fontSize: 14, color: COLORS.accent2, fontFace: FONT, align: "center", margin: 0
  });
}

module.exports = { buildSlidesPart2 };
