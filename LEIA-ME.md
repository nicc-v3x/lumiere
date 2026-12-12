# LUMIÈRE Skincare Boutique

Projeto fictício de portfólio. Abra `index.html` no navegador; não precisa de internet nem de instalação.

## Onde trocar

| O quê | Onde |
|---|---|
| WhatsApp | `script.js`, no topo (`WHATSAPP_NUMBER` e `WHATSAPP_SHOWN`), mais o número no contato e no JSON-LD do `index.html` |
| Preços do pedido e do kit | objeto `PEDIDO` no topo do `script.js`; os preços dos cards ficam no `index.html` |
| Textos | `index.html` |
| Fotos | `img/` (origem de cada uma no `CREDITOS.md`) |
| Foto do "Monte seu pedido" | trocar pede contornos novos em `CONTORNOS`, no `script.js` |

## Como funciona

- **Abertura:** roda uma vez por visita (até fechar a aba). Não aparece com "reduzir movimento" nem em link direto para uma seção.
- **Monte seu pedido:** monta a mensagem e abre o WhatsApp. Nada do que é digitado é enviado pelo site nem fica salvo.
- **Fontes:** Bodoni Moda e DM Sans, em `fontes/`.

## Dados fictícios

Marca, produtos, preços, prazos, política de troca, retirada combinada, fundadora, Instagram `@lumiere.skincare`, WhatsApp (00) 90000-0000 e domínio `lumiere.exemplo`.

## Antes de publicar

1. Trocar `lumiere.exemplo` pelo endereço real em `index.html` (canonical, Open Graph e JSON-LD), `robots.txt` e `sitemap.xml`. Sem isso, o link compartilhado sai sem imagem.
2. Para o botão do WhatsApp abrir uma conversa de verdade, colocar um número de teste.
3. Não subir a pasta `revisao/`.
4. Num cliente real, o texto de privacidade precisa de validação humana.
