import { iniciar, vitrine } from "./loja.js";
import { produtos } from "./catalogo.js";
import { montarArte } from "./arte.js";

iniciar();
document.querySelector("aside").innerHTML = ["carmim", "ceu", "afeto"]
  .map((id) => produtos.find((p) => p.id === id))
  .filter(Boolean)
  .map((p) => vitrine(p, true))
  .join("");
const medida = new ResizeObserver(([entrada]) => {
  if (!entrada.contentRect.width) return;
  medida.disconnect();
  montarArte(entrada.target, entrada.contentRect.width);
});
medida.observe(document.querySelector(".arte"));

function gravura(comHaste, petalas = 9) {
  const flor = Array.from(
    { length: petalas },
    (_, i) =>
      `<g transform="rotate(${(i * 360) / petalas} 50 50)"><path d="M50 48C32 26 46 4 50 9Q55 4 59 21Q62 33 50 48Z"/><path d="M50 46Q45 20 50 12M51 41Q55 25 53 17"/></g>`,
  ).join("");
  return `<svg aria-hidden="true" viewBox="0 0 100 110" fill="none" stroke="currentColor" stroke-width="1.7"><g transform="${comHaste ? "translate(5 -4) scale(.78)" : "translate(0 5)"}">${flor}<circle cx="50" cy="50" r="7" fill="currentColor"/></g>${comHaste ? '<path d="M44 40Q43 70 55 105M49 82Q68 81 87 48Q53 52 49 82M52 90Q44 66 11 64Q27 90 52 90M16 67L50 89M81 54L50 82" stroke-width="3"/>' : ""}</svg>`;
}
document.querySelector(".lacre").innerHTML = gravura(false, 8);
document
  .querySelectorAll(".selo")
  .forEach((el, i) => (el.innerHTML = gravura(true, i ? 6 : 12)));
document.querySelector(".relevo").innerHTML = gravura(true) + gravura(true, 12);

const papel = document.querySelector("#papel");
function textura() {
  papel.width = Math.min(innerWidth, 1920);
  papel.height = Math.min(innerHeight, 1200);
  const c = papel.getContext("2d");
  const grao = document.createElement("canvas");
  grao.width = grao.height = 240;
  const g = grao.getContext("2d");
  const dados = g.createImageData(240, 240);
  for (let i = 0; i < dados.data.length; i += 4) {
    const v = Math.random() * 19;
    dados.data[i + 3] = v;
  }
  g.putImageData(dados, 0, 0);
  c.fillStyle = c.createPattern(grao, "repeat");
  c.fillRect(0, 0, papel.width, papel.height);
}
if (window.requestIdleCallback) requestIdleCallback(textura, { timeout: 900 });
else requestAnimationFrame(textura);
let aguardar;
window.addEventListener("resize", () => {
  clearTimeout(aguardar);
  aguardar = setTimeout(textura, 250);
});
const palco = document.querySelector(".palco");
const carta = palco.querySelector(".carta");
palco.onpointermove = (e) => {
  if (
    e.pointerType === "touch" ||
    matchMedia("(prefers-reduced-motion:reduce)").matches
  )
    return;
  carta.style.setProperty(
    "--inclinacao",
    (e.clientX / innerWidth - 0.6) * 4 + "deg",
  );
};
palco.onpointerleave = () => carta.style.removeProperty("--inclinacao");
