export const caseRoutes = [
  { legacy: 'case-moda.html', slug: 'app-de-moda-feminina', aliases: ['App de moda feminina', 'App de venda de roupa feminina'], description: 'Design de um novo canal digital para comprar moda feminina e se relacionar com a marca.' },
  { legacy: 'case-novo.html', slug: 'jornada-de-aprendizado-para-executivos', aliases: ['Redesenho de jornada para executivos C-level', 'Ajudando executivos a encontrar seu próximo caminho de aprendizado'], description: 'Redesenho da jornada de aprendizado de executivos C-level, da descoberta à escolha de novos caminhos.' },
  { legacy: 'case-terceiro.html', slug: 'jornada-de-compra-de-imovel-de-luxo', aliases: ['Jornada de compra de alto padrão', 'Tornando a compra de um imóvel de luxo mais clara e envolvente'], description: 'Estratégia e design para tornar a jornada de compra de imóveis de luxo mais clara e envolvente.' },
  { legacy: 'case-quarto.html', slug: 'plataforma-de-matriculas-escolares', aliases: ['Levando matrículas e atividades escolares para o digital', 'Ecossistema digital para gestão escolar'], description: 'Design de uma plataforma digital para matrículas e atividades escolares.' },
  { legacy: 'case-quinto.html', slug: 'plataforma-de-voluntariado', aliases: ['Experiência digital para voluntariado', 'Tornando o voluntariado mais fácil de encontrar e organizar'], description: 'Uma experiência digital para encontrar e organizar oportunidades de voluntariado.' },
  { legacy: 'case-sexto.html', slug: 'descoberta-de-passeios-de-patinete', aliases: ['Experiência digital para mobilidade com patinetes', 'Deixando os passeios de patinete mais fáceis de descobrir e aproveitar'], description: 'Design da jornada de descoberta e uso de passeios de patinete.' },
  { legacy: 'case-setimo.html', slug: 'pesquisa-hospitalar', aliases: ['Mapeamento de jornada em pesquisa clínica', 'Facilitando a realização de pesquisas dentro do hospital'], description: 'Mapeamento de processos e oportunidades para facilitar a realização de pesquisas no hospital.' }
];

const normalizeTitle = title => title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
export const casePath = route => `/projetos/${route.slug}/`;
export function getCasePath(title) {
  const route = caseRoutes.find(entry => entry.aliases.some(alias => normalizeTitle(alias) === normalizeTitle(title)));
  return route ? casePath(route) : null;
}
