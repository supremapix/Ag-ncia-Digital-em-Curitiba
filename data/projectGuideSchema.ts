import hubs from './searchHubs.json';

export const projectGuides = hubs.filter(hub => hub.editorial === true);
export const projectGuidePaths = projectGuides.map(hub => hub.path);
const origin = 'https://www.supremasite.com.br';
export const projectGuideSchemas: Record<string, object[]> = Object.fromEntries(projectGuides.map(guide => {
  const url = origin + guide.path;
  return [guide.path, [
    {
      '@context': 'https://schema.org', '@type': 'Article', '@id': url + '#guia', url,
      headline: guide.heading, description: guide.description, mainEntityOfPage: url,
      datePublished: '2026-12-16', dateModified: '2026-12-16', inLanguage: 'pt-BR',
      author: { '@type': 'Organization', name: 'Suprema Sites Express', url: origin },
      publisher: { '@type': 'Organization', name: 'Suprema Sites Express', url: origin },
      citation: guide.sources?.map((source) => source[1]),
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: origin + '/' },
        { '@type': 'ListItem', position: 2, name: 'Criação de sites', item: origin + '/criacao-de-sites' },
        { '@type': 'ListItem', position: 3, name: guide.label, item: url },
      ],
    },
    ...(guide.faq?.length ? [{
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: guide.faq.map((f) => ({'@type':'Question',name:f.question,acceptedAnswer:{'@type':'Answer',text:f.answer}})),
    }] : []),
  ]];
}));
