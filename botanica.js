// RNCWEB • desenho botânico em coordenadas locais, com variação reproduzível
const { sin, cos, PI } = Math,
  volta = PI * 2;
export function pincel(c, semente = 154) {
  const sorte = () =>
    (semente = (Math.imul(semente, 1664525) + 1013904223) >>> 0) / 4294967296;
  function local(x, y, angulo, sx, sy, pintar) {
    c.save();
    c.translate(x, y);
    c.rotate(angulo);
    c.scale(sx, sy);
    pintar();
    c.restore();
  }
  function degradar(g, cores) {
    cores.forEach((cor, i) => g.addColorStop(i / (cores.length - 1), cor));
    return g;
  }
  const linear = (x, y, a, b, ...cores) =>
    degradar(c.createLinearGradient(x, y, a, b), cores);
  const radial = (x, y, r, ...cores) =>
    degradar(c.createRadialGradient(x, y, 0, x, y, r), cores);
  function curva(d, cor, largura = 0) {
    const caminho = new Path2D(d);
    if (largura) {
      c.strokeStyle = cor;
      c.lineWidth = largura;
      c.stroke(caminho);
    } else {
      c.fillStyle = cor;
      c.fill(caminho);
    }
    return caminho;
  }
  function ponto(x, y, r, cor, altura = r, a = 0) {
    c.fillStyle = cor;
    c.beginPath();
    c.ellipse(x, y, r, altura, a, 0, volta);
    c.fill();
  }
  function haste(d, r = 10) {
    for (const [k, cor] of [
      [1, "#392110"],
      [0.91, "#68601d"],
      [0.68, "#8d8526"],
      [0.5, "#454610"],
      [0.2, "#6e681e"],
    ])
      curva(d, cor, r * k);
    c.save();
    c.translate(-r * 0.27, 0);
    curva(d, "#fff8af99", r * 0.12);
    c.restore();
  }
  function rosa(x, y, a, r, achatamento = 1) {
    local(x, y, a, r / 90, (achatamento * r) / 90, () => {
      ponto(
        0,
        0,
        90,
        radial(-8, -23, 112, "#8d3215", "#d45731", "#712924", "#64231400"),
      );
      for (let j = 0; j < 6; j++) {
        const raio = [1, 0.84, 0.66, 0.48, 0.31, 0.16][j],
          n = [7, 7, 6, 5, 4, 3][j];
        for (let i = 0; i < n; i++) {
          const ang = (volta * i) / n + j * 1.67 + sorte() * 0.32;
          local(
            j * 1.2,
            -1.7 * j,
            ang,
            raio * (0.86 + sorte() * 0.25),
            raio * (0.84 + sorte() * 0.24),
            () => {
              const u = sorte() * 15;
              const p = new Path2D(
                `M-56 -20 C-78 -51 -54 -88 -26 -86 Q-13 -98 4 -89 Q25 ${-98 + u} 42 -78 C75 -62 59 -22 39 -11 Q6 15 -56 -20`,
              );
              c.shadowColor = "#5c1c1190";
              c.shadowBlur = 8 * raio;
              c.shadowOffsetY = 4 * raio;
              c.fillStyle = radial(
                10,
                -13,
                86,
                "#752517",
                "#a73519",
                "#ec6743",
                "#ff8860",
                "#ffbd95",
                "#ffe6c8",
              );
              c.fill(p);
              c.shadowColor = "transparent";
              c.save();
              c.clip(p);
              for (let k = 0; k < 120; k++) {
                const q = (sorte() - 0.5) * 156;
                curva(
                  `M${q} -100 Q${q * 0.96 + 8} -64 ${q * 0.14} -9`,
                  sorte() > 0.36 ? "#fff8ce38" : "#8224082a",
                  0.2 + sorte() * 0.74,
                );
              }
              c.fillStyle = linear(
                -53,
                -30,
                49,
                -67,
                "#65140074",
                "#fff1b509",
                "#ac2e192e",
                "#ffdbc630",
              );
              c.fill(p);
              c.restore();
              const labio = new Path2D(
                `M-58 -48 Q-50 ${-83 + u} -22 -77 C-10 -77 -9 -88 11 -82 Q52 -90 58 -51 C58 -82 46 -76 35 -87 Q21 -96 4 -89 Q-14 -96 -26 -86 Q-57 -78 -58 -48`,
              );
              c.fillStyle = linear(
                -53,
                -74,
                58,
                -87,
                "#9c3514",
                "#ffe4c6",
                "#ffb181",
                "#fff7dc",
                "#ffbc89",
              );
              c.fill(labio);
              c.strokeStyle = "#fff6d4a1";
              c.lineWidth = 1.2;
              c.stroke(p);
            },
          );
        }
      }
    });
  }
  function margarida(x, y, a, r, laranja = false) {
    local(x, y, a, r / 40, r / 43, () => {
      const n = laranja ? 10 : 22;
      for (let i = 0; i < n; i++)
        local(
          0,
          0,
          (i * volta) / n + sorte() * 0.1,
          laranja ? 1.92 : 1,
          0.79 + sorte() * 0.32,
          () => {
            const forma =
              "M0 0 C-5 -6 -12 -40 -4 -39 Q-1 -42 2 -39 C10 -45 6 -7 0 0";
            c.shadowColor = "#6137058c";
            c.shadowBlur = 3;
            curva(
              forma,
              laranja
                ? linear(-5, -12, 5, -35, "#a84a0f", "#f38b25", "#ffdd80")
                : linear(-5, -9, 5, -35, "#a57336", "#fff0cf", "#fffdf0"),
            );
            c.shadowBlur = 0;
            for (let i = -4; i <= 4; i += 1.1)
              curva(`M0 -5 Q${i * 1.8} -29 ${i} -38`, "#87481757", 0.47);
          },
        );
      ponto(0, 0, 11, radial(-3, -6, 13, "#fff280", "#ffad04", "#6a3200"));
      for (let i = 0; i < 100; i++) {
        const a = sorte() * volta,
          l = sorte() * 10;
        ponto(
          l * cos(a),
          l * sin(a),
          1,
          sorte() > 0.48 ? "#994b0c" : "#ffdc67",
        );
      }
    });
  }
  function ramo(x, y, a, l) {
    local(x, y, a, l / 200, l / 200, () => {
      curva("M0 0 Q-36 -77 0 -179", "#564525", 2);
      for (let i = 1; i <= 9; i++) {
        const lado = i % 2 ? 1 : -1;
        local(
          -sin(i * 0.31) * 16,
          -i * 19,
          lado * (0.84 + sorte() * 0.6),
          0.88,
          1,
          () => {
            const matiz = sorte() > 0.45;
            const d = "M0 0 C-22 -11 -32 -44 -4 -53 C20 -64 35 -22 0 0";
            curva(
              d,
              linear(
                -18,
                -10,
                20,
                -42,
                ...(matiz
                  ? ["#243933", "#61776c", "#9caa8b"]
                  : ["#142d16", "#556529", "#918b44"]),
              ),
            );
            curva("M0 0Q7 -22 -4 -51", "#f3df956e", 0.9);
            for (let i = 1; i < 7; i++)
              curva(`M1 ${-i * 6}l${i % 2 ? 14 : -13} -9`, "#ffffac54", 0.52);
          },
        );
      }
    });
  }
  function mosquitinho(x, y, a, l) {
    local(x, y, a, l / 160, l / 160, () => {
      function galho(x, y, angulo, r, n) {
        const u = x + r * sin(angulo),
          v = y - r * cos(angulo);
        curva(`M${x} ${y} L${u} ${v}`, "#72531e", n * 0.37 + 0.5);
        if (n) {
          for (let i = -1; i <= 1; i++)
            galho(
              u,
              v,
              angulo + i * (0.26 + sorte() * 0.5),
              r * (0.54 + sorte() * 0.23),
              n - 1,
            );
        } else {
          ponto(u, v, 3.6, "#956a30");
          for (let i = 0; i < 5; i++)
            ponto(
              u + cos(i * 1.26) * 2.6,
              v + sin(i * 1.26) * 2.6,
              sorte() * 1.7 + 1.1,
              i % 2 ? "#fff8e4" : "#f7cd85",
            );
        }
      }
      galho(0, 0, 0, 55, 4);
    });
  }
  return { rosa, margarida, ramo, mosquitinho, haste };
}
export function granulo(tela) {
  const c = tela.getContext("2d");
  const pixels = c.getImageData(0, 0, tela.width, tela.height);
  const d = pixels.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const v = (Math.random() + Math.random() - 1) * 26;
    d[i] += v;
    d[i + 1] += v;
    d[i + 2] += v;
  }
  c.putImageData(pixels, 0, 0);
}
