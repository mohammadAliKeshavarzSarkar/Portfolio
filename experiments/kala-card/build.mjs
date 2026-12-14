import {readFileSync as read, writeFileSync, readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const fontDir = '../bonyanx-annotation/dist/assets/'
const font = readdirSync(fontDir).find(file => /^inter-latin-wght-normal-.*\.woff2$/.test(file))
const embed = (type,path) => 'data:' + type + ';base64,' + read(path).toString('base64')
const html = read('card.template.html','utf8')
  .replace('case.png',embed('image/png','case.png'))
  .replace('logo.svg',embed('image/svg+xml','../../assets/brand/logo.svg'))
  .replace('inter.woff2',embed('font/woff2',fontDir + font))
  .replace('</html>', '<!--\n' + read('../bonyanx-annotation/dist/licenses/Inter-OFL.txt','utf8') + '\n-->\n</html>')
writeFileSync(process.argv[2] || '/tmp/MAK-card.html',html)
