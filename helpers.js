"use strict";
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");

async function iconToBase64Png(IconComponent, color, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color, size: String(size) })
  );
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

// Homogenous, Professional Enterprise Palette
const COLORS = {
  navy:      "050A11", // Deep background
  surface:   "0D1626", // Base card
  surfaceL:  "15233A", // Elevated card
  accent1:   "00E5FF", // Neon cyan (primary highlight)
  accent2:   "3B82F6", // Royal blue (secondary)
  accent3:   "6366F1", // Indigo
  gold:      "F59E0B", // Muted gold (warnings/alerts)
  textMain:  "F8FAFC", // Primary text
  textMuted: "94A3B8"  // Secondary text
};

const FONT = "Aptos"; // Fallback to Segoe UI usually

function addSlideBackground(slide, pres) {
  slide.background = { color: COLORS.navy };
  
  // Sophisticated subtle light leaks
  slide.addShape("ellipse", { x: -2, y: -2, w: 6, h: 6, fill: { color: COLORS.accent2, transparency: 95 }, line: { width: 0 } });
  slide.addShape("ellipse", { x: 7, y: 3, w: 8, h: 8, fill: { color: COLORS.accent1, transparency: 96 }, line: { width: 0 } });
  
  // Top elegant rim light
  slide.addShape(pres.ShapeType ? pres.ShapeType.rect : "rect", {
    x: 0, y: 0, w: 10, h: 0.04,
    fill: { color: COLORS.accent1 }, line: { width: 0 }
  });
}

function addSectionTitle(slide, title, subtitle) {
  slide.addText(title, {
    x: 0.5, y: 0.35, w: 9, h: 0.6,
    fontSize: 34, bold: true, color: COLORS.textMain,
    fontFace: FONT, margin: 0,
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.5, y: 0.95, w: 9, h: 0.3,
      fontSize: 15, color: COLORS.accent1,
      fontFace: FONT, margin: 0,
    });
  }
}

// Generates a sleek 3D "Glassmorphism" block
function add3DCard(slide, x, y, w, h, highlightColor = COLORS.accent2) {
  // Shadow/Extrusion
  slide.addShape("roundRect", {
    x: x + 0.08, y: y + 0.08, w, h,
    fill: { color: "020509" }, // darker shadow block
    line: { color: "000000", width: 0 },
    rectRadius: 0.04
  });
  
  // Base Card Face
  slide.addShape("roundRect", {
    x, y, w, h,
    fill: { color: COLORS.surface },
    line: { color: COLORS.surfaceL, width: 1 },
    shadow: { type: "outer", color: "000000", blur: 15, offset: 5, angle: 90, opacity: 0.5 },
    rectRadius: 0.04
  });

  // Highlight bar on the left (or top if needed, using left for elegant accent)
  slide.addShape("rect", {
    x: x, y: y + 0.05, w: 0.05, h: h - 0.1,
    fill: { color: highlightColor },
    line: { width: 0 }
  });
}

function makeShadow() {
  return { type: "outer", color: "000000", blur: 20, offset: 0, opacity: 0.4 };
}

module.exports = { iconToBase64Png, COLORS, FONT, makeShadow, addSlideBackground, addSectionTitle, add3DCard, addCard: add3DCard };
