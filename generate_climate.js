"use strict";
const pptxgen = require("pptxgenjs");
const { buildClimateSlides } = require("./slides_climate");

async function main() {
  console.log("🌍 Building Climate ML presentation...");

  const pres = new pptxgen();
  pres.layout  = "LAYOUT_16x9";
  pres.author  = "Data Dynamics";
  pres.title   = "Predicting Climate Change and Extreme Weather Effects with Machine Learning";
  pres.subject = "Climate Science & AI";
  pres.revision = "1";

  await buildClimateSlides(pres);

  const fileName = "Climate_Change_ML_Presentation_Professional";
  await pres.writeFile({ fileName: `${fileName}.pptx` });
  console.log(`✅ Successfully generated: ${fileName}.pptx`);
}

main().catch(err => {
  console.error("❌ Error:", err);
  process.exit(1);
});
