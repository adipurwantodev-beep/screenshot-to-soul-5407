export type QuizQuestion = {
  id: string;
  chapterId: string;
  prompt: string;
  choices: [string, string, string, string];
  answer: number;
  explanation: string;
};

export type Chapter = {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  introduction: string;
  sections: { heading: string; body: string }[];
  keyConcepts: string[];
  example: string;
  takeaway: string;
};

export const chapters: Chapter[] = [
  {
    id: "introduction",
    title: "Introduction to biogas",
    summary: "Meet biogas, the renewable gas made when microbes digest organic matter without oxygen.",
    minutes: 5,
    introduction: "Biogas is a mixture of gases made when microorganisms break down organic material in an oxygen-free environment. It connects waste management with renewable energy.",
    sections: [
      { heading: "A gas made by living things", body: "The process is called anaerobic digestion. Tiny organisms transform part of the energy stored in food scraps, manure, and plant matter into a gas that is usually rich in methane and carbon dioxide." },
      { heading: "Not the same as natural gas", body: "Natural gas is a fossil fuel extracted from underground deposits. Biogas is produced from recently living material. Raw biogas is also different from biomethane, which has been upgraded to remove most carbon dioxide and other impurities." },
      { heading: "Useful in several ways", body: "Depending on its quality and the equipment designed for it, biogas can be used for heat or converted to electricity. Capturing it can also help manage organic waste. Its benefits depend on the whole system, not gas volume alone." },
    ],
    keyConcepts: ["Made without oxygen", "Contains methane and carbon dioxide", "Renewable when produced sustainably"],
    example: "A farm can send manure to a sealed digester, collect the gas produced, and manage the remaining digestate as a separate nutrient-rich material.",
    takeaway: "Biogas is a product of biological digestion, not a guaranteed fuel yield or a substitute for safe system design.",
  },
  {
    id: "biomass",
    title: "Organic waste and biomass",
    summary: "Explore the materials that can feed a digester and why their properties matter.",
    minutes: 6,
    introduction: "Biomass is material from recently living plants or animals. Some biomass is discarded as waste; some may have other valuable uses, so its source and destination matter.",
    sections: [
      { heading: "Common feedstocks", body: "Animal manure, food scraps, vegetable waste, and some agricultural residues can be biodegradable feedstocks. Their moisture, fiber, fats, and other organic compounds differ widely." },
      { heading: "Biodegradability varies", body: "Microbes can digest some compounds more readily than others. Tough plant fibers may break down slowly, while some food wastes can be more readily available to microbes. The exact result depends on the material and process." },
      { heading: "Quantity is only one clue", body: "Two containers with the same mass can have very different water content and organic matter. Feedstock analysis and operating context are needed for reliable planning; simple calculator values are educational illustrations only." },
    ],
    keyConcepts: ["Biomass comes from living material", "Moisture and composition vary", "Mass alone does not predict gas production"],
    example: "Ten kilograms of wet vegetable trimmings and ten kilograms of dry crop residue are not equivalent inputs, even though the scales show the same mass.",
    takeaway: "Always consider what the feedstock contains, how it breaks down, and whether it has another beneficial use.",
  },
  {
    id: "digestion",
    title: "Anaerobic digestion",
    summary: "Follow the four cooperating biological stages that turn organic matter into biogas.",
    minutes: 7,
    introduction: "Anaerobic digestion is a sequence of microbial transformations. Different groups of organisms cooperate, and the products of one stage become the inputs for another.",
    sections: [
      { heading: "1 · Hydrolysis", body: "Complex materials such as carbohydrates, proteins, and fats are broken into smaller soluble molecules. This can be a limiting step for some fibrous feedstocks." },
      { heading: "2 · Acidogenesis and 3 · Acetogenesis", body: "Other microbes turn those smaller molecules into organic acids, alcohols, hydrogen, and carbon dioxide. Further conversions create acetate and simpler compounds that methane-producing organisms can use." },
      { heading: "4 · Methanogenesis", body: "Methanogens produce methane from acetate or from hydrogen and carbon dioxide. They are sensitive to changes in their environment, so a stable biological community matters." },
    ],
    keyConcepts: ["Hydrolysis", "Acidogenesis", "Acetogenesis", "Methanogenesis"],
    example: "The stages are not four separate household tasks: they are connected microbial processes happening within a managed digestion system.",
    takeaway: "Digestion is a biological chain; disrupting one part can affect the process as a whole.",
  },
  {
    id: "microorganisms",
    title: "Microorganisms",
    summary: "Understand the communities of bacteria and methanogens that make digestion possible.",
    minutes: 5,
    introduction: "Anaerobic digestion depends on communities of microorganisms, not a single magic organism. Their cooperation changes organic material into simpler compounds and gases.",
    sections: [
      { heading: "A cooperating community", body: "Different bacteria carry out different conversions. The community shares intermediate products, so the balance between microbial groups influences how steadily digestion proceeds." },
      { heading: "Methanogens have a special role", body: "Methanogens are microorganisms that produce methane. They are distinct from ordinary methane-producing chemical equipment and can be sensitive to temperature shifts, pH changes, toxins, and sudden changes in available material." },
      { heading: "Stability takes time", body: "A microbial community adapts to its environment over time. Sudden changes can upset the balance, which is why operating decisions should follow qualified guidance for the specific system." },
    ],
    keyConcepts: ["Microbes work as a community", "Methanogens produce methane", "Biology is sensitive to change"],
    example: "When one group of microbes produces an intermediate faster than another group can use it, the balance of the process may shift.",
    takeaway: "Healthy digestion depends on a coordinated microbial community and a suitable, stable environment.",
  },
  {
    id: "composition",
    title: "Biogas composition",
    summary: "Learn what raw biogas can contain and why its composition is never fixed.",
    minutes: 5,
    introduction: "Raw biogas is a mixture, not a pure gas. Methane and carbon dioxide are usually its main components, with water vapor and smaller amounts of other gases.",
    sections: [
      { heading: "Methane and carbon dioxide", body: "Methane is the combustible component associated with useful energy. Carbon dioxide does not burn and reduces the energy per unit volume of raw biogas." },
      { heading: "Trace components matter", body: "Hydrogen sulfide is toxic and can be corrosive in some conditions. Water vapor and other trace gases also affect treatment, materials, and the suitability of gas for an intended use." },
      { heading: "Illustrations are not measurements", body: "The chart below is a teaching example only. Actual composition varies with feedstock, biology, operation, and measurement method. Only appropriate testing can characterize a specific gas stream." },
    ],
    keyConcepts: ["Methane", "Carbon dioxide", "Hydrogen sulfide", "Water vapor"],
    example: "Two digesters using different feedstocks can produce gas mixtures with different methane fractions and trace components.",
    takeaway: "Never assume gas composition from a generic chart; actual gas must be assessed appropriately.",
  },
  {
    id: "energy",
    title: "Energy potential",
    summary: "See how methane relates to useful energy without treating an estimate as a promise.",
    minutes: 6,
    introduction: "Methane can release usable energy when used in equipment designed for the fuel. The amount of useful heat or electricity depends on more than the volume of gas estimated by a simple calculator.",
    sections: [
      { heading: "From chemical energy to service", body: "A burner, engine, or other device converts chemical energy into a useful output. Every conversion has losses, and different devices produce different useful outputs." },
      { heading: "Quantity is not performance", body: "Actual output depends on methane content, gas conditioning, equipment efficiency, operating conditions, and the quality of the estimate. This app does not size systems or predict guaranteed energy delivery." },
      { heading: "Compare concepts, not promises", body: "Educational comparisons can show why methane fraction matters, but they cannot replace measurements, equipment specifications, or a qualified energy assessment." },
    ],
    keyConcepts: ["Methane carries chemical energy", "Conversion has losses", "Gas volume alone is not useful output"],
    example: "The same volume of two gas mixtures may not provide the same useful energy if their methane content differs.",
    takeaway: "Treat production and energy figures as learning estimates, never as an engineering guarantee.",
  },
  {
    id: "components",
    title: "Digester components",
    summary: "Explore the major parts of a system and the purpose each part serves.",
    minutes: 7,
    introduction: "A biogas system is a connected set of feed handling, digestion, gas management, digestate handling, and monitoring components. The correct design depends on the site and the intended use.",
    sections: [
      { heading: "Material enters and leaves", body: "Feedstock collection and an inlet move material toward the digester. A separate outlet and storage area handle digestate, which may still need appropriate storage and management." },
      { heading: "Gas has a managed path", body: "Gas collection, storage, piping, condensate management, pressure regulation, and utilization equipment must be designed together by qualified people using equipment rated for its intended service." },
      { heading: "Monitoring supports decisions", body: "Monitoring equipment can help qualified operators understand system conditions. It does not replace inspection, appropriate safety systems, training, or professional maintenance." },
    ],
    keyConcepts: ["Feedstock inlet", "Digester chamber", "Gas collection", "Digestate outlet"],
    example: "Condensate management is part of a complete gas path; a blocked or poorly managed line can create hazards and impair operation.",
    takeaway: "Components work as one system; do not improvise gas storage, piping, or pressure equipment.",
  },
  {
    id: "feedstock-production",
    title: "Feedstock and gas production",
    summary: "Connect feedstock characteristics with the difference between theoretical and actual gas.",
    minutes: 6,
    introduction: "Gas production depends on the organic material that microbes can actually convert, along with the conditions and performance of the system.",
    sections: [
      { heading: "Organic matter is not all alike", body: "Moisture, biodegradable organic matter, nutrients, and feedstock variability influence the material available to microbes. A mass measurement does not show all of these properties." },
      { heading: "Potential versus actual", body: "Theoretical yield describes an idealized potential. Actual production is affected by incomplete biodegradation, operating conditions, system design, retention time, and process stability." },
      { heading: "Loading is a system concept", body: "Organic loading relates the amount of organic material supplied to the treatment capacity of a system. No single loading value is suitable for every feedstock and digester." },
    ],
    keyConcepts: ["Biodegradability", "Organic matter", "Theoretical yield", "Actual production"],
    example: "A high theoretical yield does not mean that a particular digester will achieve that yield in practice.",
    takeaway: "Use feedstock yield tables only as an educational starting point, not a performance specification.",
  },
  {
    id: "conditions",
    title: "Environmental conditions",
    summary: "Discover why temperature, pH, moisture, nutrients, and toxins affect microbial stability.",
    minutes: 6,
    introduction: "Microorganisms need a suitable environment. Conditions interact, and an acceptable range depends on the specific feedstock, design, and operating strategy.",
    sections: [
      { heading: "Many factors interact", body: "Temperature, pH, moisture, nutrient balance, and retention time can influence biological activity. A change in one factor can affect several others." },
      { heading: "Process stability matters", body: "Organic loading and feedstock changes can influence how microbes respond. Toxic substances may inhibit parts of the biological community." },
      { heading: "No universal settings", body: "This lesson intentionally avoids prescribing universal operating parameters. Follow qualified guidance, equipment instructions, monitoring protocols, and applicable rules for a real system." },
    ],
    keyConcepts: ["Temperature", "pH", "Moisture", "Retention time", "Toxic substances"],
    example: "A sudden shift in material or environmental conditions can matter even if an individual reading looks familiar.",
    takeaway: "Operating conditions are system-specific; do not copy generic numbers into real equipment.",
  },
  {
    id: "digestate",
    title: "Digestate and nutrient recovery",
    summary: "Learn what remains after digestion and why careful management still matters.",
    minutes: 5,
    introduction: "Digestate is the material remaining after anaerobic digestion. It contains water and residual organic matter, and may retain nutrients from the feedstock.",
    sections: [
      { heading: "A material with potential value", body: "Nutrient recovery can return some nutrients to useful cycles. The composition of digestate depends on the incoming material and the process." },
      { heading: "Not automatically safe", body: "Digestate is not automatically suitable for every crop, site, or application. Contaminants, pathogens, storage, transport, local rules, and agronomic needs must be considered." },
      { heading: "Handling is part of the system", body: "Storage and handling should avoid unwanted releases and protect people and the environment. Appropriate assessment and local guidance matter." },
    ],
    keyConcepts: ["Residual material", "Nutrient recycling", "Storage and handling", "Application suitability"],
    example: "A digestate application decision should consider its composition and the receiving land, not just the fact that it came from a digester.",
    takeaway: "Digestate can support nutrient recovery, but it still requires appropriate assessment and management.",
  },
  {
    id: "system-types",
    title: "Small-scale system concepts",
    summary: "Compare common digester concepts without hazardous construction instructions.",
    minutes: 7,
    introduction: "Different digester concepts serve different contexts. This overview is conceptual and is not a blueprint, equipment specification, or construction guide.",
    sections: [
      { heading: "Fixed dome", body: "A fixed-dome concept uses a stationary enclosure with gas collected in a space associated with the digester. It can have few moving parts, but gas management and structural design require qualified engineering." },
      { heading: "Floating drum and tubular", body: "Floating-drum concepts use a moving gas holder, while tubular systems use a flexible elongated enclosure. Material choices, site conditions, maintenance needs, and safety requirements vary." },
      { heading: "Tank-based", body: "Tank-based systems use a vessel or tank arrangement selected for a particular application. Every type requires professionally considered gas handling, pressure protection, monitoring, and safe access." },
    ],
    keyConcepts: ["Fixed dome", "Floating drum", "Tubular", "Tank-based"],
    example: "A concept that suits one farm may be unsuitable elsewhere because climate, feedstock, operators, local rules, and intended use differ.",
    takeaway: "System comparisons are educational; never use them as instructions to build gas or pressure equipment.",
  },
  {
    id: "safety",
    title: "Biogas safety",
    summary: "Recognize major hazards and learn conservative, professional safety principles.",
    minutes: 8,
    introduction: "Biogas can be combustible and may contain toxic gases. Safety depends on appropriate design, equipment, ventilation, training, inspection, and emergency procedures.",
    sections: [
      { heading: "Invisible hazards", body: "Methane is combustible. Hydrogen sulfide is toxic, and smell is not a reliable way to detect it. Carbon dioxide and oxygen-deficient atmospheres can cause fatal asphyxiation." },
      { heading: "Pressure and confined spaces", body: "Gas pressure, blocked pathways, and improvised storage can be dangerous. Digesters and other confined spaces must never be entered as a casual inspection task." },
      { heading: "Conservative response", body: "Avoid ignition sources, do not enter enclosed spaces, move away from suspected gas accumulation, and contact emergency services or qualified personnel. Use professionally designed equipment and follow its instructions." },
    ],
    keyConcepts: ["Combustible methane", "Toxic hydrogen sulfide", "Asphyxiation risk", "No confined-space entry"],
    example: "If a gas leak is suspected, do not operate electrical switches in the suspected area or enter to investigate; move away and seek qualified help.",
    takeaway: "Safety education is not a substitute for training, emergency services, qualified inspection, or local regulations.",
  },
];

function makeQuestion(
  id: string,
  chapterId: string,
  prompt: string,
  choices: [string, string, string, string],
  answer: number,
  explanation: string,
): QuizQuestion {
  return { id, chapterId, prompt, choices, answer, explanation };
}

export const quizQuestions: QuizQuestion[] = [
  makeQuestion("i1", "introduction", "What is biogas?", ["A fossil fuel mined underground", "A gas mixture made by microbes digesting organic matter without oxygen", "Pure methane from a pipeline", "A liquid fertilizer"], 1, "Anaerobic microbes can produce a gas mixture from organic material."),
  makeQuestion("i2", "introduction", "Which gas is usually associated with biogas’s combustible energy?", ["Oxygen", "Nitrogen", "Methane", "Water vapor"], 2, "Methane is the combustible component commonly associated with biogas energy."),
  makeQuestion("i3", "introduction", "How is biomethane different from raw biogas?", ["It is always made from coal", "It is raw biogas with extra water", "It is upgraded to remove most carbon dioxide and impurities", "It contains no methane"], 2, "Biomethane is upgraded biogas, not simply another name for raw biogas."),
  makeQuestion("i4", "introduction", "Why is biogas described as renewable?", ["It is produced from recently living material", "It is stored in a tank", "It never needs equipment", "It is found only underground"], 0, "Biogas can be produced from recently living organic material."),
  makeQuestion("i5", "introduction", "Which is a responsible statement about biogas use?", ["Any gas mixture is safe to burn", "Gas volume guarantees useful energy", "Use depends on suitable equipment and gas quality", "Biogas is identical to natural gas"], 2, "Use depends on the gas composition and equipment designed for it."),

  makeQuestion("b1", "biomass", "What does biomass mean in this lesson?", ["Any rock underground", "Material from recently living plants or animals", "Only pure methane", "A type of metal"], 1, "Biomass is material from recently living plants or animals."),
  makeQuestion("b2", "biomass", "Which set contains common organic feedstocks?", ["Glass, steel, and sand", "Manure, food scraps, and vegetable waste", "Concrete, salt, and plastic", "Diesel and gasoline"], 1, "Manure, food scraps, and vegetable waste are examples of organic feedstocks."),
  makeQuestion("b3", "biomass", "Why can two equal masses produce different results?", ["They always contain the same moisture", "Their composition and biodegradability can differ", "A scale changes the biology", "Mass alone sets methane content"], 1, "Moisture and biodegradable organic matter vary between materials."),
  makeQuestion("b4", "biomass", "What does biodegradability describe?", ["How easily material can be broken down biologically", "How heavy a container is", "How bright a flame looks", "How large a tank is"], 0, "Biodegradability describes how readily microbes can break down material."),
  makeQuestion("b5", "biomass", "What should be considered before calling a material waste?", ["Whether it has another valuable use", "Its color only", "Its container shape", "Whether it is dry"], 0, "Some biomass may have other beneficial uses, so its source and destination matter."),

  makeQuestion("d1", "digestion", "Which stage starts by breaking complex material into smaller soluble molecules?", ["Methanogenesis", "Hydrolysis", "Combustion", "Condensation"], 1, "Hydrolysis breaks complex material into smaller molecules."),
  makeQuestion("d2", "digestion", "Which stage name follows acidogenesis in the four-stage sequence?", ["Acetogenesis", "Oxidation", "Evaporation", "Filtration"], 0, "The sequence is hydrolysis, acidogenesis, acetogenesis, and methanogenesis."),
  makeQuestion("d3", "digestion", "What do methanogens do?", ["Produce methane", "Remove all water", "Make oxygen", "Collect digestate"], 0, "Methanogens are microorganisms that produce methane."),
  makeQuestion("d4", "digestion", "How are the four stages related?", ["They are unrelated machines", "Each stage’s products can support later microbial conversions", "Only hydrolysis matters", "They occur in a fixed outdoor order"], 1, "The stages are connected, and products of one can become inputs for another."),
  makeQuestion("d5", "digestion", "Why can fibrous feedstocks be slower to digest?", ["They cannot contain organic matter", "Complex fibers may break down slowly", "They contain only methane", "Microbes cannot live without sunlight"], 1, "Some complex fibers are less readily broken down than simpler compounds."),

  makeQuestion("m1", "microorganisms", "Does anaerobic digestion rely on one single organism?", ["Yes, always one species", "No, cooperating microbial communities are involved", "Only plants are involved", "Only animals are involved"], 1, "Different microbial groups cooperate through the digestion stages."),
  makeQuestion("m2", "microorganisms", "Which organisms produce methane?", ["Methanogens", "Mosses", "Molds only", "Algae only"], 0, "Methanogens are microorganisms that produce methane."),
  makeQuestion("m3", "microorganisms", "What can sudden environmental changes do?", ["Always improve digestion", "Upset the microbial balance", "Remove every hazard", "Guarantee more gas"], 1, "Microbial communities can be sensitive to sudden changes."),
  makeQuestion("m4", "microorganisms", "Why do microbial groups cooperate?", ["They share intermediate products", "They all make oxygen", "They work only in sunlight", "They eliminate the need for a digester"], 0, "Different groups use and produce compounds that connect the process."),
  makeQuestion("m5", "microorganisms", "Which statement about stability is best?", ["Any operating change is harmless", "A stable environment supports coordinated microbial activity", "Microbes never respond to toxins", "Stability is unrelated to feedstock"], 1, "A suitable, stable environment supports the cooperating community."),

  makeQuestion("c1", "composition", "What are the usual main components of raw biogas?", ["Methane and carbon dioxide", "Oxygen and helium", "Pure hydrogen", "Nitrogen and gasoline vapor"], 0, "Methane and carbon dioxide are usually the main components."),
  makeQuestion("c2", "composition", "Which biogas component is toxic?", ["Hydrogen sulfide", "Water vapor", "Methane only", "All trace gases are harmless"], 0, "Hydrogen sulfide is toxic; treat it as a serious hazard."),
  makeQuestion("c3", "composition", "Why does actual gas composition vary?", ["Feedstock and operating conditions vary", "All digesters make identical gas", "The calendar changes the chemistry", "Gas composition is fixed by volume"], 0, "Feedstock and process conditions affect the gas mixture."),
  makeQuestion("c4", "composition", "What does carbon dioxide do to raw biogas’s energy per volume?", ["It increases it without limit", "It is non-combustible and dilutes the methane fraction", "It turns the gas into pure methane", "It removes every hazard"], 1, "Carbon dioxide does not burn and lowers energy per volume of raw gas."),
  makeQuestion("c5", "composition", "How should the illustrative chart in this app be used?", ["As a gas test certificate", "As a teaching example, not a measurement", "As a universal composition guarantee", "As a safety inspection"], 1, "Only appropriate measurement can characterize a particular gas stream."),

  makeQuestion("e1", "energy", "Where is the useful chemical energy in biogas primarily associated?", ["Methane", "Water vapor", "Carbon dioxide", "Oxygen"], 0, "Methane is the combustible component associated with usable energy."),
  makeQuestion("e2", "energy", "Why does estimated gas volume not guarantee useful energy?", ["Gas composition and conversion equipment matter", "Volume is always irrelevant", "Energy needs no equipment", "All gases have identical energy"], 0, "Methane content, gas conditioning, and conversion equipment affect output."),
  makeQuestion("e3", "energy", "What happens during energy conversion?", ["There can be losses", "There are never losses", "Gas becomes water only", "Efficiency cannot vary"], 0, "Every conversion has losses, and devices differ in performance."),
  makeQuestion("e4", "energy", "What is a simple calculator’s energy output?", ["An engineering guarantee", "An educational concept, not a performance promise", "A safety certification", "A measured gas analysis"], 1, "A learning estimate cannot replace measurement or engineering assessment."),
  makeQuestion("e5", "energy", "What can change the useful energy from the same gas volume?", ["Methane fraction and equipment efficiency", "The color of the digester", "The name of the feedstock", "Nothing can change it"], 0, "Gas composition and device efficiency influence useful output."),

  makeQuestion("p1", "components", "What is the digester chamber’s main role?", ["Provide a place for anaerobic digestion", "Measure a person’s weight", "Supply oxygen to methane", "Store only fresh vegetables"], 0, "The chamber is where the biological digestion process takes place."),
  makeQuestion("p2", "components", "Which material leaves through the digestate outlet?", ["The remaining digested material", "Pure oxygen", "Natural gas", "Electricity"], 0, "Digestate is the material remaining after digestion."),
  makeQuestion("p3", "components", "Why is condensate management part of a gas system?", ["Poorly managed condensate can impair operation or create hazards", "It makes all gas non-toxic", "It guarantees pressure safety", "It replaces inspection"], 0, "Condensate management is one consideration in a complete gas path."),
  makeQuestion("p4", "components", "How should piping and pressure equipment be selected?", ["Improvised from any available material", "Professionally designed and appropriately rated", "Without considering gas composition", "By copying a picture"], 1, "Gas paths and pressure equipment need qualified design and suitable ratings."),
  makeQuestion("p5", "components", "What does monitoring equipment replace?", ["Nothing; it supports but does not replace inspection and training", "All safety procedures", "Qualified operators", "Applicable regulations"], 0, "Monitoring does not replace professional inspection, training, or safe design."),

  makeQuestion("f1", "feedstock-production", "What does organic loading relate?", ["Organic material supplied to a system’s treatment capacity", "The color of a gas holder", "A pipe’s paint", "The weight of a user"], 0, "Organic loading relates the material supplied to system capacity."),
  makeQuestion("f2", "feedstock-production", "What is theoretical yield?", ["An idealized potential", "A guaranteed real output", "A safety limit", "An equipment manual"], 0, "Theoretical yield describes an idealized potential, not actual performance."),
  makeQuestion("f3", "feedstock-production", "Which factor can affect actual production?", ["Biodegradability and operating conditions", "Only the date on a calendar", "Only tank color", "Only a calculator’s display"], 0, "Actual production depends on feedstock, conditions, design, and process performance."),
  makeQuestion("f4", "feedstock-production", "What can moisture content tell us?", ["It is one feedstock property, but not the whole composition", "It alone guarantees gas yield", "It measures methane directly", "It certifies safe use"], 0, "Moisture is one of several characteristics that influence feedstock behavior."),
  makeQuestion("f5", "feedstock-production", "How should bundled yield assumptions be presented?", ["As illustrative educational estimates", "As validated engineering values", "As guaranteed outcomes", "As safety ratings"], 0, "Bundled values in this calculator are illustrative, not validated performance values."),

  makeQuestion("env1", "conditions", "Which is an environmental factor that can affect microbial digestion?", ["Temperature", "Screen brightness", "Logo shape", "Keyboard layout"], 0, "Temperature is one of several conditions that influence microbial activity."),
  makeQuestion("env2", "conditions", "Is there one universal operating setting for every digester?", ["Yes, for all feedstocks", "No; conditions depend on the system and operating strategy", "Only if gas is stored", "Yes, if the calculator says so"], 1, "Operating parameters should be specific to the system and qualified guidance."),
  makeQuestion("env3", "conditions", "What can toxic substances do to digestion?", ["Inhibit parts of the microbial community", "Always increase methane", "Remove carbon dioxide", "Make all systems identical"], 0, "Some substances can inhibit biological activity."),
  makeQuestion("env4", "conditions", "Why should conditions be considered together?", ["They interact and changes can affect several factors", "Only one factor ever matters", "They never change", "They determine the app theme"], 0, "Environmental factors interact and can influence process stability."),
  makeQuestion("env5", "conditions", "Where should a real operator get specific settings?", ["Qualified system guidance and equipment instructions", "A universal online number", "A generic calculator result", "A random guess"], 0, "Real operation needs system-specific professional guidance and instructions."),

  makeQuestion("dg1", "digestate", "What is digestate?", ["Material remaining after anaerobic digestion", "A gas flame", "Pure water", "A pressure valve"], 0, "Digestate is the material remaining after the digestion process."),
  makeQuestion("dg2", "digestate", "Why can digestate have potential value?", ["It may contain nutrients that can be recovered", "It is always pure", "It contains no water", "It is identical for all feedstocks"], 0, "Digestate can retain nutrients that may be useful when appropriately managed."),
  makeQuestion("dg3", "digestate", "Is digestate automatically safe for every use?", ["Yes, always", "No, composition and site requirements must be considered", "Only when it is warm", "Only if it came from food waste"], 1, "Digestate needs assessment and appropriate handling for its intended use."),
  makeQuestion("dg4", "digestate", "What should an application decision consider?", ["Composition, receiving site, and local rules", "Color only", "The tank shape only", "A generic app estimate only"], 0, "Use depends on composition, site needs, and applicable requirements."),
  makeQuestion("dg5", "digestate", "Which is a responsible digestate practice?", ["Appropriate storage and handling", "Assume it is sterile", "Release it anywhere", "Skip assessment"], 0, "Storage and handling should protect people and the environment."),

  makeQuestion("sys1", "system-types", "What is this lesson’s system-type overview?", ["A conceptual comparison", "A construction blueprint", "A pressure vessel plan", "A gas-pipe sizing guide"], 0, "The overview is educational and intentionally not a construction guide."),
  makeQuestion("sys2", "system-types", "Which is one system concept in the lesson?", ["Fixed dome", "Open flame trench", "Improvised bottle", "Unrated pressure tank"], 0, "Fixed dome is one of the conceptual system types discussed."),
  makeQuestion("sys3", "system-types", "What can make one system unsuitable for another site?", ["Climate, feedstock, operators, and local requirements", "Only the app color", "The chapter number", "Nothing ever differs"], 0, "Site conditions, operators, intended use, and local requirements vary."),
  makeQuestion("sys4", "system-types", "Should a user copy a conceptual drawing to build gas equipment?", ["Yes, it is a blueprint", "No; qualified design and appropriate equipment are required", "Only for high pressure", "Only if it looks simple"], 1, "The diagrams are conceptual; gas and pressure equipment need qualified design."),
  makeQuestion("sys5", "system-types", "What is a safe description of a system comparison?", ["It explains concepts, not construction details", "It certifies an installation", "It guarantees gas yield", "It replaces inspection"], 0, "Conceptual comparison is not certification or a build instruction."),

  makeQuestion("s1", "safety", "What is a major hazard associated with methane?", ["Combustibility", "It is always visible", "It neutralizes other gases", "It cannot ignite"], 0, "Methane is combustible and must be treated with appropriate care."),
  makeQuestion("s2", "safety", "Which gas is toxic and may be present in biogas?", ["Hydrogen sulfide", "Water vapor", "Oxygen", "Helium"], 0, "Hydrogen sulfide is toxic."),
  makeQuestion("s3", "safety", "Is smell a reliable way to detect hydrogen sulfide?", ["Yes, always", "No, smell is not reliable", "Only outdoors", "Only when a fan is on"], 1, "Do not rely on smell to detect hydrogen sulfide."),
  makeQuestion("s4", "safety", "What is the safest response to a suspected gas leak?", ["Enter an enclosed space to investigate", "Avoid ignition sources, move away, and contact qualified help", "Operate nearby switches", "Try an open flame"], 1, "Avoid ignition sources and enclosed spaces; move away and contact help."),
  makeQuestion("s5", "safety", "Should anyone casually enter a digester?", ["Yes, if it looks empty", "No; it can be a dangerous confined space", "Only to check an odor", "Only with a phone"], 1, "Never enter digesters or confined spaces as an informal check."),
];

export const safetyQuiz: QuizQuestion[] = [
  makeQuestion("safe1", "safety", "Which statement about methane is correct?", ["It is combustible", "It is a reliable warning odor", "It cannot form a hazardous mixture", "It removes oxygen"], 0, "Methane is combustible and can create fire or explosion hazards."),
  makeQuestion("safe2", "safety", "What is the main concern with hydrogen sulfide?", ["It is toxic", "It is always visible", "It makes gas safe", "It is a harmless nutrient"], 0, "Hydrogen sulfide is toxic and may not be safely detected by smell."),
  makeQuestion("safe3", "safety", "Can smell be relied on to detect hydrogen sulfide?", ["Yes, smell always works", "No, smell is not reliable", "Only in a confined space", "Only at night"], 1, "Smell is not a reliable detection method for hydrogen sulfide."),
  makeQuestion("safe4", "safety", "What can carbon dioxide do at high concentrations?", ["Displace oxygen and cause asphyxiation", "Make an area safe", "Turn into oxygen", "Remove all pressure"], 0, "Carbon dioxide can create an asphyxiation hazard by displacing oxygen."),
  makeQuestion("safe5", "safety", "What should you do if a gas leak is suspected?", ["Move away and contact emergency services or qualified people", "Use an open flame to locate it", "Enter a nearby enclosed space", "Switch lights on in the suspected area"], 0, "Move to a safe location and contact emergency services or qualified personnel."),
  makeQuestion("safe6", "safety", "What should be avoided in a suspected gas area?", ["Flames, smoking, and electrical switches", "Moving away", "Calling for help from a safe place", "Following emergency procedures"], 0, "Avoid ignition sources and switches in the suspected gas area."),
  makeQuestion("safe7", "safety", "Should someone enter a digester to investigate a suspected issue?", ["No, never enter a confined space to investigate", "Yes, without equipment", "Only if an odor is present", "Only if the gas line is quiet"], 0, "Never enter digesters or confined spaces as an informal investigation."),
  makeQuestion("safe8", "safety", "What is a safe approach to pressure equipment?", ["Use professionally designed, appropriately rated equipment", "Improvise storage from household items", "Ignore pressure limits", "Block gas pathways"], 0, "Pressure equipment and protection must be professionally designed."),
  makeQuestion("safe9", "safety", "Why can a blocked gas pathway be dangerous?", ["Pressure behavior can become unsafe", "It guarantees safe storage", "It removes methane", "It sterilizes digestate"], 0, "A blocked pathway can contribute to hazardous pressure conditions."),
  makeQuestion("safe10", "safety", "What is a conservative response to possible gas accumulation?", ["Do not enter; move to a safe location and get qualified help", "Investigate by entering", "Use a lighter", "Turn electrical equipment on"], 0, "Do not enter; move away and get qualified help."),
  makeQuestion("safe11", "safety", "Which is a possible warning sign that deserves qualified attention?", ["Damaged or corroded components", "A green leaf", "A full lesson progress bar", "A calculator result"], 0, "Damage or corrosion may warrant qualified inspection; it is not a diagnosis."),
  makeQuestion("safe12", "safety", "What does ventilation do in safety planning?", ["It is one part of professionally designed safety measures", "It guarantees every gas is harmless", "It replaces equipment ratings", "It makes confined-space entry safe"], 0, "Ventilation concepts belong in professionally designed safety planning."),
  makeQuestion("safe13", "safety", "What should a user follow for installed equipment?", ["Equipment manuals and applicable regulations", "A generic illustration", "A guess from a calculator", "An improvised pressure value"], 0, "Follow equipment instructions and applicable requirements."),
  makeQuestion("safe14", "safety", "What does a safety quiz replace?", ["Nothing; it is education, not training or inspection", "Professional inspection", "Emergency services", "Equipment manuals"], 0, "Educational content does not replace training, professional inspection, or emergency response."),
  makeQuestion("safe15", "safety", "Which is the safest rule about suspected leaks?", ["Do not rely on odor; avoid ignition sources and leave the area", "Smell closely to confirm", "Enter a closed room to check", "Test with a flame"], 0, "Odor is not reliable; avoid ignition sources, leave, and seek qualified help."),
];

export type GlossaryTerm = { term: string; definition: string; related: string[] };

export const glossary: GlossaryTerm[] = [
  { term: "Acetogenesis", definition: "A digestion stage in which microbes convert products of earlier stages into acetate and other simple compounds.", related: ["Anaerobic digestion", "Acetate"] },
  { term: "Acetate", definition: "A simple compound that can be used by some methane-producing microorganisms.", related: ["Methanogenesis"] },
  { term: "Acidogenesis", definition: "The stage in which microbes convert soluble products into organic acids and other compounds.", related: ["Hydrolysis", "Acetogenesis"] },
  { term: "Anaerobic", definition: "A condition without oxygen.", related: ["Anaerobic digestion"] },
  { term: "Anaerobic digestion", definition: "A biological process that uses microorganisms to break down organic material without oxygen.", related: ["Biogas", "Methanogenesis"] },
  { term: "Biodegradability", definition: "How readily a material can be broken down by biological activity.", related: ["Feedstock"] },
  { term: "Biogas", definition: "A gas mixture produced when microorganisms digest organic material without oxygen.", related: ["Methane", "Biomethane"] },
  { term: "Biomass", definition: "Material from recently living plants or animals.", related: ["Feedstock"] },
  { term: "Biomethane", definition: "Biogas that has been upgraded to remove most carbon dioxide and other impurities.", related: ["Biogas", "Methane"] },
  { term: "Carbon dioxide", definition: "A non-combustible gas that is commonly present in raw biogas and can displace oxygen at dangerous concentrations.", related: ["Biogas", "Asphyxiation"] },
  { term: "Condensate", definition: "Liquid water that forms when water vapor in a gas stream cools.", related: ["Gas piping"] },
  { term: "Confined space", definition: "An enclosed area that can have dangerous atmosphere or access hazards and is not safe to enter casually.", related: ["Oxygen deficiency", "Safety"] },
  { term: "Digestate", definition: "The material that remains after anaerobic digestion.", related: ["Nutrient recovery", "Feedstock"] },
  { term: "Digester", definition: "A system or chamber in which anaerobic digestion takes place.", related: ["Anaerobic digestion", "Gas holder"] },
  { term: "Energy conversion", definition: "The process of changing chemical energy into useful heat, electricity, or another service, with conversion losses.", related: ["Methane"] },
  { term: "Feed inlet", definition: "A system component through which feedstock is introduced to a digester.", related: ["Feedstock"] },
  { term: "Feedstock", definition: "Organic material supplied for biological treatment in a digester.", related: ["Biomass", "Organic matter"] },
  { term: "Fixed-dome digester", definition: "A conceptual digester type with a stationary enclosure and an associated gas collection space.", related: ["Digester", "System concept"] },
  { term: "Floating-drum digester", definition: "A conceptual system type that uses a moving gas holder; actual designs vary.", related: ["Gas holder", "System concept"] },
  { term: "Gas holder", definition: "A component designed to collect or hold gas as part of a professionally designed system.", related: ["Gas storage", "Pressure"] },
  { term: "Gas composition", definition: "The proportions of different gases in a gas mixture.", related: ["Methane", "Carbon dioxide"] },
  { term: "Gas utilization", definition: "Use of gas in equipment designed and approved for its intended gas quality and service.", related: ["Energy conversion"] },
  { term: "Hydraulic retention time", definition: "A process concept describing the average time liquid material remains in a treatment system.", related: ["Digester", "Process stability"] },
  { term: "Hydrolysis", definition: "The digestion stage in which complex organic materials are broken into smaller soluble molecules.", related: ["Anaerobic digestion", "Acidogenesis"] },
  { term: "Hydrogen sulfide", definition: "A toxic gas that may be present in biogas; smell is not a reliable detection method.", related: ["Biogas", "Toxicity"] },
  { term: "Inlet", definition: "A path or component that brings material into a system.", related: ["Feed inlet", "Feedstock"] },
  { term: "Loading", definition: "The amount of material supplied to a system in relation to its treatment capacity.", related: ["Organic loading"] },
  { term: "Manure", definition: "Animal waste that may be used as an organic feedstock when appropriate.", related: ["Feedstock", "Biomass"] },
  { term: "Methane", definition: "A combustible gas commonly produced by methanogens during anaerobic digestion.", related: ["Biogas", "Methanogenesis"] },
  { term: "Methanogenesis", definition: "The digestion stage in which methanogens produce methane from simpler compounds.", related: ["Methanogens", "Acetogenesis"] },
  { term: "Methanogens", definition: "Microorganisms that produce methane as part of anaerobic digestion.", related: ["Methanogenesis", "Microorganisms"] },
  { term: "Microbial community", definition: "Different microorganisms that interact and cooperate within a biological process.", related: ["Methanogens", "Process stability"] },
  { term: "Mixed feedstock", definition: "A combination of different organic materials supplied for digestion.", related: ["Feedstock", "Co-digestion"] },
  { term: "Moisture content", definition: "The amount of water present in a material.", related: ["Feedstock", "Biodegradability"] },
  { term: "Natural gas", definition: "A fossil gas extracted from underground, distinct from gas produced from recent organic material.", related: ["Biogas", "Biomethane"] },
  { term: "Nutrient recovery", definition: "Returning useful nutrients from residual materials to beneficial cycles when appropriate.", related: ["Digestate"] },
  { term: "Organic loading", definition: "A process concept relating organic material supplied to the treatment capacity of a system.", related: ["Loading", "Digester"] },
  { term: "Organic matter", definition: "Material from living or once-living organisms that may be broken down biologically.", related: ["Biomass", "Feedstock"] },
  { term: "Oxygen deficiency", definition: "An atmosphere with too little oxygen to support safe breathing; it can be fatal.", related: ["Asphyxiation", "Confined space"] },
  { term: "pH", definition: "A measure related to acidity or alkalinity that can influence microbial processes.", related: ["Process stability"] },
  { term: "Pressure regulation", definition: "Professionally designed equipment and controls that manage pressure within system requirements.", related: ["Pressure", "Safety"] },
  { term: "Process stability", definition: "The ability of a biological treatment process to maintain suitable, coordinated activity.", related: ["Microbial community", "Operating conditions"] },
  { term: "Retention time", definition: "The time material remains in a process, considered alongside system design and operating conditions.", related: ["Hydraulic retention time"] },
  { term: "Renewable energy", definition: "Energy from sources that are replenished on human timescales, subject to responsible production and use.", related: ["Biogas", "Biomass"] },
  { term: "Safety inspection", definition: "A qualified review of equipment and conditions using appropriate procedures and expertise.", related: ["Safety", "Gas piping"] },
  { term: "System concept", definition: "A high-level description of how a system type works, not a construction instruction.", related: ["Digester"] },
  { term: "Theoretical yield", definition: "An idealized potential that does not guarantee actual system output.", related: ["Actual production", "Feedstock"] },
  { term: "Tubular digester", definition: "A conceptual system type using an elongated flexible enclosure; design and safety requirements vary.", related: ["Digester", "System concept"] },
  { term: "Volatile solids", definition: "An analytical measure often used to describe the organic fraction of a solid material.", related: ["Organic matter", "Feedstock"] },
  { term: "Water vapor", definition: "Water in gas form; it may condense when a gas stream cools.", related: ["Condensate", "Gas composition"] },
  { term: "Co-digestion", definition: "Digestion of more than one feedstock type together, with suitability depending on system and material.", related: ["Mixed feedstock", "Feedstock"] },
  { term: "Actual production", definition: "Gas production achieved in a particular system, influenced by feedstock, conditions, design, and process performance.", related: ["Theoretical yield", "Biogas"] },
  { term: "Asphyxiation", definition: "A life-threatening condition caused by inadequate oxygen, including from gases that displace oxygen.", related: ["Carbon dioxide", "Oxygen deficiency"] },
  { term: "Gas leak", definition: "Unintended release of gas that requires a conservative response and qualified attention.", related: ["Safety", "Methane"] },
  { term: "Pressure", definition: "Force exerted by gas or liquid; equipment limits and protection must be professionally designed.", related: ["Pressure regulation", "Gas holder"] },
];

export const dailyFacts = [
  "Biogas forms when microbes break down organic matter without oxygen.",
  "Raw biogas is a mixture, not pure methane.",
  "Methanogens are microorganisms that produce methane.",
  "Hydrolysis can turn complex organic matter into smaller soluble molecules.",
  "The four commonly described digestion stages are connected, not isolated machines.",
  "Food scraps and animal manure can have very different moisture and organic content.",
  "A kilogram of one feedstock does not necessarily produce the same gas as a kilogram of another.",
  "Carbon dioxide is a common component of raw biogas and does not burn.",
  "Hydrogen sulfide is toxic, and smell is not a reliable detection method.",
  "Biomethane is upgraded biogas, not simply another name for raw biogas.",
  "Digestate is the material that remains after anaerobic digestion.",
  "Digestate needs appropriate assessment before any intended use.",
  "Actual gas production depends on feedstock, system design, and operating conditions.",
  "Theoretical yield is not a guarantee of real digester output.",
  "Methane content influences the energy associated with a volume of biogas.",
  "Energy conversion equipment has losses and must be suited to its fuel.",
  "Microbial communities can be sensitive to sudden changes.",
  "Temperature and pH are among the conditions that can influence digestion.",
  "Some feedstock fibers can break down more slowly than simpler compounds.",
  "Organic loading relates material supplied to a system's treatment capacity.",
  "Gas composition varies with feedstock and operating conditions.",
  "Water vapor can condense as a gas stream cools.",
  "A digester is part of a system that also manages gas and digestate.",
  "Gas piping and pressure equipment need professional design and suitable ratings.",
  "Methane is combustible and must be handled with appropriate safety controls.",
  "Carbon dioxide can displace oxygen at dangerous concentrations.",
  "Never enter a digester or other confined space to investigate a suspected problem.",
  "If a gas leak is suspected, move away and contact emergency services or qualified people.",
  "System concepts are educational descriptions, not construction blueprints.",
  "A well-managed biogas system connects waste treatment with energy and nutrient considerations.",
];

export type YieldScenario = "low" | "typical" | "high";

export type FeedstockAssumption = {
  id: string;
  label: string;
  low: number;
  typical: number;
  high: number;
  methanePercent: number;
  basis: string;
};

export const feedstocks: FeedstockAssumption[] = [
  { id: "cow-manure", label: "Cow manure", low: 0.025, typical: 0.04, high: 0.055, methanePercent: 55, basis: "Illustrative wet-mass teaching assumption" },
  { id: "pig-manure", label: "Pig manure", low: 0.035, typical: 0.06, high: 0.08, methanePercent: 58, basis: "Illustrative wet-mass teaching assumption" },
  { id: "poultry-manure", label: "Poultry manure", low: 0.04, typical: 0.08, high: 0.12, methanePercent: 58, basis: "Illustrative wet-mass teaching assumption" },
  { id: "food-waste", label: "Food waste", low: 0.07, typical: 0.12, high: 0.18, methanePercent: 60, basis: "Illustrative wet-mass teaching assumption" },
  { id: "vegetable-waste", label: "Vegetable waste", low: 0.05, typical: 0.08, high: 0.13, methanePercent: 56, basis: "Illustrative wet-mass teaching assumption" },
  { id: "crop-residues", label: "Crop residues", low: 0.05, typical: 0.1, high: 0.15, methanePercent: 54, basis: "Illustrative wet-mass teaching assumption" },
  { id: "mixed-organic", label: "Mixed organic waste", low: 0.045, typical: 0.08, high: 0.12, methanePercent: 56, basis: "Illustrative wet-mass teaching assumption" },
];

export const componentLessons = [
  { id: "feedstock", name: "Feedstock collection", role: "Gathers and separates material intended for the digestion process.", why: "Clean, understood inputs make it easier to manage a biological process.", consideration: "Composition and contamination vary. Do not assume all organic-looking material is suitable.", safety: "Use appropriate handling practices and keep people away from hazardous gas areas." },
  { id: "inlet", name: "Feed inlet", role: "Provides the designed path for feedstock to enter the system.", why: "It connects material handling with the digester chamber.", consideration: "Inlet arrangements depend on the system design and the material being handled.", safety: "Follow equipment instructions; never alter a system under pressure." },
  { id: "digester", name: "Digester chamber", role: "Provides a managed environment for anaerobic microorganisms.", why: "This is where biological transformations take place.", consideration: "Design and operating conditions are system-specific.", safety: "Never enter a digester or other confined space." },
  { id: "collection", name: "Gas collection", role: "Collects gas produced by the biological process.", why: "Collected gas can be managed for an intended use or treatment.", consideration: "Gas composition and production change over time.", safety: "Biogas can be combustible and may contain toxic gases." },
  { id: "storage", name: "Gas storage", role: "Holds gas within a professionally designed system.", why: "Storage can help match gas availability with its intended use.", consideration: "Capacity, pressure, materials, and protection are engineering decisions.", safety: "Do not improvise gas storage or pressure equipment." },
  { id: "piping", name: "Gas piping", role: "Moves gas between designed system components.", why: "A managed path is necessary for collection, treatment, and use.", consideration: "Materials and layout must suit the gas, site, and equipment.", safety: "Use qualified installation and inspection; never block or modify gas pathways casually." },
  { id: "condensate", name: "Condensate management", role: "Accounts for liquid water that can form as gas cools.", why: "Condensate can affect gas movement and equipment operation.", consideration: "Management depends on the complete system design.", safety: "A suspected blockage or abnormal behavior needs qualified attention." },
  { id: "pressure", name: "Pressure regulation", role: "Helps the complete system operate within its designed limits.", why: "Pressure behavior affects safe storage and equipment operation.", consideration: "Limits and protection must be selected by qualified professionals.", safety: "Never use improvised pressure protection or vessels." },
  { id: "utilization", name: "Gas utilization", role: "Uses gas in equipment designed for its quality and intended service.", why: "Suitable equipment converts gas into a useful service such as heat.", consideration: "Gas quality, conditioning, and efficiency all matter.", safety: "Keep ignition sources controlled and follow equipment instructions." },
  { id: "digestate", name: "Digestate outlet", role: "Moves the residual material from the digestion process.", why: "Digestate still needs appropriate storage and management.", consideration: "Composition and beneficial uses depend on input and process.", safety: "Assess handling and intended use; it is not automatically safe for every application." },
];

export const systemTypes = [
  { id: "fixed-dome", name: "Fixed dome", summary: "A stationary enclosure with a gas collection space associated with the digester.", applications: "A concept used in some small and community-scale contexts.", advantages: "Can have few moving parts in some designs.", limitations: "Gas management, structure, and operation depend on the engineered design.", maintenance: "Inspection and maintenance must follow the system instructions and qualified guidance.", safety: "This description is conceptual, not a blueprint or pressure design." },
  { id: "floating-drum", name: "Floating drum", summary: "A concept that uses a moving gas holder above or associated with the digestion space.", applications: "A concept historically used in some small-scale settings.", advantages: "The gas holder movement can make stored gas volume more visible in some designs.", limitations: "Moving parts, materials, and corrosion concerns depend on the installation.", maintenance: "Follow manufacturer requirements and qualified inspection.", safety: "Do not fabricate, alter, or pressure-test a gas holder from this overview." },
  { id: "tubular", name: "Tubular", summary: "A concept using an elongated flexible enclosure for digestion and gas collection.", applications: "May be considered in settings where suitable materials and operating context exist.", advantages: "Some configurations can use a relatively simple overall form.", limitations: "Material durability, temperature, site, and feedstock suitability vary.", maintenance: "Use equipment-specific inspection and replacement guidance.", safety: "Conceptual only; do not use this page to build or repair gas equipment." },
  { id: "tank-based", name: "Tank-based", summary: "A vessel or tank arrangement selected for a particular application and site.", applications: "Can serve a range of applications when professionally designed.", advantages: "A planned system can integrate monitoring and process equipment.", limitations: "Design, cost, and operating complexity differ by scale and purpose.", maintenance: "Follow equipment manuals, inspection schedules, and qualified service guidance.", safety: "Pressure, gas, and confined-space hazards require professional controls." },
];

export function getDailyFact(date: Date): string {
  const year = date.getUTCFullYear();
  const dayOfYear = Math.floor((Date.UTC(year, date.getUTCMonth(), date.getUTCDate()) - Date.UTC(year, 0, 0)) / 86_400_000);
  const index = (dayOfYear + year) % dailyFacts.length;
  return dailyFacts[index] ?? dailyFacts[0] ?? "Biogas is made through anaerobic digestion.";
}

export function getFeedstock(id: string): FeedstockAssumption {
  return feedstocks.find((item) => item.id === id) ?? feedstocks[0] ?? {
    id: "mixed-organic", label: "Mixed organic waste", low: 0.045, typical: 0.08, high: 0.12,
    methanePercent: 56, basis: "Illustrative wet-mass teaching assumption",
  };
}

export function estimateDailyBiogas(feedstockId: string, kilogramsPerDay: number, scenario: YieldScenario): number {
  const amount = Number.isFinite(kilogramsPerDay) ? Math.max(0, kilogramsPerDay) : 0;
  return amount * getFeedstock(feedstockId)[scenario];
}