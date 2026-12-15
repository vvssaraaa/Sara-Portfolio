// Portfolio content. Photos: put files in public/images/ and use paths like "/images/javapunk.png".
// An empty photo shows a placeholder card.

export const profile = {
  name: "Sara Mohammedi",
  lead: "Final-year computer science student in Oslo. I build practical software with Java, C#, .NET and React, and I'm looking for internship and junior developer roles.",
  github: "https://github.com/vvssaraaa",
  linkedin: "https://www.linkedin.com/in/sara-mohammedi-05a09a345/",
  email: "saratextbx@gmail.com",
};

export const hackathon = {
  title: "Hackathon winner",
  event: "Oslo Student Hub × NITO Hackathon, 2025",
  text: "Our team won with a data-driven solution for finding the best locations for data centers in Norway.",
};

export const about = {
  professional: [
    "I'm a final-year B.Sc. student at Oslo Metropolitan University. I'm interested in software development and in solving problems with technology.",
    "I learn best by building, so I take on side projects and join hackathons whenever I can. Right now I'm learning more about TypeScript, Kotlin, and reading up on AI and machine learning.",
  ],
  personal: [
    "I read and write a lot, lift weights, and balance it out with yin yoga. I like anime, video games and manga, and I'll happily go down a rabbit hole on a random topic.",
  ],
};

export const experience = {
  "Student roles": [
    { when: "Aug 2024 – now", role: "Student representative", org: "OsloMet" },
    { when: "Jan 2026 – now", role: "Student assistant", org: "Orakel" },
    { when: "Aug 2026 – now", role: "Coordinator", org: "Orakel" },
    { when: "(upcoming Jan-June 2027)", role: "Student Ambassador", org: "OsloMet" },
  ],
  "Work experience": [
    { when: "Feb 2024 – now", role: "Airport security", org: "Avarn" },
    { when: "Oct 2026 – now", role: "Pilates instructor", org: "" },
    { when: "Nov 2026 – now", role: "CTO", org: "EksamenBoost (startup)" },
  ],
  "Volunteering and organizations": [
    { when: "", role: "Founding member", org: "DITIO" },
    { when: "", role: "Event committee member", org: "DITIO" },
    { when: "", role: "Leader, Women in Tech committee", org: "DITIO" },
    { when: "", role: "Volunteer", org: "JavaZone" },
  ],
};

export const projects = [
  {
    title: "Mystic Hours", photo: "",
    video: "/videos/mystic-hours-demo.mp4",
    videoLayout: "native-left",
    category: "Personal project",
    tags: "Kotlin, Jetpack Compose",
    link: "https://github.com/vvssaraaa/Mystic-Hours",
    text: "A gamified Android productivity app for managing tasks, running customizable Pomodoro sessions, and tracking progress.",
  },
  {
    title: "Bloom Budget", photo: "",
    video: "/videos/bloom-budget-demo.mp4",
    videoLayout: "cover",
    category: "Personal project",
    tags: "HTML, CSS, React",
    link: "https://github.com/vvssaraaa/BloomBudget",
    text: "A gamified budgeting web app with a forest theme. Students add and delete transactions, edit a saving quest and track money spent.",
  },
  {
    title: "Concert ticket verification", photo: "",
    video: "/videos/concert-tickets-demo.mp4",
    category: "Project",
    tags: "Java, Spring Boot, HTML, CSS",
    text: "A Spring Boot application for verifying concert tickets.",
  },
];

export const teamProjects = [
  {
    title: "Javapunk Code Runners", photo: "",
    video: "/videos/javapunk-demo.mp4",
    videoLayout: "fill-left",
    category: "Team project",
    featured: true,
    tags: "C#, ASP.NET MVC, ASP.NET API, EF Core, SQLite, React",
    link: "https://github.com/vvssaraaa/JavaPunk-Code-Runners",
    text: "A pixel-art, cyberpunk-themed quiz game that teaches Java. A run is ten questions that get harder as you go, ending in a boss question, and your points unlock new modules. Built as a group exam project in two versions: an ASP.NET MVC app and an ASP.NET API with a React front end.",
    mine: "My part: quiz logic, exam mode, answer shuffling, user scoring, and error handling and logging.",
  },
  {
    title: "Norway hydropower and grid headroom visualizer", photo: "",
    layout: "three-up",
    video: "/videos/hydropower-demo.mp4",
    videoLayout: "cover",
    category: "Team · Hackathon",
    tags: "Python, React, TypeScript",
    link: "https://github.com/JulianSoldanski/HackathonOsloPublic",
    text: "Our winning hackathon project: a data-driven tool for finding the best data-center locations.",
  },
  {
    title: "TDDxLLM", photo: "",
    layout: "three-up",
    report: "/tddxllm-report.pdf",
    category: "Team · Research project",
    research: true,
    tags: "LLMs, test generation, Python, PyTest",
    text: "We evaluated nine local LLMs across 164 programming tasks to compare how well they generate tests.",
    mine: "I was project lead, contributed to test generation and result analysis, and wrote the full report.",
  },
  {
    title: "Yoga studio website", photo: "",
    layout: "three-up",
    video: "/videos/zen-yoga-demo.mp4",
    videoLayout: "cover",
    category: "Team project",
    tags: "HTML, CSS",
    text: "Group project in an intro web development course. I helped design and build the creative site.",
  },
  {
    title: "Med Buddy", photo: "",
    video: "/videos/med-buddy-demo.mp4",
    videoLayout: "native-left",
    category: "Team · Hackathon",
    tags: "React, Ollama",
    link: "https://github.com/hasqad/medbuddy",
    text: "A hackathon-built peer-support app helping breast cancer patients connect and support one another.",
  },
];

export const technicalSkills = {
  Languages: "C#, Java, JavaScript, Kotlin, Python, HTML5, CSS3",
  "Frameworks and libraries": ".NET, ASP.NET, React, Spring, Bootstrap, Pandas, NumPy",
  Databases: "MySQL, SQLite",
  Tools: "Git, GitHub, Docker, Figma, Canva, Notion",
  Learning: "TypeScript, Kotlin, AI and machine learning",
};

export const softSkills = [
  "Leadership and team coordination",
  "Communication and teaching",
  "Staying calm under pressure",
  "Attention to detail and responsibility",
  "Event planning and organizing",
  "Strategic thinking and decision-making",
  "Motivating and coaching others",
  "Collaboration across teams",
];
