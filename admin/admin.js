const date=v=>new Date(v).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}),options=statuses.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('');
const search=$('main input'),statusBox=$('main select');
statusBox.innerHTML='<option value="">Все статусы</option>'+options;
function tab(n){all('.tabs button').forEach((b,i)=>b.classList.toggle('sel',i===n));$('#dashboard').hidden=!!n;$('#inventory').hidden=!n;$('h2').textContent=n?'Товары':'Заказы';render()}
function render(){
let data=orders(),q=search.value.toLowerCase().trim().replace(/^№/,'');
$('.stats').innerHTML=[['Всего заказов',data.length],['Новые',data.filter(o=>!o.status).length],['В обработке',data.filter(o=>[1,2].includes(o.status)).length],['Без отмен',rub(data.reduce((s,o)=>s+(o.status===4?0:total(o)),0))]].map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join('');
$('#list').innerHTML=data.filter(o=>(!statusBox.value||o.status===+statusBox.value)&&[o.id,o.customer,o.contact].join(' ').toLowerCase().includes(q)).map(o=>`<button class="order" onclick="showOrder('${esc(o.id)}')"><span>№${esc(o.id)}<small>${date(o.date)}</small></span><span>${esc(o.customer)}<small>${esc(o.contact)}</small></span><span>${esc(o.delivery)}<small>${o.items.reduce((s,x)=>s+x.qty,0)} шт.</small></span><b>${rub(total(o))}</b>${badge(o.status)}<span>↗</span></button>`).join('')||(data.length?'<div class="empty">Нет подходящих заказов</div>':'<div class="empty"><h3>Здесь появится первый заказ</h3><p>Добавьте товары в корзину, оформите заказ и нажмите «Заполнить примером» в форме.</p><a class="primary" href="../#shop">Перейти в каталог →</a></div>');
$('#inventory').innerHTML='<p>Снимите отметку, чтобы временно отключить покупку товара на витрине этого браузера.</p>'+catalog.map(p=>`<div class="availability"><div class="thumb ${p.type===3?'boxed':''}" style="background:${p.color}">${photo(p)}</div><div class="grow">${p.name}<br>${rub(p.price)} · ${p.size}</div><label>В продаже<input type="checkbox" ${off(p.id)?'':'checked'} onchange="toggleProduct(${p.id},this.checked)"></label></div>`).join('')
}
function toggleProduct(id,b){write('hidden',b?hidden().filter(x=>x!==id):[...new Set([...hidden(),id])]);render()}
function showOrder(id){
let o=orders().find(a=>a.id===id);if(!o)return;
panel(`<div class="micro">${date(o.date)} · Демо</div><h2>Заказ №${esc(o.id)}</h2>${badge(o.status)}<h3>${esc(o.customer)}</h3><p>${esc(o.contact)}<br>${esc(o.delivery)}</p>${o.comment?'<p class="notice">'+esc(o.comment)+'</p>':''}${o.items.map(x=>{let p=catalog[x.id];return '<div class="line"><div class="thumb '+(p.type===3?'boxed':'')+'" style="background:'+p.color+'">'+photo(p)+'</div><div class="grow">'+p.name+'<br><small>'+x.qty+' × '+rub(x.price)+'</small></div>'+rub(x.price*x.qty)+'</div>'}).join('')}<div class="sum row">Итого <b>${rub(total(o))}</b></div><label>Статус<select id="change">${options}</select></label><label>Заметка администратора<textarea maxlength="500" id="note">${esc(o.note)}</textarea></label><button class="primary" id="save">Сохранить</button><button class="link danger" id="remove">Удалить демозаказ</button>`);
$('#change').value=o.status;
function commit(next){if(write('orders',next)){history.replaceState(null,'',location.pathname);closePanel();render()}}
$('#save').onclick=()=>commit(orders().map(a=>a.id===id?{...a,status:+$('#change').value,note:$('#note').value}:a));
$('#remove').onclick=()=>{if(confirm('Удалить этот демозаказ из браузера?'))commit(orders().filter(a=>a.id!==id))}
}
search.oninput=statusBox.onchange=render;render();addEventListener('storage',render);addEventListener('pageshow',render);showOrder(location.hash.slice(1));
