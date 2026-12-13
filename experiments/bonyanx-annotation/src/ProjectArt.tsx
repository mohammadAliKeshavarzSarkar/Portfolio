// Editorial illustrations of each brief. Keep them separate from client evidence.
const ink = 'var(--ink)'
const paper = 'var(--paper)'
const signal = 'var(--signal)'
const clay = '#d3cfc6'

function Orbits() {
  return <>
    <rect width="480" height="384" fill={ink} />
    <g className="art-orbits" fill="none" stroke={paper} strokeWidth="1.6">
      {Array.from({ length: 22 }, (_, index) =>
        <ellipse key={index} cx="240" cy="192" rx="204" ry="77" transform={`rotate(${index * 5 - 72} 240 192)`} />)}
    </g>
    <circle cx="240" cy="192" r="61" fill={signal} />
    <circle className="art-satellite" cx="356" cy="80" r="13" fill={paper} />
  </>
}

function Catalog() {
  const sheet = 'M-80 0V-216H80V0Z'
  const angle = (index: number) => `rotate(${index * 9 - 43})`
  return <>
    <rect width="480" height="384" fill={signal} />
    <g transform="translate(238 304) skewY(-12)">
      {Array.from({ length: 8 }, (_, i) =>
        <path key={i} transform={angle(i)} d={sheet} fill={i % 2 ? ink : paper} />)}
      <g transform={angle(8)}>
        <g className="art-cover">
          <path d={sheet} fill={paper} />
          <g className="art-page" fill={ink}>
            <path d="M-60 -192H60V-185H-60ZM-60 -177H9V-170H-60Z" />
            <circle cx="20" cy="-61" r="40" fill={signal} />
          </g>
        </g>
      </g>
    </g>
  </>
}

function Structure() {
  return <>
    <rect width="480" height="384" fill={clay} />
    <g transform="translate(240 78)">
      {Array.from({ length: 9 }, (_, i) => {
        const x = i % 3, y = Math.floor(i / 3)
        const accent = i === 2
        return <g key={i} transform={`translate(${(x - y) * 65} ${(x + y) * 34})`}>
          <g className={accent ? 'art-block' : undefined}>
            <path fill={accent ? signal : paper} d="M0 -30L58 0 0 30 -58 0Z" />
            <path fill={accent ? '#b83426' : ink} d="M-58 0L0 30V88L-58 58Z" />
            <path fill={accent ? '#8e271e' : '#78746c'} d="M58 0L0 30V88L58 58Z" />
          </g>
        </g>
      })}
    </g>
  </>
}

function OneDay() {
  return <>
    <rect width="480" height="384" fill={ink} />
    <g stroke={paper} className="art-clock">
      {Array.from({ length: 48 }, (_, i) =>
        <path key={i} transform={`rotate(${i * 7.5} 240 192)`} d={i % 4 ? 'M240 22v12' : 'M240 22v31'} strokeWidth={i % 4 ? 2 : 5} />)}
    </g>
    <path className="art-hand" display="none" fill={signal} d="M218 80L240 58L262 80Z" />
    <g transform="rotate(-12 240 192)">
      <path d="M151 119H329L299 264A59 15 0 0 1 181 264Z" fill={signal} />
      <ellipse cx="240" cy="119" rx="89" ry="22" fill={ink} stroke={paper} strokeWidth="8" />
      <path d="M162 172Q240 209 318 172M168 197Q240 230 312 197" fill="none" stroke={ink} strokeWidth="9" />
    </g>
  </>
}

function Typesetting() {
  return <>
    <rect width="480" height="384" fill={paper} />
    <path d="M0 52H480M0 332H480M70 0V384M410 0V384" stroke={clay} strokeWidth="2" />
    <path d="M70 52H410V124H282V332H198V124H70Z" fill={ink} />
    <g className="art-lines" stroke={ink} strokeWidth="8">
      {Array.from({ length: 10 }, (_, i) =>
        <path key={i} d={`M70 ${152 + i * 19}h${i % 3 === 2 ? 65 : 102}`} />)}
    </g>
    <circle cx="359" cy="281" r="51" fill={signal} />
  </>
}

const prints = {
  'bonyanx': Orbits,
  'poushesh-caspian': Catalog,
  'kala-chemie': Structure,
  'ghahveh-khavarmiane': OneDay,
  'toolgostar': Typesetting,
}

export function ProjectArt({ id }: { id: keyof typeof prints }) {
  const Print = prints[id]
  return <svg className="project-art" viewBox="0 0 480 384" aria-hidden="true" focusable="false"><Print /></svg>
}
