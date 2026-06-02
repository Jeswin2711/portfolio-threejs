const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
];



const logoIconsList = [
  {
    imgPath: "/images/logos/company-logo-1.png",
  },
  {
    imgPath: "/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/images/logos/company-logo-3.png",
  },
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-6.png",
  },
  {
    imgPath: "/images/logos/company-logo-7.png",
  },
  {
    imgPath: "/images/logos/company-logo-8.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/company-logo-10.png",
  },
  {
    imgPath: "/images/logos/company-logo-11.png",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];



const techStackIcons = [
  {
    name: "React",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Node",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
  {
    name: "HTML",
    modelPath: "/models/html_logo__3d_model.glb",
    scale: 50,
    rotation: [0, 0, 0],
  },
  {
    name: "JavaScript",
    modelPath: "/models/javascript_logo__3d_model.glb",
    scale: 45,
    rotation: [0, 0, 0],
    position: [0, -2.2, 0],
  },
  {
    name: "TypeScript",
    modelPath: "/models/typescript_logo__3d_model.glb",
    scale: 50,
    rotation: [0, 0, 0],
  },
  {
    name: "GitHub",
    modelPath: "/models/github.glb",
    scale: 0.05,
    rotation: [0, 2.5, 0],
  },
  {
    name: "AWS",
    modelPath: "/models/aws_logo.glb",
    scale: 0.4,
    rotation: [0, 0, 0],
    position: [0, -2.2, 0],
  },
  {
    name: "TailwindCSS",
    modelPath: "/models/tailwind_css_logo__3d_model.glb",
    scale: 50,
    rotation: [0, 0, 0],
  },
];

const expCards = [
  {
    review:
      "Led development of core platform features and digital wallet integrations, significantly boosting site performance.",
    imgPath: "/images/gammastack.png",
    logoPath: "/images/gammastack.png",
    title: "Senior Solution Engineer",
    date: "Gammastack | Sep 2025 - Present",
    responsibilities: [
      "Developed core platform features for interactive gaming, including secure identity verification, payment processing, and real-time social modules.",
      "Integrated five digital wallet solutions to manage secure deposits, withdrawals, and currency exchanges across the application.",
      "Boosted site loading speeds by 10-20% through methodical component refactoring and server-side optimisation.",
      "Built reliable, lasting code structures for future project growth.",
    ],
  },
  {
    review:
      "Spearheaded the delivery of 20+ platforms while maximizing operational efficiency and mentoring junior developers.",
    imgPath: "/images/avanexa.png",
    logoPath: "/images/avanexa.png",
    title: "Senior Software Engineer",
    date: "Avanexa Technologies | July 2023 - Aug 2025",
    responsibilities: [
      "Led the delivery of 20+ platforms across the e-commerce, real estate, and B2B sectors.",
      "Maximized operational efficiency by 40% by automating deployment processes through cloud services.",
      "Mentored junior technical staff, resulting in a 20% increase in overall team code quality through structured reviews.",
    ],
  },
  {
    review:
      "Built reusable React components and refined logistics systems, contributing to faster development and accurate tracking.",
    imgPath: "/images/bizongo.svg",
    logoPath: "/images/bizongo.svg",
    title: "Associate Software Engineer",
    date: "Bizongo | January 2022 - June 2023",
    responsibilities: [
      "Built reusable front-end components using React and TypeScript, which increased overall development speed by 25%.",
      "Refined a logistics system, resulting in a 15% increase in order tracking accuracy and a reduction in shipment errors.",
      "Participated in Agile ceremonies, contributing to better sprint planning and reducing project estimation gaps by 10%.",
    ],
  },
];



const myProjects = [
  {
    title: "Real Estate Application",
    desc: "Built a scalable property listing platform using Next.js, CodeIgniter, MySQL, and AWS. Handled 100K+ listings and boosted page speed by 50%. Designed a robust admin panel used by 20+ team members, cutting property/user management time from 8 to 1 hour daily, achieving 60%+ efficiency. Improved UX through user testing and performance tuning, leading to 20% faster interactions, 10% higher visibility, and lower operational costs.",
    imgPath: "/images/project1.png",
  },
  {
    title: "Ecommerce Application for Personalized Gifts",
    desc: "Constructed a drag-and-drop product customization tool in React, enhancing user engagement and conversion by 40-50% for personalized gift offerings. Deployed a multi-gateway payment system, streamlining transactions with a single gateway. Optimized product pages, improving load time by 60% and overall app performance by 25-30% compared to the previous PHP version.",
    imgPath: "/images/project2.png",
  },
  {
    title: "Affiliate Application",
    desc: "Architected commission and lead tracking tools for 201 agents, boosting operational efficiency by 50-70%. Incorporated a streamlined payout management system, reducing manual workload by 10%, and achieving 100% reduction in manual calculations, improving payout accuracy and saving time.",
    imgPath: "/images/project3.png",
  },
  {
    title: "Admin Panel for Investments Management",
    desc: "Created dashboards for agent activity tracking, handled by 200+ agents, covering sales, leads, revenue, and performance enabled faster decision-making. Integrated data visualization tools for easier reporting and insights; configured MFEs for smooth integration, improving reporting efficiency by 15%+. Tracked key metrics like top agents, customer trends, and transaction volumes to support data-driven business strategies.",
    imgPath: "/images/project1.png",
  },
  {
    title: "Customized LMS",
    desc: "Programmed a full-stack learning platform with video, quiz, and progress tracking, targeting 1L+ users and achieving 50% engagement/completion via WhatsApp notifications. Integrated WhatsApp for personalized user support and motivation, increasing interaction by 25-30% and making it 30% easier to engage interested users. Boosted user engagement and retention through frequent WhatsApp notifications for real-time updates and support.",
    imgPath: "/images/project2.png",
  },
  {
    title: "Ecommerce Application for Malaysia & Singapore",
    desc: "Created vendor and customer apps with localized pricing and payment systems, adopted by 25+ vendors; reduced transaction errors by 5-10% and increased transactions by 5-10%. Introduced admin controls for listings, promotions, and logistics modules, enhancing vendor-customer connectivity by 10-20% via product, offer, and region-based targeting features. Streamlined revenue, order, and regional promotion workflows, driving higher engagement and operational efficiency.",
    imgPath: "/images/project3.png",
  },
  {
    title: "B2B Ecommerce Application for International Customers",
    desc: "Designed and implemented a user-friendly portal for ordering bulk micro and macro products online, improving customer satisfaction and reducing potential errors by 20-30%. Managed a catalog of over 600,000 micro products, ensuring global accessibility and maintaining similar traffic levels as a leading industry application.",
    imgPath: "/images/project1.png",
  },
  {
    title: "B2B Ecommerce Product Application",
    desc: "Worked on 3 enterprise-grade products in the procurement and partner management space: PartnerHub (vendor onboarding platform with React/TypeScript/TailwindCSS), ProcureLive (real-time procurement dashboard with Spring Boot APIs and PostgreSQL), and Goops (internal SKU management with Redux Toolkit and React Query). Built dynamic validation, optimized backend queries, and improved data fetch time by 40%.",
    imgPath: "/images/project2.png",
  },
];

export {
  abilities,
  logoIconsList,
  expCards,
  techStackIcons,
  navLinks,
  myProjects,
};
