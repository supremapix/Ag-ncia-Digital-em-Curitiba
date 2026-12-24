export interface PortfolioProject {
  id: string;
  image: string;
  title: string;
  category: 'site' | 'ecommerce' | 'sistema' | 'app' | 'ia';
  categoryLabel: string;
  segment: string;
  city: string;
  iconType: string;
  technologies: string[];
  goal: string;
  services: string[];
  growth: string;
  featured?: boolean;
  url?: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {"id":"comfort-divisorias","image":"https://www.comfortdivisorias.com.br/og-comfort.jpg","title":"Comfort Divisórias | Divisórias e forros em Curitiba","category":"site","categoryLabel":"Site de serviços","segment":"Divisórias e forros","city":"Curitiba e região - PR","iconType":"building","technologies":["Site responsivo","Guias de serviços","WhatsApp"],"goal":"Site de divisórias e forros com guias sobre Eucatex, drywall e naval, informações de materiais e consulta para orçamento.","services":["Divisórias para escritórios","Eucatex, drywall e naval","Forros e orçamento pelo WhatsApp"],"growth":"Site publicado","featured":true,"url":"https://www.comfortdivisorias.com.br/"},
  {"id":"reformas-pizzoo","image":"https://reformas.pizzoo.com.br/assets/images/obra-balneario-camboriu-home-v2.webp","title":"Reformas Pizzoo | Pizzo Empreiteira","category":"site","categoryLabel":"Site de serviços","segment":"Reformas e gerenciamento de obras","city":"Balneário Camboriú - SC","iconType":"building","technologies":["Site responsivo","Serviços de reformas","WhatsApp"],"goal":"Site de reformas em Balneário Camboriú, com serviços de drywall, steel frame, reforma e gerenciamento de obras e orçamento pelo WhatsApp.","services":["Reforma de apartamentos, lojas e salas","Drywall e steel frame","Gerenciamento de obras e orçamento pelo WhatsApp"],"growth":"Site publicado","featured":true,"url":"https://reformas.pizzoo.com.br/"},
  {"id":"bruno-pinturas","image":"https://bpinturas.site1.digital/assets/og.jpg","title":"Bruno Pinturas | Pintura de alto padrão","category":"site","categoryLabel":"Site de serviços","segment":"Pintura residencial, comercial e predial","city":"Atendimento sob consulta","iconType":"building","technologies":["Site responsivo","Galeria ilustrativa","WhatsApp"],"goal":"Site da Bruno Pinturas com páginas de pintura residencial, comercial e predial, galeria ilustrativa e orçamento pelo WhatsApp.","services":["Páginas de pintura residencial, comercial e predial","Galeria ilustrativa","Contato para orçamento pelo WhatsApp"],"growth":"Site publicado","featured":true,"url":"https://bpinturas.site1.digital/"},
  {"id":"trivolt","image":"https://trivolt.site1.digital/media/xbot-800w.jpg","title":"Trivolt | Mobilidade elétrica","category":"site","categoryLabel":"Catálogo de produtos","segment":"Scooters e triciclo elétricos","city":"Disponibilidade sob consulta","iconType":"car","technologies":["Site responsivo","Galeria ampliável","Filtros de catálogo"],"goal":"Apresentar scooters e triciclo elétricos em um catálogo com fotos ampliáveis, detalhes dos modelos e oferta em destaque.","services":["Vitrine de quatro modelos","Filtros para scooters e triciclo","Fotos ampliáveis e destaque para a oferta do XBOT 800W"],"growth":"Site publicado","featured":true,"url":"https://trivolt.site1.digital/"},
  {"id":"ps-pedrotti-pintura-curitiba","image":"https://psp.site1.digital/assets/og-inicio.jpg","title":"PS Pedrotti | Pintura profissional em Curitiba","category":"site","categoryLabel":"Site de serviços","segment":"Pintura residencial, comercial e predial","city":"Curitiba - PR","iconType":"building","technologies":["Site responsivo","Galeria de trabalhos","WhatsApp"],"goal":"Site de pintura residencial, comercial e predial em Curitiba, com fotos de trabalhos e pedido de orçamento pelo WhatsApp.","services":["Páginas de pintura residencial, comercial e predial","Galeria de trabalhos","Contato para orçamento pelo WhatsApp"],"growth":"Site publicado","featured":true,"url":"https://psp.site1.digital/"},
  {"id":"tony-alves-internet-fibra-colombo","image":"https://tony.site1.digital/tony-fibra-compartilhar.jpg","title":"Tony Alves | Internet fibra em Colombo","category":"site","categoryLabel":"Página comercial","segment":"Internet fibra e telecomunicações","city":"São Gabriel, Colombo - PR","iconType":"building","technologies":["Site responsivo","Consulta de cobertura","WhatsApp"],"goal":"Página comercial do Tony Alves para consultar planos e cobertura de internet fibra em São Gabriel e Colombo (PR), com atendimento pelo WhatsApp.","services":["Apresentação das opções de internet fibra","Consulta de cobertura por endereço","Contato direto pelo WhatsApp"],"growth":"Site publicado","featured":true,"url":"https://tony.site1.digital/"},
  {"id":"euroinox","image":"https://euroinox.digital/assets/euroinox-compartilhar-v2.jpg","title":"Euroinox | Cozinhas Industriais","category":"site","categoryLabel":"Catálogo de produtos","segment":"Inox para cozinhas profissionais","city":"Pinheirinho, Curitiba - PR","iconType":"building","technologies":["Site responsivo","Catálogo de produtos","WhatsApp"],"goal":"Apresentar equipamentos em aço inox sob medida para cozinhas industriais, com catálogo e canais para consultar medidas e solicitar orçamento.","services":["Catálogo de mesas, coifas, tanques e prateleiras","Galeria de produtos em inox","Orçamento pelo WhatsApp"],"growth":"Site publicado","featured":true,"url":"https://euroinox.digital/"},
  {"id":"academia-impacto","image":"https://academiaimpacto.shop/assets/img/logo.svg","title":"Academia Impacto","category":"site","categoryLabel":"Site de serviços","segment":"Academia, musculação, artes marciais e dança","city":"Sítio Cercado, Curitiba - PR","iconType":"building","technologies":["Site responsivo","Páginas de modalidades","WhatsApp"],"goal":"Apresentar a academia do Sítio Cercado e facilitar a consulta sobre musculação, artes marciais, dança e aula experimental.","services":["Páginas de modalidades","Informações de localização e funcionamento","Contato para aula experimental"],"growth":"Site publicado","featured":true,"url":"https://academiaimpacto.shop/"},
  {"id":"jaj-decoracoes","image":"https://jajdecoracoes.com.br/assets/img/og-1200x630.png","title":"J A J Decorações","category":"site","categoryLabel":"Site de serviços","segment":"Drywall e acabamentos","city":"Curitiba - PR","iconType":"building","technologies":["Site responsivo","Galeria de referências","WhatsApp"],"goal":"Apresentar serviços de drywall, gesso e acabamentos e facilitar pedidos de orçamento em Curitiba.","services":["Páginas de serviços","Galeria de referências","Contato por WhatsApp"],"growth":"Site publicado","featured":true,"url":"https://jajdecoracoes.com.br/"},
  {"id":"familia-flix","image":"https://familiaflix.shop/assets/og.jpg","title":"Família Flix","category":"site","categoryLabel":"Página de vendas","segment":"Entretenimento digital","city":"Paraná","iconType":"building","technologies":["Site responsivo","Identidade visual","SEO local"],"goal":"Apresentar as assinaturas, explicar a compatibilidade e facilitar o atendimento pelo WhatsApp.","services":["Marca com linguagem de quadrinhos","Comparador de planos","Diretório de municípios do Paraná"],"growth":"Site publicado","featured":true,"url":"https://familiaflix.shop/"},
  {"id":"colombo-festas","image":"https://colombofestas.site1.digital/assets/colombo-compartilhar.jpg","title":"Colombo Festas e Eventos","category":"site","categoryLabel":"Site de serviços","segment":"Salão de festas e eventos","city":"Colombo - PR","iconType":"building","technologies":["Site responsivo","SEO local","Formulário para WhatsApp"],"goal":"Apresentar o salão com playground e facilitar o pedido de um orçamento para a locação do espaço.","services":["Galeria do salão","Passo a passo para reservar","Formulário de consulta pelo WhatsApp"],"growth":"Site publicado","url":"https://colombofestas.site1.digital/"},
  {"id":"consorcio-curitiba","image":"https://consorciocuritiba.site1.digital/og-campanha.jpg","title":"Consórcio Curitiba","category":"site","categoryLabel":"Site de serviços","segment":"Consultoria em consórcios","city":"Curitiba - PR","iconType":"building","technologies":["Site responsivo","Galerias de materiais","Formulário para WhatsApp"],"goal":"Explicar como funcionam os consórcios de imóveis e veículos e facilitar a consulta com Paulo César.","services":["Guias de imóveis e veículos","Galerias e carrossel de materiais","Formulário de consulta pelo WhatsApp"],"growth":"Site publicado","url":"https://consorciocuritiba.site1.digital/"},
  {"id":"carplus-autos-lp","image":"https://lp.carplusautos.com.br/images/carplus-hero-wide-1.jpg","title":"Carplus Autos | Venda seu carro","category":"site","categoryLabel":"Landing page","segment":"Venda de veículos","city":"Curitiba - PR","iconType":"building","technologies":["Página responsiva","Formulário de avaliação","WhatsApp"],"goal":"Apresentar o processo de venda do veículo e facilitar o pedido de avaliação em Curitiba.","services":["Página de campanha","Orientação sobre as etapas de avaliação","Formulário e contato pelo WhatsApp"],"growth":"Landing page publicada","url":"https://lp.carplusautos.com.br/"},
  {"id":"kaminholz-sieben","image":"https://kaminholz-sieben.de/cdn/shop/files/hero-kaminholz-sieben_9f5fb14a-f983-4e5d-b2ab-c92d604aceeb.jpg?v=1795670666&width=750","title":"Kaminholz-Sieben","category":"ecommerce","categoryLabel":"Loja virtual","segment":"Lenha e aquecimento","city":"Alemanha","iconType":"building","technologies":["Shopify","Catálogo de produtos","Navegação em alemão"],"goal":"Apresentar a Kaminholz-Sieben ao público na Alemanha e facilitar a compra de lenha, pellets e briquetes de madeira pela loja online.","services":["Vitrine para lenha, pellets e briquetes de madeira","Navegação por categorias de produtos para aquecimento","Loja online em alemão"],"growth":"Site publicado","url":"https://kaminholz-sieben.de/"},
  {"id":"8","image":"https://www.agroarkafla.com/og-agro-arkafla.png","title":"Agro Arkafla","category":"site","categoryLabel":"Site institucional","segment":"Agronegócio","city":"Castro - PR","iconType":"agro","technologies":["Site responsivo","Conteúdo institucional","Blog"],"goal":"Apresentar a agricultura, a pecuária leiteira e a silvicultura da Agro Arkafla em Castro (PR), com as atividades das fazendas Karina e Fundamento.","services":["Apresentação das fazendas e atividades","Galeria e Caderno de Campo","Canais de contato por unidade"],"growth":"Site publicado","url":"https://www.agroarkafla.com/"},
  {"id":"associacao-barnabe","image":"/cases/associacao-barnabe.svg","title":"Associação Barnabé ABA","category":"site","categoryLabel":"Site institucional","segment":"Terceiro setor","city":"Gravataí - RS","iconType":"building","technologies":["Site responsivo","Conteúdo institucional","Canais de apoio"],"goal":"Site institucional da Associação Barnabé, de Gravataí (RS), com informações sobre o Projeto República para Jovens, atividades sociais e formas de apoiar a iniciativa.","services":["Apresentação da associação","Projeto República para Jovens","Doações e voluntariado"],"growth":"Site publicado","url":"https://associacaobarnabe.site1.digital/"},
{"id":"contenedores-sopela","image":"/cases/contenedores-sopela.jpg","title":"Contenedores Sopela SL","category":"ecommerce","categoryLabel":"Loja virtual","segment":"Contêineres marítimos","city":"Site em espanhol","iconType":"building","technologies":["Catálogo de produtos","Navegação em espanhol"],"goal":"Apresentar contêineres marítimos e facilitar a consulta aos produtos disponíveis na loja.","services":["Apresentação de produtos","Catálogo de contêineres marítimos"],"growth":"Site publicado","url":"https://contenedoressopelasl.es/"},
{ id: 'logyc', image: 'https://logyccontabilidade.com/logo.png', title: 'Logyc Contabilidade', category: 'site', categoryLabel: 'Site de serviços', segment: 'Contabilidade', city: 'Curitiba - PR', iconType: 'building', technologies: ['Site responsivo', 'Perguntas frequentes', 'Canais de contato'], goal: 'Apresentar os serviços contábeis e facilitar o contato de quem procura atendimento.', services: ['Apresentação dos serviços', 'Seção de perguntas frequentes', 'Telefone e formulário de contato'], growth: 'Site publicado', url: 'https://logyccontabilidade.com/' },
{ id: 'engeum', image: 'https://engeumengenharia.com.br/assets/engeum-compartilhar.png', title: 'Engeum Engenharia', category: 'site', categoryLabel: 'Renovação e migração', segment: 'Engenharia e construção a seco', city: 'Curitiba - PR', iconType: 'building', technologies: ['Design responsivo', 'Galeria de projetos', 'Navegação mobile'], goal: 'Apresentar os serviços de construção a seco e facilitar a consulta aos projetos e o contato com a equipe.', services: ['Renovação visual do site existente', 'Migração de hospedagem', 'Galeria ampliada para celular', 'Organização dos canais de contato'], growth: 'Site renovado', url: 'https://engeumengenharia.com.br/' },
  {"id":"centro-sagrado-londrina","image":"https://centrosagrado.site1.digital/assets/centro-sagrado.jpg","title":"Centro Sagrado de Londrina","category":"site","categoryLabel":"Site institucional","segment":"Orientação espiritual","city":"Londrina - PR","iconType":"building","technologies":["Site responsivo","Navegação por consultas","Blog e contato direto"],"goal":"Criar uma presença digital própria para o Centro Sagrado de Londrina. No celular, o visitante pode conhecer as modalidades de consulta, esclarecer dúvidas antes de agendar e encontrar o WhatsApp da unidade sem precisar voltar à página inicial.","services":["Apresentação institucional e dos tipos de consulta","Navegação por serviços e conteúdo de Londrina e região","Blog com orientações para quem quer se informar antes do contato","Chamadas para WhatsApp e telefone"],"growth":"Site publicado","url":"https://centrosagrado.site1.digital/"},
  {
    id: '1',
    image: '/cases/car-plus.png',
    title: 'Car Plus Pneus & Oficina Express',
    category: 'site',
    categoryLabel: 'Site Profissional + Ads',
    segment: 'Auto Center & Mecânica',
    city: 'Curitiba - PR',
    iconType: 'car',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Google Ads API', 'WhatsApp Bot'],
    goal: 'Captar clientes em busca urgente de troca de pneus e mecânica na grande Curitiba.',
    services: ['Landing Page de Alta Conversão', 'SEO Local no Google Maps', 'Campanhas de Google Ads', 'Integração WhatsApp Direct'],
    growth: '+1350% de Leads',
    featured: true
  },
  {
    id: '2',
    image: '/cases/prodent.png',
    title: 'Clínica Odontológica Prodent',
    category: 'site',
    categoryLabel: 'Site Institucional + Sistema',
    segment: 'Clínica & Saúde',
    city: 'Curitiba - PR',
    iconType: 'clinic',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'SEO Semântico', 'Schema.org'],
    goal: 'Digitalizar agendamento de consultas e posicionar a clínica no topo do Google Batel/Rebouças.',
    services: ['Portal da Clínica', 'Sistema de Agendamento Online', 'SEO Local para Dentistas', 'Branding Digital'],
    growth: '+420% Agendamentos',
    featured: true
  },
  {
    id: '3',
    image: '/cases/cicarelli.png',
    title: 'Cicarelli & Associados Advogados',
    category: 'site',
    categoryLabel: 'Site de Autoridade Corporate',
    segment: 'Advocacia & Jurídico',
    city: 'Curitiba - PR',
    iconType: 'law',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Schema Speakable', 'Cloudflare SSL'],
    goal: 'Transmitir máxima credibilidade jurídica e captar causas corporativas B2B no Paraná.',
    services: ['Design UI/UX Luxo', 'Arquitetura de Conteúdo Jurídico', 'SEO Semântico', 'Formulário Criptografado'],
    growth: '+330% Consultas B2B'
  },
  {
    id: '4',
    image: '/cases/gouveia.png',
    title: 'Gouveia Imóveis Selecionados',
    category: 'sistema',
    categoryLabel: 'Sistema Web + Portal',
    segment: 'Imobiliária',
    city: 'Curitiba & Litoral - PR',
    iconType: 'realestate',
    technologies: ['React', 'Next.js', 'PostgreSQL', 'Faceted Search API', 'WhatsApp CRM'],
    goal: 'Plataforma completa para gestão de imóveis de alto padrão com busca inteligente por bairro.',
    services: ['Portal Imobiliário Responsivo', 'Sistema CRM Interno para Corretores', 'Otimização de Fotos & WebP', 'Mapeamento Geográfico'],
    growth: '+340% Negócios Fechados',
    featured: true
  },
  {
    id: '5',
    image: '/cases/atelie-beleza.png',
    title: 'Ateliê Beleza & Estética VIP',
    category: 'app',
    categoryLabel: 'Aplicativo Web / PWA',
    segment: 'Beleza & Estética',
    city: 'Joinville - SC',
    iconType: 'beauty',
    technologies: ['React Native Web', 'PWA', 'Tailwind', 'Push Notifications', 'Pix Payments'],
    goal: 'Aplicativo para agendamento de horários, notificações de retorno e pagamento via Pix.',
    services: ['Aplicativo PWA sem instalação', 'Painel da Cabeleireira/Esteticista', 'Confirmação Automática por WhatsApp', 'Gestão de Fidelidade'],
    growth: '+1450% Retenção'
  },
  {
    id: '6',
    image: '/cases/desentope-adp.png',
    title: 'Desentope ADP 24h Express',
    category: 'site',
    categoryLabel: 'Landing Page de Emergência',
    segment: 'Desentupidora & Serviços 24h',
    city: 'Curitiba, Pinhais & São José - PR',
    iconType: 'drain',
    technologies: ['React', 'Vite', 'Google Ads Call API', 'Core Web Vitals 100', 'GeoLocation API'],
    goal: 'Dominar o mercado de chamados de emergência 24h com atendimento em até 15 minutos.',
    services: ['Landing Page Ultra-Rápida (<1s)', 'Geo-direcionamento por Bairro', 'Botão de Ligação Direta', 'Gestão de Google Ads Agressivo'],
    growth: '+1750% Chamados 24h',
    featured: true
  },
  {
    id: '7',
    image: '/cases/rvm-persianas.png',
    title: 'RVM Persianas & Decoração Premium',
    category: 'ecommerce',
    categoryLabel: 'Loja Virtual Customizada',
    segment: 'Persianas & Decoração',
    city: 'Blumenau - SC & Curitiba - PR',
    iconType: 'blinds',
    technologies: ['React', 'Node.js', 'MercadoPago SDK', 'Calculadora de Medidas Custom', 'SEO E-commerce'],
    goal: 'Venda de persianas sob medida online com simulador de preço por metro quadrado.',
    services: ['E-commerce sob medida', 'Calculadora dinâmica de m²', 'Integração com Frete e Correios', 'SEO para Decoração'],
    growth: '+950% Vendas Nacionais'
  },
  {
    id: '9',
    image: '/cases/smarterp.png',
    title: 'SmartERP para Clínicas & Oftalmo',
    category: 'sistema',
    categoryLabel: 'Sistema Web ERP / CRM',
    segment: 'Sistema para Clínicas',
    city: 'Porto Alegre - RS',
    iconType: 'system',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'REST API', 'Prontuário Eletrônico'],
    goal: 'Sistema corporativo de gestão médica, prontuário eletrônico e faturamento TISS/TUSS.',
    services: ['Desenvolvimento de ERP sob medida', 'Painel Administrativo Completo', 'Módulo Financeiro e DRE', 'Certificação Digital ICP-Brasil'],
    growth: '100% Eficiência Operacional',
    featured: true
  },
  {
    id: '10',
    image: '/cases/shop-cell.png',
    title: 'Assistência Técnica Shop Cell',
    category: 'ecommerce',
    categoryLabel: 'Loja Virtual + Orçamento',
    segment: 'Assistência Técnica & Eletrônicos',
    city: 'Curitiba - PR',
    iconType: 'tech',
    technologies: ['React', 'Node.js', 'WooCommerce API Sync', 'PagSeguro', 'WhatsApp CRM'],
    goal: 'Venda de peças de reposição e agendamento de conserto de smartphones e Xiaomi.',
    services: ['E-commerce de Eletrônicos', 'Consulta de Status de Conserto Online', 'Integração Pix Automático', 'SEO para Xiaomi/iPhone'],
    growth: '+890% Faturamento Online'
  },
  {
    id: '11',
    image: '/cases/agente-ia.png',
    title: 'Agente de IA para Atendimento WhatsApp',
    category: 'ia',
    categoryLabel: 'Agente de IA Empresarial',
    segment: 'Inteligência Artificial & Automação',
    city: 'Atendimento Nacional',
    iconType: 'ai',
    technologies: ['Gemini 1.5 Flash API', 'Python', 'Node.js', 'WhatsApp Business API', 'Vector DB'],
    goal: 'Agente inteligente 24/7 capaz de qualificar leads, agendar reuniões e responder dúvidas com linguagem natural.',
    services: ['Desenvolvimento de Agente de IA', 'Treinamento de LLM com dados da empresa', 'Integração WhatsApp & CRM', 'Dashboard de Métricas de Conversão'],
    growth: '98% Resposta Instantânea',
    featured: true
  },
  {
    id: '12',
    image: '/cases/restaurante-sabor.png',
    title: 'App Delivery & Cardápio Restaurante Sabor',
    category: 'app',
    categoryLabel: 'Aplicativo Mobile iOS & Android',
    segment: 'Restaurante & Gastronomia',
    city: 'Florianópolis - SC',
    iconType: 'restaurant',
    technologies: ['React Native', 'Flutter', 'Firebase Realtime', 'iFood API Integration', 'Pix QR Code'],
    goal: 'Aplicativo de delivery próprio eliminando comissões abusivas de plataformas terceiras.',
    services: ['Aplicativo Android e iPhone', 'Cardápio Digital com Fotos HD', 'Painel da Cozinha em Tempo Real', 'Programa de Fidelidade Cashback'],
    growth: 'Zero Comissões 3.000 pedidos/mês'
  },
  {
    id: '13',
    image: '/cases/pousada-vila-ditalia.png',
    title: 'Pousada Vila d Italia',
    category: 'site',
    categoryLabel: 'Site com Reserva Direta',
    segment: 'Hotelaria & Turismo',
    city: 'Gramado - RS & Litoral',
    iconType: 'hotel',
    technologies: ['React', 'Tailwind CSS', 'Engine de Reservas', 'Stripe Payments', 'Weather API'],
    goal: 'Aumentar reservas diretas sem comissão para Booking ou Airbnb.',
    services: ['Website com Galeria Imersiva 360°', 'Motor de Reservas em Tempo Real', 'Integração de Pagamento de Diárias', 'SEO para Turismo no Sul'],
    growth: '+480% Reservas Diretas'
  },
  {
    id: '14',
    image: '/cases/engenharia-paver.png',
    title: 'Engenharia do Paver & Pavimentação',
    category: 'site',
    categoryLabel: 'Site B2B Industrial',
    segment: 'Construção Civil & Engenharia',
    city: 'Curitiba & Ponta Grossa - PR',
    iconType: 'construction',
    technologies: ['React', 'Vite', 'SEO B2B', 'Calculadora de M² de Paver', 'Cloudflare'],
    goal: 'Atrair construtoras, condomínios e prefeituras para obras de pavimentação intertravada.',
    services: ['Site Corporativo B2B', 'Calculadora de Orçamento por M²', 'SEO para Obras e Engenharia', 'Apresentação Institucional'],
    growth: '+620% Cotações de Grandes Obras'
  },
  {
    id: '15',
    image: '/cases/escola-modelo.png',
    title: 'Escola Modelo de Ensino',
    category: 'site',
    categoryLabel: 'Portal Educacional + Matrículas',
    segment: 'Educação & Escola',
    city: 'Caxias do Sul - RS',
    iconType: 'school',
    technologies: ['React', 'Node.js', 'Portal do Aluno Integration', 'Tailwind', 'Accessibility WCAG'],
    goal: 'Aumentar matrículas escolares para o novo ano letivo e agendamento de visitas à escola.',
    services: ['Portal Educacional Acessível', 'Formulário de Pré-Matrícula', 'Agendamento de Visita Guiada', 'Galeria de Ambientes e Fotos'],
    growth: '+310% Matrículas Antecipadas'
  },
  {
    id: '16',
    image: '/cases/powerfit.png',
    title: 'CrossFit & Academia PowerFit',
    category: 'app',
    categoryLabel: 'Web App + Check-in',
    segment: 'Academia & Fitness',
    city: 'Londrina - PR',
    iconType: 'fitness',
    technologies: ['React', 'Firebase', 'PWA', 'QR Code Check-in', 'Stripe Subscriptions'],
    goal: 'Permitir check-in de aulas, renovação de planos de musculação e treino no celular.',
    services: ['Aplicativo de Treino e Check-in', 'Pagamento de Mensalidade Recorrente', 'Ranking de Desempenho de Alunos', 'SEO Local de Fitness'],
    growth: '+590% Alunos Ativos'
  }
];

