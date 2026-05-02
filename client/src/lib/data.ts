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
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export const capabilities = [
  { title: "Energy Solutions", text: "Technical and project advisory services across oil & gas, renewables, and energy infrastructure.", icon: "Zap" },
  { title: "AI & Consulting", text: "AI integration, automation, and digital transformation advisory for operational excellence.", icon: "BrainCircuit" },
  { title: "Project Delivery", text: "Structured project execution using industry best practices across complex environments.", icon: "Workflow" },
  { title: "Training & Capability", text: "Workforce development and technical skills training to create industry-ready teams.", icon: "GraduationCap" },
];

export const projects = [
  { title: "AI-Powered X-ray Inspection System", category: "AI & Technology", image: assets.inspection, text: "Developed an intelligent inspection system integrating robotics, X-ray imaging, and AI for automated defect detection." },
  { title: "Gas Plant Efficiency Optimisation", category: "Energy", image: assets.hero, text: "Delivered data-driven optimisation to improve operational efficiency and reduce energy consumption." },
  { title: "Digital Transformation for EPC", category: "Infrastructure", image: assets.command, text: "Implemented digital workflows and dashboards improving project visibility, collaboration, and risk management." },
  { title: "Infrastructure Project Support", category: "Infrastructure", image: assets.transmission, text: "Provided end-to-end project management and engineering support for a large-scale infrastructure programme." },
  { title: "AI Strategy & Roadmap", category: "Consulting", image: assets.aiBrain, text: "Developed a comprehensive AI adoption roadmap targeting automation across energy-sector operations." },
  { title: "Training Programme Delivery", category: "Consulting", image: assets.training, text: "Designed and delivered technical capability programmes for engineers across multiple disciplines." },
];

export const services = [
  { title: "Energy Solutions", image: assets.hero, text: "Technical and advisory services across the energy value chain, from upstream operations to infrastructure development and energy transition.", bullets: ["Oil & Gas Operations Support", "Infrastructure & EPC Support", "Energy Transition & Sustainability", "Asset Optimisation"] },
  { title: "AI & Consulting", image: assets.aiBrain, text: "We help organisations harness the power of AI and data to transform operations, automate workflows, and drive innovation.", bullets: ["AI Strategy & Roadmap", "Process Automation", "Data Analytics & AI Solutions", "Digital Transformation"] },
  { title: "Project Delivery", image: assets.delivery, text: "Our project management services support successful delivery of complex programmes on time, within budget, and to high standards.", bullets: ["Project & Programme Management", "Risk & Cost Management", "NEC Contract Management", "Delivery Assurance"] },
  { title: "Training & Capability", image: assets.training, text: "We develop practical skills and organisational capability to help teams adapt, innovate, and thrive in changing technical environments.", bullets: ["AI & Digital Skills Training", "Engineering & Technical Training", "Corporate Workshops", "Knowledge Transfer"] },
];
