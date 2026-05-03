export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const capabilities = [
  {
    title: "Engineering Excellence",
    description: "Precision engineering solutions across energy, infrastructure, and industrial sectors with decades of technical mastery.",
    icon: "Settings",
  },
  {
    title: "AI-Driven Solutions",
    description: "Intelligent automation, predictive analytics, and machine learning systems that transform operational performance.",
    icon: "Brain",
  },
  {
    title: "Structured Delivery",
    description: "Rigorous project management frameworks ensuring on-time, on-budget delivery for complex multi-disciplinary programmes.",
    icon: "BarChart3",
  },
  {
    title: "Industry Expertise",
    description: "Deep sector knowledge across energy, infrastructure, and manufacturing built through hands-on project experience.",
    icon: "Award",
  },
];

export const services = [
  {
    id: "energy",
    title: "Energy Solutions",
    subtitle: "Technical and advisory services across the energy value chain",
    description:
      "MakZeon delivers specialist technical and advisory services across the full energy value chain. From upstream operations to infrastructure development and energy transition planning, our engineers and consultants bring the depth of experience needed to navigate complex operational and regulatory environments.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/93064684/7wKSAV5akw4MYW3LNE6Na9/makzeon-hero-industrial-ai-mUJum3SKSTuAj3Gfv75ndi.webp",
    capabilities: [
      "Oil & Gas Operations Support",
      "Infrastructure & EPC Support",
      "Energy Transition & Sustainability",
      "Asset Optimisation",
      "HSE & Regulatory Compliance",
      "Feasibility & Concept Studies",
    ],
  },
  {
    id: "ai",
    title: "AI & Consulting",
    subtitle: "Intelligence and automation for operational transformation",
    description:
      "We help organisations harness the power of AI, data, and automation to drive meaningful operational and commercial transformation. Our advisory teams work alongside client leadership to develop practical AI strategies, build data capability, and deploy intelligent systems that deliver measurable value.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    capabilities: [
      "AI Strategy & Roadmap Development",
      "Process Automation & Optimisation",
      "Data Analytics & BI Solutions",
      "Digital Twin Implementation",
      "Predictive Maintenance Systems",
      "Digital Transformation Advisory",
    ],
  },
  {
    id: "delivery",
    title: "Project Delivery",
    subtitle: "End-to-end project management for complex programmes",
    description:
      "Our project delivery services ensure complex programmes are structured, governed, and executed with the rigour they demand. MakZeon provides experienced project managers, commercial specialists, and delivery assurance teams who bring order to complexity and accountability to every stage of the project lifecycle.",
    image: "/project-delivery.jpg",
    capabilities: [
      "Programme & Project Management",
      "Risk & Cost Management",
      "NEC Contract Management",
      "Delivery Assurance",
      "Stakeholder Engagement",
      "Project Controls & Reporting",
    ],
  },
  {
    id: "training",
    title: "Training & Capability",
    subtitle: "Workforce development for modern engineering environments",
    description:
      "We build the human capability that underpins long-term organisational performance. MakZeon's training and capability programmes are designed for technical teams adapting to digital and AI-enabled work environments, delivering knowledge transfer that lasts beyond the engagement.",
    image: "/project-delivery.jpg",
    secondaryImage: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=80",
    capabilities: [
      "AI & Digital Skills Training",
      "Engineering & Technical Training",
      "Corporate Workshops",
      "Knowledge Transfer Programmes",
      "Leadership Development",
      "Competency Framework Design",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "AI-Powered X-ray Inspection System",
    category: "AI & Technology",
    description:
      "Developed and integrated an automated robotic X-ray inspection system using deep learning for defect detection, reducing inspection time by 60% and improving detection accuracy.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
    tags: ["Machine Learning", "Computer Vision", "Robotics"],
  },
  {
    id: 2,
    title: "Gas Plant Efficiency Optimisation",
    category: "Energy",
    description:
      "Delivered a data-driven optimisation programme for a major gas processing facility, achieving a 12% reduction in energy consumption and a 15% improvement in throughput reliability.",
    image: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&q=80",
    tags: ["Process Optimisation", "Data Analytics", "Energy"],
  },
  {
    id: 3,
    title: "Digital Transformation for EPC",
    category: "Infrastructure",
    description:
      "Led a comprehensive digital transformation initiative for a major EPC contractor, implementing digital workflow management, real-time dashboards, and integrated risk platforms.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["Digital Transformation", "EPC", "Dashboards"],
  },
  {
    id: 4,
    title: "Infrastructure Project Support",
    category: "Infrastructure",
    description:
      "Provided end-to-end project management and engineering support for a large-scale national infrastructure programme, managing a multi-disciplinary team across four sites.",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    tags: ["Project Management", "NEC Contracts", "Infrastructure"],
  },
  {
    id: 5,
    title: "AI Strategy & Roadmap",
    category: "Consulting",
    description:
      "Developed a 3-year AI transformation roadmap for an energy sector client, identifying priority use cases, build-vs-buy recommendations, and a phased capability development plan.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    tags: ["AI Strategy", "Consulting", "Roadmap"],
  },
  {
    id: 6,
    title: "Training Programme Delivery",
    category: "Consulting",
    description:
      "Designed and delivered a 6-month capability-building programme for 120 engineers across a national energy organisation, covering AI fundamentals, data literacy, and digital tools.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    tags: ["Training", "Capability Building", "Energy"],
  },
];

export const industries = [
  {
    title: "Energy",
    description: "Oil, gas, power generation, renewables, and energy transition",
    icon: "Zap",
  },
  {
    title: "Infrastructure",
    description: "Utilities, transport, water, and built environment",
    icon: "Building2",
  },
  {
    title: "Manufacturing",
    description: "Process industries, defence, and complex manufacturing",
    icon: "Factory",
  },
  {
    title: "Government & Education",
    description: "Public sector, defence agencies, and academic institutions",
    icon: "Landmark",
  },
];

export const metrics = [
  { value: "10+", label: "Years of Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "20+", label: "Clients Served" },
  { value: "5+", label: "Countries Supported" },
];

export const values = [
  {
    title: "Excellence",
    description: "We deliver quality without compromise. Every engagement is approached with technical rigour, professional discipline, and a commitment to results that endure.",
    icon: "Star",
  },
  {
    title: "Innovation",
    description: "We embrace change and create intelligent solutions. Passionate about solving complex challenges, we bring forward-thinking approaches that set new standards.",
    icon: "Lightbulb",
  },
  {
    title: "Integrity",
    description: "We act with transparency, honesty, and accountability. Trust is the foundation of everything we do — with clients, partners, and each other.",
    icon: "Shield",
  },
  {
    title: "Impact",
    description: "We measure success by the difference we make. Our work is judged not by effort but by the lasting, measurable change it creates for our clients and their stakeholders.",
    icon: "TrendingUp",
  },
];

export const contactInfo = {
  email: "info@makzeon.com",
  phone: "+44 330 043 8282",
  location: "London, United Kingdom",
  hours: "Monday – Friday, 9:00am – 6:00pm GMT",
};

export const insightsArticles = [
  {
    id: 1,
    title: "The Role of AI in the Future of Energy",
    excerpt:
      "Artificial intelligence is rapidly transforming the energy sector, from smarter grid management to predictive maintenance across complex asset portfolios. The organisations that move decisively to adopt AI-enabled capabilities today will hold a structural advantage as the energy system undergoes its most significant transition in a generation.",
    category: "AI",
    date: "April 18, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900&q=80",
    featured: true,
    body: `Artificial intelligence is rapidly transforming the energy sector, enabling organisations to operate assets more efficiently, reduce unplanned downtime, and navigate the complexities of the energy transition with greater confidence.

**Predictive Maintenance and Asset Reliability**

One of the most immediate and high-value applications of AI in energy is predictive maintenance. By combining sensor data, historical maintenance records, and machine learning models, organisations can shift from reactive maintenance cycles to condition-based interventions that reduce costs and extend asset life. Offshore platforms, gas processing facilities, and power generation assets all stand to benefit significantly from this approach.

**Operational Optimisation Through Digital Twins**

Digital twin technology is enabling operators to simulate the behaviour of physical systems in real time, optimising production parameters, testing operational scenarios, and identifying performance improvement opportunities without risking live assets. As the underlying data and modelling capabilities mature, digital twins are becoming a standard element of the operational toolkit for leading energy organisations.

**AI in Project Governance and Delivery**

Beyond operational applications, AI is beginning to play a meaningful role in project delivery — from AI-assisted schedule risk analysis and cost forecasting to automated document control and compliance monitoring. EPC contractors and project owners who leverage these capabilities gain real-time visibility into project health and can intervene earlier when programmes show signs of deviation.

**Building the Capability Foundation**

Technology adoption at scale requires more than software. It requires people who understand the domain, can interpret model outputs critically, and can drive adoption across operational teams. This is why capability building — not just technology deployment — is central to a sustainable AI strategy in the energy sector.

MakZeon works with energy organisations to develop practical, grounded AI strategies that move from aspiration to implementation, building the internal capability that ensures value is sustained long after the initial deployment.`,
  },
  {
    id: 2,
    title: "Digital Transformation in EPC: Moving Beyond the Pilot",
    excerpt:
      "Many EPC organisations have run successful digital pilots — but scaling those pilots into organisation-wide capability remains the critical challenge. The gap between proof of concept and embedded practice is where transformation programmes most commonly stall.",
    category: "Infrastructure",
    date: "March 24, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
    featured: false,
    body: "",
  },
  {
    id: 3,
    title: "Structured Delivery in Complex Infrastructure Programmes",
    excerpt:
      "Complex infrastructure programmes fail not because of a lack of technical capability, but because of inadequate governance, unclear accountability, and insufficient early-stage planning. Structured delivery frameworks provide the architecture that prevents avoidable failure.",
    category: "Infrastructure",
    date: "February 10, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80",
    featured: false,
    body: "",
  },
];
