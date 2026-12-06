# Belém Acessível

Aplicativo responsivo em React + Vite. Requisitos: Node.js 20.19+.

## Executar

- `npm install`
- `npm run dev`
- `npm run build`
- `npx vercel --prod`

## Recursos

Busca sem diferenciação de acentos, categorias, favoritos e preferências locais, leitura via Web Speech API, Leaflet com OpenStreetMap, geolocalização por ação do visitante e links de rotas no Google Maps.

## Dados e limitações

Três atrativos reais de Belém. Fontes e créditos estão na tela Preferências. Fotos da Wikimedia Commons sob CC BY-SA 4.0; metadados originais em public/photos. As coordenadas representam os atrativos, não entradas acessíveis. Não há auditoria de acessibilidade física nem informação de funcionamento em tempo real. Fichas de acessibilidade pesquisadas no Passaporte Acessível em 22/10/2026, com recursos, barreiras, contatos e fontes por local. A data de avaliação das fichas externas não é indicada. Filtros combinam recursos informados; ausência de resultado não comprova ausência do recurso.

Favoritos e preferências são armazenados apenas no navegador. Não há backend de contas. Mapas precisam de internet; respeitar a política de uso de tiles do OpenStreetMap e contratar provedor adequado se o tráfego aumentar.

## Publicação

O arquivo vercel.json configura build Vite e diretório dist. Publicar somente esta pasta; os arquivos do diretório pai não pertencem a este app.

## Verificações de acessibilidade

Diálogos HTML nativos com isolamento de foco e Escape; retorno ao controle de origem; status de resultados anunciado; alternativa ao mapa em lista; controles ampliados; opções de contraste e texto ampliado. Testes manuais de filtro por braile, ficha mobile e Escape realizados no Chrome. Não foi feita auditoria completa WCAG nem teste com NVDA/VoiceOver ou usuários reais.


## Backend e banco de dados
Requisitos: Node.js 22+, Docker Desktop com Compose. Copie `.env.example` para `.env` e `server/.env.example` para `server/.env`. Substitua os marcadores pela mesma senha aleatória (use caracteres alfanuméricos para evitar codificação na URL). Não versione esses arquivos.

Na raiz: `docker compose up -d db`. Em um terminal: `cd server`, `npm install`, `npm start`. Em outro terminal, na raiz: `npm install`, `npm run dev`. Abra http://127.0.0.1:5173 (não localhost). O esquema é criado na inicialização da API. Contas antigas de demonstração não são migradas.

Produção: execute `npm run build` na raiz, configure NODE_ENV=production, APP_ORIGIN com a origem HTTPS pública e DATABASE_URL de um banco protegido; execute o servidor atrás de um proxy HTTPS na mesma origem. O servidor escuta apenas loopback. Configure limites de requisição no proxy, backups, TLS do banco remoto, monitoramento, moderação e políticas de privacidade. Não publique a configuração de desenvolvimento. A configuração Vercel anterior não implanta este backend. Verificação de e-mail e recuperação de senha ainda não implementadas.
