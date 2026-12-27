/* ============================================================
   BCSL504 Resume & Bio-data Website — Interactive JavaScript
   Features: Edit Mode, localStorage Persistence, Filters,
             Photo Upload, JSON Backup/Import, Contact Form,
             Project Modal, Clipboard Copy, Print / PDF
   No API keys or backend server required.
   ============================================================ */

const STORAGE_KEY = "bcsl504_vscode_resume_v1";
const MESSAGES_KEY = "bcsl504_vscode_messages_v1";

const DEFAULT_DATA = {
  personal: {
    fullName: "Aarav Kulkarni",
    department: "B.E. Computer Science & Engineering",
    semester: "5th Semester",
    headline:
      "Undergraduate software engineer focused on full-stack web applications, data structures, and reliable systems.",
    usn: "1RV24CS014",
    email: "aarav.kulkarni@example.edu",
    phone: "+91 98450 21409",
    location: "Bengaluru, Karnataka",
    github: "https://github.com/aarav-kulkarni-cse",
    linkedin: "https://linkedin.com/in/aarav-kulkarni-cse",
    photoUrl: "assets/portrait.jpg",
    dateOfBirth: "14 August 2005",
    gender: "Male",
    nationality: "Indian",
    languages: "English, Kannada, Hindi",
    permanentAddress: "No. 42, 3rd Cross, Malleshwaram, Bengaluru 560003, Karnataka",
    cgpa: "9.12 / 10",
    graduationYear: "2027",
  },
  careerObjective:
    "Detail-oriented Computer Science and Engineering undergraduate seeking a software engineering internship where I can apply my grounding in C, Java, Python, and modern web development to build maintainable, user-centered applications while contributing to collaborative engineering teams and continuously deepening my systems knowledge.",
  education: [
    {
      id: "edu-1",
      degree: "B.E. in Computer Science & Engineering",
      institution: "National Institute of Engineering & Technology",
      boardOrUniversity: "Visvesvaraya Technological University (VTU)",
      year: "2023 – 2027",
      score: "9.12 CGPA",
      status: "Pursuing (5th Sem)",
    },
    {
      id: "edu-2",
      degree: "Pre-University (Class XII — PCMCs)",
      institution: "Vidya Mandir PU College",
      boardOrUniversity: "Karnataka PU Board",
      year: "2021 – 2023",
      score: "96.4%",
      status: "Completed",
    },
    {
      id: "edu-3",
      degree: "Secondary School Leaving Certificate (Class X)",
      institution: "St. Joseph High School",
      boardOrUniversity: "KSEEB / SSLC",
      year: "2021",
      score: "95.8%",
      status: "Completed",
    },
  ],
  skills: [
    {
      id: "skill-c",
      name: "C",
      category: "Languages",
      proficiency: 88,
      levelLabel: "Advanced",
      summary: "Pointers, dynamic memory management, file handling, and core data structures.",
    },
    {
      id: "skill-java",
      name: "Java",
      category: "Languages",
      proficiency: 84,
      levelLabel: "Proficient",
      summary: "Object-oriented design, collections framework, exception handling, and JDBC.",
    },
    {
      id: "skill-python",
      name: "Python",
      category: "Languages",
      proficiency: 82,
      levelLabel: "Proficient",
      summary: "Scripting, data analysis, NumPy, Pandas, Flask basics, and automation.",
    },
    {
      id: "skill-html",
      name: "HTML",
      category: "Web",
      proficiency: 92,
      levelLabel: "Advanced",
      summary: "Semantic markup, accessible forms, tables, and responsive document structure.",
    },
    {
      id: "skill-css",
      name: "CSS",
      category: "Web",
      proficiency: 86,
      levelLabel: "Proficient",
      summary: "Flexbox, CSS Grid, media queries, print stylesheets, and clean design tokens.",
    },
    {
      id: "skill-js",
      name: "JavaScript",
      category: "Web",
      proficiency: 85,
      levelLabel: "Proficient",
      summary: "DOM manipulation, ES6+, localStorage persistence, validation, and async fetch.",
    },
    {
      id: "skill-sql",
      name: "SQL & DBMS",
      category: "Tools & CS",
      proficiency: 78,
      levelLabel: "Intermediate",
      summary: "Schema normalization, complex joins, indexing fundamentals, and MySQL queries.",
    },
    {
      id: "skill-git",
      name: "Git & VS Code",
      category: "Tools & CS",
      proficiency: 84,
      levelLabel: "Proficient",
      summary: "Branching workflows, pull requests, debugging tools, and clean documentation.",
    },
  ],
  projects: [
    {
      id: "proj-1",
      title: "Digital Library Management System",
      category: "Java",
      year: "2026",
      role: "Lead Developer · Team of 2",
      shortDescription:
        "Desktop and web-ready book catalogue, member issuing ledger, and automated late-fee tracking built with Java and SQL.",
      fullDescription:
        "Designed to replace paper issue registers in departmental libraries. The application manages book inventory, ISBN lookup, student borrowing limits, due-date reminders, and fine calculation using normalized relational tables with strict input validation.",
      highlights: [
        "Normalized 5-table relational schema supporting fast ISBN, author, and shelf lookup.",
        "Role-based views separating librarian inventory actions from student borrow history.",
        "Automated overdue fine calculation and printable transaction receipts.",
      ],
      technologies: ["Java", "JDBC", "MySQL", "HTML", "CSS"],
      imageUrl: "assets/library-system.jpg",
      repoUrl: "https://github.com/aarav-kulkarni-cse/digital-library-management",
    },
    {
      id: "proj-2",
      title: "Academic Progress & Attendance Portal",
      category: "Web",
      year: "2026",
      role: "Solo Developer · BCSL504 Mini Project",
      shortDescription:
        "Responsive browser dashboard for tracking semester CGPA, subject-wise attendance thresholds, and exam timetables offline.",
      fullDescription:
        "A lightweight single-page web portal built with clean semantic HTML, CSS Grid, and vanilla JavaScript. Students can log internal assessment marks, monitor the 85% university attendance requirement in real time, and export clean semester reports.",
      highlights: [
        "Real-time SGPA and cumulative CGPA calculator supporting VTU credit weights.",
        "Persistent offline storage via localStorage with JSON backup and restore.",
        "Fully responsive mobile-first layout with dedicated print-friendly report styles.",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "localStorage"],
      imageUrl: "assets/student-portal.jpg",
      repoUrl: "https://github.com/aarav-kulkarni-cse/academic-attendance-portal",
    },
    {
      id: "proj-3",
      title: "Smart Traffic Flow Analyzer",
      category: "Python",
      year: "2025",
      role: "Data & Logic Developer · Team of 3",
      shortDescription:
        "Python simulation and congestion analysis tool that evaluates peak intersection density to suggest adaptive signal timings.",
      fullDescription:
        "Built for a fourth-semester mini-project exploring urban mobility datasets. Uses Python scripts to clean hourly vehicle-count logs, compute lane queue lengths, and compare fixed-timer signals against adaptive density-based scheduling.",
      highlights: [
        "Reduced simulated average intersection wait time by 22% across peak-hour test logs.",
        "Modular data preprocessing pipeline handling missing sensor timestamps gracefully.",
        "Exported clear CSV summary tables and visual charts for academic viva presentation.",
      ],
      technologies: ["Python", "Pandas", "NumPy", "Matplotlib"],
      imageUrl: "assets/traffic-analyzer.jpg",
      repoUrl: "https://github.com/aarav-kulkarni-cse/smart-traffic-flow-analyzer",
    },
    {
      id: "proj-4",
      title: "Student File & Record Engine in C",
      category: "Systems",
      year: "2025",
      role: "Solo Developer · Data Structures Lab",
      shortDescription:
        "Menu-driven binary file database implemented in C using linked lists, BST indexing, and merge sort for rapid student lookups.",
      fullDescription:
        "Developed as part of the Data Structures and Applications laboratory coursework. Implements CRUD operations directly on binary files while maintaining an in-memory binary search tree index keyed by University Seat Number (USN) for fast queries.",
      highlights: [
        "O(log n) average search latency via balanced USN index reconstruction at startup.",
        "Safe dynamic memory allocation with zero reported leaks under Valgrind checks.",
        "Structured CSV export allowing direct import into spreadsheet grading tools.",
      ],
      technologies: ["C", "Data Structures", "File I/O", "GCC"],
      imageUrl: "",
      repoUrl: "https://github.com/aarav-kulkarni-cse/student-record-engine-c",
    },
  ],
  certifications: [
    {
      id: "cert-1",
      title: "Programming in Java (Elite + Silver)",
      issuer: "NPTEL · IIT Kharagpur",
      date: "April 2026",
      credentialId: "NPTEL26CS44S81920",
    },
    {
      id: "cert-2",
      title: "Responsive Web Design Certification",
      issuer: "freeCodeCamp",
      date: "November 2025",
      credentialId: "FCC-RWD-98412-AK",
    },
    {
      id: "cert-3",
      title: "Python for Data Science and Problem Solving",
      issuer: "Coursera · University of Michigan",
      date: "July 2025",
      credentialId: "CR-PY-448209",
    },
    {
      id: "cert-4",
      title: "Problem Solving Through Programming in C",
      issuer: "NPTEL · IIT Kharagpur",
      date: "October 2024",
      credentialId: "NPTEL24CS02S10943",
    },
  ],
  achievements: [
    {
      id: "ach-1",
      title: "1st Runner-Up — Inter-College Web Design Hackathon",
      organization: "Department of CSE Annual Tech Fest",
      date: "March 2026",
      description:
        "Built an accessible campus event discovery portal in 24 hours with a team of three among 48 participating teams.",
    },
    {
      id: "ach-2",
      title: "Academic Excellence Merit List (Top 5%)",
      organization: "National Institute of Engineering & Technology",
      date: "August 2025",
      description:
        "Maintained above 9.0 SGPA across the first four semesters of the Computer Science & Engineering program.",
    },
    {
      id: "ach-3",
      title: "Active Member — Coding & Open Source Club",
      organization: "College Computing Society",
      date: "2024 – Present",
      description:
        "Conducted two beginner workshops on Git fundamentals and responsive HTML/CSS layouts for first-year students.",
    },
    {
      id: "ach-4",
      title: "Solved 280+ Algorithmic Problems",
      organization: "Competitive Programming Practice",
      date: "2024 – 2026",
      description:
        "Consistent practice covering arrays, trees, graphs, dynamic programming, and greedy strategies in C++ and Java.",
    },
  ],
};

// State
let resumeData = loadJson(STORAGE_KEY, DEFAULT_DATA);
let savedMessages = loadJson(MESSAGES_KEY, []);
let isEditing = false;
let skillFilter = "All";
let projectFilter = "All";
let showingInbox = false;
let toastTimer = null;

// Helpers
function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
  } catch {
    showToast("Storage limit reached — try a smaller photo.");
  }
}

function saveMessages() {
  try {
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(savedMessages));
  } catch {
    // Ignore storage error
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function levelFromScore(score) {
  if (score >= 88) return "Advanced";
  if (score >= 78) return "Proficient";
  if (score >= 55) return "Intermediate";
  return "Beginner";
}

function createBstSvg() {
  return `
    <svg viewBox="0 0 320 200" width="88%" aria-hidden="true">
      <line x1="160" y1="44" x2="96" y2="98" stroke="#1d4ed8" stroke-width="2" opacity="0.65"></line>
      <line x1="160" y1="44" x2="224" y2="98" stroke="#1d4ed8" stroke-width="2" opacity="0.65"></line>
      <line x1="96" y1="98" x2="60" y2="152" stroke="#2563eb" stroke-width="1.5" opacity="0.55"></line>
      <line x1="96" y1="98" x2="132" y2="152" stroke="#2563eb" stroke-width="1.5" opacity="0.55"></line>
      <line x1="224" y1="98" x2="192" y2="152" stroke="#2563eb" stroke-width="1.5" opacity="0.55"></line>
      <line x1="224" y1="98" x2="260" y2="152" stroke="#2563eb" stroke-width="1.5" opacity="0.55"></line>
      <rect x="132" y="26" width="56" height="34" rx="8" fill="#1e3a8a"></rect>
      <rect x="68" y="81" width="56" height="34" rx="8" fill="#1d4ed8"></rect>
      <rect x="196" y="81" width="56" height="34" rx="8" fill="#1d4ed8"></rect>
      <rect x="34" y="136" width="52" height="30" rx="7" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.5"></rect>
      <rect x="106" y="136" width="52" height="30" rx="7" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.5"></rect>
      <rect x="166" y="136" width="52" height="30" rx="7" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.5"></rect>
      <rect x="234" y="136" width="52" height="30" rx="7" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.5"></rect>
      <text x="160" y="47" text-anchor="middle" fill="#fff" font-size="11" font-family="monospace" font-weight="600">USN</text>
      <text x="96" y="102" text-anchor="middle" fill="#fff" font-size="10" font-family="monospace">010</text>
      <text x="224" y="102" text-anchor="middle" fill="#fff" font-size="10" font-family="monospace">042</text>
      <text x="60" y="155" text-anchor="middle" fill="#1e3a8a" font-size="9" font-family="monospace">004</text>
      <text x="132" y="155" text-anchor="middle" fill="#1e3a8a" font-size="9" font-family="monospace">014</text>
      <text x="192" y="155" text-anchor="middle" fill="#1e3a8a" font-size="9" font-family="monospace">029</text>
      <text x="260" y="155" text-anchor="middle" fill="#1e3a8a" font-size="9" font-family="monospace">058</text>
    </svg>`;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
  return div.innerHTML;
}

// Render functions
function renderPersonal() {
  const p = resumeData.personal;
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    el.textContent = p[key] || "";
    el.setAttribute("contenteditable", isEditing ? "true" : "false");
    el.onblur = isEditing
      ? () => {
          resumeData.personal[key] = el.textContent.trim();
          saveState();
          renderLinksAndMeta();
        }
      : null;
  });

  const objectiveEl = document.getElementById("careerObjective");
  objectiveEl.textContent = resumeData.careerObjective;
  objectiveEl.setAttribute("contenteditable", isEditing ? "true" : "false");
  objectiveEl.onblur = isEditing
    ? () => {
        resumeData.careerObjective = objectiveEl.textContent.trim();
        saveState();
      }
    : null;

  document.getElementById("studentPhoto").src = p.photoUrl || "assets/portrait.jpg";
  document.getElementById("photoOverlay").hidden = !isEditing;
  renderLinksAndMeta();
}

function renderLinksAndMeta() {
  const p = resumeData.personal;
  document.title = `${p.fullName} — CSE Resume & Bio-data`;
  document.getElementById("navBrand").textContent = p.fullName;
  document.getElementById("footerName").textContent = p.fullName;
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  document.getElementById("heroEmailLink").href = `mailto:${p.email}`;
  document.getElementById("contactEmailLink").href = `mailto:${p.email}`;
  document.getElementById("heroPhoneLink").href = `tel:${p.phone}`;
  document.getElementById("contactPhoneLink").href = `tel:${p.phone}`;
  document.getElementById("githubLink").href = p.github || "#";
  document.getElementById("linkedinLink").href = p.linkedin || "#";
  document.getElementById("mailtoDraftBtn").href = `mailto:${p.email}`;

  document.getElementById("projectCount").textContent = resumeData.projects.length;
  document.getElementById("certCount").textContent = resumeData.certifications.length;
}

function renderEducation() {
  const body = document.getElementById("educationBody");
  const editCol = document.querySelector(".edu-table .edit-col");
  editCol.hidden = !isEditing;
  document.getElementById("addEduBtn").hidden = !isEditing;

  body.innerHTML = "";
  resumeData.education.forEach((item) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>
        <div class="edu-degree" data-k="degree" contenteditable="${isEditing}">${escapeHtml(item.degree)}</div>
        <div class="edu-inst" data-k="institution" contenteditable="${isEditing}">${escapeHtml(item.institution)}</div>
      </td>
      <td data-k="boardOrUniversity" contenteditable="${isEditing}">${escapeHtml(item.boardOrUniversity)}</td>
      <td class="mono" data-k="year" contenteditable="${isEditing}">${escapeHtml(item.year)}</td>
      <td class="text-right mono edu-score" data-k="score" contenteditable="${isEditing}">${escapeHtml(item.score)}</td>
      <td data-k="status" contenteditable="${isEditing}">${escapeHtml(item.status)}</td>
      ${
        isEditing
          ? `<td class="no-print"><button type="button" class="danger-btn">Remove</button></td>`
          : ""
      }
    `;

    if (isEditing) {
      tr.querySelectorAll("[data-k]").forEach((cell) => {
        cell.addEventListener("blur", () => {
          item[cell.dataset.k] = cell.textContent.trim();
          saveState();
        });
      });
      tr.querySelector(".danger-btn").addEventListener("click", () => {
        resumeData.education = resumeData.education.filter((e) => e.id !== item.id);
        saveState();
        renderEducation();
      });
    }
    body.appendChild(tr);
  });
}

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  document.getElementById("addSkillBtn").hidden = !isEditing;
  document.getElementById("skillFilters").hidden = isEditing;

  const list =
    skillFilter === "All" || isEditing
      ? resumeData.skills
      : resumeData.skills.filter((s) => s.category === skillFilter);

  grid.innerHTML = "";
  list.forEach((skill) => {
    const card = document.createElement("div");
    card.className = "skill-card";
    card.innerHTML = `
      <div class="skill-head">
        <div>
          <div class="skill-name" data-k="name" contenteditable="${isEditing}">${escapeHtml(skill.name)}</div>
          <div class="skill-cat">${escapeHtml(skill.category)}</div>
        </div>
        <div class="skill-level mono">
          <strong>${escapeHtml(skill.levelLabel)}</strong> &middot; ${Number(skill.proficiency)}%
        </div>
      </div>
      <div class="progress-track" role="progressbar" aria-valuenow="${Number(skill.proficiency)}" aria-valuemin="0" aria-valuemax="100">
        <div class="progress-fill" style="width:${Number(skill.proficiency)}%"></div>
      </div>
      <p class="skill-summary" data-k="summary" contenteditable="${isEditing}">${escapeHtml(skill.summary)}</p>
      ${
        isEditing
          ? `<div class="skill-edit-controls no-print">
               <input type="range" min="10" max="100" value="${Number(skill.proficiency)}" aria-label="${escapeHtml(skill.name)} proficiency" />
               <button type="button" class="danger-btn">Remove</button>
             </div>`
          : ""
      }
    `;

    if (isEditing) {
      card.querySelectorAll("[data-k]").forEach((el) => {
        el.addEventListener("blur", () => {
          skill[el.dataset.k] = el.textContent.trim();
          saveState();
        });
      });
      card.querySelector('input[type="range"]').addEventListener("input", (e) => {
        const val = Number(e.target.value);
        skill.proficiency = val;
        skill.levelLabel = levelFromScore(val);
        saveState();
        card.querySelector(".progress-fill").style.width = `${val}%`;
        card.querySelector(".skill-level").innerHTML = `<strong>${escapeHtml(skill.levelLabel)}</strong> &middot; ${val}%`;
      });
      card.querySelector(".danger-btn").addEventListener("click", () => {
        resumeData.skills = resumeData.skills.filter((s) => s.id !== skill.id);
        saveState();
        renderSkills();
      });
    }

    grid.appendChild(card);
  });
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  document.getElementById("addProjectBtn").hidden = !isEditing;
  document.getElementById("projectFilters").hidden = isEditing;

  const list =
    projectFilter === "All" || isEditing
      ? resumeData.projects
      : resumeData.projects.filter((p) => p.category === projectFilter);

  grid.innerHTML = "";
  list.forEach((proj) => {
    const article = document.createElement("article");
    article.className = "project-card";
    const thumbHtml = proj.imageUrl
      ? `<img src="${escapeHtml(proj.imageUrl)}" alt="${escapeHtml(proj.title)} preview" />`
      : createBstSvg();

    article.innerHTML = `
      <div class="project-thumb no-print">${thumbHtml}</div>
      <div class="project-body">
        <div class="project-meta">
          <span class="cat">${escapeHtml(proj.category)}</span> &middot;
          <span class="mono">${escapeHtml(proj.year)}</span> &middot;
          <span data-k="role" contenteditable="${isEditing}">${escapeHtml(proj.role)}</span>
        </div>
        <h3 class="project-title" data-k="title" contenteditable="${isEditing}">${escapeHtml(proj.title)}</h3>
        <p class="project-desc" data-k="shortDescription" contenteditable="${isEditing}">${escapeHtml(proj.shortDescription)}</p>
        <div class="project-foot">
          <span class="project-tech">${escapeHtml(proj.technologies.join(" · "))}</span>
          ${
            isEditing
              ? `<button type="button" class="danger-btn no-print">Remove</button>`
              : `<button type="button" class="link-btn no-print view-proj-btn">View Details &rarr;</button>`
          }
        </div>
      </div>
    `;

    if (isEditing) {
      article.querySelectorAll("[data-k]").forEach((el) => {
        el.addEventListener("blur", () => {
          const k = el.dataset.k;
          proj[k] = el.textContent.trim();
          if (k === "shortDescription") proj.fullDescription = proj[k];
          saveState();
        });
      });
      article.querySelector(".danger-btn").addEventListener("click", () => {
        resumeData.projects = resumeData.projects.filter((p) => p.id !== proj.id);
        saveState();
        renderProjects();
        renderLinksAndMeta();
      });
    } else {
      article.querySelector(".view-proj-btn").addEventListener("click", () => openProjectModal(proj));
    }

    grid.appendChild(article);
  });
}

function renderCredentials() {
  document.getElementById("addCertBtn").hidden = !isEditing;
  document.getElementById("addAchBtn").hidden = !isEditing;

  const certList = document.getElementById("certList");
  certList.innerHTML = "";
  resumeData.certifications.forEach((cert) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="item-title" data-k="title" contenteditable="${isEditing}">${escapeHtml(cert.title)}</div>
      <div class="item-meta">
        <span data-k="issuer" contenteditable="${isEditing}">${escapeHtml(cert.issuer)}</span> &middot;
        <span data-k="date" contenteditable="${isEditing}">${escapeHtml(cert.date)}</span>
        ${cert.credentialId ? ` &middot; <span class="mono" data-k="credentialId" contenteditable="${isEditing}">${escapeHtml(cert.credentialId)}</span>` : ""}
      </div>
      ${isEditing ? `<div class="item-edit-row no-print"><button type="button" class="danger-btn">Remove</button></div>` : ""}
    `;
    if (isEditing) {
      li.querySelectorAll("[data-k]").forEach((el) => {
        el.addEventListener("blur", () => {
          cert[el.dataset.k] = el.textContent.trim();
          saveState();
        });
      });
      li.querySelector(".danger-btn").addEventListener("click", () => {
        resumeData.certifications = resumeData.certifications.filter((c) => c.id !== cert.id);
        saveState();
        renderCredentials();
        renderLinksAndMeta();
      });
    }
    certList.appendChild(li);
  });

  const achList = document.getElementById("achList");
  achList.innerHTML = "";
  resumeData.achievements.forEach((ach) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="item-title" data-k="title" contenteditable="${isEditing}">${escapeHtml(ach.title)}</div>
      <div class="item-meta">
        <strong data-k="organization" contenteditable="${isEditing}">${escapeHtml(ach.organization)}</strong> &middot;
        <span data-k="date" contenteditable="${isEditing}">${escapeHtml(ach.date)}</span>
      </div>
      <p class="item-desc" data-k="description" contenteditable="${isEditing}">${escapeHtml(ach.description)}</p>
      ${isEditing ? `<div class="item-edit-row no-print"><button type="button" class="danger-btn">Remove</button></div>` : ""}
    `;
    if (isEditing) {
      li.querySelectorAll("[data-k]").forEach((el) => {
        el.addEventListener("blur", () => {
          ach[el.dataset.k] = el.textContent.trim();
          saveState();
        });
      });
      li.querySelector(".danger-btn").addEventListener("click", () => {
        resumeData.achievements = resumeData.achievements.filter((a) => a.id !== ach.id);
        saveState();
        renderCredentials();
      });
    }
    achList.appendChild(li);
  });
}

function renderInbox() {
  const toggleBtn = document.getElementById("toggleInboxBtn");
  const form = document.getElementById("contactForm");
  const inbox = document.getElementById("inboxPanel");

  toggleBtn.textContent = showingInbox
    ? "Back to Form"
    : `Saved Messages (${savedMessages.length})`;
  form.hidden = showingInbox;
  inbox.hidden = !showingInbox;

  if (!showingInbox) return;
  if (savedMessages.length === 0) {
    inbox.innerHTML = `<div class="inbox-empty">No messages saved yet. Submit the form to test local storage.</div>`;
    return;
  }

  inbox.innerHTML = "";
  savedMessages.forEach((msg) => {
    const div = document.createElement("div");
    div.className = "inbox-item";
    div.innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:12px;align-items:start;">
        <div>
          <strong style="color:#0f172a;font-size:0.9rem;">${escapeHtml(msg.subject)}</strong>
          <div style="font-size:0.76rem;color:#64748b;">${escapeHtml(msg.name)} &middot; ${escapeHtml(msg.email)} &middot; ${escapeHtml(msg.sentAt)}</div>
        </div>
        <button type="button" class="danger-btn">Delete</button>
      </div>
      <p style="margin-top:8px;font-size:0.86rem;color:#334155;">${escapeHtml(msg.message)}</p>
    `;
    div.querySelector(".danger-btn").addEventListener("click", () => {
      savedMessages = savedMessages.filter((m) => m.id !== msg.id);
      saveMessages();
      renderInbox();
    });
    inbox.appendChild(div);
  });
}

function renderAll() {
  document.body.classList.toggle("is-editing", isEditing);
  document.getElementById("editToggleBtn").textContent = isEditing ? "Done Editing" : "Edit Resume";
  document.getElementById("editBanner").hidden = !isEditing;

  renderPersonal();
  renderEducation();
  renderSkills();
  renderProjects();
  renderCredentials();
  renderInbox();
}

// Project Modal
function openProjectModal(proj) {
  document.getElementById("modalMeta").textContent = `${proj.category} · ${proj.year} · ${proj.role}`;
  document.getElementById("modalTitle").textContent = proj.title;
  document.getElementById("modalDescription").textContent = proj.fullDescription || proj.shortDescription;
  document.getElementById("modalTech").textContent = proj.technologies.join(" · ");

  const imgWrap = document.getElementById("modalImageWrap");
  imgWrap.innerHTML = proj.imageUrl
    ? `<img src="${escapeHtml(proj.imageUrl)}" alt="${escapeHtml(proj.title)}" />`
    : "";

  const ul = document.getElementById("modalHighlights");
  ul.innerHTML = "";
  (proj.highlights || []).forEach((h) => {
    const li = document.createElement("li");
    li.textContent = h;
    ul.appendChild(li);
  });

  const repoLink = document.getElementById("modalRepoLink");
  repoLink.href = proj.repoUrl || "#";
  repoLink.hidden = !proj.repoUrl;

  document.getElementById("projectModal").hidden = false;
}

function closeProjectModal() {
  document.getElementById("projectModal").hidden = true;
}

// Event Wiring
document.getElementById("editToggleBtn").addEventListener("click", () => {
  isEditing = !isEditing;
  if (!isEditing) showToast("Changes saved locally.");
  renderAll();
});

document.getElementById("doneEditingBtn").addEventListener("click", () => {
  isEditing = false;
  showToast("Changes saved locally.");
  renderAll();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  resumeData = structuredClone(DEFAULT_DATA);
  isEditing = false;
  showToast("Restored default sample resume.");
  renderAll();
});

document.getElementById("printBtn").addEventListener("click", () => {
  if (isEditing) {
    isEditing = false;
    renderAll();
  }
  setTimeout(() => window.print(), 60);
});

// Mobile menu
const menuToggleBtn = document.getElementById("menuToggleBtn");
const mobileNav = document.getElementById("mobileNav");
menuToggleBtn.addEventListener("click", () => {
  const nextHidden = !mobileNav.hidden;
  mobileNav.hidden = nextHidden;
  menuToggleBtn.setAttribute("aria-expanded", String(!nextHidden));
});
mobileNav.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    mobileNav.hidden = true;
    menuToggleBtn.setAttribute("aria-expanded", "false");
  });
});

// Photo upload
document.getElementById("photoUploadInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file || !file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = () => {
    resumeData.personal.photoUrl = reader.result;
    saveState();
    renderPersonal();
    showToast("Updated photograph.");
  };
  reader.readAsDataURL(file);
  e.target.value = "";
});

// JSON Backup / Import
document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(resumeData, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "resume-backup.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Downloaded JSON backup.");
});

document.getElementById("importJsonInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!parsed.personal || !Array.isArray(parsed.skills)) throw new Error("Invalid");
      resumeData = parsed;
      saveState();
      renderAll();
      showToast("Imported resume from JSON.");
    } catch {
      showToast("Invalid resume JSON file.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

// Filter tabs
document.getElementById("skillFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-tab");
  if (!btn) return;
  skillFilter = btn.dataset.filter;
  document.querySelectorAll("#skillFilters .filter-tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  renderSkills();
});

document.getElementById("projectFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-tab");
  if (!btn) return;
  projectFilter = btn.dataset.filter;
  document.querySelectorAll("#projectFilters .filter-tab").forEach((t) => t.classList.remove("active"));
  btn.classList.add("active");
  renderProjects();
});

// Add item buttons
document.getElementById("addEduBtn").addEventListener("click", () => {
  resumeData.education.unshift({
    id: `edu-${Date.now()}`,
    degree: "New Qualification",
    institution: "Institution Name",
    boardOrUniversity: "University / Board",
    year: "2026",
    score: "0.0 CGPA",
    status: "Completed",
  });
  saveState();
  renderEducation();
});

document.getElementById("addSkillBtn").addEventListener("click", () => {
  resumeData.skills.push({
    id: `skill-${Date.now()}`,
    name: "New Skill",
    category: "Languages",
    proficiency: 75,
    levelLabel: "Intermediate",
    summary: "Short description of your practical experience.",
  });
  saveState();
  renderSkills();
});

document.getElementById("addProjectBtn").addEventListener("click", () => {
  resumeData.projects.unshift({
    id: `proj-${Date.now()}`,
    title: "New Academic Project",
    category: "Web",
    year: "2026",
    role: "Solo Developer",
    shortDescription: "Brief summary of the problem solved and implementation.",
    fullDescription: "Brief summary of the problem solved and implementation.",
    highlights: ["Key engineering highlight."],
    technologies: ["HTML", "CSS", "JavaScript"],
    imageUrl: "",
    repoUrl: "https://github.com/",
  });
  saveState();
  renderProjects();
  renderLinksAndMeta();
});

document.getElementById("addCertBtn").addEventListener("click", () => {
  resumeData.certifications.unshift({
    id: `cert-${Date.now()}`,
    title: "New Certification",
    issuer: "Issuing Organization",
    date: "2026",
    credentialId: "CERT-ID",
  });
  saveState();
  renderCredentials();
  renderLinksAndMeta();
});

document.getElementById("addAchBtn").addEventListener("click", () => {
  resumeData.achievements.unshift({
    id: `ach-${Date.now()}`,
    title: "New Achievement",
    organization: "Organization / Fest Name",
    date: "2026",
    description: "Short description of your accomplishment.",
  });
  saveState();
  renderCredentials();
});

// Copy email & phone
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const key = btn.dataset.copy;
    const val = resumeData.personal[key];
    try {
      await navigator.clipboard.writeText(val);
      btn.textContent = "Copied";
      setTimeout(() => (btn.textContent = "Copy"), 1600);
    } catch {
      showToast(val);
    }
  });
});

// Contact form
document.getElementById("toggleInboxBtn").addEventListener("click", () => {
  showingInbox = !showingInbox;
  renderInbox();
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const subject = document.getElementById("senderSubject").value.trim() || "Resume Inquiry";
  const message = document.getElementById("senderMessage").value.trim();
  const errEl = document.getElementById("formError");
  const okEl = document.getElementById("formSuccess");

  errEl.hidden = true;
  okEl.hidden = true;

  if (name.length < 2) {
    errEl.textContent = "Please enter your full name.";
    errEl.hidden = false;
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errEl.textContent = "Please enter a valid email address.";
    errEl.hidden = false;
    return;
  }
  if (message.length < 8) {
    errEl.textContent = "Please write a message of at least 8 characters.";
    errEl.hidden = false;
    return;
  }

  savedMessages.unshift({
    id: `msg-${Date.now()}`,
    name,
    email,
    subject,
    message,
    sentAt: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
  });
  saveMessages();
  renderInbox();

  okEl.textContent = `Message saved locally for ${name}. View it under Saved Messages.`;
  okEl.hidden = false;
  e.target.reset();
  showToast("Message saved to local inbox.");
});

// Modal close wiring
document.getElementById("modalCloseBtn").addEventListener("click", closeProjectModal);
document.getElementById("modalCloseBtn2").addEventListener("click", closeProjectModal);
document.getElementById("projectModal").addEventListener("click", (e) => {
  if (e.target.id === "projectModal") closeProjectModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeProjectModal();
});

// Initial render
renderAll();
