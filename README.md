# Portfólio

Home implementada a partir do frame Home de Portfolio.pen, com componentes reutilizáveis e estilos responsivos.

## Executar

Com Node.js instalado, execute `npm run dev` nesta pasta e abra http://127.0.0.1:5173.

A biblioteca de componentes continua disponível em http://127.0.0.1:5173/sample.html.

## Estrutura

- `src/home.js` monta a Home e controla navegação, carrossel e prévias.
- `src/components/ui.js` reúne os componentes reutilizáveis.
- `src/styles/home.css` contém os estilos da Home.
- `src/styles/global.css` contém os estilos compartilhados.
- `public/` guarda as imagens e os ícones.

A fonte Work Sans é carregada pelo Google Fonts quando há conexão. Sem conexão, o navegador usa Arial.

Os links externos de contato e as páginas individuais dos cases ainda precisam dos destinos e conteúdos definitivos.

## Endereços dos projetos

As páginas de case ficam em `/projetos/<slug>/`. O mapa de endereços e títulos alternativos está em `src/case-routes.js`. O servidor local redireciona os endereços antigos com HTTP 301 e preserva os parâmetros da URL.

Ao publicar em uma hospedagem estática, configure os mesmos redirecionamentos 301 na hospedagem. Os arquivos HTML antigos também incluem uma alternativa de redirecionamento no navegador. As páginas usam URLs canônicas relativas à origem; com o domínio definitivo, é possível publicar as URLs canônicas absolutas e um sitemap.
