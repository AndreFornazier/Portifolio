const projects = [
  {
    title: "Lernen4Change",
    category: "software",
    icon: "📚",
    image: "assets/images/lernen4change.png",
    type: "Aplicativo educacional",
    github: "https://github.com/AndreFornazier",
    description: "Protótipo de app educacional com assistente virtual e IA para apoiar alunos, professores e instituições.",
    tags: ["Android", "Java/Kotlin", "IA", "Educação"],
    details: [
      "Fluxo com boas-vindas, escolha de perfil e menu principal.",
      "Ideia voltada para planejamento de aulas, auxílio nos estudos e suporte educacional.",
      "Projeto pensado para apresentação, validação e evolução em desafios de inovação."
    ]
  },
  {
    title: "Jogos Digitais em Unity",
    category: "jogos",
    icon: "🎮",
    image: "assets/images/unity-games.png",
    type: "Game development",
    github: "https://github.com/AndreFornazier/WarInTheShadow/tree/main",
    description: "Projetos 2D e 3D desenvolvidos com foco em mecânicas, prototipagem e apresentação de jogos.",
    tags: ["Unity", "C#", "Game Design", "2D/3D"],
    details: [
      "Criação de mecânicas, movimentação, sistemas de pontuação e interfaces.",
      "Experiência com protótipos de jogos e apresentação em eventos.",
      "Base técnica formada no curso de Programação de Jogos Digitais."
    ]
  },
  {
    title: "Robótica com Spike Prime",
    category: "robotica",
    icon: "🤖",
    image: "assets/images/robotica-spike.png",
    type: "Educação tecnológica",
    github: "https://github.com/AndreFornazier/AULAS_SPIKE-PRIME/tree/master",
    description: "Aulas e atividades com LEGO Spike Prime programado em Python, unindo lógica, sensores e desafios práticos.",
    tags: ["Python", "Spike Prime", "Robótica", "Ensino"],
    details: [
      "Atividades práticas com motores, sensores e resolução de problemas.",
      "Aplicação de pensamento computacional e trabalho em equipe.",
      "Experiência em mentoria e competições de robótica."
    ]
  },
  {
    title: "Segurança Industrial por Voz",
    category: "robotica",
    icon: "🛑",
    image: "assets/images/seguranca-voz.png",
    type: "Automação e prototipagem",
    github: "https://github.com/AndreFornazier/Seguran-aIndustrialporVoz",
    description: "Protótipo com ESP32, sensores de som e relés para simular parada de emergência em ambiente industrial.",
    tags: ["ESP32", "Sensores", "C++", "Automação"],
    details: [
      "Leitura de sensores de som e controle de relés.",
      "Foco em segurança, prototipagem rápida e validação técnica.",
      "Projeto inspirado em aplicações de NR10/NR12 e automação industrial."
    ]
  },
  {
    title: "LiftVision Control",
    category: "software",
    icon: "🏗️",
    image: "assets/images/liftvision.png",
    type: "Sistema de inovação",
    github: "https://github.com/AndreFornazier/Grand_Prix.2026",
    description: "Conceito de solução para inspeção e automação no içamento de cargas com visão computacional e apoio por drone.",
    tags: ["IA", "Web", "Inovação", "Segurança"],
    details: [
      "Ideia voltada para reduzir exposição de pessoas em áreas de risco.",
      "Interface web para demonstrar operação, imagens e controle.",
      "Aplicação de storytelling técnico para apresentação de solução.",
      "Link: https://andrefornazier.github.io/Grand_Prix.2026/"
    ]
  },
  {
    title: "Edição de Vídeo para SENAI",
    category: "midia",
    icon: "🎬",
    image: "assets/images/edicao-video.png",
    type: "Audiovisual",
    github: "https://github.com/AndreFornazier",
    description: "Edição de vídeos institucionais e materiais visuais para comunicação de projetos e eventos.",
    tags: ["Premiere", "After Effects", "Photoshop"],
    details: [
      "Organização de cortes, legendas, ritmo e apresentação visual.",
      "Experiência em vídeos para redes sociais e apresentações.",
      "Apoio na comunicação de projetos técnicos de forma mais clara.",
      "Link: https://drive.google.com/drive/folders/1jMBy5v_veWqx07uQVIBjZiVjpvSJH4ZB?usp=drive_link"
    ]
  }
];

const qs = (s, el = document) => el.querySelector(s);
const qsa = (s, el = document) => [...el.querySelectorAll(s)];

const grid = qs("#projectsGrid");
const modal = qs("#projectModal");
const modalContent = qs("#modalContent");

function renderProjects(filter = "todos"){
  grid.innerHTML = projects
    .filter(project => filter === "todos" || project.category === filter)
    .map((project, index) => `
      <article class="project-card reveal show" style="transition-delay:${index * 60}ms">
        <div class="project-card__top">
          <div class="project-card__icon">
            ${project.image ? `<img src="${project.image}" alt="${project.title}">` : project.icon}
          </div>
          <span class="project-card__category">${project.type}</span>
        </div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-card__tags">
          ${project.tags.map(tag => `<span class="project-card__tag">${tag}</span>`).join("")}
        </div>
        <div class="project-actions">
          <button class="project-card__btn" type="button" data-project="${index}" title="Ver detalhes">i</button>
          <a class="project-github" href="${project.github}" target="_blank" rel="noreferrer" title="Ver GitHub">
            <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.6 2.8 3.4 2 .1-.7.4-1.2.7-1.5-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.4 5.9.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/>
            </svg>
          </a>
        </div>
      </article>
    `).join("");
}

function openProject(index){
  const project = projects[index];
  modalContent.innerHTML = `
    <div class="modal__body">
      <p class="eyebrow">${project.type}</p>
      ${project.image ? `<img class="modal__image" src="${project.image}" alt="${project.title}">` : ""}
      <h3>${project.icon} ${project.title}</h3>
      <p>${project.description}</p>
      <div class="modal__meta">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
      <ul class="modal__list">${project.details.map(item => `<li>${item}</li>`).join("")}</ul>
    </div>
  `;
  modal.showModal();
}

function setTheme(next){
  document.documentElement.dataset.theme = next;
  localStorage.setItem("portfolio-theme", next);
  qs("#themeBtn").textContent = next === "light" ? "☀" : "☾";
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();

  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  setTheme(savedTheme);

  qs("#year").textContent = new Date().getFullYear();

  qs("#menuBtn").addEventListener("click", () => qs("#nav").classList.toggle("open"));

  qsa(".nav a").forEach(link => {
    link.addEventListener("click", () => qs("#nav").classList.remove("open"));
  });

  qs("#themeBtn").addEventListener("click", () => {
    const current = document.documentElement.dataset.theme || "dark";
    setTheme(current === "light" ? "dark" : "light");
  });

  qsa(".filter").forEach(button => {
    button.addEventListener("click", () => {
      qsa(".filter").forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });

  document.addEventListener("click", event => {
    const detailButton = event.target.closest("[data-project]");
    if(detailButton) openProject(Number(detailButton.dataset.project));
  });

  qs("#modalClose").addEventListener("click", () => modal.close());

  const toTop = qs("#toTop");
  window.addEventListener("scroll", () => {
    qs("#topbar").classList.toggle("is-scrolled", window.scrollY > 20);
    toTop.classList.toggle("show", window.scrollY > 500);
  });
  toTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add("show");
    });
  }, {threshold: .12});

  qsa(".reveal").forEach(el => observer.observe(el));

  if("serviceWorker" in navigator){
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
});
