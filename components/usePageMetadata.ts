import { useEffect } from 'react';
export function usePageMetadata(title:string,description:string,path:string,type='WebPage', customSchemas?: object[]) {
 useEffect(()=>{
  const url='https://www.supremasite.com.br'+path;
  document.title=title;
  const values:Record<string,string>={description,'og:title':title,'og:description':description,'og:url':url,'twitter:title':title,'twitter:description':description,'twitter:url':url};
  for(const [name,value] of Object.entries(values)) document.querySelector(`meta[name="${name}"],meta[property="${name}"]`)?.setAttribute('content',value);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href',url);
  const old=[...document.querySelectorAll('script[type="application/ld+json"]')].map(node=>node as HTMLScriptElement);
  old.forEach(node=>node.remove());
  const fresh=(customSchemas ?? [{ '@context':'https://schema.org','@type':type,name:title,description,url }]).map(schema=>{const script=document.createElement('script');script.type='application/ld+json';script.textContent=JSON.stringify(schema);document.head.append(script);return script;});
  return ()=>{fresh.forEach(node=>node.remove());old.forEach(node=>document.head.append(node));};
 },[title,description,path,type,customSchemas]);
}
