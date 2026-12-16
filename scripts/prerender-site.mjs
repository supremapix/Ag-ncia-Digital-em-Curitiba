import {build} from 'esbuild';import fs from 'node:fs';
import {brandAssets} from './brand-assets.mjs';
for(const [dest,b64] of Object.entries(brandAssets)){const file='dist/'+dest;fs.mkdirSync(file.slice(0,file.lastIndexOf('/')),{recursive:true});fs.writeFileSync(file,Buffer.from(b64,'base64'))}
const curitibaServices=JSON.parse(fs.readFileSync('data/curitibaServices.json','utf8'));

fs.mkdirSync('.prerender',{recursive:true});
await build({stdin:{contents:`import React from 'react';import {renderToStaticMarkup} from 'react-dom/server';import {MemoryRouter} from 'react-router-dom';import {SiteContent} from './App';import {localitySlugs,staticRoutes} from './data/routeInventory';import {blogPosts} from './data/blogData';import hubs from './data/searchHubs.json';import {curitibaServiceSchema} from './components/curitibaServiceSchema';import {projectGuideSchemas} from './data/projectGuideSchema';export {localitySlugs,staticRoutes,blogPosts,hubs,curitibaServiceSchema,projectGuideSchemas};export function render(path){return renderToStaticMarkup(<MemoryRouter initialEntries={[path]}><SiteContent/></MemoryRouter>)}`,resolveDir:process.cwd(),loader:'tsx'},bundle:true,platform:'node',format:'esm',packages:'external',loader:{'.css':'empty'},outfile:'.prerender/render.mjs'});
const {render,localitySlugs,staticRoutes,blogPosts,hubs,curitibaServiceSchema,projectGuideSchemas}=await import('../.prerender/render.mjs');
const template=fs.readFileSync('dist/index.html','utf8');const origin='https://www.supremasite.com.br';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const strip=s=>s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').replaceAll('&amp;','&').trim();
const routes=[...staticRoutes,...blogPosts.map(p=>'/blog/'+p.id),...localitySlugs.map(s=>'/site-em/'+s)];
const records=[];
for(const path of [...routes,'/__not-found__']){
 const body=render(path);
 if(path.startsWith('/site-em/')&&!body.includes('href="/monetizacao-de-conteudo-com-ia"'))throw Error('Missing local AI content link: '+path);
 const notFound=path==='/__not-found__',url=origin+path;
 const h1=strip(body.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]||'Suprema Sites Express');
 const hub=hubs.find(h=>h.path===path),post=blogPosts.find(p=>'/blog/'+p.id===path);
 const ai=path==='/monetizacao-de-conteudo-com-ia';
 const aiTitle='Monetização de conteúdo com bots e IA | Suprema Sites';
 const aiDescription='Descubra quais bots acessam seu site, o que vale licenciar e como preservar a busca orgânica. Diagnóstico técnico em Curitiba e atendimento remoto.';
 const service=curitibaServices.find(p=>p.path===path);
 const title=ai?aiTitle:service?.title||hub?.title||(post?post.title+' | Blog Suprema':notFound?'Página não encontrada | Suprema':h1+' | Suprema');
 const description=ai?aiDescription:service?.description||hub?.description||post?.excerpt||(path.startsWith('/site-em/')?`${h1}. Consulte escopo, prazo e condições de criação do site e presença local. Sem garantia de ranking ou vendas.`:notFound?'A página solicitada não existe.':`${h1}. Consulte informações, serviços e condições da Suprema Sites Express.`);
 let html=template.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g,'').replace(/<title>[\s\S]*?<\/title>/,`<title>${esc(title)}</title>`).replace(/<link rel="canonical" href="[^"]*"\s*\/?>/,notFound?'':`<link rel="canonical" href="${url}">`);
 for(const [key,value]of Object.entries({description,'og:title':title,'og:description':description,'og:url':url,'twitter:title':title,'twitter:description':description,'twitter:url':url}))html=html.replace(new RegExp(`<meta (name|property)="${key}" content="[^"]*"\\s*\\/?>`,'g'),`<meta ${key.startsWith('og:')?'property':'name'}="${key}" content="${esc(value)}">`);
 const schema=ai?{'@context':'https://schema.org','@type':'Service','@id':url+'#servico',name:h1,description,url,serviceType:'Diagnóstico técnico de monetização de conteúdo com IA',provider:{'@type':'Organization',name:'Suprema Sites Express',url:origin,telephone:'+55 41 99272-1004'},areaServed:[{'@type':'City',name:'Curitiba'},{'@type':'Country',name:'Brasil'}]}:service?curitibaServiceSchema(service):{'@context':'https://schema.org','@type':post?'Article':'WebPage',name:h1,headline:h1,description,url,...(post?{image:post.image.startsWith('http')?post.image:origin+post.image,author:{'@type':'Organization',name:post.author},publisher:{'@type':'Organization',name:'Suprema Sites Express',url:origin}}:{})};
 if(post){const img=post.image.startsWith('http')?post.image:origin+(post.image.startsWith('/images/')&&post.image.endsWith('.jpg')?post.image.replace(/\.jpg$/,'-og.jpg'):post.image);for(const key of ['og:image','twitter:image'])html=html.replace(new RegExp(`<meta (name|property)="${key}" content="[^"]*"\\s*\\/?>`,'g'),`<meta ${key.startsWith('og:')?'property':'name'}="${key}" content="${img}">`);html=html.replace('</head>',`<meta property="og:type" content="article"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"></head>`)}
if(path==='/como-encontrar-clientes/meu-site-e-o-instagram'){for(const key of ['og:image','twitter:image'])html=html.replace(new RegExp(`<meta (name|property)="${key}" content="[^"]*"\\s*\\/?>`,'g'),`<meta ${key.startsWith('og:')?'property':'name'}="${key}" content="${origin}/images/meu-site-instagram-suprema.webp">`);}
 if(service){for(const key of ['og:image','twitter:image'])html=html.replace(new RegExp(`<meta (name|property)="${key}" content="[^"]*"\\s*\\/?>`,'g'),`<meta ${key.startsWith('og:')?'property':'name'}="${key}" content="${origin}/images/curitiba/${service.image}.webp">`);}
 const faqItems=post?.faq?.length?post.faq:(hub?.faq?.length?hub.faq:null);const faqSchema=faqItems?{'@context':'https://schema.org','@type':'FAQPage',mainEntity:faqItems.map(f=>({'@type':'Question',name:f.question,acceptedAnswer:{'@type':'Answer',text:f.answer}}))}:null;
 if(hub?.image){const himg=origin+(hub.image.startsWith('/images/')&&hub.image.endsWith('.jpg')?hub.image.replace(/\.jpg$/,'-og.jpg'):hub.image);for(const key of ['og:image','twitter:image'])html=html.replace(new RegExp(`<meta (name|property)="${key}" content="[^"]*"\\s*\\/?>`,'g'),`<meta ${key.startsWith('og:')?'property':'name'}="${key}" content="${himg}">`)}
 const markup=projectGuideSchemas[path] ?? [schema,...(faqSchema ? [faqSchema] : [])];
 html=html.replace('</head>',notFound?'<meta name="robots" content="noindex"></head>':`${markup.map(item=>`<script type="application/ld+json">${JSON.stringify(item).replaceAll('<','\\u003c')}</script>`).join('')}</head>`).replace('<div id="root"></div>',`<div id="root">${body}</div>`);
 const file=notFound?'dist/404.html':path==='/'?'dist/index.html':'dist'+path+'/index.html';fs.mkdirSync(file.slice(0,file.lastIndexOf('/')),{recursive:true});fs.writeFileSync(file,html);if(!notFound)records.push({path,title,description,file});
}
fs.writeFileSync('.prerender/routes.json',JSON.stringify(records,null,2));
// Fail the build instead of publishing a sitemap entry without its canonical HTML.
for(const file of ['sitemap_pages.xml','sitemap_cidades.xml','sitemap_bairros.xml'])for(const m of fs.readFileSync('dist/'+file,'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)){const path=new URL(m[1]).pathname;if(!records.some(r=>r.path===path))throw Error('Sitemap URL missing rendered route: '+path)}
console.log(`Rendered ${records.length} existing routes plus a real 404 document; all sitemap entries resolve to route-specific HTML.`);
