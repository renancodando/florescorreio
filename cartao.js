const frases = {
  Saudade:
    "A saudade apertou e eu quis encurtar a distância. Receba estas flores como um abraço meu.",
  Parabéns:
    "Hoje celebro você e a sorte de acompanhar mais um ano da sua história.",
  Gratidão:
    "Você esteve por perto quando eu mais precisei. Guardo esse carinho comigo.",
};

export function prepararCartao(painel, cartao, salvar) {
  const mensagem = painel.querySelector("textarea");
  const previa = painel.querySelector(".previa");
  const sugestoes = painel.querySelector(".sugestoes");
  mensagem.value = cartao;
  function mostrar() {
    previa.textContent = mensagem.value.trim() || "Para você, com carinho…";
    previa.scrollTop = previa.scrollHeight;
    painel.querySelector("output").textContent =
      mensagem.value.length + " / 280";
    sugestoes.hidden = !!mensagem.value.trim();
  }
  for (const [titulo, texto] of Object.entries(frases)) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = titulo;
    botao.onclick = () => {
      mensagem.value = texto + "\n";
      mostrar();
      mensagem.focus();
    };
    sugestoes.append(botao);
  }
  mensagem.oninput = mostrar;
  mostrar();
  painel.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const texto = mensagem.value.trim();
    document.querySelector(".lacre").classList.toggle("selado", !!texto);
    document.querySelector("header [data-cartao]").textContent = texto
      ? "Editar cartão"
      : "Escrever cartão";
    salvar(texto);
  };
}
