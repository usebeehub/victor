/* O Victor no retrovisor, desenhado a traço. Cores vêm de tokens.css. */
function mirrorDrawing() {
  const glass = 'M62 22Q196 6 330 20Q356 23 356 50L350 134Q347 162 318 166Q196 178 74 167Q46 164 43 136L36 52Q36 25 62 22Z';
  const curls = [[150,52,13],[158,38,14],[172,29,14],[189,24,14],[206,25,14],[221,32,14],[233,43,13],[241,56,11],[146,64,10],[168,46,14],[186,41,14],[205,42,14],[222,50,13],[178,55,10],[197,56,10],[214,60,8],[160,60,9]];
  const blob = curls.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
  const swirl = curls.map(([x, y, r], i) => { const q = r * .5, s = i % 2 ? -1 : 1; return `<path d="M${x - q * s} ${y + 1}a${q} ${q} 0 1 ${i % 2} ${q * 1.5 * s} ${q * .7}"/>`; }).join('');
  return `<svg id="victor" data-mood="normal" viewBox="0 0 392 236" role="img" aria-label="Desenho do Victor olhando para você pelo retrovisor">
  <defs><clipPath id="glass"><path d="${glass}"/></clipPath>
  <filter id="hand" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="4.5"/></filter></defs>
  <g filter="url(#hand)">
    <path d="M184 -10V16M208 -10V16" class="ln" style="stroke-width:9"/>
    <path d="${glass}" class="ln" style="stroke-width:17"/>
    <g clip-path="url(#glass)">
      <path d="M0 0H392V200H0Z" fill="var(--glass)"/>
      <path d="M36 116H120V180H36ZM276 116H360V180H276Z" fill="var(--silver)"/>
      <path d="M36 116H118Q124 117 124 126V180M356 116H278Q272 117 272 126V180M60 116V102H94V116M300 116V102H334V116" class="ln thin"/>
      <path d="M66 40L52 74M84 38L58 100" class="ln thin" style="stroke:var(--white)"/>
      <path d="M96 190Q108 160 168 152H224Q286 160 298 190Z" fill="var(--skin)"/>
      <path d="M96 190Q108 160 168 152M224 152Q286 160 298 190" class="ln"/>
      <path d="M126 190Q130 164 150 156Q194 186 244 156Q264 164 268 190Z" fill="var(--shirt)"/><path d="M126 190Q130 164 150 156Q194 186 244 156Q264 164 268 190" class="ln"/>
      <path d="M145 92Q132 86 133 100Q134 116 147 118ZM249 92Q262 86 261 100Q260 116 247 118Z" fill="var(--skin-shade)"/><path d="M145 92Q132 86 133 100Q134 116 147 118M249 92Q262 86 261 100Q260 116 247 118" class="ln"/>
      <circle cx="137" cy="121" r="4.500" class="ln thin"/><circle cx="257" cy="121" r="4.500" class="ln thin"/>
      <path d="M145 58V104Q147 138 170 156Q197 174 224 156Q247 138 249 104V58Z" fill="var(--skin)"/>
      <path d="M145 108Q150 124 163 132Q168 126 180 124Q197 121 214 124Q226 126 231 132Q244 124 249 108Q247 138 224 156Q197 174 170 156Q147 138 145 108Z" fill="var(--hair)"/>
      <path d="M170 134Q197 126 224 134Q222 151 197 152Q172 151 170 134Z" fill="var(--skin)"/>
      <path d="M184 153Q197 147 210 153L206 165H188Z" fill="var(--hair)"/>
      <path d="M152 124l3 8M160 136l3 8M170 146l3 7M242 124l-3 8M234 136l-3 8M224 146l-3 7M192 156v7M202 156v7" class="ln" style="stroke-width:2"/>
      <path d="M145 58V104Q147 138 170 156Q197 174 224 156Q247 138 249 104V58" class="ln"/>
      <path d="M145 56H153L150 92L145 96ZM249 56H241L244 92L249 96Z" fill="var(--hair)"/>
      <g stroke="var(--ink)" stroke-width="8" fill="var(--ink)">${blob}</g><g fill="var(--hair)">${blob}</g><g class="ln" style="stroke-width:2.200">${swirl}</g>
      <circle cx="173" cy="96" r="19" fill="var(--lens)"/><circle cx="221" cy="96" r="19" fill="var(--lens)"/>
      <g class="eyes"><ellipse cx="174" cy="95" rx="9" ry="6.500" fill="var(--white)"/><ellipse cx="220" cy="95" rx="9" ry="6.500" fill="var(--white)"/><circle cx="174" cy="95" r="4.600" fill="var(--ink)"/><circle cx="220" cy="95" r="4.600" fill="var(--ink)"/><path d="M164 92Q174 85 184 92M210 92Q220 85 230 92" class="ln thin"/></g>
      <g class="lids"><path d="M162 86H186V104H162ZM208 86H232V104H208Z" fill="var(--lens)"/><path d="M164 97Q174 101 184 97M210 97Q220 101 230 97" class="ln thin"/></g>
      <path d="M192 93Q197 89 202 93M154 94L145 91M240 94L249 91" class="ln"/><circle cx="173" cy="96" r="19" class="ln"/><circle cx="221" cy="96" r="19" class="ln"/>
      <g class="brows"><path d="M158 74Q171 66 185 73M209 73Q223 66 236 74" class="ln" style="stroke-width:6.500"/></g>
      <path d="M194 102Q190 114 187 117Q191 123 197 122Q203 123 207 117" class="ln thin"/>
      <g class="mouth m-normal"><path d="M181 138Q198 145 214 136" class="ln"/></g>
      <g class="mouth m-flat"><path d="M184 140L211 139" class="ln"/></g>
      <g class="mouth m-laugh"><path d="M176 134Q197 139 218 134Q215 154 197 154Q179 154 176 134Z" fill="var(--lips)"/><path d="M179 136Q197 140 215 136L213 142Q197 145 181 142Z" fill="var(--white)"/><path d="M176 134Q197 139 218 134Q215 154 197 154Q179 154 176 134Z" class="ln"/></g>
      <g class="mouth m-wow"><ellipse cx="197" cy="142" rx="8" ry="9" fill="var(--lips)"/><ellipse cx="197" cy="142" rx="8" ry="9" class="ln"/></g>
    </g>
    <g class="tag" transform="rotate(-4 300 200)"><path d="M300 172L276 188M300 172L326 188" class="ln thin"/><path d="M226 188H374V229H226Z" fill="var(--white)"/><path d="M226 188H374V229H226Z" class="ln"/></g>
  </g><text class="tag" transform="rotate(-4 300 200)" x="298" y="215" text-anchor="middle" fill="var(--ink)" style="font:900 21px var(--font);letter-spacing:-.02em">procuro vaga</text></svg>`;
}
