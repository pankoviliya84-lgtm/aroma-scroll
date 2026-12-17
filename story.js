const oils=[
['Лаванда','Lavandula angustifolia','Лёгкий цветочный аромат. Масло получают из цветков лаванды методом паровой дистилляции.','3 707','lavender','#d1c5e1','#705092','Lavender','Цветочный'],
['Лимон','Citrus limon','Яркий цитрусовый аромат со свежими нотами. Масло отжимают из кожуры лимона холодным способом.','2 080','lemon','#f3df94','#e9b625','Lemon','Цитрусовый'],
['Мята перечная','Mentha piperita','Свежий мятный аромат с травянистыми нотами. Для паровой дистилляции используют растение целиком.','3 520','peppermint','#b7d9ca','#008478','Peppermint','Травянистый']
];
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
let id=0;
function bottle(i){
let [name,latin,,,,,color,en]=oils[i],key='id'+ ++id,ink=i===1?'#392c18':'white';
const gradient=(n,colors)=>'<linearGradient id="'+key+n+'">'+colors.split(' ').map((v,j,a)=>'<stop offset="'+j/(a.length-1)+'" stop-color="#'+v+'"/>').join('')+'</linearGradient>',g=n=>'url(#'+key+n+')';
return `<svg viewBox="0 0 240 400" class="bottle" aria-hidden="true">
<defs>
${gradient('glass','120b08 442213 79411d 472010 2c1409 281208 150c07 130905 4e2a13 140a06')}
${gradient('shine','00000088 ffffff0a ffffff42 ffffff0a ffffff05 00000004 00000015 00000035 00000074 00000033')}
${gradient('lid','949294 e9e9e9 ffffff f4f4f4 e2e1df d0cecc a4a2a3 827f7f bbbaba')}
<pattern id="${key}r" width="4" height="10" patternUnits="userSpaceOnUse"><path d="M0 0V10" stroke="#262222" opacity=".34" stroke-width="1.7"/><path d="M1 0V10" stroke="#fff" opacity=".55"/></pattern>
</defs>
<path d="M64 91H176V120C176 140 210 137 210 176V362Q210 387 190 389Q120 396 50 389Q30 387 30 362V176C30 137 64 140 64 120Z" fill="${g('glass')}"/>
<path d="M35 173Q38 153 65 144L94 136L70 148L58 172Z" fill="white" opacity=".34"/>
<path d="M187 147Q206 153 205 177H199L193 155Z" fill="white" opacity=".46"/>
<rect x="57" y="106" width="126" height="13" rx="6" fill="${g('glass')}"/>
<rect x="45" y="13" width="150" height="80" rx="10" fill="${g('lid')}"/>
<rect x="45" y="17" width="150" height="72" rx="7" fill="${g('r')}"/>
<rect x="44" y="92" width="152" height="15" rx="4" fill="${g('lid')}"/>
<path d="M30 176Q120 182 210 176V362Q120 371 30 362Z" fill="#faf7ec"/>
<path d="M30 179Q120 185 210 179V343Q120 352 30 343Z" fill="${color}"/>
<g fill="${ink}" font-family="Arial" text-anchor="middle">
<text x="120" y="216" font-size="24" letter-spacing="-1">dōTERRA</text>
<path d="M63 230H177" stroke="${ink}" opacity=".58"/>
<text x="120" y="263" font-family="Georgia,serif" font-size="${i===2?24:29}">${en}</text>
<text x="120" y="285" font-size="13">${name}</text>
<text x="120" y="326" font-size="10" letter-spacing="1">15 mL</text>
</g>
<path d="M30 176Q120 182 210 176V362Q120 371 30 362Z" fill="${g('shine')}"/>
<path d="M39 377Q91 392 193 379" fill="none" stroke="#d27f45" opacity=".35" stroke-width="3"/>
</svg>`;
}
all('.float').forEach((el,i)=>el.innerHTML=bottle(i?1:0));
oils.forEach(([name,latin,desc,price,slug,bg,,,type],i)=>{
let href='https://www.doterra.com/RU/ru_RU/p/'+slug+'-oil';
$('.stage').insertAdjacentHTML('beforeend',`<article class="story"><div class="info"><div class="latin">${latin}</div><h2>${name}</h2><p>${desc}</p><a class="cta" href="${href}" target="_blank" rel="noopener">${price} ₽ <span>На сайте dōTERRA ↗</span></a></div><div class="heroBottle">${bottle(i)}</div></article>`);
$('.track').insertAdjacentHTML('beforeend',`<button aria-label="${name}" onclick="go(${i})"></button>`);
$('.cards').insertAdjacentHTML('beforeend',`<a class="card" href="${href}" target="_blank" rel="noopener"><div class="tile" style="background:${bg}"><div>${bottle(i)}</div></div><span class="tag">${type}　·　15 мл</span><h3>${name}</h3><div class="row"><b>${price} ₽</b><span>Подробнее ↗</span></div></a>`);
});
const stage=$('.stage'),collection=$('#collection'),intro=$('.intro'),brand=$('#brand'),hero=$('.hero'),photo=$('.photo'),float=all('.float'),stories=all('.story'),tracks=all('.track button'),counter=$('#counter'),reduced=matchMedia('(prefers-reduced-motion: reduce)'),clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>x*x*(3-2*x);
let active=-1;
function go(i){
if(i<0||i>2){$(i<0?'#intro':'#compare').scrollIntoView();return}
window.scrollTo({top:collection.offsetTop+(collection.offsetHeight-stage.offsetHeight)*i/2,behavior:reduced.matches?'instant':'smooth'});
}
$('#prev').onclick=()=>go(active-1);$('#next').onclick=()=>go(active+1);
function draw(){
let h=hero.offsetHeight,w=document.documentElement.clientWidth,y=scrollY,still=reduced.matches,p=clamp(y/(h*.91)),t=still?+(p>.45):smooth(p),s=1-(1-Math.min(131,w*.31)/w)*t;
brand.style.transform='translateY('+((h-w*.218)*(1-t)+(31-w*.1045*s)*t)+'px) scale('+s+')';
$('header').style.setProperty('--p',clamp(p*3));
photo.style.transform=still?'none':'translateY('+p*h*.32+'px) scale('+(1+p*.14)+')';
let r=still?0:(y-intro.offsetTop)/h;
float.forEach((f,i)=>f.style.transform='translateY('+(i?-1:1)*r*26+'vh) rotate('+((i?24:-22)+r*32)+'deg)');
let z=clamp((y-collection.offsetTop)/(collection.offsetHeight-stage.offsetHeight))*2,k=Math.round(z);
if(k!==active){
active=k;stage.style.background=oils[k][5];counter.textContent='0'+(k+1)+' / 03　 ·　'+oils[k][8];
stories.forEach((a,i)=>{a.classList.toggle('live',i===k);tracks[i].setAttribute('aria-pressed',i===k)});
}
let d=still?0:z-k,fade=1-smooth(clamp((Math.abs(d)-.29)/.21)),current=stories[k];
current.style.opacity=.68+.32*fade;
current.firstElementChild.style.transform='translateY('+(-60*d)+'px)';
current.lastElementChild.style.transform='translate(-50%,-50%) rotate('+([-12,14,-10][k]+d*65)+'deg) scale('+(1-d*d)+')';
}
stage.style.transition=reduced.matches?'none':'background-color .42s';
let waiting=false;function update(){if(!waiting){waiting=true;requestAnimationFrame(()=>{draw();waiting=false})}}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);reduced.addEventListener('change',draw);draw();
