"use strict";
const pptxgen = require("pptxgenjs");
const { buildSlidesPart1 } = require("./slides_part1");
const { buildSlidesPart2 } = require("./slides_part2");
const { COLORS } = require("./helpers");

async function main() {
  console.log("🎨  Building professional presentation (v5)...");

  const pres = new pptxgen();
  pres.layout  = "LAYOUT_16x9";
  pres.author  = "Mohamed Gharieb";
  pres.title   = "Overthinking: Understanding the Mind Trap and How to Break It";
  pres.subject = "Mental Health Awareness & Self-Development";
  pres.company = "Mohamed Gharieb";
  pres.revision = "5";

  // Build slides
  console.log("Building slides 1-8...");
  await buildSlidesPart1(pres);
  
  console.log("Building slides 9-16...");
  await buildSlidesPart2(pres);

  const fileName = "Overthinking_Presentation_Mohamed_Gharieb_v5";
  await pres.writeFile({ fileName: `${fileName}.pptx` });
  console.log(`✅  Successfully generated: ${fileName}.pptx`);
}

main().catch(err => {
  console.error("❌  Error:", err);
  process.exit(1);
});
