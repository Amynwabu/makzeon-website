export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "What We Do", href: "/services" },
  { label: "Training", href: "/training" },
  { label: "Workshops", href: "/workshops" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const brand = {
  name: "MakZeon",
  tagline: "Intelligence. Innovation. Impact.",
  headline: "Make AI Work for You.",
  intro:
    "Empowering individuals and small businesses to learn, adopt and build with AI through practical education, expert guidance, intelligent products and innovative solutions.",
  identity: "AI Education, Adoption, Innovation & Solutions Company",
  vision: "To make the transformative power of artificial intelligence accessible to everyone.",
  mission:
    "To equip individuals and small businesses with the knowledge, skills, tools, products and solutions they need to confidently adopt AI, innovate and create sustainable value.",
};

/** The four-step journey shown under the hero. */
export const journey = [
  {
    step: "01",
    title: "Learn",
    description: "Build AI literacy and confidence through practical, hands-on education.",
    icon: "GraduationCap",
  },
  {
    step: "02",
    title: "Adopt",
    description: "Choose the right tools and bring AI into your everyday work responsibly.",
    icon: "Compass",
  },
  {
    step: "03",
    title: "Build",
    description: "Turn ideas into prototypes, apps, assistants and digital products.",
    icon: "Hammer",
  },
  {
    step: "04",
    title: "Grow",
    description: "Use AI to save time, serve customers better and create lasting value.",
    icon: "TrendingUp",
  },
];

/** The five core business pillars. */
export const pillars = [
  {
    id: "education",
    num: "01",
    title: "AI Education & Training",
    short: "Knowledge, confidence and practical AI capability.",
    description:
      "Developing knowledge, confidence and practical AI capabilities through training programmes, workshops, masterclasses, bootcamps, online courses and mentoring.",
    icon: "GraduationCap",
    points: [
      "Structured training programmes from beginner to technical",
      "Hands-on workshops and masterclasses",
      "Intensive bootcamps that end in a working project",
      "Self-paced online courses",
      "Customised training for teams and organisations",
      "Ongoing mentoring and coaching",
    ],
    link: "/training",
  },
  {
    id: "adoption",
    num: "02",
    title: "AI Adoption & Consulting",
    short: "The right opportunities, the right tools, used responsibly.",
    description:
      "Helping individuals and small businesses identify opportunities, select appropriate tools and integrate AI responsibly into their everyday activities and operations.",
    icon: "Compass",
    points: [
      "AI opportunity and readiness assessments",
      "Tool selection matched to your needs and budget",
      "Practical adoption roadmaps",
      "Process redesign around AI-assisted work",
      "Responsible use, privacy and governance guidance",
      "Team enablement and change support",
    ],
    link: "/consult",
  },
  {
    id: "build",
    num: "03",
    title: "Build with AI",
    short: "From idea to prototype to product.",
    description:
      "Helping aspiring creators, entrepreneurs and businesses transform ideas into prototypes, applications, digital products and intelligent systems.",
    icon: "Hammer",
    points: [
      "Idea shaping and validation",
      "Rapid prototyping with AI-assisted development",
      "Websites, apps and digital products",
      "MVP planning and build support",
      "Build-alongside coaching for founders",
      "Hand-over so you can keep building",
    ],
    link: "/contact",
  },
  {
    id: "automation",
    num: "04",
    title: "AI Automation & Solutions",
    short: "Assistants, agents and workflows that do the repetitive work.",
    description:
      "Designing and implementing intelligent assistants, AI agents, automated workflows, customised applications and business process solutions.",
    icon: "Workflow",
    points: [
      "Intelligent assistants for customers and staff",
      "AI agents for recurring tasks",
      "Connected, automated workflows",
      "Customised AI-powered applications",
      "Business process solutions",
      "Testing, monitoring and human oversight built in",
    ],
    link: "/consult",
  },
  {
    id: "products",
    num: "05",
    title: "AI Products & Platforms",
    short: "Ready-to-use tools for recurring needs.",
    description:
      "Developing proprietary software, scalable digital platforms, AI-powered tools and ready-to-use solutions that address recurring customer needs.",
    icon: "Boxes",
    points: [
      "Proprietary AI-powered software",
      "Scalable digital platforms",
      "Ready-to-use tools for common problems",
      "Products shaped by what clients ask for most",
    ],
    link: "/contact",
  },
];

/** Learning formats table. */
export const learningFormats = [
  { format: "AI awareness sessions", purpose: "Introduce AI possibilities", duration: "30–60 minutes" },
  { format: "Masterclasses", purpose: "Explore a specific subject in depth", duration: "1–3 hours" },
  { format: "Practical workshops", purpose: "Complete hands-on activities", duration: "2–6 hours" },
  { format: "Training programmes", purpose: "Develop structured competencies", duration: "2–8 weeks" },
  { format: "Bootcamps", purpose: "Build practical projects intensively", duration: "1–4 weeks" },
  { format: "Online courses", purpose: "Enable flexible, self-paced learning", duration: "Variable" },
  { format: "Business training", purpose: "Address organisational needs", duration: "Customised" },
  { format: "Mentoring and coaching", purpose: "Provide personalised guidance", duration: "Ongoing" },
];

export type ProgrammeLevel = "Foundation" | "Applied" | "Builder" | "Advanced";

/** Training programmes, grouped as in the MakZeon v2 navigation. Each has an anchor on /training. */
export const programmes: {
  id: string;
  title: string;
  summary: string;
  audience: string;
  level: ProgrammeLevel;
  topics: string[];
  icon: string;
  featured?: boolean;
}[] = [
  {
    id: "ai-for-beginners",
    title: "AI for Beginners",
    summary: "A friendly first step: what AI is, what it can and can't do, and how to start using it safely.",
    audience: "Complete beginners",
    level: "Foundation",
    topics: ["What AI is", "Everyday AI tools", "Prompting basics", "Safe and responsible use"],
    icon: "Lightbulb",
    featured: true,
  },
  {
    id: "ai-literacy-and-adoption",
    title: "AI Literacy and Adoption",
    summary: "Build the judgement to use AI well at work and bring it into everyday tasks responsibly.",
    audience: "Professionals and teams",
    level: "Foundation",
    topics: ["AI literacy", "Choosing the right tools", "Evaluating outputs", "Adoption roadmaps"],
    icon: "Compass",
  },
  {
    id: "generative-ai-and-prompt-engineering",
    title: "Generative AI and Prompt Engineering",
    summary: "Get reliable, high-quality results from generative AI for writing, research, analysis and content.",
    audience: "Professionals and creators",
    level: "Applied",
    topics: ["Prompt design", "Research and analysis", "Content creation", "Reusable prompt libraries"],
    icon: "Sparkles",
    featured: true,
  },
  {
    id: "ai-agents-and-automation",
    title: "AI Agents and Automation",
    summary: "Design assistants and automated workflows that take repetitive work off your plate.",
    audience: "Professionals and businesses",
    level: "Builder",
    topics: ["Intelligent assistants", "Connecting applications", "Automating workflows", "Human oversight"],
    icon: "Bot",
    featured: true,
  },
  {
    id: "machine-learning-and-data-science",
    title: "Machine Learning and Data Science",
    summary: "Understand and apply machine learning and data analysis to real problems.",
    audience: "Technical learners",
    level: "Advanced",
    topics: ["Data preparation", "Machine learning models", "Evaluation", "Deep learning foundations"],
    icon: "Brain",
  },
  {
    id: "robotics-and-stem-education",
    title: "Robotics and STEM Education",
    summary: "Hands-on robotics, computer vision and STEM learning for young people, educators and technical learners.",
    audience: "Students, educators and technical learners",
    level: "Applied",
    topics: ["Robotics fundamentals", "Computer vision", "ROS 2", "STEM projects"],
    icon: "Cpu",
  },
  {
    id: "professional-development",
    title: "Professional Development",
    summary: "Use AI to grow your career, strengthen your skills and work more effectively.",
    audience: "Working professionals and educators",
    level: "Applied",
    topics: ["Career development", "AI for educators", "Communication", "Productivity"],
    icon: "Briefcase",
  },
  {
    id: "corporate-ai-training",
    title: "Corporate AI Training",
    summary: "Tailored training for teams and organisations, built around your goals, tools and policies.",
    audience: "Teams and organisations",
    level: "Applied",
    topics: ["Needs assessment", "Custom curriculum", "Responsible-use policy", "Team enablement"],
    icon: "Building2",
  },
];

export const programmeLevels: ProgrammeLevel[] = ["Foundation", "Applied", "Builder", "Advanced"];

/** Signature workshops and masterclasses. */
export const workshops: { title: string; outcome: string; track: string; icon: string }[] = [
  { title: "AI Made Simple", outcome: "Understand AI and start using it confidently", track: "Get started", icon: "Lightbulb" },
  { title: "Beyond ChatGPT", outcome: "Explore different AI tools and capabilities", track: "Get started", icon: "Layers" },
  { title: "Think Better with AI", outcome: "Develop critical thinking and problem-solving skills", track: "Get started", icon: "Brain" },
  { title: "Build Your First App with AI", outcome: "Create a functional application prototype", track: "Build", icon: "Code2" },
  { title: "From Idea to Product", outcome: "Transform an idea into a testable product", track: "Build", icon: "Rocket" },
  { title: "Build Your First AI Agent", outcome: "Develop a basic intelligent assistant", track: "Build", icon: "Bot" },
  { title: "Automate Your Business with AI", outcome: "Identify and implement automation opportunities", track: "Business", icon: "Workflow" },
  { title: "AI for Business Growth", outcome: "Develop practical AI-enabled business strategies", track: "Business", icon: "TrendingUp" },
  { title: "AI for Content Creation", outcome: "Establish an efficient content production workflow", track: "Business", icon: "PenTool" },
  { title: "AI for Career Development", outcome: "Improve professional capabilities and career planning", track: "Professional", icon: "Briefcase" },
  { title: "AI for Educators", outcome: "Integrate AI into teaching and learning", track: "Professional", icon: "GraduationCap" },
  { title: "Responsible AI in Practice", outcome: "Use AI safely, ethically and effectively", track: "Professional", icon: "ShieldCheck" },
];

/** What participants leave with — the "tangible outcome" principle. */
export const tangibleOutcomes = [
  { title: "A completed workflow", icon: "Workflow" },
  { title: "A working prototype", icon: "Code2" },
  { title: "A personalised strategy", icon: "Target" },
  { title: "A reusable resource", icon: "BookOpen" },
  { title: "A newly demonstrated capability", icon: "Award" },
];

export const audiences = [
  {
    title: "Individuals",
    description: "Curious about AI and want to use it confidently at home, in study and in everyday life.",
    icon: "Users",
  },
  {
    title: "Professionals",
    description: "Want to work faster and smarter, and stay relevant as AI changes their role.",
    icon: "Briefcase",
  },
  {
    title: "Small businesses",
    description: "Need practical AI that saves time, improves service and supports growth — without a tech team.",
    icon: "Store",
  },
  {
    title: "Creators & founders",
    description: "Have an idea and want to turn it into a prototype, product or AI-powered business.",
    icon: "Rocket",
  },
];

export const whyMakzeon = [
  {
    num: "01",
    title: "More than prompting",
    desc: "Education should be more than teaching people how to prompt ChatGPT. We build progressive capability — from basic AI literacy to building functional AI-powered solutions.",
  },
  {
    num: "02",
    title: "Learning through doing",
    desc: "Less theory without application. Every session is built around hands-on activity, so you practise with real tools on real problems.",
  },
  {
    num: "03",
    title: "Something tangible every time",
    desc: "Participants leave with something they can use: a workflow, a prototype, a strategy, a reusable resource or a newly demonstrated capability.",
  },
  {
    num: "04",
    title: "From learning to building",
    desc: "We don't stop at training. The same team can help you adopt tools, build solutions and automate workflows once you are ready.",
  },
  {
    num: "05",
    title: "Made for individuals and small businesses",
    desc: "Practical guidance sized for people and organisations without large budgets or in-house AI teams.",
  },
  {
    num: "06",
    title: "Responsible by design",
    desc: "Privacy, ethics, output evaluation and human oversight are part of everything we teach and build — not an optional extra.",
  },
];

export const values = [
  {
    title: "Accessible",
    description: "AI should be within reach of everyone, explained clearly and taught without jargon.",
    icon: "Users",
  },
  {
    title: "Practical",
    description: "We favour hands-on learning and working solutions over theory and hype.",
    icon: "Hammer",
  },
  {
    title: "Responsible",
    description: "We put safety, privacy, ethics and human judgement at the centre of AI use.",
    icon: "ShieldCheck",
  },
  {
    title: "Impactful",
    description: "We measure success by what people can do afterwards and the value they create.",
    icon: "TrendingUp",
  },
];

export const contactInfo = {
  email: "info@makzeon.com",
  phone: "+44 330 043 8282",
  location: "London, United Kingdom",
  hours: "Monday – Friday, 9:00am – 6:00pm GMT",
};

export const enquiryTypes = [
  "Training or courses",
  "Workshop or masterclass",
  "Business training for my team",
  "AI adoption advice",
  "Build an app or product",
  "Automation, assistants or agents",
  "Mentoring or coaching",
  "Something else",
];

export const faqs = [
  {
    question: "Do I need any technical background?",
    answer:
      "No. Our foundation programmes and awareness sessions are designed for complete beginners. More technical programmes, such as Applied AI & Emerging Technologies, are clearly marked so you can choose the right starting point.",
  },
  {
    question: "Is this just about ChatGPT?",
    answer:
      "No. We cover a range of AI tools and capabilities, and we focus on transferable skills — critical thinking, evaluating outputs, choosing tools and building solutions — that stay useful as tools change.",
  },
  {
    question: "What will I actually leave with?",
    answer:
      "Every workshop and programme is designed so participants leave with something tangible: a completed workflow, a prototype, a personalised strategy, a reusable resource or a newly demonstrated capability.",
  },
  {
    question: "Can you train my team?",
    answer:
      "Yes. Business training is customised to your organisation, your tools and the tasks your team does every day. It can be combined with adoption advice or automation support.",
  },
  {
    question: "Are sessions online or in person?",
    answer:
      "Both. Workshops and masterclasses can be delivered online or in person, and online courses let you learn at your own pace.",
  },
  {
    question: "Can you build the solution for us instead of training us?",
    answer:
      "Yes. Through our Build with AI and AI Automation & Solutions services we can design and implement assistants, agents, workflows and applications — and show your team how to run them.",
  },
];

export const insightsArticles = [
  {
    id: 1,
    title: "Why AI Education Has to Go Beyond Prompting",
    excerpt:
      "Knowing how to type a good prompt is a useful start, but it is not AI capability. Real confidence comes from progressive skills: understanding, evaluating, applying and eventually building.",
    category: "AI Education",
    date: "December 2026",
    readTime: "5 min read",
    featured: true,
    body: `Most introductions to AI stop at the chat box. People learn a few prompting tricks, get some impressive answers, and then struggle to turn that into anything that changes how they work or live.

**Capability is progressive**

Useful AI skill builds in stages: understanding what AI is and isn't, using it well for everyday tasks, judging when its output can be trusted, applying it to real work, and finally building solutions of your own. Skipping stages leaves people either over-confident or stuck.

**Critical thinking is the core skill**

The most valuable habit is not writing clever prompts. It is checking, questioning and improving what AI gives you — and knowing when not to use it at all.

**Learning has to end in doing**

That is why every MakZeon session is built around hands-on practice and a tangible result. People remember what they build far longer than what they are told.`,
  },
  {
    id: 2,
    title: "Five Practical Ways Small Businesses Can Start Using AI This Month",
    excerpt:
      "You don't need a tech team or a big budget. Customer service, marketing, admin and operations all have simple, low-risk starting points.",
    category: "Small Business",
    date: "December 2026",
    readTime: "6 min read",
    featured: false,
    body: "",
  },
  {
    id: 3,
    title: "Responsible AI Isn't Optional — Even for a Team of One",
    excerpt:
      "Data privacy, output checking and human oversight matter whether you are a sole trader or a growing business. A few simple habits go a long way.",
    category: "Responsible AI",
    date: "December 2026",
    readTime: "4 min read",
    featured: false,
    body: "",
  },
];


/** Services, as listed under Services & Products. Each has an anchor on /services. */
export const serviceList: { id: string; title: string; summary: string; icon: string }[] = [
  { id: "ai-consultancy-and-strategy", title: "AI consultancy and strategy", summary: "Where AI fits your goals, and a practical plan to get there.", icon: "Compass" },
  { id: "ai-readiness-assessments", title: "AI readiness and adoption assessments", summary: "A clear picture of your current position, opportunities and risks.", icon: "ClipboardCheck" },
  { id: "business-process-automation", title: "Business process automation", summary: "Automate repetitive work across your tools and teams.", icon: "Workflow" },
  { id: "ai-integration-and-implementation", title: "AI integration and implementation", summary: "Bring AI into the systems and processes you already use.", icon: "Plug" },
  { id: "custom-ai-applications", title: "Custom AI applications", summary: "Applications and prototypes built around your idea or problem.", icon: "Code2" },
  { id: "ai-agents-and-intelligent-workflows", title: "AI agents and intelligent workflows", summary: "Assistants and agents that handle recurring tasks, with human oversight.", icon: "Bot" },
  { id: "responsible-ai-ethics-and-governance", title: "Responsible AI, ethics and governance", summary: "Policies, guardrails and training for safe, fair and transparent AI use.", icon: "ShieldCheck" },
  { id: "robotics-and-computer-vision", title: "Robotics and computer vision solutions", summary: "Perception, navigation and vision systems drawn from robotics research.", icon: "Cpu" },
  { id: "research-and-technical-consultancy", title: "Research and technical consultancy", summary: "Technical advice and applied research support from a PhD-qualified team.", icon: "Microscope" },
];

export type NavGroup = { heading: string; links: { label: string; href: string }[] };
export type NavSection = { label: string; href: string; groups: NavGroup[] };

/** Main navigation: exactly five primary items (MakZeon v2 brief), four with submenus. */
export const navSections: NavSection[] = [
  { label: "Home", href: "/", groups: [] },
  {
    label: "Training & Events",
    href: "/training",
    groups: [
      { heading: "Programmes", links: programmes.map((p) => ({ label: p.title, href: `/training#${p.id}` })) },
      {
        heading: "Live learning",
        links: [
          { label: "Masterclasses", href: "/training#masterclasses" },
          { label: "Workshops", href: "/workshops" },
          { label: "Webinars", href: "/training#webinars" },
          { label: "Upcoming Events", href: "/training#events" },
        ],
      },
    ],
  },
  {
    label: "Services & Products",
    href: "/services",
    groups: [
      { heading: "Services", links: serviceList.map((s) => ({ label: s.title.charAt(0).toUpperCase() + s.title.slice(1), href: `/services#${s.id}` })) },
      {
        heading: "Products",
        links: [
          { label: "CareerPath X", href: "/services#product-careerpath-x" },
          { label: "Brain2Product", href: "/services#product-brain2product" },
          { label: "RoboForgeLab", href: "/services#product-roboforgelab" },
          { label: "AI-powered business tools", href: "/services#our-products" },
          { label: "Automation templates and digital products", href: "/resources/templates" },
          { label: "Future MakZeon innovations", href: "/services#our-products" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    groups: [
      {
        heading: "Learn",
        links: [
          { label: "AI educational videos", href: "/resources#videos" },
          { label: "Articles and blog posts", href: "/resources/blog" },
          { label: "Practical AI guides", href: "/resources/ai-guides" },
          { label: "Prompt libraries", href: "/resources/workflows" },
          { label: "Downloadable templates", href: "/resources/templates" },
        ],
      },
      {
        heading: "Explore",
        links: [
          { label: "Research and publications", href: "/resources/research" },
          { label: "Case studies", href: "/resources/case-studies" },
          { label: "Technology demonstrations", href: "/resources#demos" },
          { label: "Webinar recordings", href: "/resources/webinars" },
          { label: "Newsletter archive", href: "/newsletter/archive" },
        ],
      },
    ],
  },
  {
    label: "About",
    href: "/about",
    groups: [
      {
        heading: "About MakZeon",
        links: [
          { label: "About MakZeon", href: "/about#about" },
          { label: "Vision, mission and values", href: "/about#vision" },
          { label: "Founder profile", href: "/about#founder" },
          { label: "Research and technical expertise", href: "/about#expertise" },
        ],
      },
      {
        heading: "How we work",
        links: [
          { label: "Responsible innovation principles", href: "/about#responsible-innovation" },
          { label: "Community engagement", href: "/about#community" },
          { label: "Partnerships", href: "/about#partnerships" },
          { label: "Contact information", href: "/contact" },
        ],
      },
    ],
  },
];
