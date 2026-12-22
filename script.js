// All profile information and project cards are managed in config.js.
// If config.js is missing, the page still displays its static sections.
(function(){
  const c=window.PORTFOLIO;
  if(!c)return;
  const setText=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
  const setLink=(id,url)=>{const el=document.getElementById(id);if(!el)return;el.href=url;if(/^https:\/\//.test(url)){el.target='_blank';el.rel='noopener noreferrer';}};
  setText('hero-name',c.name);setText('footer-name',c.name);setText('year',new Date().getFullYear());
  document.title=c.name+' | Data Analyst Portfolio';
  setLink('resume-hero',c.resume);setLink('linkedin-link',c.linkedin);setLink('github-link',c.github);setLink('email-link','mailto:'+c.email);
  const grid=document.getElementById('project-grid');
  c.projects.forEach((project,i)=>{
    const card=document.createElement('article');card.className='project';
    const visual=document.createElement('div');visual.className='project-visual';const cat=document.createElement('span');cat.textContent=project.category;visual.append(cat);
    const body=document.createElement('div');body.className='project-body';
    const num=document.createElement('div');num.className='project-number';num.textContent='PROJECT '+String(i+1).padStart(2,'0');
    const title=document.createElement('h3');title.textContent=project.title;
    const desc=document.createElement('p');desc.textContent=project.description;
    const tags=document.createElement('div');tags.className='tags';project.tools.forEach(t=>{const tag=document.createElement('span');tag.textContent=t;tags.append(tag)});
    const link=document.createElement('a');link.href=project.repo;link.target='_blank';link.rel='noopener noreferrer';link.textContent='View GitHub repository ↗';link.setAttribute('aria-label','View GitHub repository for '+project.title);
    body.append(num,title,desc,tags,link);card.append(visual,body);grid.append(card);
  });
  const menu=document.getElementById('menu-toggle'),nav=document.getElementById('nav-links');
  menu.addEventListener('click',()=>{const expanded=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('open',!expanded)});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
})();