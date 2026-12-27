function sections(site){
const result={};
const render=(id,items,template)=>result[id]=items.map(template).join("");
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const safe = url => /^(https:\/\/|blob:|assets\/|data:(image\/webp|application\/pdf);base64,)/i.test(url) ? esc(url) : '#';
// Local vector marks, no external requests.
function mark(icon) {
  const marks={
    aws:'<text x="1" y="36" fill="currentColor" font-size="34" letter-spacing="-2">aws</text><path d="M5 43 Q30 59 56 43 M49 42l9-1-3 8" fill="none" stroke="#f90" stroke-width="3"/>',
    nginx:'<path fill="#009639" d="M32 1L59 16V48L32 63 5 48V16Z"/><path d="M21 46V18L43 46V18" stroke="white" stroke-linejoin="round" fill="none" stroke-width="6"/>',
    vault:'<path d="M2 6H62L32 60Z" fill="currentColor"/>'+[0,1,2].map(y=>Array.from({length:3-y},(_,x)=>'<rect x="'+(22+8*x+4*y)+'" y="'+(14+8*y)+'" width="5" height="5" fill="var(--panel)"/>').join('')).join(''),
    docker:'<g fill="#2496ed">'+[5,4,1].map((n,i)=>Array.from({length:n},(_,j)=>'<rect x="'+(4+8*(i===2?3:j))+'" y="'+(27-8*i)+'" width="7" height="6"/>').join('')).join('')+'<path d="M1 35H47Q43 28 47 23Q53 25 54 31Q61 30 63 33Q59 39 51 39Q44 57 23 56Q4 55 1 35"/></g>',
    kubernetes:'<path d="M32 1L57 13 63 40 46 62H18L1 40 7 13Z" fill="#326ce5"/><g stroke="white" stroke-width="3" fill="none"><circle cx="32" cy="33" r="17"/>'+Array.from({length:7},(_,i)=>'<path d="M32 10V33" transform="rotate('+i*360/7+' 32 33)"/>').join('')+'<circle cx="32" cy="33" r="5" fill="#326ce5"/></g>'
  };
  return '<svg class="mark" aria-hidden="true" viewBox="0 0 64 64">'+(marks[icon]||'<text x="3" y="45" fill="currentColor" font-size="36">&lt;/&gt;</text>')+'</svg>';
}
render('stats',site.stats,([n,label])=>`<div><strong>${esc(n)}</strong>${esc(label)}</div>`);
render('cards',site.projects,(p,i)=>`<article>
<div class="head">${mark(p.icon)}<code> / ${String(i+1).padStart(2,'0')}</code></div>
<h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><div class="stack">${esc(p.stack)}</div>
<a href="projects/${p.slug}/index.html">Project details →</a><details><summary>Implementation</summary><p>${esc(p.detail)}</p></details>
${p.link?'<a href="'+safe(p.link)+'">View project →</a>':''}</article>`);
render('tasks',site.labs,([name,n,desc])=>`<details><summary>${esc(name)}<code>${esc(n)} tasks</code></summary><p>${esc(desc)}</p></details>`);
render('tools',site.skills,([label,line])=>`<div><b>${esc(label)}</b><p>${esc(line)}</p></div>`);
render('jobs',site.jobs,([date,name,company,desc])=>`<div><code>${esc(date)}</code><h3>${esc(name)}</h3><b>${esc(company)}</b><p>${esc(desc)}</p></div>`);
render('certs',site.credentials,([label,issuer],i)=>`<article>
<code>${i===0?'AWS CERTIFICATION':'LAB COMPLETION'}</code>
<h3>${esc(label)}</h3><p>${esc(issuer)}</p></article>`);
return {...result,esc,safe,mark};
}
module.exports=sections;
