const featured=[0,1,7],stage=$('#stage'),story=$('#story'),sky=$('#sky'),ring=$('.orbit'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let settle,previous=0, current=0,filter=0,cart=read('cart',{}),pos=0,raf=0,goal=0;
function buy(p){return '<button class="primary" data-buy="'+p.id+'" onclick="add('+p.id+')">'+(off(p.id)?'Нет в наличии':'В корзину　＋　'+rub(p.price))+'</button>'}
$('#frames').innerHTML=featured.map(id=>{let p=catalog[id];return '<div class="scene"><div class="heroPic">'+photo(p)+'</div><div class="copy"><em>'+p.en+'　·　'+p.size+'</em><h1>'+p.name+'</h1><p>'+p.desc+'</p>'+buy(p)+'</div></div>'}).join('');
$('.kit').innerHTML=photo(catalog[11]);
$('.marquee div').innerHTML=('<span>Эфирные масла　 ✳　 Авторские смеси　 ✳　 Наборы для дома　 ✳</span>').repeat(6);
const scenes=all('.scene'),colors=featured.map(i=>catalog[i].color.slice(1).match(/../g).map(x=>parseInt(x,16))),num=$('.num'),progress=$('.bar i');
function jump(d){
let k=current+d;if(k>2){$('#shop').scrollIntoView();return}if(k<0)k=0;
scrollTo({top:story.offsetTop+k*(story.offsetHeight-stage.offsetHeight)/2,behavior:reduced.matches?'instant':'smooth'})
}
function animate(){
pos+=reduced.matches?goal-pos:(goal-pos)*.135;
if(Math.abs(goal-pos)<.00025)pos=goal;
const x=Math.min(2,Math.max(0,(pos-.22)/.78)),a=Math.min(1,Math.floor(x)),s=x-a,t=s*s*(3-2*s);
current=Math.round(x);sky.style.background='rgb('+colors[a].map((c,i)=>Math.round(c+(colors[a+1][i]-c)*t)).join(',')+')';
ring.style.transform=reduced.matches?'none':'rotate('+pos*112+'deg) scale('+(1+.14*Math.sin(t*Math.PI))+')';
num.textContent='0'+(current+1);progress.style.transform='scaleX('+((1+pos)/3)+')';
scenes.forEach((el,i)=>{
 const d=i-(a+t),v=Math.max(0,1-Math.abs(d)),pic=el.firstChild,copy=el.lastChild;
 el.style.visibility=v===0?'hidden':'visible';el.inert=i!==current;el.classList.toggle('active',i===current);
 if(v===0)return;
 pic.style.opacity=v;copy.style.opacity=Math.pow(v,2.4);
 pic.style.transform=reduced.matches?'none':'translate('+d*57+'%,'+d*10+'%) rotate('+([-12,9,-8][i]+d*46)+'deg) scale('+(1-.32*Math.abs(d))+')';
 copy.style.transform=reduced.matches?'none':'translateY('+d*45+'%)';
});
raf=pos===goal?0:requestAnimationFrame(animate)
}
function update(){
 const raw=Math.min(2,Math.max(0,(scrollY-story.offsetTop)*2/(story.offsetHeight-stage.offsetHeight)));
 if(raw===previous)return;
 goal=raw>previous?Math.max(raw,pos):Math.min(raw,pos);
 previous=raw;
 if(!raf)raf=requestAnimationFrame(animate);
 clearTimeout(settle);
 settle=setTimeout(()=>{
   if(raw>0&&raw<2){goal=Math.round((raw-.22)/.78);if(!raf)raf=requestAnimationFrame(animate)}
 },240)
}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();pos=goal;if(!raf)animate();
let start;stage.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});stage.addEventListener('touchend',e=>{let end=e.changedTouches[0];if(start&&Math.abs(start.clientY-end.clientY)<36&&Math.abs(start.clientX-end.clientX)>65)jump(start.clientX>end.clientX?1:-1)},{passive:true});
function choose(i){filter=i;$('#query').value='';render()}
function searchShop(){choose(0);$('#shop').scrollIntoView();$('#query').focus({preventScroll:true})}
function render(){
let q=$('#query').value.toLowerCase().trim();
$('#filters').innerHTML=categories.map((s,i)=>'<button class="'+(filter===i?'chosen':'')+'" onclick="choose('+i+')">'+s+'</button>').join('');
let list=catalog.filter(p=>(!filter||p.type===filter)&&[p.name,p.notes,p.en].join(' ').toLowerCase().includes(q));
$('.grid').innerHTML=list.map(p=>`<article class="card"><button class="tile ${p.type===3?'boxed':''}" style="background:${p.color}" onclick="detail(${p.id})">${photo(p)}<small>${p.size}</small></button><button class="title" onclick="detail(${p.id})"><small>${p.notes}</small><h3>${p.name}</h3></button><div class="row"><b>${rub(p.price)}</b>${off(p.id)?'<small>Нет в наличии</small>':'<button class="circle" aria-label="Добавить '+p.name+'" onclick="add('+p.id+')">+</button>'}</div></article>`).join('')||'<div class="empty">Ничего не найдено. <button class="link" onclick="choose(0)">Показать все товары</button></div>';
all('[data-buy]').forEach(b=>{let id=+b.dataset.buy;b.disabled=off(id);b.textContent=off(id)?'Нет в наличии':'В корзину　＋　'+rub(catalog[id].price)});
$('#count').textContent=Object.values(cart).reduce((a,b)=>a+b,0)
}
$('#query').oninput=render;render();
function detail(id){let p=catalog[id];panel(`<div class="micro">${categories[p.type]} · ${p.size}</div><div class="big ${p.type===3?'boxed':''}" style="background:${p.color}">${photo(p)}</div><h2>${p.name}</h2><i>${p.notes}</i><p>${p.desc}</p><a class="link" href="${source(p)}" target="_blank" rel="noopener">Карточка dōTERRA ↗</a>${buy(p)}`);$('dialog .primary').disabled=off(id)}
function add(id,delta=1){
if(delta>0&&off(id)){render();return}
cart[id]=Math.min(99,(cart[id]||0)+delta);if(cart[id]<=0)delete cart[id];write('cart',cart);render();basket()
}
const cartItems=()=>Object.entries(cart).map(([id,qty])=>({id:+id,qty,price:catalog[id].price}));
function basket(){
let items=cartItems();
panel('<h2>Корзина</h2>'+(items.length?items.map(({id,qty,price})=>{
let p=catalog[id];return `<div class="line"><div class="thumb ${p.type===3?'boxed':''}" style="background:${p.color}">${photo(p)}</div><div class="grow">${p.name}<br><small>${off(id)?'Нет в наличии':p.size}</small><div class="qty"><button aria-label="Уменьшить" onclick="add(${id},-1)">−</button>${qty}<button aria-label="Увеличить" onclick="add(${id})">+</button></div></div><div>${rub(price*qty)}<br><button class="link" onclick="add(${id},-99)">Убрать</button></div></div>`
}).join('')+'<div class="row sum">Итого <b>'+rub(total({items}))+'</b></div><button class="primary" onclick="checkout()" '+(items.some(x=>off(x.id))?'disabled':'')+'>Оформить заказ →</button><button class="link" onclick="closePanel()">Продолжить выбор</button>':'<p>Корзина пока пустая.</p><a class="primary" onclick="closePanel()" href="#shop">Выбрать ароматы</a>')+'<p class="muted">Демонстрация без оплаты и доставки.</p><a class="link" href="./admin/">Посмотреть заказы в админке ↗</a>')
}
function checkout(){
const items=cartItems();if(!items.length||items.some(x=>off(x.id)))return basket();
panel(`<button onclick="basket()">← В корзину</button><h2>Оформление</h2><div class="notice">Демо без отправки. Используйте вымышленные контакты. Они останутся в этом браузере.<br><button id="sample" class="link" type="button">Заполнить примером</button></div><form><label>Имя<input name="customer" required maxlength="54" autocomplete="off" placeholder="Анна"></label><label>Телефон или Telegram<input name="contact" required maxlength="48" autocomplete="off" placeholder="@example_demo"></label><label>Получение<select name="delivery"><option>Самовывоз</option><option>Курьером</option></select></label><label>Комментарий<textarea name="comment" rows="2" maxlength="400"></textarea></label><div class="row sum">Итого <b>${rub(total({items}))}</b></div><button class="primary">Создать демозаказ →</button></form>`);
let f=$('form');$('#sample').onclick=()=>{f.customer.value='Анна Примерова';f.contact.value='+7 000 000-00-00';f.comment.value='Удобно после 16 часов'};f.onsubmit=e=>{
e.preventDefault();let fields=Object.fromEntries(new FormData(f));if(!fields.customer.trim()||!/^(@[a-zA-Z0-9_]{5,32}|[+\d ()-]{7,30})$/.test(fields.contact.trim())||(!fields.contact.startsWith('@')&&fields.contact.replace(/\D/g,'').length<7)){alert('Введите имя и телефон или Telegram в формате @example_demo.');return}
if(items.some(x=>off(x.id))||JSON.stringify(items)!==JSON.stringify(cartItems()))return basket();
let o={...fields,id:Date.now().toString(36).slice(-6).toUpperCase(),date:Date.now(),items,status:0,note:''};
if(!write('orders',[o,...orders()]))return;
cart={};write('cart',cart);render();panel('<div class="micro">Демо · '+badge(0)+'</div><h2>Заказ №'+o.id+'</h2><p>Заказ на '+rub(total(o))+' сохранён в этом браузере. В админке можно посмотреть контакты и изменить статус.</p><a class="primary" href="./admin/#'+o.id+'">Открыть этот заказ ↗</a><button class="link" onclick="closePanel()">Вернуться в магазин</button>')}}
addEventListener('storage',()=>{cart=read('cart',{});render()});
addEventListener('pageshow',()=>{cart=read('cart',{});render()});
const field=$('.field'),land=$('.fieldpic'),caption=$('.caption');
function parallax(){
const b=field.getBoundingClientRect(),h=innerHeight;
if(b.bottom<0||b.top>h||reduced.matches)return;
const r=b.top/h,cut=Math.max(0,Math.min(1,(r-.02)/.98));
land.style.transform='translateY('+(-r*9)+'%) scale('+(1+.18*cut)+')';
land.style.clipPath='inset(0 '+(cut*14)+'% round '+(cut*16)+'vw)';
caption.style.transform='translateY('+cut*75+'px)';caption.style.opacity=1-Math.pow(cut,2);
}
addEventListener('scroll',parallax,{passive:true});addEventListener('resize',parallax);parallax();
