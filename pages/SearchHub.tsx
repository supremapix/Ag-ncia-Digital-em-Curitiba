import React, { useEffect, useState } from 'react';
import { usePageMetadata } from '../components/usePageMetadata';
import { Link, useLocation } from 'react-router-dom';
import hubs from '../data/searchHubs.json';
import { capitals } from '../data/capitalCatalog';
import { CommercialTerms } from '../components/CommercialTerms';
import '../src/hubs.css';
import { ChannelJourney } from '../components/ChannelJourney';
import { projectGuideSchemas } from '../data/projectGuideSchema';
export const HubLinks = () => <nav className="hub-nav studio-shell" aria-label="Guias de criação de sites">{hubs.filter(hub=>!hub.editorial && !hub.path.startsWith('/como-encontrar-clientes/')).map(hub=><Link key={hub.path} to={hub.path}>{hub.path==='/como-encontrar-clientes'?'Como encontrar clientes':hub.path.endsWith('capitais')?'Pesquisar capitais':hub.path.endsWith('passo-a-passo')?'Passo a passo em Curitiba':hub.path.endsWith('como-escolher')?'Como escolher seu site':hub.path==='/site-express-servicos'?'Site Express Serviços':hub.path.endsWith('oeste-paulista')?'Oeste Paulista':'Guia de criação de sites'}</Link>)}</nav>;
export const SearchHub = () => {
 const {pathname}=useLocation(); const hub=hubs.find(item=>item.path===pathname.replace(/\/$/,''))!;
 const [query,setQuery]=useState('');
 usePageMetadata(hub.title,hub.description,hub.path,hub.editorial?'Article':'CollectionPage',projectGuideSchemas[hub.path]);
 useEffect(()=>{document.title=hub.title;document.querySelector('meta[name="description"]')?.setAttribute('content',hub.description);document.querySelector('link[rel="canonical"]')?.setAttribute('href','https://www.supremasite.com.br'+hub.path);setQuery('');},[hub]);
 const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const filtered=capitals.filter(c=>normalize(c.name+' '+c.uf).includes(normalize(query)));
 return <div className="search-hub"><header className="studio-shell hub-hero">{hub.editorial && <nav className="hub-breadcrumb" aria-label="Caminho da página"><Link to="/">Início</Link><span aria-hidden="true">›</span><Link to="/criacao-de-sites">Criação de sites</Link><span aria-hidden="true">›</span><span aria-current="page">{hub.label}</span></nav>}<p className="eyebrow">SUPREMA / GUIAS E LOCALIDADES</p><h1>{hub.heading}</h1><p>{hub.intro}</p></header><HubLinks/>{(hub as any).image && <figure className="studio-shell"><img src={(hub as any).image} alt={(hub as any).imageAlt||hub.heading} width={1600} height={900} style={{width:'100%',height:'auto',borderRadius:16}} /></figure>}{hub.path.endsWith('/meu-site-e-o-instagram') && <ChannelJourney/>}<div className="studio-shell hub-sections">{hub.sections.map(section=><section key={section.title}><h2>{section.title}</h2><p>{section.text}</p><ul>{section.links.map(([label,path])=><li key={path}><Link to={path}>{label} →</Link></li>)}</ul></section>)}</div>{hub.path.endsWith('/capitais')&&<section className="studio-shell hub-directory"><h2>27 capitais, com fontes e limites.</h2><label htmlFor="capital-search">Buscar capital ou UF</label><input id="capital-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ex.: Curitiba ou PR"/><p role="status">{filtered.length} capitais encontradas</p><ul>{filtered.map(c=><li key={c.id}><Link to={'/presenca-local?capital='+c.id}><strong>{c.name} — {c.uf}</strong><span>Consultar catálogo e classificação</span></Link></li>)}</ul>{!filtered.length&&<p>Nenhuma capital encontrada. Tente outro nome ou UF.</p>}</section>}{hub.faq?.length ? <section className="studio-shell hub-faq" aria-label="Perguntas frequentes"><h2>{hub.editorial?'Perguntas frequentes':'Perguntas frequentes sobre Site Express Serviços'}</h2>{hub.faq.map(f=><article key={f.question}><h3>{f.question}</h3><p>{f.answer}</p></article>)}</section> : null}
 {hub.sources?.length ? <section className="studio-shell hub-source-list" aria-labelledby="fontes-guia"><h2 id="fontes-guia">Fontes oficiais consultadas</h2><ul>{hub.sources.map(([name,url])=><li key={url}><a href={url}>{name}</a></li>)}</ul></section> : null}
 <CommercialTerms/></div>;
};
