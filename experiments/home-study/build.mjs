import {projects} from '../bonyanx-annotation/src/projects.ts'
import {readFileSync as read, writeFileSync, readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const base='../bonyanx-annotation/dist/'
const asset=prefix=>base+'assets/'+readdirSync(base+'assets').find(f=>f.startsWith(prefix))
const data=(mime,path)=>'data:'+mime+';base64,'+read(path).toString('base64')
const home=read(base+'index.html','utf8')
const art=home.match(/<svg class="project-art"[\s\S]*?<\/svg>/g)
if(art?.length!==projects.length)throw Error('Check project illustrations')
const linkedin=read(base+'about/index.html','utf8').match(/https:\/\/www.linkedin.com\/in\/[\w-]+\//)[0]
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
const rows=projects.map(({name,role,story,id},i)=>{
  const caption=story?.homeCaption ?? 'I helped design and build a website that explains BonyanX’s services.'
  const body=story?[story.problem,story.contribution,story.lesson]:[
    'I worked on the page structure, visual design, navigation, content and search engine optimization with the team.',
    'One example from the site is the way BonyanX explains its AI services. The page names a task a client might recognize, automating repetitive work.']
  return `<details id="${id}"><summary><span class="num">0${i+1}</span><span class="art">${art[i]}</span><span class="copy"><strong>${esc(name)}</strong><span>${esc(caption)}</span></span><i aria-hidden="true"></i></summary>
  <div class="story"><b>${esc(role)}</b>${body.map(t=>'<p>'+esc(t)+'</p>').join('')}${i===0?'<a href="https://bonyanx.com/#services">Visit BonyanX ↗</a>':''}</div></details>`
}).join('')
for(const variant of ['Portrait','Index','Compare','Paper','Ink']){
  const clean=['Paper','Ink'].includes(variant)
  const compare=variant==='Compare'
  const index=variant!=='Portrait'
  const mark=inverse=>data('image/svg+xml','../../assets/brand/logo'+(inverse?'-secondary':'')+'.svg')
  const html=`<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mohammad Ali Keshavarz · ${variant}</title>
<style>@font-face{font-family:Inter;src:url(${data('font/woff2',asset('inter-latin'))})}
${read('study.css','utf8')}
${compare?read('compare.css','utf8'):clean?read('responsive.css','utf8'):''}</style>
<body class="${index?'Index '+variant:variant}" id="top">
<header><a href="#top" aria-label="Home"><img width="58" height="38" src="${mark(index && variant!=='Paper')}" alt="">${compare?'<img width="58" height="38" src="'+mark(false)+'" alt="">':''}</a>
${compare?`<fieldset><legend>Compare designs</legend>
<label><input type="radio" name="surface" id="paper" checked>Paper</label>
<label><input type="radio" name="surface" id="ink">Ink</label>
<label><input type="checkbox" id="large" checked>Larger portrait</label>
</fieldset>`:''}
<nav><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav></header>
<main>
<section class="hero" aria-labelledby="name">
<div class="portrait"><img width="960" height="960" alt="Mohammad Ali Keshavarz" src="${data('image/webp',asset('editorial-portrait-960'))}"></div>
<div class="intro"><div class="role">UI/UX Designer &amp; Front-End Developer</div>
<h1 id="name">Mohammad Ali<br>Keshavarz<span>.</span></h1>
<p>I design and build websites. I start by asking what people need to find and who will keep the site up to date.</p>
<a class="jump" href="#work">Explore my work <span aria-hidden="true">↓</span></a></div>
</section>
<div class="flow">
<section id="work" tabindex="-1"><h2>Selected work <sup>05</sup></h2>${rows}</section>
<section id="about" tabindex="-1"><h2>How I work</h2><div>
<p>I like figuring out how a site fits together. At Kala Chemie, I started by reading another developer’s code. At Poushesh Caspian, I learned from the people who would be updating the catalog.</p>
<p>I work on design and front-end development at BonyanX. I’m also pursuing a master’s in Computer Science at Islamic Azad University, Central Tehran Branch, focusing on soft computing and AI.</p>
<p>I want to take what I’ve learned from building interfaces into systems analysis and solution architecture.</p></div></section>
<section id="contact" tabindex="-1"><h2>Get in touch</h2><div><p>What are you building, and who will use it?</p><a class="jump" href="${linkedin}">Message me on LinkedIn ↗</a></div></section>
</div></main><footer>Mohammad Ali Keshavarz <a href="#top">Back to top ↑</a></footer>
<!--
${read(base+'licenses/Inter-OFL.txt','utf8')}
--></body></html>`
  writeFileSync((process.argv[2]||'/tmp')+'/MAK-'+variant+'.html',html)
}
