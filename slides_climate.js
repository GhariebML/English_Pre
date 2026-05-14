"use strict";
const { FiGlobe, FiCpu, FiActivity, FiCloudLightning, FiDroplet, FiSun, FiAlertTriangle, FiTrendingUp, FiDatabase, FiTarget, FiUsers, FiShield, FiArrowRight, FiCheckCircle } = require("react-icons/fi");
const { iconToBase64Png, COLORS, FONT, addSlideBackground, addSectionTitle, addPremiumCard } = require("./helpers_climate");

async function buildClimateSlides(pres) {
  // Cache base64 icons
  const iconGlobe = await iconToBase64Png(FiGlobe, COLORS.accent, 150);
  const iconCpu = await iconToBase64Png(FiCpu, COLORS.primaryLight, 100);
  const iconActivity = await iconToBase64Png(FiActivity, COLORS.danger, 100);
  const iconCloud = await iconToBase64Png(FiCloudLightning, COLORS.primaryLight, 100);
  const iconDroplet = await iconToBase64Png(FiDroplet, COLORS.primary, 100);
  const iconSun = await iconToBase64Png(FiSun, COLORS.warning, 100);
  const iconAlert = await iconToBase64Png(FiAlertTriangle, COLORS.warning, 100);
  const iconTrending = await iconToBase64Png(FiTrendingUp, COLORS.accent, 100);
  const iconDatabase = await iconToBase64Png(FiDatabase, COLORS.textMuted, 100);
  const iconUsers = await iconToBase64Png(FiUsers, COLORS.text, 100);
  const iconArrow = await iconToBase64Png(FiArrowRight, COLORS.primary, 100);
  const iconCheck = await iconToBase64Png(FiCheckCircle, COLORS.accent, 100);

  // --- Slide 1: Title Slide ---
  let slide = pres.addSlide();
  addSlideBackground(slide, pres);
  
  // Background abstract icons
  slide.addImage({ data: iconGlobe, x: 7.0, y: 1.0, w: 2.5, h: 2.5, transparency: 85 });
  
  // Main Title Area
  slide.addText("PREDICTING CLIMATE CHANGE\n& EXTREME WEATHER EFFECTS", {
    x: 0.8, y: 1.4, w: 8, h: 1.5,
    fontSize: 42, bold: true, color: COLORS.text, fontFace: FONT, margin: 0,
    lineSpacing: 50
  });
  
  slide.addText("WITH MACHINE LEARNING", {
    x: 0.8, y: 2.9, w: 8, h: 0.5,
    fontSize: 32, bold: true, color: COLORS.primary, fontFace: FONT, margin: 0
  });

  slide.addText("Using AI to Understand, Predict, and Reduce Climate Risks", {
    x: 0.8, y: 3.5, w: 8, h: 0.4,
    fontSize: 20, color: COLORS.textMuted, fontFace: FONT, margin: 0
  });

  // Clean Team Details Card
  addPremiumCard(slide, 0.8, 4.3, 4.0, 0.8);
  slide.addText("Data Dynamics Team  |  Advanced Data Science", {
    x: 1.0, y: 4.45, w: 3.6, h: 0.5,
    fontSize: 12, color: COLORS.textMuted, fontFace: FONT, margin: 0, bold: true
  });
  slide.addNotes("Hello everyone, and thank you for being here. Today, our team will be presenting on a critical and timely topic: 'Predicting Climate Change and Extreme Weather Effects with Machine Learning'. We will explore how artificial intelligence is being used to understand, predict, and ultimately help us reduce the devastating risks of climate change.");

  // --- Slide 2: Agenda ---
  slide = pres.addSlide();
  addSlideBackground(slide, pres);
  addSectionTitle(slide, "Presentation Agenda", "What we will cover today");

  const agendaItems = [
    { text: "Intro to ML in Climate Change", icon: iconGlobe },
    { text: "Climate Problem & ML Solution", icon: iconAlert },
    { text: "Impact & Importance of Prediction", icon: iconTrending },
    { text: "Limitations of Using ML", icon: iconActivity },
    { text: "Future Directions & Conclusion", icon: iconCpu },
  ];

  agendaItems.forEach((item, i) => {
    addPremiumCard(slide, 0.5 + i * 1.8, 1.8, 1.65, 2.5);
    slide.addImage({ data: item.icon, x: 0.85 + i * 1.8, y: 2.2, w: 0.9, h: 0.9, transparency: 20 });
    slide.addText(`0${i+1}`, {
      x: 0.6 + i * 1.8, y: 1.9, w: 1.45, h: 0.3,
      fontSize: 12, bold: true, color: COLORS.primary, fontFace: FONT, align: "right"
    });
    slide.addText(item.text, {
      x: 0.6 + i * 1.8, y: 3.2, w: 1.45, h: 0.9,
      fontSize: 16, bold: true, color: COLORS.text, fontFace: FONT, align: "center", lineSpacing: 22
    });
  });
  slide.addNotes("Our presentation is divided into five main sections. I will begin with an introduction. Then, Member 2 will discuss the climate problem and how ML provides solutions. Member 3 will cover the impact, followed by Member 4 on limitations. Finally, Member 5 will conclude.");

  // --- Slide 3: Intro to ML in Climate Change ---
  slide = pres.addSlide();
  addSlideBackground(slide, pres);
  addSectionTitle(slide, "Introduction to Climate Change & ML", "Presented by Member 1");

  // Two wide cards for comparison
  addPremiumCard(slide, 0.5, 1.7, 4.3, 3.2, COLORS.danger);
  slide.addText("Traditional Climate Models", { x: 0.8, y: 1.9, w: 3.7, h: 0.5, fontSize: 22, bold: true, color: COLORS.text, fontFace: FONT });
  slide.addText("• Complex physics-based formulas\n• Highly computationally expensive\n• Slower to process massive global data", {
    x: 0.8, y: 2.5, w: 3.7, h: 2, fontSize: 18, color: COLORS.textMuted, fontFace: FONT, bullet: true, lineSpacing: 35
  });

  addPremiumCard(slide, 5.2, 1.7, 4.3, 3.2, COLORS.primary);
  slide.addText("Machine Learning Models", { x: 5.5, y: 1.9, w: 3.7, h: 0.5, fontSize: 22, bold: true, color: COLORS.text, fontFace: FONT });
  slide.addText("• Analyzes massive datasets to find hidden patterns\n• Extremely fast predictions once trained\n• Enhances early warning and risk analysis", {
    x: 5.5, y: 2.5, w: 3.7, h: 2, fontSize: 18, color: COLORS.textMuted, fontFace: FONT, bullet: true, lineSpacing: 35
  });
  slide.addNotes("Climate change is rapidly increasing global temperatures. While traditional models are very helpful, they are slow. ML processes vast amounts of climate data faster to find complex patterns.");

  // --- Slide 4: Why ML is Useful ---
  slide = pres.addSlide();
  addSlideBackground(slide, pres);
  addSectionTitle(slide, "Why ML is a Game Changer", "Handling the data explosion");

  const uses = [
    { title: "Massive Data Handling", desc: "Processes data from satellites & sensors", icon: iconDatabase, x: 0.5, y: 1.7 },
    { title: "Pattern Detection", desc: "Finds hidden trends in temperature", icon: iconActivity, x: 5.2, y: 1.7 },
    { title: "Improved Forecasting", desc: "Accurately predicts floods & droughts", icon: iconCloud, x: 0.5, y: 3.4 },
    { title: "Decision Support", desc: "Faster, data-driven government policies", icon: iconUsers, x: 5.2, y: 3.4 }
  ];

  uses.forEach(u => {
    addPremiumCard(slide, u.x, u.y, 4.3, 1.5);
    slide.addImage({ data: u.icon, x: u.x + 0.3, y: u.y + 0.3, w: 0.8, h: 0.8, transparency: 10 });
    slide.addText(u.title, { x: u.x + 1.3, y: u.y + 0.2, w: 2.8, h: 0.5, fontSize: 18, bold: true, color: COLORS.text, fontFace: FONT });
    slide.addText(u.desc, { x: u.x + 1.3, y: u.y + 0.7, w: 2.8, h: 0.6, fontSize: 14, color: COLORS.textMuted, fontFace: FONT });
  });
  slide.addNotes("ML excels at handling unstructured data from satellites. It detects patterns humans miss, improving our ability to forecast extreme events and act quickly.");

  // --- Slide 5: The Climate Problem ---
  slide = pres.addSlide();
  addSlideBackground(slide, pres);
  addSectionTitle(slide, "The Global Climate Crisis", "Presented by Member 2");

  addPremiumCard(slide, 0.5, 1.7, 9.0, 3.4, COLORS.danger);
  slide.addText("🌡️  Rising global temperatures\n🌪️  More frequent extreme weather events\n🌊  Accelerating sea level rise\n🏜️  Severe droughts and water scarcity\n🌧️  Devastating floods and storms\n📉  Negative impacts on agriculture and health", {
    x: 0.9, y: 1.9, w: 8.2, h: 3.0,
    fontSize: 20, color: COLORS.text, fontFace: FONT, lineSpacing: 40
  });
  slide.addImage({ data: iconAlert, x: 7.5, y: 2.1, w: 1.5, h: 1.5, transparency: 50 });
  slide.addNotes("To understand the solution, we must look at the problem. Rising temperatures cause sea level rise, droughts, and storms. These impact our agriculture, health, and economy.");

  // --- Slide 6: How ML Can Help ---
  slide = pres.addSlide();
  addSlideBackground(slide, pres);
  addSectionTitle(slide, "The Machine Learning Solution Workflow", "From data to early warnings");

  // Workflow pipeline horizontally
  const pipeline = [
    { t: "1. Collect Data" },
    { t: "2. Clean Data" },
    { t: "3. Train Model" },
    { t: "4. Predict" },
    { t: "5. Warn" }
  ];

  pipeline.forEach((p, i) => {
    addPremiumCard(slide, 0.5 + i * 1.8, 1.7, 1.6, 1.0, COLORS.primaryLight);
    slide.addText(p.t, { x: 0.5 + i * 1.8, y: 1.9, w: 1.6, h: 0.6, fontSize: 14, bold: true, color: COLORS.text, fontFace: FONT, align: "center" });
    if (i < 4) {
      slide.addImage({ data: iconArrow, x: 2.15 + i * 1.8, y: 2.05, w: 0.3, h: 0.3 });
    }
  });

  addPremiumCard(slide, 0.5, 3.0, 9.0, 2.1);
  slide.addText("Key AI Models Used:", { x: 0.8, y: 3.2, w: 8.4, h: 0.4, fontSize: 18, bold: true, color: COLORS.primaryLight, fontFace: FONT });
  slide.addText("• Regression: Temperature Prediction\n• Random Forest / XGBoost: Weather Classification\n• Neural Networks (LSTM): Time-series forecasting\n• CNNs: Satellite image analysis", {
    x: 0.8, y: 3.6, w: 8.4, h: 1.3, fontSize: 16, color: COLORS.textMuted, fontFace: FONT, bullet: true, lineSpacing: 25
  });
  slide.addNotes("The process starts with collecting massive data. We train models like CNNs for satellite images, and LSTMs for weather forecasting. Once trained, they predict patterns to issue early warnings.");

  // --- Slide 7: Real-World Examples ---
  slide = pres.addSlide();
  addSlideBackground(slide, pres);
  addSectionTitle(slide, "ML in Action: Real-World Applications", "Active tools saving lives");

  const examples = [
    { t: "Floods", d: "River-level & rain data", i: iconDroplet, c: COLORS.primary, x: 0.5, y: 1.7 },
    { t: "Heatwaves", d: "Temp & humidity trends", i: iconSun, c: COLORS.warning, x: 3.5, y: 1.7 },
    { t: "Hurricanes", d: "Satellite storm tracking", i: iconCloud, c: COLORS.textMuted, x: 6.5, y: 1.7 },
    { t: "Droughts", d: "Crop & soil risk analysis", i: iconGlobe, c: COLORS.accent, x: 2.0, y: 3.4 },
    { t: "Wildfires", d: "Vegetation mapping", i: iconActivity, c: COLORS.danger, x: 5.0, y: 3.4 }
  ];

  examples.forEach(e => {
    addPremiumCard(slide, e.x, e.y, 2.8, 1.4, e.c);
    slide.addImage({ data: e.i, x: e.x + 0.15, y: e.y + 0.3, w: 0.8, h: 0.8, transparency: 10 });
    slide.addText(e.t, { x: e.x + 1.0, y: e.y + 0.2, w: 1.7, h: 0.4, fontSize: 18, bold: true, color: COLORS.text, fontFace: FONT });
    slide.addText(e.d, { x: e.x + 1.0, y: e.y + 0.6, w: 1.6, h: 0.6, fontSize: 12, color: COLORS.textMuted, fontFace: FONT });
  });
  slide.addNotes("AI predicts floods using river data, forecasts heatwaves, tracks hurricanes from space, and maps drought or wildfire risks. These are real tools today.");

  // --- Slide 8: Importance of Prediction ---
  slide = pres.addSlide();
  addSlideBackground(slide, pres);
  addSectionTitle(slide, "Why Climate Prediction Matters", "Presented by Member 3");

  addPremiumCard(slide, 0.5, 1.7, 9.0, 1.2, COLORS.primary);
  slide.addText("Prediction   ➡️   Early Action   ➡️   Risk Reduction   ➡️   Safer Communities", {
    x: 0.5, y: 2.0, w: 9.0, h: 0.6, fontSize: 20, bold: true, color: COLORS.primaryLight, fontFace: FONT, align: "center", charSpacing: 1
  });

  addPremiumCard(slide, 0.5, 3.2, 9.0, 1.8);
  slide.addText("• Saves lives through early warning systems\n• Helps governments prepare emergency response plans\n• Protects agriculture, food security, and urban infrastructure", {
    x: 0.8, y: 3.4, w: 8.4, h: 1.4, fontSize: 18, color: COLORS.textMuted, fontFace: FONT, bullet: true, lineSpacing: 35
  });
  slide.addNotes("Accurate prediction saves lives. With early warnings, governments can evacuate people. It protects food security and reduces massive economic losses.");

  // --- Slide 9: Positive Impact ---
  slide = pres.addSlide();
  addSlideBackground(slide, pres);
  addSectionTitle(slide, "The ML Advantage", "Moving from reactive to proactive");

  addPremiumCard(slide, 0.5, 1.7, 4.3, 3.4, COLORS.danger);
  slide.addText("Without ML (Reactive)", { x: 0.8, y: 2.0, w: 3.7, h: 0.5, fontSize: 20, bold: true, color: COLORS.danger, fontFace: FONT, align: "center" });
  slide.addText("• Slow manual data analysis\n• Delayed emergency responses\n• High economic losses\n• Highly vulnerable to sudden events", {
    x: 0.8, y: 2.7, w: 3.7, h: 2.2, fontSize: 16, color: COLORS.textMuted, fontFace: FONT, bullet: true, lineSpacing: 40
  });

  addPremiumCard(slide, 5.2, 1.7, 4.3, 3.4, COLORS.accent);
  slide.addText("With ML (Proactive)", { x: 5.5, y: 2.0, w: 3.7, h: 0.5, fontSize: 20, bold: true, color: COLORS.accent, fontFace: FONT, align: "center" });
  slide.addText("• Faster, highly accurate forecasting\n• Intelligent resource optimization\n• Prepared & resilient communities\n• Data-driven climate policies", {
    x: 5.5, y: 2.7, w: 3.7, h: 2.2, fontSize: 16, color: COLORS.textMuted, fontFace: FONT, bullet: true, lineSpacing: 40
  });
  slide.addNotes("With ML, we move from being reactive to proactive. Forecasting becomes faster, allowing intelligent resource distribution and giving policymakers hard data.");

  // --- Slide 10: Limitations ---
  slide = pres.addSlide();
  addSlideBackground(slide, pres);
  addSectionTitle(slide, "Limitations of Using Machine Learning", "Presented by Member 4");

  addPremiumCard(slide, 0.5, 1.7, 9.0, 3.4, COLORS.warning);
  slide.addText("⚠️  Data Quality: Missing, noisy, or biased historical data\n⚠️  Complexity: Climate systems are highly chaotic and non-linear\n⚠️  Data Hunger: Accurate models require massive datasets\n⚠️  Black Box: Deep learning is hard to interpret transparently\n⚠️  Future Uncertainty: Past data might fail as the global climate shifts\n⚠️  Inequality: Not easily accessible to developing nations", {
    x: 0.9, y: 1.9, w: 8.2, h: 3.0, fontSize: 16, color: COLORS.text, fontFace: FONT, lineSpacing: 35
  });
  slide.addNotes("ML has limits. Bad data equals bad predictions. Climate systems are chaotic, deep learning is a 'black box', and past data may fail as the climate shifts. Also, developing nations often lack access to these AI tools.");

  // --- Slide 11: Future Directions ---
  slide = pres.addSlide();
  addSlideBackground(slide, pres);
  addSectionTitle(slide, "Future Directions", "Presented by Member 5");

  addPremiumCard(slide, 0.5, 1.7, 9.0, 3.4, COLORS.primaryLight);
  slide.addText("• Combining ML natively with traditional physical climate models\n• Explainable AI (XAI) to build public trust in algorithms\n• Expanding IoT global sensor networks for real-time monitoring\n• Democratizing AI tools to protect developing nations\n• Localizing ML models for precise community-level adaptation", {
    x: 0.8, y: 1.9, w: 8.4, h: 3.0, fontSize: 18, color: COLORS.textMuted, fontFace: FONT, bullet: true, lineSpacing: 38
  });
  slide.addImage({ data: iconGlobe, x: 7.5, y: 3.0, w: 1.5, h: 1.5, transparency: 70 });
  slide.addNotes("Looking ahead, combining ML with physical models offers the best results. Explainable AI will build trust, and democratizing these tools ensures every country can defend against extreme weather.");

  // --- Slide 12: Conclusion ---
  slide = pres.addSlide();
  addSlideBackground(slide, pres);
  
  slide.addImage({ data: iconGlobe, x: 4.25, y: 0.8, w: 1.5, h: 1.5, transparency: 20 });
  
  slide.addText("Conclusion", {
    x: 0.5, y: 2.3, w: 9.0, h: 0.6, fontSize: 32, bold: true, color: COLORS.text, fontFace: FONT, align: "center"
  });

  slide.addText("Machine Learning provides an unprecedented tool to predict risks and save lives. By overcoming current limitations, we can build a safer, more resilient world.", {
    x: 1.0, y: 3.0, w: 8.0, h: 0.8, fontSize: 18, color: COLORS.textMuted, fontFace: FONT, align: "center", lineSpacing: 25
  });

  addPremiumCard(slide, 3.5, 4.2, 3.0, 0.9);
  slide.addText("Thank You.\nAny Questions?", {
    x: 3.5, y: 4.35, w: 3.0, h: 0.6, fontSize: 18, bold: true, color: COLORS.primaryLight, fontFace: FONT, align: "center"
  });
  slide.addNotes("To conclude, climate change is a massive challenge, but AI provides hope. It helps predict risks and saves lives. Thank you all for your attention. We are open to questions.");
}

module.exports = { buildClimateSlides };
