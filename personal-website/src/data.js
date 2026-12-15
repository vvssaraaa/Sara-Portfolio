// All portfolio content. Edit text here; App.jsx only handles layout.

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
    "I learn best by building, so I take on side projects and join hackathons whenever I can. Right now I'm learning more C#, React and Kotlin, and reading up on AI and machine learning.",
  ],
  personal: [
    "I read and write a lot, lift weights, and balance it out with yin yoga. I like anime and manga, and I'll happily go down a rabbit hole on a random topic.",
    "I'm also a pilates instructor.",
  ],
};

export const experience = {
  "Student roles": [
    { when: "Aug 2024 – now", role: "Student representative", org: "" },
    { when: "Jan 2026 – now", role: "Student assistant", org: "Orakel" },
    { when: "Aug 2026 – now", role: "Coordinator", org: "Orakel" },
    { when: "Jan 2027 – now", role: "Student Ambassador", org: "Oslomet" },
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
    title: "Javapunk Code Runners",
    tags: "C#, ASP.NET MVC, ASP.NET API, EF Core, SQLite, React",
    link: "https://github.com/vvssaraaa/JavaPunk-Code-Runners",
    text: "A pixel-art, cyberpunk-themed quiz game that teaches Java. A run is ten questions that get harder as you go, ending in a boss question, and your points unlock new modules. Built as a group exam project in two versions: an ASP.NET MVC app and an ASP.NET API with a React front end.",
    mine: "My part: quiz logic, exam mode, answer shuffling, user scoring, and error handling and logging.",
  },
  {
    title: "Norway hydropower and grid headroom visualizer",
    tags: "Python, React, TypeScript",
    link: "https://github.com/JulianSoldanski/HackathonOsloPublic",
    text: "Our winning hackathon project: a data-driven tool for finding the best data-center locations.",
  },
  {
    title: "Mystic Hours",
    tags: "Kotlin, Jetpack Compose",
    link: "https://github.com/vvssaraaa/Mystic-Hours",
    text: "A gamified student productivity app for Android. Add, edit and delete tasks, run a pomodoro timer with adjustable times, and view your profile.",
  },
  {
    title: "Bloom Budget",
    tags: "HTML, CSS, React",
    link: "https://github.com/vvssaraaa/BloomBudget",
    text: "A gamified budgeting web app with a forest theme. Students add and delete transactions, edit a saving quest and track money spent.",
  },
  {
    title: "Concert ticket verification",
    tags: "Java, Spring Boot",
    text: "A Spring Boot application for verifying concert tickets.",
  },
  {
    title: "Interactive birthday quiz",
    tags: "HTML, CSS, JavaScript",
    text: "An interactive quiz I made as a personal birthday gift.",
  },
];

export const teamProjects = [
  {
    title: "TDDxLLM",
    tags: "LLMs, test generation, Python, PyTest",
    text: "We ran 9 local LLMs against 164 programming tasks to compare how well each generates tests.",
    mine: "I was project lead, contributed to test generation and result analysis, and wrote the full report.",
  },
  {
    title: "Yoga studio website",
    tags: "HTML, CSS",
    text: "Group project in an intro web development course. I helped design and build the creative site.",
  },
];

export const technicalSkills = {
  Languages: "C, C#, Java, JavaScript, Kotlin, Python, HTML5, CSS3",
  "Frameworks and libraries":
    ".NET, ASP.NET, React, Spring, Bootstrap, Pandas, NumPy",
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

export const beyond = [
  "Reading and writing",
  "Yin yoga",
  "Weightlifting",
  "Pilates instructor",
  "Anime and manga",
  "Random-topic rabbit holes",
];

export const stats = [
  { k: "INT", label: "Coding", v: 9 },
  { k: "STR", label: "Weightlifting", v: 8 },
  { k: "FLX", label: "Pilates", v: 9 },
  { k: "XP", label: "Video games", v: 7 },
  { k: "LORE", label: "Anime and manga", v: 10 },
];
