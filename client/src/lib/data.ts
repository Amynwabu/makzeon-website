export const assets = {
  hero: "https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-hero-industrial-ai-mUJum3SKSTuAj3Gfv75ndi.webp",
  inspection: "https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-ai-inspection-robotics-dZYY9QLejjY6jfgedD8tjq.webp",
  command: "https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-digital-command-center-Ymdgey6sKNcwgNG79FjgmA.webp",
  delivery: "https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-energy-project-delivery-LJtEnjdgZpfFWSSnQoKPab.webp",
  insights: "https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-insights-offshore-energy-Xe6fuSy2tfTDSzJSMKgaDr.webp",
  building: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80",
  boardroom: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
  training: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=80",
  leader: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
  aiBrain: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
  transmission: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=80",
  refinery: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=80",
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export const metrics = [
  { value: "10+", label: "Years of Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "20+", label: "Clients Served" },
  { value: "5+", label: "Countries Supported" },
];

export const capabilities = [
  { title: "Energy Solutions", text: "Technical advisory, asset optimisation, energy-transition support, and operating-model improvement across complex energy environments.", icon: "Zap" },
  { title: "AI & Consulting", text: "AI strategy, automation design, data operating models, and transformation roadmaps built for measurable adoption.", icon: "BrainCircuit" },
  { title: "Project Delivery", text: "Structured delivery governance, risk control, project assurance, and execution support for high-value programmes.", icon: "Workflow" },
  { title: "Training & Capability", text: "Practical capability programmes that help technical, operational, and leadership teams work confidently with modern systems.", icon: "GraduationCap" },
];

export const services = [
  {
    title: "Energy Solutions",
    eyebrow: "Energy Intelligence",
    image: assets.hero,
    text: "MakZeon supports energy organisations with technical insight, delivery discipline, and data-enabled improvement. We work across oil and gas, infrastructure, power, renewables, and transition programmes where reliability, safety, cost, and performance matter.",
    bullets: ["Oil & gas operations support", "Energy transition and sustainability advisory", "Asset optimisation and reliability improvement", "Infrastructure and EPC technical support", "Operational readiness and assurance"],
    outcomes: ["Improved asset performance", "Clearer project governance", "Reduced operational uncertainty"],
  },
  {
    title: "AI & Consulting",
    eyebrow: "Applied Intelligence",
    image: assets.aiBrain,
    text: "We help organisations move beyond AI curiosity into practical adoption. Our consulting approach connects executive priorities with operating workflows, automation opportunities, trusted data foundations, and responsible implementation plans.",
    bullets: ["AI strategy and roadmap development", "Process automation and workflow redesign", "Predictive analytics and insight dashboards", "Digital transformation advisory", "AI governance, adoption, and change enablement"],
    outcomes: ["Actionable AI portfolio", "Better decision visibility", "Measurable productivity gains"],
  },
  {
    title: "Project Delivery",
    eyebrow: "Delivery Assurance",
    image: assets.delivery,
    text: "For complex programmes, MakZeon brings structure, transparency, and control. We support teams with delivery models that clarify scope, improve accountability, and create dependable reporting rhythms from initiation through close-out.",
    bullets: ["Project and programme management", "Risk, cost, schedule, and controls support", "NEC contract management and commercial governance", "Stakeholder coordination and reporting", "Delivery assurance and recovery planning"],
    outcomes: ["Stronger control environment", "Faster issue escalation", "More predictable delivery"],
  },
  {
    title: "Training & Capability",
    eyebrow: "Workforce Readiness",
    image: assets.training,
    text: "Technology programmes only succeed when people can use them with confidence. MakZeon designs and delivers practical training that builds digital fluency, engineering capability, and AI-readiness across technical and non-technical teams.",
    bullets: ["AI and digital skills training", "Engineering and technical capability programmes", "Executive briefings and adoption workshops", "Knowledge transfer frameworks", "Custom corporate learning pathways"],
    outcomes: ["Higher team confidence", "Faster adoption cycles", "Repeatable internal capability"],
  },
];

export const projects = [
  { title: "AI-Powered X-ray Inspection System", category: "AI & Technology", image: assets.inspection, text: "Developed an intelligent inspection concept integrating robotics, X-ray imaging, and AI-supported defect recognition for safer, faster, and more repeatable asset inspection.", impact: "Reduced manual inspection exposure and improved defect-screening consistency.", tags: ["Robotics", "Computer Vision", "Inspection"] },
  { title: "Gas Plant Efficiency Optimisation", category: "Energy", image: assets.hero, text: "Delivered an operational improvement framework for gas plant performance, energy consumption visibility, maintenance decision-making, and efficiency opportunity tracking.", impact: "Improved operational transparency and prioritised high-value efficiency interventions.", tags: ["Energy", "Optimisation", "Operations"] },
  { title: "Digital Transformation for EPC", category: "Infrastructure", image: assets.command, text: "Implemented digital workflows and dashboard concepts to improve visibility across engineering, procurement, construction, commercial, and risk workstreams.", impact: "Created stronger collaboration between delivery teams and leadership reporting.", tags: ["EPC", "Dashboards", "Controls"] },
  { title: "Infrastructure Project Support", category: "Infrastructure", image: assets.transmission, text: "Provided end-to-end project support for infrastructure programmes requiring structured governance, stakeholder coordination, and delivery assurance.", impact: "Improved alignment between project controls, technical teams, and executive stakeholders.", tags: ["Infrastructure", "Governance", "Assurance"] },
  { title: "AI Strategy & Roadmap", category: "Consulting", image: assets.aiBrain, text: "Developed a practical AI adoption roadmap focused on business value, operational feasibility, governance, capability building, and staged implementation.", impact: "Converted AI ambition into prioritised initiatives with clear execution pathways.", tags: ["Strategy", "AI Adoption", "Governance"] },
  { title: "Training Programme Delivery", category: "Consulting", image: assets.training, text: "Designed and delivered capability-building programmes for technical teams, combining engineering context, digital tools, and applied AI awareness.", impact: "Raised organisational readiness for modern engineering and AI-enabled delivery.", tags: ["Training", "Capability", "Workshops"] },
];

export const industries = ["Oil & Gas", "Renewables", "Utilities", "Infrastructure", "Manufacturing", "Public Sector", "Education", "Technology" ];

export const process = [
  { step: "01", title: "Diagnose", text: "We map operational realities, stakeholder priorities, data maturity, delivery constraints, and measurable success criteria." },
  { step: "02", title: "Design", text: "We design solutions that combine engineering judgement, digital architecture, governance, capability, and practical adoption planning." },
  { step: "03", title: "Deliver", text: "We execute through structured workstreams, transparent reporting, risk control, and accountable implementation rhythms." },
  { step: "04", title: "Scale", text: "We help teams embed the new operating model, transfer knowledge, and create repeatable internal capability." },
];

export const insightPosts = [
  { title: "The Role of AI in the Future of Energy", category: "AI & Energy", image: assets.insights, excerpt: "How predictive intelligence, digital twins, and automation can transform reliability, efficiency, and project decision-making." },
  { title: "From Dashboards to Decision Systems", category: "Digital Transformation", image: assets.command, excerpt: "Why transformation succeeds when data products are connected to governance, ownership, and action." },
  { title: "Project Assurance in High-Stakes Infrastructure", category: "Project Delivery", image: assets.delivery, excerpt: "A practical perspective on controls, risk escalation, commercial visibility, and delivery confidence." },
  { title: "Building AI Capability in Technical Teams", category: "Training", image: assets.training, excerpt: "How organisations can move from awareness sessions to applied, role-specific AI fluency." },
];

export const faqs = [
  { q: "Does MakZeon only work in the energy sector?", a: "Energy is a core focus, but MakZeon also supports infrastructure, manufacturing, public sector, education, and technology-led transformation programmes." },
  { q: "Can MakZeon help with AI if our data maturity is low?", a: "Yes. The recommended starting point is usually an opportunity and readiness assessment that identifies quick wins, governance gaps, data limitations, and practical adoption steps." },
  { q: "Do you provide delivery support as well as strategy?", a: "Yes. The offer combines advisory, delivery governance, implementation support, training, and capability transfer so plans can move into execution." },
];
