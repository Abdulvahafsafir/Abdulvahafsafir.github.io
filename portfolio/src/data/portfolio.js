/* ------------------------------------------------------------------
   ALL PORTFOLIO CONTENT LIVES HERE.
   Edit this one file to update the website - no need to touch components.

   Anything written like [Placeholder text] is NOT real data yet.
   Replace it with your own information before publishing.
   Leave a link as "" (empty) and its button will show as "Coming soon".
------------------------------------------------------------------- */

export const profile = {
  name: "Abdul Vahaf Safir M.",
  shortName: "Abdul Vahaf Safir",
  initials: "AVS",
  role: "Aspiring Azure Data Engineer",
  tagline:
    "M.Sc. Computer Science and Information Technology graduate (fresher) with Azure Data Engineering training, a 6-month internship, and a web development background.",
  typingPhrases: [
    "Aspiring Azure Data Engineer",
    "Python & SQL Developer",
    "PySpark & Databricks Learner",
    "React & Flask Web Developer"
  ],
  // Put your PDF in the /public folder with exactly this name
  resumeFile: "/Abdul-Vahaf-Safir-Resume.pdf"
};


export const links = {
  email: "abdulvahafsafir@gmail.com",
  linkedin: "YOUR_ACTUAL_LINKEDIN_URL",
  github: "https://github.com/Abdulvahafsafir",
};

export const formEndpoint = "";

export const personal = {
  name: "Abdul Vahaf Safir M",
  shortName: "Safi",
  location: "Trichy, Tamil Nadu, India",
  qualification: "M.Sc. Computer Science and Information Technology",
  university: "Jain University",
  career: "Aspiring Azure Data Engineer",
  training: "6 Months",
  trainingCompany: "Intellea",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "internship", label: "Internship" },
  { id: "certification", label: "Certification" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" }
];

export const heroStats = [
  { value: "6 mo", label: "Internship" },
  { value: "Completed", label: "Azure Data Engineering course" },
  { value: "4", label: "Projects" }
];

export const about = {
  paragraphs: [
    "I hold an M.Sc. in Computer Science and Information Technology and I am starting my career as a fresher. My goal is to work as an Azure Data Engineer, designing and maintaining data pipelines that turn raw data into reliable, usable information.",
    "I completed the Azure Data Engineering course at Intellea and followed it with a 6-month internship. Alongside data engineering, I build web applications with React.js and Flask, which helps me understand how data is produced, stored and finally consumed."
  ],
  objective:
    "To begin my career as an Azure Data Engineer, working with Azure Data Factory, Azure Databricks, Azure Data Lake Storage and PySpark, while continuing to grow my engineering skills in a professional team.",
  interest:
    "Azure Data Engineering interests me because it combines programming, databases and cloud services to solve real data problems: ingesting data from different sources, transforming it at scale, and storing it in a form that analysts and applications can trust.",
  strengths: [
    "Python and SQL for data processing and querying",
    "Building ETL pipelines and understanding data warehousing concepts",
    "Hands-on exposure to Azure Data Factory, Databricks and Data Lake Storage",
    "Full-stack web development with React.js, Flask and MongoDB",
    "Version control with Git and GitHub"
  ]
};

export const education = [
  {
    degree: "M.Sc. Computer Science and Information Technology",
    institution: "Jain University", // [Confirm or edit - taken from your earlier portfolio README]
    period: "[Start year] - [End year]",
    grade: "[CGPA / Percentage]",
    points: [
      "[Add key subjects or specialisation, e.g. databases, cloud computing, data analytics]",
      "[Add your final-year project or dissertation title, if any]"
    ]
  }
];

export const internship = {
  title: "Internship",
  company: "[Company Name]",
  role: "[Your internship role, e.g. Data Engineering Intern]",
  duration: "6 Months",
  period: "[Start month year] - [End month year]",
  location: "[City / Remote]",
  responsibilities: [
    "[Add responsibility 1 - describe what you actually did]",
    "[Add responsibility 2]",
    "[Add responsibility 3]",
    "[Add responsibility 4]"
  ],
  technologies: [], // [Add the technologies you used during the internship, e.g. "Python", "SQL"]
  projects: [
    "[Project completed during the internship - name and one-line description]",
    "[Another project, if any]"
  ]
};

export const certification = {
  course: "Azure Data Engineering",
  provider: "Intellea",
  status: "Completed",
  program: "Build, Scale, and Govern: End-to-End Data Engineering with SQL, Python, and Databricks",
  completionDate: "[Month Year]",
  credentialId: "[Credential ID, if provided]",
  // Put the image in /public and set e.g. "/certificate.png". Empty = placeholder card.
  preview: "",
  // Paste the verification URL given by Intellea. Empty = button shows "Coming soon".
  verifyUrl: ""
};

/* Skill icons come from the open-source Devicon set (loaded from a CDN).
   If an icon is missing or offline, a letter badge is shown instead. */
const icon = (name, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;

export const skillCategories = [
  {
    title: "Data Engineering",
    blurb: "Moving and shaping data",
    skills: [
      { name: "PySpark", icon: icon("apachespark") },
      { name: "ETL Pipelines" },
      { name: "Data Warehousing" }
    ]
  },
  {
    title: "Cloud",
    blurb: "Microsoft Azure",
    skills: [
      { name: "Azure Data Factory (ADF)", icon: icon("azure") },
      { name: "Azure Databricks", icon: icon("databricks") },
      { name: "Azure Data Lake Storage", icon: icon("azure") }
    ]
  },
  {
    title: "Programming & Tools",
    blurb: "Core development",
    skills: [
      { name: "Python", icon: icon("python") },
      { name: "Git", icon: icon("git") },
      { name: "GitHub", icon: icon("github"), invertInDark: true }
    ]
  },
  {
    title: "Database",
    blurb: "Store and query",
    skills: [
      { name: "SQL" },
      { name: "MySQL", icon: icon("mysql") },
      { name: "MongoDB", icon: icon("mongodb") }
    ]
  },
  {
    title: "Web Development",
    blurb: "Front end and back end",
    skills: [
      { name: "HTML", icon: icon("html5") },
      { name: "CSS", icon: icon("css3") },
      { name: "JavaScript", icon: icon("javascript") },
      { name: "React.js", icon: icon("react") },
      { name: "Flask", icon: icon("flask"), invertInDark: true }
    ]
  }
];

/* The "architecture" arrays are simple left-to-right flow diagrams.
   They are drafts based on the technologies you listed - edit each step
   so it matches what you really built. */
export const projects = [
  {
    title: "Azure End-to-End Data Engineering Pipeline",
    category: "Data Engineering",
    description:
      "An end-to-end data pipeline on Microsoft Azure that ingests data, transforms it with Databricks and PySpark, and stores it in a data lake for analysis. [Edit this to describe your data source, transformations and final output.]",
    architecture: [
      "Data Source",
      "Azure Data Factory",
      "ADLS Gen2",
      "Databricks (PySpark)",
      "Curated Data"
    ],
    technologies: ["Azure Data Factory", "Azure Databricks", "Azure Data Lake Storage", "PySpark", "Python", "SQL"],
    github: "", // [Add GitHub repo URL]
    demo: "" // [Add demo / walkthrough URL, e.g. a video or documentation page]
  },
  {
    title: "SQL Data Analysis Project",
    category: "Data Analysis",
    description:
      "An analysis project that uses SQL queries to explore a dataset and answer business questions. [Edit this to name your dataset and the questions you answered.]",
    architecture: ["Raw Dataset", "SQL Database", "Queries & Joins", "Insights"],
    technologies: ["SQL", "MySQL"],
    github: "", // [Add GitHub repo URL]
    demo: "" // [Add demo URL]
  },
  {
    title: "Mediconnect Healthcare Management System",
    category: "Web Application",
    description:
      "A healthcare management web application. [Edit this to describe the features you built, such as patient or appointment management, and the database you used.]",
    architecture: ["User Interface", "Application Server", "Database"],
    technologies: ["[Add stack]"],
    github: "", // [Add GitHub repo URL]
    demo: "" // [Add demo URL]
  },
  {
    title: "Employee Record Management System",
    category: "Web Application",
    description:
      "A CRUD application for managing employee records, with authentication and REST APIs.",
    architecture: ["React Front End", "REST API (Flask)", "MySQL Database"],
    technologies: ["React.js", "Flask", "MySQL", "REST API"],
    // These two links come from your earlier portfolio - please confirm they are still correct.
    github: "https://github.com/Abdulvahafsafir/employee-management",
    demo: "https://employee-management-system-94ww.onrender.com/"
  }
];
