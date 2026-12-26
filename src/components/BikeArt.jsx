/* Side-on drawings in the style of the logo: solid shapes, no outlines.
   Each kind shares the wheel, fork and engine pieces below. */

const GROUND = 214

function Wheel({ x, r, spoked, tyre = 11 }) {
  const y = GROUND - r
  const rim = r - tyre
  const n = spoked ? 18 : 5
  return (
    <g>
      <circle cx={x} cy={y} r={r - tyre / 2} fill="none" stroke="var(--art)" strokeWidth={tyre} />
      <circle cx={x} cy={y} r={rim - 3.5} fill="none" stroke="var(--art)" strokeWidth="1.8" />
      {Array.from({ length: n }, (_, i) => {
        const a = (i * 2 * Math.PI) / n + 0.3
        const p = (rad, da) => `${(x + rad * Math.cos(a + da)).toFixed(1)} ${(y + rad * Math.sin(a + da)).toFixed(1)}`
        return spoked ? (
          <path key={i} d={`M${p(5, 0.9)}L${p(rim - 4, 0)}M${p(5, -0.9)}L${p(rim - 4, 0.02)}`} stroke="var(--art)" strokeWidth="1" />
        ) : (
          <path key={i} d={`M${p(5, 0.5)}L${p(rim - 4, 0.16)}M${p(5, -0.5)}L${p(rim - 4, -0.16)}`} stroke="var(--art)" strokeWidth="3" />
        )
      })}
      <circle cx={x} cy={y} r={r * 0.36} fill="none" stroke="var(--art)" strokeWidth="2.4" strokeDasharray="5 2.4" />
      <circle cx={x} cy={y} r="6" fill="var(--art)" />
    </g>
  )
}

const L = ({ d, w = 6, c = 'var(--art)', cap = 'round' }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap={cap} strokeLinejoin="round" />
)
/* `edge` cuts a thin gap around a part that sits in front of a wheel */
const S = ({ d, c = 'var(--art)', edge }) => (
  <path d={d} fill={c} stroke={edge ? 'var(--art-cut)' : 'none'} strokeWidth={edge ? 5 : 0} paintOrder="stroke" strokeLinejoin="round" />
)

/* Air-cooled barrel with fins, or a smooth liquid-cooled block with a radiator */
function Engine({ x = 212, y = 118, fins = true }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-24 -10L20 -18L27 26L-18 32Z" fill="var(--art)" />
      {fins && [0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${-26 + i * 1.3} ${-3 + i * 6.6}L${24 + i * 1.1} ${-11 + i * 6.6}`} stroke="var(--art-cut)" strokeWidth="2.6" />
      ))}
      {!fins && (
        <>
          <path d="M-14 -2L15 -7L19 10L-10 15Z" fill="var(--art-cut)" opacity=".75" />
          <path d="M36 -18L44 -20L52 26L44 28Z" fill="var(--art)" />
        </>
      )}
      <path d="M-46 30Q-46 20 -34 20L22 20Q34 22 34 36Q32 56 14 58L-26 58Q-46 56 -46 30Z" fill="var(--art)" />
      <circle cx="10" cy="39" r="13" fill="none" stroke="var(--art-cut)" strokeWidth="2.4" />
      <circle cx="10" cy="39" r="4" fill="var(--art-cut)" />
      <circle cx="-26" cy="40" r="7.5" fill="none" stroke="var(--art-cut)" strokeWidth="2.2" />
    </g>
  )
}

function Retro({ tank }) {
  return (
    <>
      <Wheel x={84} r={53} spoked />
      <Wheel x={318} r={55} spoked />
      <L d="M196 166L86 161" w={7} />
      <L d="M120 98L98 150" w={9} />
      <L d="M120 98L98 150" w={3} c="var(--art-cut)" />
      <L d="M256 78L238 168M170 92L176 160" w={6} />
      <Engine x={210} y={114} />
      <L d="M236 110Q262 118 252 150Q244 176 220 180L176 182" w={7} />
      <S d="M62 176L176 176Q184 182 176 189L60 189Q50 182 62 176Z" edge />
      <S d="M28 146Q36 96 92 98Q132 100 146 128L138 132Q124 108 90 108Q46 108 38 148Z" />
      <S d="M272 128Q290 96 330 100Q368 106 378 142L369 144Q356 114 326 110Q296 108 281 132Z" />
      <L d="M318 159L268 66" w={8} />
      <S d="M176 84Q184 64 214 60Q248 56 264 74Q270 90 254 100L190 104Q174 100 176 84Z" c={tank} />
      <L d="M190 86Q214 76 250 82" w={2.6} c="var(--art-cut)" />
      <S d="M90 88Q88 80 98 78L166 82Q178 84 178 94Q176 102 164 101L104 98Q92 97 90 88Z" />
      <S d="M66 96Q66 88 76 88L88 90L90 104L72 104Q66 102 66 96Z" />
      <S d="M176 108L204 106L200 132L170 128Z" />
      <S d="M272 66Q276 54 292 54Q304 62 302 76Q296 90 280 90Q270 82 272 66Z" />
      <path d="M296 57Q308 72 298 87" fill="none" stroke="var(--ember)" strokeWidth="4" strokeLinecap="round" />
      <L d="M270 66L262 48Q256 42 240 46" w={5} />
      <L d="M260 46L256 28" w={2.6} />
      <ellipse cx="254" cy="25" rx="10" ry="6" fill="var(--art)" />
    </>
  )
}

function Roadster({ tank }) {
  return (
    <>
      <Wheel x={86} r={51} tyre={14} />
      <Wheel x={314} r={51} tyre={12} />
      <L d="M196 166L88 163" w={10} />
      <L d="M150 104L128 150" w={8} />
      <L d="M150 104L128 150" w={3} c="var(--art-cut)" />
      <L d="M258 80L240 166M166 96L180 160" w={7} />
      <Engine x={212} y={114} fins={false} />
      <L d="M242 116Q266 124 256 152Q246 180 214 182L170 180" w={7} />
      <S d="M96 160L172 170Q180 178 172 187L104 180Q88 172 96 160Z" edge />
      <S d="M282 126Q296 104 322 104Q342 106 352 120L346 125Q334 114 318 114Q300 116 290 131Z" />
      <L d="M314 163L266 66" w={9} />
      <S d="M172 86Q178 62 212 56Q248 54 268 74Q276 94 252 102L196 106Q172 104 172 86Z" c={tank} />
      <L d="M196 92Q222 78 258 84" w={2.6} c="var(--art-cut)" />
      <S d="M80 82Q80 72 92 72L160 80Q176 84 176 98Q172 106 158 104L112 96Q82 96 80 82Z" />
      <S d="M62 80L82 78L88 90L70 90Z" c="var(--ember)" />
      <S d="M176 110L204 108L200 134L172 128Z" />
      <circle cx="288" cy="74" r="16" fill="var(--art)" />
      <circle cx="292" cy="74" r="9" fill="none" stroke="var(--ember)" strokeWidth="3.4" />
      <L d="M268 64L258 50Q250 46 238 50" w={5.4} />
      <L d="M256 48L250 30" w={2.6} />
      <ellipse cx="247" cy="27" rx="10" ry="6" fill="var(--art)" />
    </>
  )
}

function Naked({ tank }) {
  return (
    <>
      <Wheel x={90} r={51} tyre={14} />
      <Wheel x={312} r={51} tyre={12} />
      <L d="M196 164L92 163" w={11} />
      <L d="M156 104L168 146" w={8} />
      <L d="M264 82L200 104L240 160M214 100L190 150M264 82L240 160" w={5} c={tank} />
      <Engine x={214} y={114} fins={false} />
      <L d="M242 118Q264 126 254 154Q244 180 208 182" w={7} />
      <S d="M132 168L208 172Q214 180 206 190L140 188Q126 180 132 168Z" edge />
      <S d="M280 126Q292 104 318 104Q340 106 350 120L344 126Q332 114 316 114Q298 116 288 131Z" />
      <L d="M312 163L268 70" w={10} />
      <S d="M170 88Q184 58 222 50Q248 48 262 62L292 84L300 104L262 98L224 106L186 106Z" c={tank} />
      <S d="M232 100L292 92L270 126L246 122Z" />
      <S d="M76 66L96 64L168 84Q178 92 172 104L152 104L104 84L78 74Z" />
      <S d="M60 66L78 66L82 74L68 76Z" c="var(--ember)" />
      <L d="M78 84L56 118" w={4} />
      <S d="M270 56L294 56L310 74L302 92L284 88L270 72Z" />
      <path d="M298 64L305 76L300 86" fill="none" stroke="var(--ember)" strokeWidth="4" strokeLinejoin="round" />
      <L d="M268 58L250 48L236 50" w={5.4} />
      <L d="M252 48L246 30" w={2.6} />
      <S d="M234 22L256 24L254 33L238 32Z" />
    </>
  )
}

function Adventure({ tank, spoked }) {
  return (
    <>
      <Wheel x={80} r={51} spoked={spoked} />
      <Wheel x={326} r={57} spoked={spoked} tyre={10} />
      <L d="M192 162L82 163" w={9} />
      <L d="M150 104L126 148" w={7} />
      <L d="M256 76L232 164M160 92L176 156" w={7} />
      <Engine x={206} y={110} fins={false} />
      <S d="M176 172L238 172L250 156L256 158L242 182L178 182Z" />
      <L d="M236 114Q258 122 246 148Q236 164 206 164" w={6} />
      <S d="M84 122L158 142Q166 150 158 160L92 144Q76 134 84 122Z" edge />
      <L d="M326 157L268 54" w={9} />
      <S d="M262 82Q300 70 352 84L366 96L322 92L270 102Z" />
      <S d="M164 84Q174 58 210 50Q242 46 262 60L276 88L262 116L238 112L222 100L182 102Q162 100 164 84Z" c={tank} />
      <L d="M196 84Q222 70 256 78" w={2.6} c="var(--art-cut)" />
      <S d="M78 74Q78 66 90 66L128 70L164 82Q174 88 170 98Q164 104 150 102L98 90Q80 88 78 74Z" />
      <L d="M60 72L104 76" w={5} />
      <S d="M52 76L66 76L70 88L56 88Z" c="var(--ember)" />
      <S d="M266 52L288 48L304 66L298 84L276 82Z" />
      <circle cx="291" cy="67" r="7.5" fill="none" stroke="var(--ember)" strokeWidth="3.4" />
      <S d="M262 48L272 10Q280 6 284 12L296 48L284 50Z" c="var(--art-glass)" />
      <path d="M262 48L272 10Q280 6 284 12L296 48" fill="none" stroke="var(--art)" strokeWidth="2" />
      <L d="M264 50L244 38L228 42" w={5.4} />
      <S d="M224 34L240 30L246 42L230 50Z" />
      <L d="M246 38L240 20" w={2.6} />
      <ellipse cx="237" cy="17" rx="10" ry="6" fill="var(--art)" />
    </>
  )
}

function Cruiser({ tank }) {
  return (
    <>
      <Wheel x={80} r={50} tyre={14} />
      <Wheel x={326} r={54} tyre={11} />
      <L d="M192 168L82 164" w={7} />
      <L d="M118 108L98 152" w={9} />
      <L d="M118 108L98 152" w={3} c="var(--art-cut)" />
      <L d="M258 86L238 172M168 104L176 164" w={6} />
      <Engine x={208} y={118} />
      <L d="M234 116Q262 124 250 154Q242 180 216 184L172 184" w={7} />
      <S d="M56 178L172 178Q180 185 172 192L54 192Q44 185 56 178Z" edge />
      <S d="M24 152Q32 102 88 104Q128 106 142 134L134 138Q120 114 86 114Q42 114 34 154Z" />
      <S d="M280 130Q296 98 334 102Q368 106 380 138L371 141Q358 114 330 111Q302 110 289 134Z" />
      <L d="M326 160L264 60" w={8} />
      <S d="M170 100Q176 78 208 70Q240 62 258 72Q268 86 252 100L192 116Q170 116 170 100Z" c={tank} />
      <L d="M192 100Q216 86 248 84" w={2.6} c="var(--art-cut)" />
      <S d="M112 100Q122 110 146 110Q166 108 174 98L178 114Q164 124 140 122Q112 120 104 106Z" />
      <S d="M70 92Q72 84 84 86L112 96L108 108L78 104Q68 102 70 92Z" />
      <S d="M60 104L74 104L76 114L62 114Z" c="var(--ember)" />
      <L d="M236 178L268 172" w={6} />
      <S d="M268 66Q272 56 288 56Q300 64 298 78Q292 90 278 90Q266 82 268 66Z" />
      <path d="M292 60Q303 73 294 87" fill="none" stroke="var(--ember)" strokeWidth="4" strokeLinecap="round" />
      <L d="M264 60L250 40Q236 36 222 46" w={5.4} />
      <L d="M246 40L244 24" w={2.6} />
      <ellipse cx="242" cy="21" rx="10" ry="6" fill="var(--art)" />
    </>
  )
}

function Scooter({ tank }) {
  return (
    <>
      <Wheel x={104} r={36} tyre={11} />
      <Wheel x={312} r={38} tyre={11} />
      <S d="M112 166L178 160L184 186L126 190Z" />
      <S d="M66 178L118 188Q124 194 118 200L66 194Q58 186 66 178Z" edge />
      <S d="M54 128Q56 98 98 92L176 90Q196 96 198 120L200 160L152 162Q138 138 106 138Q84 138 72 152Q52 146 54 128Z" c={tank} />
      <L d="M74 122Q118 108 178 118" w={2.6} c="var(--art-cut)" />
      <S d="M72 88Q70 76 86 74L172 74Q192 76 194 88L190 96L82 98Z" />
      <S d="M46 112L60 104L62 124L48 126Z" c="var(--ember)" />
      <L d="M88 74Q62 66 56 84" w={5} />
      <S d="M190 152L262 156Q272 150 274 136L282 140Q282 168 262 172L190 172Z" />
      <S d="M262 158Q252 112 256 72L276 60Q300 84 304 118Q306 138 288 142L282 168Q266 172 262 158Z" c={tank} />
      <L d="M312 176L290 118" w={7} />
      <S d="M274 146Q282 122 312 120Q344 124 352 152L342 156Q334 136 310 136Q290 138 284 156Z" />
      <S d="M250 68Q250 46 268 42Q290 44 296 62Q296 74 282 78L258 80Z" />
      <ellipse cx="287" cy="61" rx="5" ry="8.5" fill="none" stroke="var(--ember)" strokeWidth="3.4" transform="rotate(-18 287 61)" />
      <L d="M262 50L240 44" w={5.4} />
      <L d="M256 46L246 24" w={2.6} />
      <ellipse cx="243" cy="21" rx="10" ry="6" fill="var(--art)" />
    </>
  )
}

function SportScooter({ tank }) {
  return (
    <>
      <Wheel x={98} r={40} tyre={13} />
      <Wheel x={316} r={42} tyre={12} />
      <S d="M110 166L182 158L190 188L124 190Z" />
      <S d="M62 160L120 178Q126 188 116 194L64 176Q54 168 62 160Z" edge />
      <S d="M40 92L108 90L184 96L206 128L202 160L158 160Q142 132 104 130Q78 132 64 144L58 118Z" c={tank} />
      <S d="M70 122L184 112L196 136L150 134Q120 118 70 122Z" c="var(--art-cut)" />
      <S d="M54 86L74 72L128 78L182 74Q200 78 198 92L186 98L108 94Z" />
      <S d="M30 88L52 88L56 98L38 100Z" c="var(--ember)" />
      <S d="M196 148L262 156L278 128L288 136L268 176L194 174Z" />
      <S d="M206 132L250 126L262 158L204 150Z" />
      <S d="M262 160L246 112L254 68L282 58L314 92L322 118L292 132L284 170Z" c={tank} />
      <S d="M276 84L306 96L312 112L286 108Z" c="var(--art-cut)" />
      <path d="M296 92L316 108" stroke="var(--ember)" strokeWidth="4.4" strokeLinecap="round" />
      <L d="M316 172L298 124" w={8} />
      <S d="M280 146L300 124L338 128L356 150L344 152L332 140L306 138L290 154Z" />
      <S d="M258 62L268 28L280 30L294 62Z" c="var(--art-glass)" />
      <path d="M258 62L268 28L280 30L294 62" fill="none" stroke="var(--art)" strokeWidth="2" />
      <L d="M262 58L238 50" w={5.4} />
      <L d="M254 52L244 30" w={2.6} />
      <S d="M232 22L254 24L252 33L236 32Z" />
    </>
  )
}

const KINDS = { retro: Retro, roadster: Roadster, naked: Naked, adventure: Adventure, cruiser: Cruiser, scooter: Scooter, sportscooter: SportScooter }

export default function BikeArt({ bike, flip = false }) {
  const Kind = KINDS[bike.drawing] ?? Roadster
  return (
    <svg className="bike-art" viewBox="10 0 384 222" role="img" aria-label={`Drawing of the ${bike.brand} ${bike.name}`}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <ellipse cx="202" cy="215" rx="176" ry="4.5" fill="var(--art-shadow)" />
      <Kind tank={bike.colour} spoked={/spoke/i.test(bike.wheels ?? '')} />
    </svg>
  )
}
