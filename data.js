const categories=['Все','Масла','Смеси','Наборы'],statuses=['Новый','В работе','Собран','Завершён','Отменён'];
const catalog=[
['lavender-oil','Лаванда',3707,'Lavender','Цветочный · лёгкий','Из цветков лаванды паровой дистилляцией получают масло с мягким цветочным ароматом.','#e3daf1'],
['lemon-oil','Лимон',2080,'Lemon','Цитрусовый · свежий','Масло холодного отжима из кожуры лимона. В аромате особенно ярко звучит свежая цедра.','#f9e9ae'],
['peppermint-oil','Мята перечная',3520,'Peppermint','Мятный · травянистый','Свежая мята с зелёной травянистой нотой. Масло получают паровой дистилляцией всего растения.','#c7e6db'],
['grapefruit-oil','Грейпфрут',2747,'Grapefruit','Фруктовый · цветочный','Цитрусовое масло из кожуры грейпфрута. Фруктовые ноты сочетаются с тонким цветочным оттенком.','#ffddd6'],
['bergamot-oil','Бергамот',5680,'Bergamot','Цитрусовый · пряный','В аромате бергамота свежесть цитрусов соединяется с пряностью и выраженной цветочной нотой.','#edeecb'],
['wild-orange-oil','Дикий апельсин',1800,'Wild Orange','Сладкий · цитрусовый','Масло отжимают из апельсиновой кожуры. Аромат сладкий и свежий, с яркими нотами цитрусов.','#f8dec4'],
['on-guard-oil','On Guard',5480,'Он Гард','Пряный · древесный','Тёплый аромат с пряными, древесными и камфорными оттенками. В смеси звучат дикий апельсин и гвоздика.','#efd0bd'],
['supermint-oil','SuperMint',4360,'Суперминт','Мятный · сладкий','Сочетание четырёх видов мяты — перечной, японской, лимонной и садовой. Свежий аромат со сладким травянистым оттенком.','#bfe6dc'],
['holiday-joy-oil','Holiday Joy',4030,'Холидей Джой','Пряный · смолистый','Дикий апельсин, гвоздика и кассия сочетаются с хвойными нотами сибирской пихты и перуанским бальзамом.','#f5d7d2'],
['air-x-oil','Air-X',4867,'Эйр Икс','Свежий · сладкий','Мягкая свежесть с ярким сладковатым оттенком. В российской карточке также указано название Clearify («Чистота»).','#d1e8ec'],
['introductory-kit','Знакомство с маслами',4067,'Introductory Kit','Лаванда · лимон · мята','Ознакомительный набор из трёх флаконов по 5 мл. Сравните цветочный, цитрусовый и травянистый ароматы.','#ece0ef','3 × 5 мл'],
['home-essentials-kit','Эфирный дом',41320,'Home Essentials','Масла · смеси · диффузор','Коллекция эфирных масел и смесей для дома с диффузором «Лепесток 2.0» в одной коробке.','#efe6d9','1 набор']
].map(([slug,name,price,en,notes,desc,color,size],id)=>({id,slug,name,price:+price,en,notes,desc,color,size:size||'15 мл',type:id<6?1:id<10?2:3}));
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],rub=v=>v.toLocaleString('ru-RU')+' ₽',esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),base=location.pathname.includes('/admin/')?'../':'./';
const photo=p=>'<img alt="'+p.name+'" src="'+base+'media/'+p.slug+'.webp">',source=p=>'https://www.doterra.com/RU/ru_RU/p/'+p.slug;
function read(k,d){try{return JSON.parse(localStorage.getItem('aroma2.'+k))??d}catch{return d}}
function write(k,v){try{localStorage.setItem('aroma2.'+k,JSON.stringify(v));return true}catch{alert('Для демо разрешите сохранение данных сайтов в браузере.');return false}}
const orders=()=>read('orders',[]),hidden=()=>read('hidden',[]),off=id=>hidden().includes(id),total=o=>o.items.reduce((s,x)=>s+x.price*x.qty,0);
function goAdmin(){location.href=base+'admin/'}
function badge(s){return '<span class="badge s'+s+'">'+statuses[s]+'</span>'}
function closePanel(){const d=$('dialog');d.close();document.body.classList.remove('locked')}
function panel(content){let d=$('dialog');d.innerHTML='<button class="x circle" aria-label="Закрыть" onclick="closePanel()">×</button>'+content;if(!d.open)d.showModal();document.body.classList.add('locked');d.scrollTop=0;d.oncancel=closePanel;d.onclick=e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left)closePanel()}}
