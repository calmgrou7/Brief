// 복복상담소 캐릭터 5종 (사용자 제공 캐릭터를 벡터로 다시 그림). viewBox 0 0 300 360, 발끝 = (150, 350)
// 각 캐릭터: 눈은 <g class="eye">, 흔드는 팔은 <g class="arm"> 로 묶어 애니메이션에 사용
const OL = 'stroke="#5a3a22" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"';
const NS = 'stroke="none"';
const blush = (x1, x2, y) => `<ellipse cx="${x1}" cy="${y}" rx="17" ry="11" fill="#f2a99a" opacity=".55" ${NS}/><ellipse cx="${x2}" cy="${y}" rx="17" ry="11" fill="#f2a99a" opacity=".55" ${NS}/>`;
const CHARS = {
  cat: () => `
  <g ${OL}>
    <path d="M205 305 C 270 300 285 225 255 205 C 238 194 226 210 242 220 C 258 233 248 275 205 285 Z" fill="#d6c3b4"/>
    <ellipse cx="150" cy="282" rx="72" ry="70" fill="#efe2d6"/>
    <ellipse cx="118" cy="345" rx="26" ry="12" fill="#f7ece2"/><ellipse cx="182" cy="345" rx="26" ry="12" fill="#f7ece2"/>
    <path d="M86 128 L98 42 L152 92 Z" fill="#d6c3b4"/><path d="M214 128 L202 42 L148 92 Z" fill="#d6c3b4"/>
    <path d="M100 106 L105 64 L132 90 Z" fill="#f3bfb5" ${NS}/><path d="M200 106 L195 64 L168 90 Z" fill="#f3bfb5" ${NS}/>
    <ellipse cx="150" cy="142" rx="92" ry="78" fill="#e6d6c8"/>
    <ellipse cx="150" cy="168" rx="70" ry="44" fill="#f7ece2" ${NS}/>
    <path d="M134 72 L131 96 M150 68 L150 96 M166 72 L169 96" stroke="#b49c8c" stroke-width="9"/>
    <g class="eye"><ellipse cx="118" cy="142" rx="9" ry="12" fill="#3a2416" ${NS}/></g>
    <path d="M168 143 Q182 129 196 143" fill="none"/>
    <path d="M136 168 Q143 177 150 168 Q157 177 164 168" fill="none" stroke-width="5"/>
    <path d="M146 158 L154 158 L150 163 Z" fill="#5a3a22" stroke-width="3"/>
    ${blush(98, 202, 166)}
    <path d="M62 160 L95 164 M62 178 L95 174 M238 160 L205 164 M238 178 L205 174" stroke-width="4"/>
    <path d="M96 212 Q150 236 204 212" fill="none" stroke="#e8a93a" stroke-width="15"/>
    <circle cx="150" cy="240" r="19" fill="#d9d9d9"/><path d="M150 240 L150 252" stroke-width="5"/><circle cx="150" cy="237" r="4" fill="#5a3a22" ${NS}/>
    <g class="arm"><ellipse cx="104" cy="205" rx="22" ry="27" fill="#f7ece2"/></g>
  </g>`,
  bear: () => `
  <g ${OL}>
    <circle cx="82" cy="66" r="32" fill="#d79c66"/><circle cx="218" cy="66" r="32" fill="#d79c66"/>
    <circle cx="84" cy="68" r="15" fill="#c47f4c" ${NS}/><circle cx="216" cy="68" r="15" fill="#c47f4c" ${NS}/>
    <ellipse cx="150" cy="292" rx="86" ry="66" fill="#d79c66"/>
    <path d="M92 240 L208 240 L214 340 L86 340 Z" fill="#f2b84b"/>
    <path d="M120 290 L180 290 L178 320 Q150 330 122 320 Z" fill="none" stroke-width="4"/>
    <ellipse cx="150" cy="140" rx="106" ry="90" fill="#d79c66"/>
    <ellipse cx="150" cy="172" rx="46" ry="33" fill="#f6dcb4" ${NS}/>
    <ellipse cx="150" cy="154" rx="12" ry="8" fill="#3a2416" ${NS}/>
    <g class="eye"><circle cx="108" cy="142" r="10" fill="#3a2416" ${NS}/><circle cx="192" cy="142" r="10" fill="#3a2416" ${NS}/></g>
    <path d="M94 112 Q108 104 122 112 M178 112 Q192 104 206 112" fill="none" stroke-width="5"/>
    <path d="M136 176 Q150 202 164 176 Z" fill="#e9826e" stroke-width="5"/>
    ${blush(84, 216, 168)}
    <path d="M128 250 L172 250 L166 290 Q150 296 134 290 Z" fill="#fff8ec"/>
    <path d="M150 284 C 146 274 146 266 150 260 C 154 266 154 274 150 284 M150 278 C 142 274 138 270 136 264 M150 278 C 158 274 162 270 164 264" fill="none" stroke="#7d9a52" stroke-width="4"/>
    <ellipse cx="108" cy="272" rx="22" ry="24" fill="#d79c66"/><ellipse cx="192" cy="272" rx="22" ry="24" fill="#d79c66"/>
    <path class="steam" d="M152 240 C 140 225 164 215 150 198 C 140 186 156 176 150 166" fill="none" stroke="#f4ecdc" stroke-width="7"/>
  </g>`,
  otter: () => `
  <g ${OL}>
    <path d="M205 320 C 250 330 292 318 290 292 C 288 270 255 276 240 290 C 228 300 215 304 205 300 Z" fill="#c4a28a"/>
    <ellipse cx="150" cy="285" rx="70" ry="72" fill="#c4a28a"/>
    <ellipse cx="150" cy="296" rx="44" ry="52" fill="#f6e6cf" ${NS}/>
    <ellipse cx="122" cy="347" rx="24" ry="11" fill="#c4a28a"/><ellipse cx="178" cy="347" rx="24" ry="11" fill="#c4a28a"/>
    <circle cx="74" cy="86" r="19" fill="#c4a28a"/><circle cx="226" cy="86" r="19" fill="#c4a28a"/>
    <ellipse cx="150" cy="136" rx="96" ry="80" fill="#c4a28a"/>
    <ellipse cx="150" cy="162" rx="76" ry="50" fill="#f6e6cf" ${NS}/>
    <g class="eye"><circle cx="112" cy="132" r="10" fill="#3a2416" ${NS}/><circle cx="188" cy="132" r="10" fill="#3a2416" ${NS}/></g>
    <ellipse cx="150" cy="148" rx="14" ry="10" fill="#3a2416" ${NS}/>
    <path d="M138 164 Q150 186 162 164 Z" fill="#e9826e" stroke-width="5"/>
    <path d="M70 154 L104 158 M74 172 L104 168 M230 154 L196 158 M226 172 L196 168" stroke-width="4"/>
    <path d="M82 208 Q150 232 218 208 L246 272 Q150 292 54 272 Z" fill="#8fc1bd"/>
    <path d="M66 262 q14 -14 28 0 t28 0 t28 0 t28 0 t28 0 t28 0" fill="none" stroke="#fbf3e2" stroke-width="5"/>
    <circle cx="150" cy="218" r="12" fill="#f0b941"/>
    <ellipse cx="138" cy="252" rx="15" ry="18" fill="#c4a28a"/><ellipse cx="162" cy="252" rx="15" ry="18" fill="#c4a28a"/>
  </g>`,
  fox: () => `
  <g ${OL}>
    <path d="M100 300 C 20 300 10 210 60 175 C 90 155 120 175 112 205 C 106 225 90 235 100 260 Z" fill="#f0a35e"/>
    <path d="M60 175 C 80 168 104 178 108 198 C 92 196 76 206 70 222 C 60 210 56 190 60 175 Z" fill="#fbe3c4" ${NS}/>
    <ellipse cx="150" cy="285" rx="62" ry="70" fill="#f0a35e"/>
    <ellipse cx="150" cy="300" rx="38" ry="48" fill="#fbe3c4" ${NS}/>
    <ellipse cx="124" cy="347" rx="22" ry="11" fill="#fbe3c4"/><ellipse cx="176" cy="347" rx="22" ry="11" fill="#fbe3c4"/>
    <path d="M78 120 L96 22 L146 82 Z" fill="#f0a35e"/><path d="M222 120 L204 22 L154 82 Z" fill="#f0a35e"/>
    <path d="M94 98 L100 48 L128 82 Z" fill="#fbe3c4" ${NS}/><path d="M206 98 L200 48 L172 82 Z" fill="#fbe3c4" ${NS}/>
    <ellipse cx="150" cy="140" rx="94" ry="76" fill="#f0a35e"/>
    <path d="M70 160 Q150 230 230 160 Q200 205 150 210 Q100 205 70 160 Z" fill="#fbe3c4" ${NS}/>
    <g class="eye"><path d="M102 140 Q116 126 130 140 M170 140 Q184 126 198 140" fill="none"/></g>
    <path d="M144 160 L156 160 L150 167 Z" fill="#5a3a22" stroke-width="3"/>
    <path d="M136 172 Q150 196 164 172 Z" fill="#e9826e" stroke-width="5"/>
    ${blush(92, 208, 166)}
    <path d="M104 212 L196 212 L150 262 Z" fill="#f07b5a"/><circle cx="150" cy="218" r="13" fill="#f07b5a"/>
    <g class="arm"><ellipse cx="226" cy="198" rx="22" ry="44" fill="#f0a35e" transform="rotate(28 226 198)"/><ellipse cx="240" cy="168" rx="9" ry="8" fill="#f07b5a" ${NS}/></g>
  </g>`,
  rabbit: () => `
  <g ${OL}>
    <ellipse cx="102" cy="104" rx="28" ry="62" fill="#f6e6cf" transform="rotate(-52 102 104)"/>
    <path d="M88 104 Q108 92 128 100" fill="none" stroke="#a8b97a" stroke-width="4"/>
    <path d="M168 104 C 150 50 170 0 206 -10 C 228 30 214 80 182 106 Z" fill="#b9c98a"/>
    <path d="M178 96 Q190 50 204 4 M188 60 L204 48 M184 78 L198 70" fill="none" stroke="#8fa35e" stroke-width="4"/>
    <ellipse cx="114" cy="330" rx="16" ry="14" fill="#f6e6cf"/>
    <ellipse cx="150" cy="290" rx="64" ry="64" fill="#f6e6cf"/>
    <path d="M96 252 Q150 238 204 252 L208 320 L92 320 Z" fill="#8fa36a"/>
    <ellipse cx="126" cy="347" rx="22" ry="11" fill="#f6e6cf"/><ellipse cx="174" cy="347" rx="22" ry="11" fill="#f6e6cf"/>
    <circle cx="150" cy="160" r="82" fill="#f6e6cf"/>
    <path d="M150 82 Q150 70 152 64 M152 70 C 140 58 130 64 132 72 C 140 76 148 74 152 70 C 162 58 174 62 172 70 C 164 76 156 74 152 70" fill="#9fbf5a" stroke-width="4"/>
    <g class="eye"><ellipse cx="118" cy="164" rx="9" ry="12" fill="#3a2416" ${NS}/><ellipse cx="184" cy="164" rx="9" ry="12" fill="#3a2416" ${NS}/></g>
    <path d="M140 180 Q150 196 160 180 Z" fill="#e9826e" stroke-width="5"/>
    ${blush(102, 200, 192)}
    <g transform="rotate(-10 150 280)"><rect x="118" y="244" width="66" height="84" rx="6" fill="#9a7a4a"/><path d="M178 248 L190 254 L190 330 L178 326" fill="#fffaf0" stroke-width="5"/></g>
    <ellipse cx="122" cy="284" rx="18" ry="20" fill="#f6e6cf"/><ellipse cx="184" cy="276" rx="18" ry="20" fill="#f6e6cf"/>
  </g>`,
};
function charSVG(key, w = 300) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -20 300 380" width="${w}" height="${w * 380 / 300}" style="overflow:visible">${CHARS[key]()}</svg>`;
}
