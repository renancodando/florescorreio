# RNCWEB · Flores pelo correio

Catálogo em HTML, CSS e JavaScript nativo, sem compilação. Use um servidor HTTP na raiz, por exemplo `python -m http.server 3000`.

## Como editar

- Em `catalogo.js`, altere o telefone de teste, o preço da entrega e a lista de produtos. Os produtos e valores atuais são demonstrativos.
- Adicione um identificador único e a foto em `produtos/<id>.webp`. O grupo aparece automaticamente nos filtros. Os três destaques da capa são selecionados por identificador em `postal.js`.
- Para mudar os textos sugeridos no cartão, edite `cartao.js`. O cliente pode escrever livremente ou personalizar uma sugestão. O lacre abre o editor e indica se há mensagem guardada.
- A confirmação de flores disponíveis, endereço, horário e pagamento acontece na conversa com a loja. O site prepara uma mensagem e o próprio cliente decide se vai enviar. A sacola mantém quantidades no navegador. O texto do cartão e os dados de entrega ficam na memória da página.

## Arte

A capa usa CSS para as dobras, barbante, lacre e papel perfurado. O grão e as flores são gerados em Canvas. Os desenhos lineares dos selos são produzidos como geometria SVG em JavaScript. O desenho botânico é independente dos produtos e o worker encerra após compor as camadas. Sem OffscreenCanvas, os desenhos são distribuídos em quadros. As fotos são usadas apenas para mostrar produtos. Licenças das fontes em `fontes/`.

## Testes

Foram verificados a abertura pelo lacre, as sugestões, a edição de cartão, o fechamento pelo teclado, os filtros, a sacola após recarregar a página e o valor do pedido com entrega. Testes locais em Chromium, com interceptação do link do WhatsApp, sem envio de mensagens. Larguras avaliadas de 320 a 2560 px.

### Medições de laboratório

Lighthouse 12.8.2 com perfil mobile padrão em Chromium headless e servidor local. O INP foi registrado à parte com web-vitals em dez toques automatizados, com tela emulada de 390 × 844. Não há medições de campo.

| Rodada | Desempenho | Acessibilidade | LCP | CLS | TBT | INP |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Antes dos ajustes de carregamento | 91 | 100 | 2,01 s | 0 | 321 ms | 272 ms |
| Com espaço reservado para a vitrine | 75 | 100 | 3,63 s | 0 | 567 ms | 224 ms |
| Com prioridade para a fonte da capa | 92 | 100 | 3,32 s | 0,00018 | 0 ms | 104 ms |

Os resultados variaram entre as execuções. O LCP final excedeu a referência de 2,5 s. Os testes não demonstram desempenho em celulares físicos ou na hospedagem definitiva.
