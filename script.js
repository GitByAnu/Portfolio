// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


// ========== HAMBURGER MENU ==========
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");     // FIXED
  hamburger.classList.toggle("active");  // FIXED
});

// Close menu on click
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.classList.remove("active");
  });
});


// ========== ACTIVE NAV LINK ==========
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});


// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});


// ========== SCROLL REVEAL ==========
const reveals = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;

  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < triggerBottom) {
      el.classList.add("visible"); // FIXED
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


// ========== SKILLS TABS ==========
const tabButtons = document.querySelectorAll(".tab-btn");
const skillsGrid = document.getElementById("skillsGrid");

const skillsData = {
  languages: [
    { name: "Java", icon: "devicon-java-plain colored" },
    { name: "Python", icon: "devicon-python-plain colored" },
    { name: "C++", icon: "devicon-cplusplus-plain colored" },
    { name: "C", icon: "devicon-c-plain colored" }
  ],

  frontend: [
    { name: "HTML", icon: "devicon-html5-plain colored" },
    { name: "CSS", icon: "devicon-css3-plain colored" },
    { name: "JavaScript", icon: "devicon-javascript-plain colored" },
    { name: "TypeScript", icon: "devicon-typescript-plain colored" },
    { name: "React", icon: "devicon-react-original colored" }
  ],

  backend: [
    { name: "Node.js", icon: "devicon-nodejs-plain colored" },
    { name: "Express", icon: "devicon-express-original" },
    { name: "Firebase", icon: "devicon-firebase-plain colored" }
  ],

  database: [
    { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
    { name: "MySQL", icon: "devicon-mysql-plain colored" },
    { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
    { name: "Oracle", icon: "devicon-oracle-original colored" }
  ],

  aiml: [
   { name: "Machine Learning", icon: "brain", type: "lucide" },
   { name: "NLP", icon: "message-circle", type: "lucide" },
   { name: "Scikit-learn", icon: "devicon-scikitlearn-plain colored" },
   { name: "Pandas", icon: "devicon-pandas-plain colored" },
   { name: "NumPy", icon: "devicon-numpy-plain colored" }
 ],

  tools: [
    { name: "Git", icon: "devicon-git-plain colored" },
    { name: "GitHub", icon: "devicon-github-original" },
    { name: "VS Code", icon: "devicon-vscode-plain colored" }
  ],

  design: [
    { name: "Figma", icon: "devicon-figma-plain colored" },
    { name: "Canva", icon: "devicon-canva-plain colored" }
  ],

  cs: [
    { name: "DSA", icon: "devicon-cplusplus-plain colored" },
    { name: "OOPs", icon: "devicon-java-plain colored" },
    { name: "Operating Systems", icon: "devicon-linux-plain colored" },
    { name: "Computer Networks", icon: "devicon-networkx-plain" }
  ]
};

function renderSkills(category) {
  skillsGrid.innerHTML = "";

  skillsData[category].forEach(skill => {
    const div = document.createElement("div");
    div.classList.add("skill-item");

    let iconHTML = "";

    // ✅ If it's a lucide icon
    if (skill.type === "lucide") {
      iconHTML = `<i data-lucide="${skill.icon}"></i>`;
    } 
    // ✅ Otherwise devicon
    else {
      iconHTML = `<i class="${skill.icon}"></i>`;
    }

    div.innerHTML = `
      <div class="skill-icon">
        ${iconHTML}
      </div>
      <span class="skill-name">${skill.name}</span>
    `;

    skillsGrid.appendChild(div);
  });

  // ✅ VERY IMPORTANT (this was missing sometimes)
  if (window.lucide) {
    lucide.createIcons();
  }
}

// Default
renderSkills("languages");

tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".tab-btn.active").classList.remove("active");
    button.classList.add("active");

    const tab = button.dataset.tab;
    renderSkills(tab);
  });
});


// ========== SCROLL TO TOP ==========
const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("visible"); // FIXED
  } else {
    scrollTopBtn.classList.remove("visible");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});