"""Bundle the existing scroll study and three local reading pages for offline review."""
from pathlib import Path
import re
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parent
with ZipFile(root.parent / "motion/Home-motion-comparison.zip") as variants:
    home = variants.read("Opening-B.html").decode()
# Replace the PDF viewer handoff with local pages for this journey study.
home = re.sub(r'<script>\s*\(\(\) => \{\s*const links = document.querySelectorAll\("a\[data-sheet\]"\);.*?</script>', '', home, flags=re.S)
home = re.sub(r'href="data:application/pdf;[^"]+" download="[^"]+" data-sheet="5"', 'href="bonyanx.html#decisions"', home)
home = re.sub(r'href="data:application/pdf;[^"]+" download="[^"]+" data-sheet="4"', 'href="bonyanx.html"', home)
assert 'data-sheet' not in home and 'href="bonyanx.html#decisions"' in home
home = home.replace('href="#brief">Work', 'href="work.html">Work').replace('href="#practice">About','href="about.html">About').replace('href="#contact">Contact','href="about.html#contact">Contact')
home = home.replace('Open the BonyanX case outline','Read the BonyanX case study').replace('Read the decision outline','Read the services detail')
home = home.replace('href="#brief">Explore the work','href="work.html">Explore the work')
home = home.replace('<a class="link" href="#opening">Back to the opening', '<a class="link" href="about.html#contact">Contact')
home = home.replace('I’m exploring soft computing and AI.</p>', 'I’m exploring soft computing and AI.</p><a class="link" href="about.html">More about me</a>')

css = re.search(r'<style>(.*?)</style>', home, re.S)[1]
css += """
.read {max-width:62rem;margin:auto;padding:clamp(2rem,7vw,6rem) var(--gutter);}
.read h1 {margin:1rem 0 2rem;font-size:clamp(3rem,8vw,6rem);}
.read h2 {font-size:clamp(2rem,4vw,3.5rem);margin:0 0 1.2rem;}
.read section {margin-top:4rem;border-top:1px solid var(--rule);padding-top:2rem;}
.read p {max-width:52ch;margin:1rem 0;font-size:1.2rem;}
.read .link {margin-right:1.5rem;} .read blockquote {margin:2rem 0;padding-left:1rem;border-left:3px solid var(--signal);}
"""
def page(title, content):
    nav = '<a href="work.html">Work</a><a href="about.html">About</a><a href="about.html#contact">Contact</a>'
    return f'''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} · MAK</title><link rel="stylesheet" href="reading.css"><body><a class="skip" href="#main">Skip to content</a><header class="masthead"><div class="wrap bar"><a class="mark" aria-label="MAK home" href="Home.html">MAK</a><nav aria-label="Portfolio">{nav}</nav></div></header><main class="read" id="main">{content}</main></body></html>'''

work = page("Work", """<h1>Work</h1><section><h2>BonyanX</h2><p>UI/UX design and front-end development</p><p>A technology company website with a practical communication challenge. How can visitors understand what each service does?</p><a class="link" href="bonyanx.html">Read the BonyanX case study →</a></section>""")
case = page("BonyanX", """<a class="link" href="work.html">← Back to work</a><h1>BonyanX</h1><p>I worked on UI/UX design and front-end development for the BonyanX website. One goal was to express the character of a technology company while making its work easy to explain.</p><section><h2 id="decisions" tabindex="-1">What does an AI service do for a team?</h2><p>The services entry names the offering and gives a team something it might actually want to do.</p><blockquote><strong>AI and intelligent systems</strong><p>One use is automating repetitive work.</p></blockquote><p>English paraphrase of the public services entry. Individual credit for this detail is pending.</p><a class="link" href="https://bonyanx.com/#services">Read the source ↗</a></section><section><a class="link" href="work.html">← Back to work</a><a class="link" href="about.html#contact">Contact →</a></section>""")
about = page("About", """<h1>About</h1><p>I’m Mohammad Ali Keshavarz. I design interfaces and build the front end. I like the point where a vague problem becomes a structure I can draw and test.</p><section><h2>Work and study</h2><p>At BonyanX I work across UI/UX and development. In my master’s in computer science I’m exploring soft computing and AI.</p><a class="link" href="bonyanx.html#decisions">Explore a BonyanX detail →</a></section><section><h2 id="contact" tabindex="-1">Get in touch</h2><p>Have a project where the hard part is explaining what it does? I’d like to hear about it.</p><p>Study note · Public contact method pending.</p><a class="link" href="Home.html">Back to Home →</a></section>""")
with ZipFile(root / "MAK-journey.zip", "w", ZIP_DEFLATED) as bundle:
    for name, body in [("Home.html",home),("work.html",work),("bonyanx.html",case),("about.html",about),("reading.css",css)]:
        bundle.writestr(name, body)
