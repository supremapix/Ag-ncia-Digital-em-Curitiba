
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AiContentCallout, AiContentMonetization } from './pages/AiContentMonetization';
import { knownLocality } from './data/routeInventory';
import curitibaServices from './data/curitibaServices.json';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { RegionalPresence } from './pages/RegionalPresence';
import { SearchHub } from './pages/SearchHub';
import { projectGuidePaths } from './data/projectGuideSchema';
import { ProjectGuideLinks } from './components/ProjectGuideLinks';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';
import { LocationSEO } from './pages/LocationSEO';
import { Portfolio } from './pages/Portfolio';
import { About } from './pages/About';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { Sitemap } from './pages/Sitemap';
import { Privacy } from './pages/Privacy';
import { NotFound } from './pages/NotFound';
import { PillarParana } from './pages/PillarParana';
import { PillarSantaCatarina } from './pages/PillarSantaCatarina';
import { PillarRioGrandeDoSul } from './pages/PillarRioGrandeDoSul';
import { PillarBairrosCuritiba } from './pages/PillarBairrosCuritiba';
import { AgenciaSeoCuritiba } from './pages/AgenciaSeoCuritiba';
import { CuritibaService } from './pages/CuritibaService';
import { GoogleAdsCuritiba } from './pages/GoogleAdsCuritiba';
import { SeoLocalCuritiba } from './pages/SeoLocalCuritiba';
import { IaMarketingCuritiba } from './pages/IaMarketingCuritiba';
import { FloatingButtons } from './components/FloatingButtons';
import { GlobalPromotion } from './components/GlobalPromotion';
import { SocialSection } from './components/SocialSection';

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className={'animate-fade-in' + (/^\/(site-em\/|sites-em-|bairros-curitiba|presenca-local|criacao-de-sites)/.test(pathname) ? ' locality-surface' : '')}>
      {children}
    </div>
  );
};

const ShowAiContentCallout = () => {
  const path = useLocation().pathname.replace(/\/$/, '') || '/';
  const localMatch = path.match(/^\/site-em\/([^/]+)$/);
  const local = (localMatch && knownLocality(localMatch[1])) ||
    ['/sites-em-parana', '/sites-em-santa-catarina', '/sites-em-rio-grande-do-sul', '/bairros-curitiba', '/presenca-local', '/criacao-de-sites/oeste-paulista', '/criacao-de-sites/capitais', '/criacao-de-sites/curitiba/passo-a-passo', '/agencia-seo-curitiba', '/google-ads-curitiba', '/seo-local-curitiba', '/ia-marketing-curitiba'].includes(path) ||
    curitibaServices.some(service => service.path === path);
  return (local || path === '/' || path === '/servicos') ? <AiContentCallout /> : null;
};

const ShowProjectGuideLinks = () => {
  const path = useLocation().pathname.replace(/\/$/, '') || '/';
  const slug = path.match(/^\/site-em\/([^/]+)$/)?.[1];
  const content = (slug && (slug === 'curitiba' || knownLocality(slug))) ||
    projectGuidePaths.includes(path) ||
    ['/', '/servicos', '/mapa-do-site', '/presenca-local', '/bairros-curitiba', '/sites-em-parana', '/sites-em-santa-catarina', '/sites-em-rio-grande-do-sul', '/criacao-de-sites', '/criacao-de-sites/capitais', '/criacao-de-sites/oeste-paulista', '/criacao-de-sites/curitiba/passo-a-passo', '/site-express-servicos'].includes(path);
  return content ? <ProjectGuideLinks /> : null;
};

export const SiteContent: React.FC = () => {
  return (
      <div className="flex flex-col min-h-screen font-sans bg-gray-50">
        <Header />
        <main id="main-content" className="flex-grow" tabIndex={-1}>
          <PageWrapper>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/monetizacao-de-conteudo-com-ia" element={<AiContentMonetization />} />
              <Route path="/como-encontrar-clientes" element={<SearchHub />} />
<Route path="/como-encontrar-clientes/grupos" element={<SearchHub />} />
<Route path="/como-encontrar-clientes/google-linkedin" element={<SearchHub />} />
<Route path="/como-encontrar-clientes/planilha" element={<SearchHub />} />
<Route path="/como-encontrar-clientes/site-e-conteudo" element={<SearchHub />} />
<Route path="/como-encontrar-clientes/boas-praticas" element={<SearchHub />} />
<Route path="/como-encontrar-clientes/meu-site-e-o-instagram" element={<SearchHub />} />
<Route path="/criacao-de-sites" element={<SearchHub />} />
              {projectGuidePaths.map(path => <React.Fragment key={path}><Route path={path} element={<SearchHub />} /></React.Fragment>)}
              <Route path="/site-express-servicos" element={<SearchHub />} />
<Route path="/criacao-de-sites/oeste-paulista" element={<SearchHub />} />
<Route path="/criacao-de-sites/capitais" element={<SearchHub />} />
<Route path="/criacao-de-sites/como-escolher" element={<SearchHub />} />
<Route path="/criacao-de-sites/curitiba/passo-a-passo" element={<SearchHub />} />
<Route path="/presenca-local" element={<RegionalPresence />} />
              <Route path="/servicos" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/sobre" element={<About />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/contato" element={<Contact />} />
              <Route path="/mapa-do-site" element={<Sitemap />} />
              <Route path="/privacidade" element={<Privacy />} />
              <Route path="/sites-em-parana" element={<PillarParana />} />
              <Route path="/sites-em-santa-catarina" element={<PillarSantaCatarina />} />
              <Route path="/sites-em-rio-grande-do-sul" element={<PillarRioGrandeDoSul />} />
              <Route path="/bairros-curitiba" element={<PillarBairrosCuritiba />} />
              <Route path="/agencia-seo-curitiba" element={<AgenciaSeoCuritiba />} />
              <Route path="/site-em/curitiba" element={<CuritibaService />} />
<Route path="/agencia-marketing-digital-curitiba" element={<CuritibaService />} />
<Route path="/criacao-sites-empresas-reformas-curitiba" element={<CuritibaService />} />
<Route path="/agencia-marketing-curitiba" element={<CuritibaService />} />
<Route path="/agencia-digital-curitiba" element={<CuritibaService />} />
<Route path="/web-designer-curitiba" element={<CuritibaService />} />
<Route path="/agencia-criacao-conteudo" element={<CuritibaService />} />
              <Route path="/google-ads-curitiba" element={<GoogleAdsCuritiba />} />
              <Route path="/seo-local-curitiba" element={<SeoLocalCuritiba />} />
              <Route path="/ia-marketing-curitiba" element={<IaMarketingCuritiba />} />
              <Route path="/site-em/:slug" element={<LocationSEO />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <ShowProjectGuideLinks />
            <ShowAiContentCallout />
          </PageWrapper>
        </main>
        <GlobalPromotion />
        <SocialSection />
        <Footer />

        <FloatingButtons />
      </div>
  );
};

const App: React.FC = () => <Router><SiteContent /></Router>;
export default App;

