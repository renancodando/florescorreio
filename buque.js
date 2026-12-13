import { pincel } from "./botanica.js";
export function desenhar(tela, camada, escala) {
  const c = tela.getContext("2d", { willReadFrequently: true });
  c.scale(escala, escala);
  const { rosa, margarida, ramo, mosquitinho, haste } = pincel(c);
  if (camada === 0) {
    for (const [x, y] of [
      [92, 128],
      [226, 95],
      [361, 96],
      [418, 164],
      [472, 192],
      [254, 163],
      [151, 190],
    ])
      haste(`M248 334 Q${x + 12} 210 ${x} ${y}`, 6);
    ramo(228, 275, -0.93, 230);
    ramo(246, 255, 0.47, 211);
    ramo(244, 293, 0.85, 256);
    ramo(345, 206, 1.82, 168);
    ramo(186, 236, -0.28, 194);
    ramo(288, 253, 1.55, 164);
    mosquitinho(148, 242, -0.45, 147);
    mosquitinho(305, 230, 0.38, 159);
    mosquitinho(283, 281, 1.06, 164);
  } else if (camada === 1) {
    rosa(246, 115, -0.23, 81, 0.9);
    margarida(141, 94, -0.4, 29);
    margarida(344, 118, 0.42, 31);
    margarida(111, 150, 0.3, 57, true);
    rosa(305, 199, 0.44, 73);
    rosa(184, 198, -0.29, 82, 0.93);
    ramo(221, 286, -1.46, 107);
  } else {
    margarida(353, 168, -0.68, 30);
    margarida(252, 194, -0.3, 29);
    margarida(287, 247, 0.32, 39, true);
    margarida(99, 213, 0.24, 29);
    margarida(129, 243, -0.65, 25);
    margarida(379, 228, -0.24, 23);
    mosquitinho(257, 294, -0.07, 86);
    mosquitinho(241, 299, -1.06, 119);
  }
}
