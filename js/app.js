// ---------- Dados dos projetos (texto exibido no bloco "Sobre mim" ao tocar) ----------
const PROJETOS = [
  { titulo: "Redline Store",
    texto: "Loja de periféricos gamer em React + Vite, com catálogo, carrinho e checkout." },
  { titulo: "Pedidos Alfa",
    texto: "Sistema de pedidos em Java com CRUD completo, soft delete e migração para Spring Boot." },
  { titulo: "MetalTech",
    texto: "Projeto Integrador: sistema para uma esteira de triagem, integrando front-end e back-end." }
];

// ---------- Componente: reage a "target encontrado/perdido" ----------
AFRAME.registerComponent("monitor-alvo", {
  init() {
    const status = document.getElementById("status");
    let perdas = 0;
    this.el.addEventListener("targetFound", () => {
      // Detecção concluída: revela os blocos e passa a rastrear a pose
      status.textContent = "Cartão detectado (tracking ativo)";
      status.className = "ok";
      this.el.querySelectorAll("[data-revelar]").forEach(e => e.emit("revelar"));
      console.log(new Date().toISOString(), "targetFound");
    });
    this.el.addEventListener("targetLost", () => {
      perdas++;
      status.textContent = "Cartão perdido (" + perdas + "x) - procurando...";
      status.className = "";
      console.log(new Date().toISOString(), "targetLost", perdas);
    });
  }
});

// ---------- Interação e tratamento de erro ----------
window.addEventListener("DOMContentLoaded", () => {
  const scene = document.querySelector("a-scene");
  document.getElementById("alvo").setAttribute("monitor-alvo", "");

  // Tocar num botão de projeto troca o conteúdo do bloco "Sobre mim"
  document.querySelectorAll(".clicavel").forEach(btn => {
    btn.addEventListener("click", () => {
      const p = PROJETOS[btn.dataset.projeto];
      document.getElementById("detalhe-titulo").setAttribute("value", p.titulo);
      document.getElementById("detalhe-texto").setAttribute("value", p.texto);
    });
  });

  // Erro de câmera ou de arquivo .mind: mensagem clara em vez de tela preta
  scene.addEventListener("arError", () => {
    const e = document.getElementById("erro");
    e.textContent = "Não foi possível iniciar. Permita o uso da câmera e confira se assets/targets/targets.mind existe no repositório.";
    e.classList.remove("hide");
  });
});
