# Restaurante do Jorge

Site estático do Restaurante do Jorge, em Nossa Senhora da Glória, Sergipe.

## Visualizar

Abra `index.html` em um navegador. O site não precisa de instalação, compilação ou dependências. Mantenha a pasta `assets` junto com os arquivos para carregar a logo, as fachadas e o cardápio. As fontes e os ícones ficam dentro do projeto (`fonts.css` e `assets/fonts/`), então o site funciona sem internet e sem depender de CDNs.

## Arquivos

- `index.html`: estrutura, conteúdo e dados do restaurante.
- `styles.css`: identidade visual e adaptações para celular e telas maiores.
- `script.js`: navegação compacta e visualização ampliada do cardápio.
- `assets/`: materiais anexados pelo cliente (logo, fachadas, cardápio, bancada de self-service e foto da vitrine de sobremesas) e ícone do site.
- A seção `#self-service` apresenta a foto da bancada otimizada em múltiplos formatos modernos (`AVIF`, `WebP` e fallback `JPEG` progressivo, com versões responsivas e `loading="lazy"`) e, logo abaixo, o vídeo do YouTube Shorts com carregamento sob demanda (*facade* leve: nenhum script ou `<iframe>` do YouTube é baixado ao abrir o site — o player `youtube-nocookie.com` só é criado quando o visitante clica para assistir).
- A seção `#sobremesas` lista as sobremesas do cardápio (todas a R$ 7,00). Para mudar sabores ou preço, edite a lista `.dessert-list` em `index.html`.
- `fonts.css` e `assets/fonts/`: DM Sans, Playfair Display e os ícones do Bootstrap Icons hospedados localmente (licenças em `assets/fonts/LICENCAS.txt`).
- `_headers`: cabeçalhos de segurança para a hospedagem (veja a seção Segurança).
- A tela inicial apresenta a logo por cerca de um segundo; ela fecha sem animação quando o dispositivo solicita movimento reduzido.
- Animações de entrada: textos, imagens, listas e cartões aparecem suavemente ao rolar a página, em sequência. A lista de elementos animados fica em `revealGroups` no `script.js` e os efeitos no começo do `styles.css`. Quem usa o aparelho com "reduzir movimento" ativado vê tudo sem animação.

## Segurança

- O site é estático: não tem formulário, login, banco de dados nem chamadas a servidores.
- Não há scripts nem estilos inline. Fontes, ícones e scripts principais ficam no próprio projeto. A política de segurança (CSP) no `<meta>` do `index.html` e no `_headers` libera apenas os arquivos do próprio site e, exclusivamente para o vídeo sob demanda do self-service, miniatura (`https://i.ytimg.com`) e quadro incorporado do YouTube (`https://www.youtube-nocookie.com` e `https://www.youtube.com`).
- Todos os links que abrem em nova aba usam `rel="noopener noreferrer"`.
- Cabeçalhos que só funcionam no servidor (`frame-ancestors`, `X-Frame-Options`, `X-Content-Type-Options`, `Strict-Transport-Security`) estão no `_headers`. Netlify e Cloudflare Pages leem esse arquivo sozinhos; em outra hospedagem, copie os mesmos valores para a configuração dela.
- `Strict-Transport-Security` só deve ficar ativo se o site for sempre acessado por HTTPS.
- Ao adicionar qualquer recurso externo (um mapa incorporado, um vídeo, um script), é preciso liberá-lo na CSP, senão o navegador o bloqueia.
- Ao atualizar as fontes ou os ícones, baixe os arquivos novos nos pacotes oficiais e mantenha as licenças.

## Nossos espaços e reservas

- A seção `#espacos` mostra o espaço principal e o espaço para reservas (fotos `assets/espaco-principal.jpeg` e `assets/espaco-reservas.jpeg`). Os textos ficam em `index.html`; se quiser, inclua capacidade de pessoas, horários ou regras de reserva.
- O botão "Faça sua reserva" abre o WhatsApp do restaurante com uma mensagem pronta (dia, horário e número de pessoas). Para mudar a mensagem, edite o trecho depois de `?text=` no link do botão.
