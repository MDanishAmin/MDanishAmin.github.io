const fs=require('node:fs');
const site=require('./content');
const {esc,safe,mark,...blocks}=require('./templates')(site);
const base='https://mdanishamin.github.io/';
const urls=[base];
const write=(name,value)=>fs.writeFileSync('dist/'+name,value);
fs.rmSync('dist',{recursive:true,force:true});
fs.mkdirSync('dist');
for(const name of ['assets','style.css','app.js'])fs.cpSync(name,'dist/'+name,{recursive:true});
const sameAs=[site.github,site.linkedin].filter(Boolean);
const person={
 '@type':'Person','@id':base+'#person',name:site.name,url:base,sameAs,
 description:[site.intro,site.availability,site.contact].filter(Boolean).join(' '),
 knowsAbout:site.skills.flatMap(([,s])=>s.split(' · ')),
 hasCredential:site.credentials.map(([name,issuer])=>({'@type':'EducationalOccupationalCredential',name,recognizedBy:{'@type':'Organization',name:issuer.split(' · ')[0]}}))
};
function head(title,description,url,data,prefix=''){
 const json=JSON.stringify({'@context':'https://schema.org',...data}).replaceAll('<','\\u003c');
 return `<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<link rel="icon" href="${prefix}assets/mda-icon.svg">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${base}assets/mda-share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(site.name)} | ${esc(site.roles[0])}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${json}</script>`;
}
const social=[['GitHub',site.github],['LinkedIn',site.linkedin]].filter(([,u])=>u).map(([label,u])=>`<a href="${safe(u)}">${label} →</a>`).join('');
const version=file=>require('node:crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0,12);
const tokens={cssVersion:version("style.css"),jsVersion:version("app.js"),profile:JSON.stringify(site).replaceAll('<','\\u003c'),social,email:esc(site.email),roles:esc(JSON.stringify(site.roles)),hidden:site.availability?'':'hidden'};
const text={...site,role:site.roles[0],location:site.contact,email:site.email+' →'};
let html=fs.readFileSync('home.html','utf8')
 .replace(/<title>[\s\S]*?<meta name="description"[^>]+>/,()=>head(site.name+' | '+site.roles[0],site.roles[0]+'. '+site.contact,base,{'@type':'ProfilePage',url:base,mainEntity:person}))
 .replace(/{{(\w+)}}/g,(_,key)=>tokens[key])
 .replace(/(<[a-z0-9]+ [^>]*?\bid="([a-z]+)"[^>]*>)(<\/\w+>)/g,(whole,start,id,end)=>start+(blocks[id]??esc(text[id]??''))+end);
write('index.html',html);
for(const p of site.projects){
 const path='projects/'+p.slug+'/';
 const url=base+path;
 if(!/^[a-z0-9-]+$/.test(p.slug)||urls.includes(url)||!p.slug)throw Error('Choose a unique lowercase slug for '+p.title);
 urls.push(url);
 fs.mkdirSync('dist/'+path,{recursive:true});
 const meta=head(p.title+' | '+site.name,p.summary,url,{'@type':'TechArticle',headline:p.title,url,description:p.summary,author:{'@type':'Person',name:site.name,url:base},keywords:p.stack.split(' · ')},'../../');
 const next=site.projects[(site.projects.indexOf(p)+1)%site.projects.length];
 write(path+'index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${meta}
 <link rel="stylesheet" href="../../style.css"><script>try{document.documentElement.dataset.theme=localStorage.getItem('portfolioTheme')||'dark'}catch{}</script></head>
 <body><main class="wrap" style="max-width:780px"><div class="bar"><a href="../../index.html#projects">← All projects</a><a href="../../index.html#contact">${esc(site.name)} →</a></div>
 <section>${mark(p.icon)}<h1 style="font-size:clamp(38px,6vw,65px)">${esc(p.title)}</h1><code>${esc(p.stack)}</code><p>${esc(p.summary)}</p>
 <h2 style="font-size:26px;margin:36px 0 12px">What I implemented</h2><p>${esc(p.detail)}</p>
 ${p.link?'<a href="'+safe(p.link)+'">View project →</a>':''}</section>
 <p>Next project</p><a class="btn gold" href="../${next.slug}/index.html">${esc(next.title)} →</a></main></body></html>`);
}
const {key} = require('./indexnow');
write(key + '.txt', key);
write('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+base+'sitemap.xml\n');
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>');
console.log('Built',urls.length,'static pages');
