import {readFileSync as read, writeFileSync, readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const fontDir = '../bonyanx-annotation/dist/assets/'
const font = readdirSync(fontDir).find(file => /^inter-latin-wght-normal-.*\.woff2$/.test(file))
const embed = (type,path) => 'data:' + type + ';base64,' + read(path).toString('base64')
const variant = process.argv[3] || 'manual'
if (!['manual','scroll'].includes(variant)) throw new Error('Choose manual or scroll')
const scroll = variant === 'scroll'
const footer = '<footer>December 2025 <span>Portfolio study &nbsp; / &nbsp; ' + (scroll ? '02' : '01') + '</span></footer>'
let template = read('card.template.html','utf8')
  .replace('<!-- ' + variant + ' footer -->',footer)
if (scroll) {
  template = template
    .replace('</style>', read('scroll.css','utf8') + '\n</style>')
    .replace(/<img src="case.png"[^>]+>/, '<div class="screen" role="img" aria-label="Preview of the MAK case page"></div>')
    .replace(/<div class="controls".*<\/div>/, '<span class="step" aria-hidden="true"></span>')
}
const html = template
  .replace('case.png',embed('image/png','case.png'))
  .replace('logo.svg',embed('image/svg+xml','../../assets/brand/logo.svg'))
  .replace('inter.woff2',embed('font/woff2',fontDir + font))
  .replace('</html>', '<!--\n' + read('../bonyanx-annotation/dist/licenses/Inter-OFL.txt','utf8') + '\n-->\n</html>')
writeFileSync(process.argv[2] || '/tmp/MAK-card.html',html)
