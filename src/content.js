// All facts on the site come from the LinkedIn profile and the previous site.
// Nothing here is invented: no metrics, no testimonials.

export const person = {
  name: "Panagiotis Bogka",
  role: "Site & Platform Reliability Engineer",
  employer: "Pfizer",
  location: "Thessaloniki, Greece",
  summary:
    "I keep platforms running, automate away the repetitive work, and bring a cybersecurity background to every change I ship.",
  links: {
    linkedin: "https://www.linkedin.com/in/panagiotis-bogka/",
    github: "https://github.com/PanagiotisBogas",
  },
};

export const record = [
  ["Role", "SRE @ Pfizer"],
  ["Location", "Thessaloniki, Greece"],
];

export const stack = [
  ["Kubernetes", "rel"],
  ["Flux CD", "rel"],
  ["AWS", "rel"],
  ["Terraform", "aut"],
  ["Bash", "aut"],
  ["CI/CD", "aut"],
  ["GitHub Actions", "aut"],
  ["Splunk", "sec"],
  ["Cortex XSOAR", "sec"],
];

export const procedures = [
  {
    id: "RB-01",
    ink: "rel",
    title: "Keep it running",
    scope: "Reliability",
    summary:
      "As an SRE at Pfizer I look after the Kubernetes platforms, cloud infrastructure and tooling that engineering teams depend on, shipped the GitOps way with Helm and Flux CD.",
    work: [
      [
        "A global Kubernetes platform on AWS",
        "I manage it and keep it reliable, secure and cost-efficient for the teams that build and run their services on it.",
      ],
      [
        "Database migration across services",
        "Worked on moving microservices off legacy databases onto a managed cloud database, keeping every service reliable through the cut-over.",
      ],
      [
        "Incidents closed at the root",
        "I lead incident response for production issues and follow each one through to a permanent corrective action, not just the quick fix.",
      ],
    ],
    tools: [
      ["Kubernetes", "orchestration"],
      ["Helm", "packaging"],
      ["Docker", "containers"],
      ["Flux CD", "GitOps delivery"],
      ["AWS", "cloud"],
      ["Managed cloud database", "service storage"],
    ],
  },
  {
    id: "RB-02",
    ink: "aut",
    title: "Automate the toil",
    scope: "Automation",
    summary:
      "Infrastructure as code with Terraform, pipelines in GitHub Actions, and Python or Bash wherever a manual step keeps coming back.",
    work: [
      [
        "GitHub Actions runner migration, organization-wide",
        "Led the move of the runners behind the CI/CD pipelines that teams across the organization use to deploy several times a day.",
      ],
      [
        "Standard paths instead of one-off deploys",
        "Automation and shared standards that make deployments more reliable and let operations scale without adding manual work.",
      ],
    ],
    tools: [
      ["Terraform", "infrastructure as code"],
      ["GitHub Actions", "CI/CD"],
      ["Python", "automation"],
      ["Bash", "scripting"],
    ],
  },
  {
    id: "RB-03",
    ink: "sec",
    title: "Secure by default",
    scope: "Security",
    summary:
      "A year and a half in cybersecurity automation at Pfizer, building SIEM and SOAR automation for the security team.",
    work: [
      [
        "Security analysis, automated",
        "Turned manual steps in the team's security analysis into automated workflows, cutting repetitive work and tightening the process.",
      ],
      [
        "Dashboards for team operations",
        "Built the analytics and dashboards the team uses to monitor its own operations.",
      ],
    ],
    tools: [
      ["SIEM", "detection & search"],
      ["SOAR", "security orchestration"],
      ["Python", "integrations"],
      ["Microsoft Power Apps", "internal tools"],
    ],
  },
];

export const history = [
  { code: "EXP-2026", when: "Jan 2026 – now", what: "Associate, Site Reliability Engineer", where: "Pfizer", ink: "rel" },
  { code: "EDU-2025", when: "Oct 2025 – now", what: "MSc Applied Informatics: Software Development & Cloud Computing", where: "University of Macedonia, Thessaloniki", ink: "ink" },
  { code: "EXP-2025", when: "Jan 2025 – Dec 2025", what: "Cybersecurity Automations Developer", where: "Pfizer", ink: "sec" },
  { code: "EXP-2024", when: "Jul 2024 – Dec 2024", what: "Cybersecurity Automations Developer, internship", where: "Pfizer", ink: "sec" },
  { code: "EDU-2020", when: "Sep 2020 – Feb 2025", what: "BSc Applied Informatics", where: "University of Macedonia, Thessaloniki", ink: "ink" },
];

export const sections = [
  { id: "rb-01", code: "RB-01", label: "Keep it running", ink: "rel", detail: "Kubernetes · Helm · Flux CD · AWS" },
  { id: "rb-02", code: "RB-02", label: "Automate the toil", ink: "aut", detail: "Terraform · GitHub Actions · Python · Bash" },
  { id: "rb-03", code: "RB-03", label: "Secure by default", ink: "sec", detail: "SIEM · SOAR · Python" },
  { id: "rb-04", code: "RB-04", label: "Service history", ink: "ink", detail: "Pfizer since Jul 2024 · University of Macedonia" },
  { id: "rb-05", code: "RB-05", label: "Escalate", ink: "ink", detail: "LinkedIn first, then GitHub" },
];
