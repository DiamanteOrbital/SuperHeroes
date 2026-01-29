// VARIÁVEIS GLOBAIS:

const audio = document.getElementById("audio-player");
const btnMusic = document.getElementById("btn-music");
const btnMenu = document.getElementById("btn-menu");
const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("article");

// LÓGICA DE ÁUDIO:

// Função para alternar o estado do áudio (Play/Pause);
function toggleAudio() {
  if (audio.paused) {
    audio.play();
    btnMusic.classList.add("active");
  } else {
    audio.pause();
    btnMusic.classList.remove("active");
  }
}

// Evento de clique no botão de música;
btnMusic.addEventListener("click", toggleAudio);

// Tentar iniciar o áudio automaticamente (pode ser bloqueado pelo navegador).
// Se bloqueado, inicia no primeiro clique do usuário na página.
function initAudio() {
  const playPromise = audio.play();
  audio.volume = 0.3;
  if (playPromise !== undefined) {
    playPromise.then(() => {
      btnMusic.classList.add("active");
    }).catch(() => {
      document.addEventListener("click", () => {
        if (audio.paused) {
          audio.play();
          btnMusic.classList.add("active");
        }
      }, { once: true });
    });
  }
}

// Inicializa a lógica de áudio;
initAudio();

// LÓGICA DO MENU:

// Abrir e fechar o menu ao clicar no botão;
btnMenu.addEventListener("click", () => {
  nav.classList.toggle("active");
  btnMenu.classList.toggle("active");
});

// Fechar o menu ao clicar em qualquer link;
navLinks.forEach((linkItem) => {
  linkItem.addEventListener("click", () => {
    nav.classList.remove("active");
    btnMenu.classList.remove("active");
  });
});

// SCROLL SPY:

// Ativa o link na rolagem;
function highlightActiveSection() {
  let scrollY = window.scrollY;
  sections.forEach((currentSection) => {
    const sectionHeight = currentSection.offsetHeight;
    const sectionTop = currentSection.offsetTop - 100;
    const sectionId = currentSection.getAttribute("id");
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document.querySelector(".nav-link a[href*=" + sectionId + "]").parentElement.classList.add("active");
    } else {
      document.querySelector(".nav-link a[href*=" + sectionId + "]").parentElement.classList.remove("active");
    }
  });
}

// Adiciona o evento de scroll;
window.addEventListener("scroll", highlightActiveSection);
