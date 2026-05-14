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

// Premium Professional Corporate & Academic Theme
const COLORS = {
  bg:         "0B1120", // Deep sophisticated slate/navy
  card:       "1E293B", // Smooth dark slate for cards
  cardBorder: "334155", // Subtle border for depth
  primary:    "2563EB", // Elegant royal blue (Tech/AI)
  primaryLight:"60A5FA",
  accent:     "10B981", // Emerald green (Climate/Nature)
  text:       "F8FAFC", // Crisp off-white for headers
  textMuted:  "94A3B8", // Slate gray for body text
  white:      "FFFFFF",
  warning:    "F59E0B", // Amber
  danger:     "EF4444", // Red
};

const FONT = "Segoe UI"; // Clean, universal, modern font

function addSlideBackground(slide, pres) {
  slide.background = { color: COLORS.bg };
  
  // Very subtle glowing gradients in the corners for a premium feel
  slide.addShape("ellipse", { x: -2, y: -2, w: 6, h: 6, fill: { color: COLORS.primary, transparency: 96 }, line: { width: 0 } });
  slide.addShape("ellipse", { x: 7, y: 3, w: 6, h: 6, fill: { color: COLORS.accent, transparency: 96 }, line: { width: 0 } });
  
  // Elegant thin top branding bar
  slide.addShape(pres.ShapeType ? pres.ShapeType.rect : "rect", {
    x: 0, y: 0, w: 10, h: 0.05,
    fill: { color: COLORS.primary }, line: { width: 0 }
  });
  
  // Subtle slide footer
  slide.addText("Climate Change & Machine Learning  |  Data Dynamics", {
    x: 0.5, y: 5.25, w: 6, h: 0.2, fontSize: 9, color: COLORS.cardBorder, fontFace: FONT
  });
}

function addSectionTitle(slide, title, subtitle) {
  // Title
  slide.addText(title, {
    x: 0.5, y: 0.4, w: 9, h: 0.6,
    fontSize: 32, bold: true, color: COLORS.text,
    fontFace: FONT, margin: 0,
  });
  // Subtitle (All Caps, Spaced out for premium look)
  if (subtitle) {
    slide.addText(subtitle.toUpperCase(), {
      x: 0.5, y: 1.0, w: 9, h: 0.25,
      fontSize: 11, bold: true, color: COLORS.primaryLight, charSpacing: 2,
      fontFace: FONT, margin: 0,
    });
  }
  // Elegant separator line
  slide.addShape("line", {
    x: 0.5, y: 1.35, w: 9, h: 0, line: { color: COLORS.cardBorder, width: 1 }
  });
}

function addPremiumCard(slide, x, y, w, h, borderColor = null) {
  // A clean, flat card with a subtle drop shadow
  const shapeOpts = {
    x, y, w, h,
    fill: { color: COLORS.card },
    shadow: { type: "outer", color: "000000", blur: 15, offset: 4, angle: 90, opacity: 0.25 },
    rectRadius: 0.08
  };
  if (borderColor) {
    shapeOpts.line = { color: borderColor, width: 1.5 };
  } else {
    shapeOpts.line = { color: COLORS.cardBorder, width: 1 };
  }
  slide.addShape("roundRect", shapeOpts);
}

module.exports = { iconToBase64Png, COLORS, FONT, addSlideBackground, addSectionTitle, addPremiumCard };
