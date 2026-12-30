const $=s=>document.querySelector(s), dlg=$('dialog:not(#contents)'),toc=$('#contents'),box=$('#body'),screenEl=$('#screen'),pos=$('#pos'),viewer=$('#viewer'),show=$('#show')
document.querySelectorAll('i').forEach(i=>i.style.setProperty('--icon','url(i/'+i.dataset.i+'.svg)'))
const chapters=[
['Знакомство с МРТ','Что такое МРТ','Устройство томографа','Как формируется изображение','Напряжённость магнитного поля — 1,5 и 3 Тл','Безопасность и противопоказания','Как проходит исследование пациента'],
['Основы МР-визуализации','Т1- и Т2-релаксация','Понятие импульсной последовательности','T1, T2, FLAIR, STIR','DWI и ADC','SWI и T2*','Контрастное усиление','Основные артефакты'],
['МР-анатомия головного мозга','Плоскости сканирования','Кора и белое вещество','Подкорковые структуры','Лимбическая система','Ствол мозга и мозжечок','Желудочковая система','Оболочки мозга','Сосудистая анатомия','Возрастные особенности и варианты нормы'],
['Клиническая нейровизуализация','Ишемические и геморрагические поражения','Гипоксические поражения','Демиелинизирующие заболевания','Опухоли головного мозга','Эпилепсия','Воспалительные заболевания','Нейродегенеративные заболевания','Травматические поражения','Аномалии развития'],
['МРТ в нейробиологических исследованиях','Функциональная МРТ и BOLD-сигнал','Диффузионно-тензорная визуализация','Трактография','Морфометрия','МР-спектроскопия','Перфузионная МРТ','Ограничения исследовательских методик'],
['Интерактивный клинический атлас','Как пользоваться просмотрщиком','Ишемический инсульт — сравнение DWI и ADC','Практикум по соседним срезам'],['Справочные материалы','Глоссарий','Сокращения и обозначения','Научные публикации','Рекомендуемая литература','Открытые базы МР-изображений']]
const terms=[['Цитотоксический отёк','Накопление воды внутри клеток. При ишемии это связано с нарушением их работы из-за недостатка кислорода и глюкозы.'],['DWI','Диффузионно-взвешенная МРТ. Чувствительна к подвижности молекул воды в тканях.'],['ADC','Измеряемый коэффициент диффузии. Его карта показывает, как меняется подвижность молекул воды в разных участках ткани.'],['Ишемический инсульт',$('.lead').textContent],['МРТ','Магнитно-резонансная томография. Магнитное поле и радиоволны помогают получить изображения внутренних тканей тела.'],['Диффузия','Беспорядочное движение молекул. В этом уроке мы наблюдаем, насколько свободно молекулы воды перемещаются в ткани мозга.'],['Срез','Изображение тонкого слоя ткани. Соседние срезы показывают мозг на разных уровнях.'],['Очаг','В этом уроке так называют участок повреждённой ткани мозга. Его можно выделить оранжевым цветом.'],['Ишемия','Состояние, при котором ткань получает меньше крови, чем ей нужно.']]
terms.push(
 ['АТФ','Аденозинтрифосфат. Энергия гидролиза АТФ используется, в частности, для переноса ионов через мембрану против их градиентов.'],
 ['Натрий-калиевая АТФаза','Мембранный насос. За один цикл он расходует одну молекулу АТФ, выводит из клетки три иона натрия и переносит в неё два иона калия.'],
 ['Воксель','Элемент объёма, которому соответствует одно значение сигнала в изображении. Внутри вокселя могут находиться разные ткани.'],
 ['Нейроваскулярное сопряжение','Связь активности нервных клеток с изменениями местного кровотока. В ней участвуют нейроны, глия и сосуды.'],
 ['BOLD','Blood oxygenation level dependent — зависимость МР-сигнала от насыщения крови кислородом. В функциональной МРТ это косвенный показатель изменений активности нервной ткани.'],
 ['Анизотропия диффузии','Зависимость измеряемой диффузии от направления. В упорядоченном пучке аксонов вода обычно перемещается свободнее вдоль волокон.'],
 ['Олигодендроциты','Клетки глии, которые формируют миелиновые оболочки аксонов в центральной нервной системе.'],
 ['Гематоэнцефалический барьер','Система, регулирующая обмен веществ между кровью и тканью мозга. Её важная часть — плотные контакты между клетками эндотелия мозговых капилляров.'],
 ['Релаксация','Возвращение намагниченности к равновесию после возбуждения. T1 характеризует восстановление продольной составляющей, T2 — затухание поперечной.']
)
const refs='<a href="https://doi.org/10.1038/s41597-022-01875-5" target="_blank" rel="noopener">Hernandez Petzsche M. R. et al. ISLES 2022: A multi-center magnetic resonance imaging stroke lesion segmentation dataset. Scientific Data (2022). ↗</a><p><a target="_blank" rel="noopener" href="https://huggingface.co/datasets/MedOtter/isles2022">ISLES 2022 · MedOtter ↗</a> · sub-strokecase0003, ses-0001 · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a><br>Серии DWI и ADC и разметка очага из одного исследования. Из NIfTI получены аксиальные PNG-срезы с настройкой яркости и цветным наложением маски. Только для обучения.</p>'
$('#refs').innerHTML=refs
let seq=0,z=1,x=0,y=0,drag
function render(){
 let n=+pos.value-1,t=seq?'adc':'dwi'
 $('#slice').src='mri/'+t+n+'.png'
 $('#mask').src='mri/msk'+n+'.png'
 $('#mask').hidden=!show.checked
 $('#series').textContent='Поперечный срез · '+t.toUpperCase()
 $('#num').textContent=n+1
 pos.style.setProperty('--progress',n/71*100+'%')
 document.querySelectorAll('.tabs button,.cards button').forEach((el,i)=>{el.classList.toggle('selected',i%2===seq);el.setAttribute('aria-pressed',i%2===seq)})
}
function sequence(i){seq=i;render()}
function stepBy(d){pos.value=+pos.value+d;render()}
pos.oninput=show.onchange=render
function zoom(d){
 z=Math.max(1,Math.min(4,z+d))
 let lim=(z-1)*$('#plane').offsetWidth/2
 x=Math.min(lim,Math.max(-lim,x));y=Math.min(lim,Math.max(-lim,y))
 $('#plane').style.transform='translate('+x+'px,'+y+'px) scale('+z+')'
 $('#percent').textContent=Math.round(z*100)+'%'
 screenEl.style.cursor=z>1?'grab':'ns-resize'
}
function resetView(){pos.value=39;zoom(-4);render()}
screenEl.onwheel=e=>{e.preventDefault();if(e.ctrlKey)zoom(-Math.sign(e.deltaY)*.25);else stepBy(Math.sign(e.deltaY))}
screenEl.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();stepBy(['ArrowUp','ArrowLeft'].includes(e.key)?-1:1)}}
screenEl.onpointerdown=e=>{if(e.target!==screenEl)return;screenEl.setPointerCapture(e.pointerId);drag=[e.clientX-x,e.clientY-y,+pos.value]}
screenEl.onpointermove=e=>{if(!drag)return;if(z>1){x=e.clientX-drag[0];y=e.clientY-drag[1];zoom(0)}else{pos.value=drag[2]+Math.round((drag[1]-e.clientY)/10);render()}}
screenEl.onlostpointercapture=()=>drag=null
$('#full').onclick=()=>{let big=viewer.classList.toggle('big');$('#full').title=big?'Свернуть':'На весь экран';$('#full i').style.setProperty('--icon','url(i/'+(big?'minimize':'maximize')+'.svg)');document.body.style.overflow=big?'hidden':''}
document.onkeydown=e=>{if(e.key==='Escape'&&!dlg.open&&viewer.classList.contains('big'))$('#full').click()}
let mq=matchMedia('(max-width:900px)'),aside=$('aside')
function adapt(){if(mq.matches)$('.exercise .submit').after(aside);else $('.layout').append(aside)}
mq.onchange=adapt;adapt();resetView()
function modal(title,html){if(toc.open)toc.close();$('#heading').textContent=title;box.innerHTML=html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
dlg.onclick=e=>{if(e.target===dlg&& !dlg.matches(':hover'))dlg.close()}
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const row=(text,action)=>'<button class="row" onclick="'+action+'">'+esc(text)+'<span>›</span></button>'
function menu(){modal('NeuroMRI',row('Учебник','contents()')+row('Клинический атлас','atlas()')+row('Глоссарий','glossary()'))}
function lesson(){go('stroke')}
function openCase(){go("case");}
function revealCase(){sequence(0);resetView();show.checked=true;render();viewer.scrollIntoView({block:'center'})}
function sources(){modal('Источники и литература',refs+extras(6))}
function practice(i){
 if(viewer.classList.contains('big'))$('#full').click()
 resetView();show.checked=false;sequence(i);viewer.scrollIntoView({block:'center'})
}
function checkAnswer(correct){
 $('#feedback').textContent=correct?'Верно! На DWI очаг светлее, а на ADC темнее. Оба изображения показывают один и тот же участок мозга.':'Попробуйте ещё раз. Найдите светлый участок на DWI справа на экране. Что вы видите на том же месте на карте ADC?'
}
function explain(){modal('Как смотреть снимки','<p>На экране один горизонтальный слой мозга. Очаг — повреждённый участок. Нажмите «Показать очаг», чтобы увидеть его границы.</p><p>DWI — снимок, чувствительный к движению молекул воды. ADC — карта их подвижности. Кнопки DWI и ADC меняют изображение, сохраняя тот же слой.</p><p>Прокручивайте срезы колёсиком мыши или проведите по снимку вверх или вниз. При увеличении снимок можно перемещать.</p><p>На срезе 39 сравните один и тот же участок. При острой ишемии на DWI сигнал повышается, а на карте ADC значение коэффициента диффузии снижается.</p><p>Оранжевая маска показывает отмеченную в ISLES область. На некоторых срезах она отсутствует. R и L обозначают правую и левую стороны пациента, A — переднюю сторону, P — заднюю.</p>'+row('Показать очаг на срезе 39','openCase()')+row('Источник разметки','sources()'))}
function atlas(){modal('Клинический атлас',row('№ 0003 · Ишемический инсульт — DWI и ADC','openCase()')+extras(5)+row('Добавить случай','editor(5)'))}
function glossary(i){modal('Глоссарий',terms.map(([t,d],j)=>'<details '+(i===j?'open':'')+'><summary>'+t+'</summary><p>'+d+'</p></details>').sort((a,b)=>Number(b.includes(' open'))-Number(a.includes(' open'))).join('')+extras(6))}
function searchAll(){modal('Поиск','<input id="query" type="search" placeholder="Тема, термин или раздел" autofocus><div id="results"></div>')
let records=[['Ишемический инсульт','lesson()',$('article').innerText],['Случай № 0003','openCase()'],...terms.map(([v,d],i)=>[v,'glossary('+i+')',d]),...entries.map((v,i)=>[v.title,'read('+i+')',v.text]),...chapters.map(([v],i)=>[v,'contents('+i+')']),...topics.map(t=>[t.title,'topic('+t.id+')',t.parts.join(' ')])]
$('#query').oninput=e=>$('#results').innerHTML=records.filter(a=>a.join(' ').toLowerCase().includes(e.target.value.trim().toLowerCase())).map(a=>row(...a)).join('')||'Ничего не найдено'
$('#query').dispatchEvent(new Event('input'))}
function saveLesson(toggle=true){if(toggle)localStorage.book=localStorage.book==='1'?'0':'1';let s=localStorage.book==='1';$('#mark').classList.toggle('active',s);$('#mark').title=s?'Убрать из закладок':'Добавить в закладки';$('#mark').setAttribute('aria-pressed',s)}
saveLesson(false)
function saved(){modal('Закладки',localStorage.book==='1'?row('Ишемический инсульт','lesson()'):'Нажмите на значок закладки рядом с названием урока.')}
let entries=[],db
const request=indexedDB.open('neuromri',1)
request.onupgradeneeded=()=>request.result.createObjectStore('library')
request.onsuccess=()=>{db=request.result;db.transaction('library').objectStore('library').get('items').onsuccess=e=>{entries=e.target.result||[];refreshExtras()}}
function extras(n){return entries.map((a,i)=>a.section===n?row(a.title,'read('+i+')'):'').join('')}
function read(i){
 const a=entries[i]
 modal(a.title,'<p>'+esc(a.text)+'</p>'+a.images.map((src,j)=>'<img class="uploaded" alt="Изображение '+(j+1)+'" src="'+esc(src)+'">').join('')+'<a target="_blank" rel="noopener noreferrer" href="'+esc(a.source)+'">Источник ↗</a>'+row('Редактировать','editor('+a.section+','+i+')'))
}
function persist(list,next){
 if(!db)return alert('Хранилище браузера недоступно')
 const tx=db.transaction('library','readwrite')
 tx.objectStore('library').put(list,'items')
 tx.oncomplete=()=>{entries=list;refreshExtras();next()}
 tx.onabort=()=>alert('Ошибка хранения. Проверьте свободное место в браузере.')
}
function editor(section=5,index=-1){
 const a=entries[index]||{}
 modal(index<0?'Новый материал':'Изменить материал','<p>Материалы сохраняются только в этом браузере. Для переноса используйте экспорт.</p><form><label>Раздел<select id="chapter">'+chapters.map(([t],i)=>'<option value="'+i+'" '+(i===section?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label>Название<input id="name" required maxlength="150" value="'+esc(a.title||'')+'"></label><label>Текст и пояснения к снимкам<small class="guide">Свяжите клеточный механизм с наблюдением на МРТ. Поясните новые клинические термины и укажите, какие выводы можно сделать по снимкам.</small><textarea required id="description" rows="4">'+esc(a.text||'')+'</textarea></label><label>Ссылка на источник<input type="url" pattern="https?://.+" id="source" placeholder="https://" required value="'+esc(a.source||'')+'"></label><label>Обезличенные снимки PNG или JPEG '+(a.images?.length?'(заменят прежние)':'')+'<input type="file" id="pictures" multiple accept="image/png,image/jpeg"></label><label><input type="checkbox" required> Я проверил источник, права и отсутствие персональных данных.</label><button class="submit">Сохранить</button></form><hr>'+entries.map((v,i)=>row(v.title,'read('+i+')')).join('')+(entries.length?row('Экспорт материалов','downloadItems()'):'')+row('Импорт из JSON','document.getElementById(&quot;importer&quot;).click()')+'<input hidden id="importer" type="file" accept=".json">')
 $('#importer').onchange=async e=>{
 try{
 const list=JSON.parse(await e.target.files[0].text())
 if(!Array.isArray(list)||!list.length||!list.every(valid))throw Error()
 persist([...entries,...list],()=>contents(list[0].section))
 }catch{alert('Проверьте формат файла NeuroMRI.')}
 }
 $('form').onsubmit=async e=>{
 e.preventDefault()
 const item={section:+$('#chapter').value,title:$('#name').value.trim(),text:$('#description').value.trim(),source:$('#source').value.trim(),images:a.images||[]}
 const files=Array.from($('#pictures').files)
 if(files.length)item.images=await Promise.all(files.map(file=>new Promise(resolve=>{let r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>resolve('');r.readAsDataURL(file)})))
 if(!valid(item))return alert('Проверьте поля и формат снимков. Для клинического случая нужен снимок.')
 const list=entries.slice(),i=index<0?list.length:index
 list[i]=item;persist(list,()=>read(i))
 }
}
function valid(a){return Number.isInteger(a.section)&&chapters[a.section]&&[a.title,a.text,a.source].every(v=>typeof v==='string'&&v.trim())&&/^https?:\/\//.test(a.source)&&Array.isArray(a.images)&&(a.section!==5||a.images.length)&&a.images.every(s=>typeof s==='string'&&/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(s))}
function downloadItems(){
 const el=document.createElement('a')
 el.href=URL.createObjectURL(new Blob([JSON.stringify(entries)],{type:'application/json'}))
 el.download='NeuroMRI.json';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),5000)
}
function toggleLabels(){
 const el=$('#orient')
 el.hidden=!el.hidden
 $('#labels').setAttribute('aria-pressed',!el.hidden)
}

const roman=['I','II','III','IV','V','VI','VII']
const symbols=['magnet','waves','brain','activity','microscope','layers','book-open']
const topics=chapters.flatMap(([chapter,...names],c)=>names.map((title,j)=>({chapter,title,c,j}))).map((t,i)=>({...t,id:i+1,parts:material[i]}))
const badge=i=>'<i aria-hidden="true" style="--icon:url(i/'+i+'.svg)"></i>'
const links=[
 ['NIBIB · Magnetic Resonance Imaging','https://www.nibib.nih.gov/science-education/science-topics/magnetic-resonance-imaging-mri'],
 ['RadiologyInfo · Brain MRI','https://www.radiologyinfo.org/en/info/headmr'],
 ['MRI Questions and Answers','https://mriquestions.com/'],
 ['RadiologyInfo · Functional MRI of the brain','https://www.radiologyinfo.org/en/info/fmribrain'],
 ['OpenNeuro · MPI-Leipzig Mind-Brain-Body','https://openneuro.org/datasets/ds000221'],
 ['ISLES 2022 · MedOtter','https://huggingface.co/datasets/MedOtter/isles2022'],
 ['Hernandez Petzsche et al. · ISLES 2022, Scientific Data (2022)','https://doi.org/10.1038/s41597-022-01875-5'],
 ['Johns Hopkins Medicine · Brain Anatomy and How the Brain Works','https://www.hopkinsmedicine.org/health/conditions-and-diseases/anatomy-of-the-brain'],
 ['MedlinePlus · Brain Diseases','https://medlineplus.gov/braindiseases.html']
]
const resources=ids=>ids.map(i=>'<a class="row" href="'+links[i][1]+'" target="_blank" rel="noopener">'+links[i][0]+badge('arrow-up-right')+'</a>').join('')
function coverInfo(){modal('Плоскости сканирования','<p>А. Бабаян и соавторы. MPI-Leipzig Mind-Brain-Body, OpenfMRI ds000221, CC0. Для трёх срезов одного исследования использована серия T1 (sub-010001, ses-02). Для показа уменьшен фоновый шум, настроены яркость и оттенок, края обрезаны.</p>'+resources([4])+row('Плоскости сканирования','topic(14)'))}
let planeIndex=2
function turn(d){
 planeIndex=(planeIndex+d+3)%3
 let name=['Сагиттальный','Корональный','Аксиальный'][planeIndex]+' срез'
 $('#cover').src='brain'+planeIndex+'.png';$('#cover').alt=name+' мозга';$('#caption').textContent=name
}
function countTopics(n){return n+(n<5?' темы':' тем')}
function buildIndex(){
 $('#chapters').innerHTML=chapters.map(([chapter,...names],c)=>
 '<details id="ch'+c+'"><summary><span class="chapterIcon">'+badge(symbols[c])+'</span><span class="chName"><span>'+roman[c]+'. </span>'+chapter+'</span><span class="tally">'+countTopics(names.length)+'</span>'+badge('chevron-down')+'</summary><div class="topics">'+
 topics.filter(t=>t.c===c).map(t=>'<div class="topic"><a href="#topic-'+t.id+'"><b>'+(c+1)+'.'+(t.j+1)+'</b>'+esc(t.title)+badge('arrow-right')+'</a><ul>'+[0,2,4].map((k,j)=>'<li><a href="#topic-'+t.id+'-'+(j+1)+'">'+esc(t.parts[k])+'</a></li>').join('')+'</ul>'+(t.id===23?'<a class="direct" href="#stroke">Открыть урок со снимками →</a>':t.id===40?'<a class="direct" href="#case">Исследовать срезы →</a>':'')+'</div>').join('')+
 '<div class="extra"></div><button class="add" onclick="editor('+c+')">'+badge('plus')+'Добавить материал</button></div></details>').join('')
 document.querySelectorAll('#chapters details').forEach(el=>el.ontoggle=syncExpand)
 refreshExtras()
}
function refreshExtras(){document.querySelectorAll('.extra').forEach((el,c)=>el.innerHTML=extras(c))}
function syncExpand(){$('#expandAll').textContent=$('#chapters details:not([open])')?'Развернуть всё':'Свернуть всё'}
function expandAll(){let open=!!$('#chapters details:not([open])');document.querySelectorAll('#chapters details').forEach(el=>el.open=open);syncExpand()}
function go(hash){if(location.hash!=='#'+hash)history.pushState(null,'','#'+hash);route()}
function contents(c){
 if(dlg.open)dlg.close()
 if(!toc.open)toc.showModal()
 $('#burger').setAttribute('aria-expanded','true')
 if(Number.isInteger(c)){
  const el=$('#ch'+c)
  el.open=true
  el.scrollIntoView({block:'start'})
 }else toc.scrollTop=0
}
toc.onclose=()=>$('#burger').setAttribute('aria-expanded','false')
toc.onclick=e=>{
 const a=e.target.closest('a[href^="#"]')
 if(a){e.preventDefault();go(a.hash.slice(1));return}
 if(e.target!==toc)return
 const b=toc.getBoundingClientRect()
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)toc.close()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href="#contents"],a[href^="#chapter-"]')
 if(!a||e.defaultPrevented)return
 e.preventDefault()
 contents(a.hash==='#contents'?undefined:Number(a.hash.split('-')[1])-1)
})
function topic(id){go('topic-'+id)}
function readTopic(t,part){
 let related=''
 if([10,23,40,41].includes(t.id))related=row('Урок и задание по ишемическому инсульту','lesson()')
 if(t.c===5||t.id===10||t.id===23)related+=row('Открыть срез 39 с разметкой','openCase()')

 if([42,43].includes(t.id))related+=row('Открыть глоссарий','glossary()')
 let ids=({44:[6],45:[0,1,2,3],46:[4,5],23:[6,8],10:[2,6],14:[4]})[t.id]||[[0,1],[2],[7],[8,1],[3,2],[5,6],[]][t.c]
 $('#reader').innerHTML='<div class="crumb"><a href="#contents">Оглавление</a> › <a href="#chapter-'+(t.c+1)+'">'+esc(t.chapter)+'</a></div><div class="eyebrow">Тема '+(t.c+1)+'.'+(t.j+1)+'</div><h1>'+esc(t.title)+'</h1>'+
 [0,2,4].map((k,j)=>'<section id="sub'+(j+1)+'"><h2>'+esc(t.parts[k])+'</h2><p>'+esc(t.parts[k+1])+'</p>'+(t.id===14?'<img class="anatomy" src="brain'+[2,0,1][j]+'.png" alt="'+esc(t.parts[k])+'">':'')+'</section>').join('')+
 (review[t.id]?'<div class="exercise"><h3>Проверьте себя</h3><p>'+esc(review[t.id][0])+'</p><details><summary>Разобрать ответ</summary><p>'+esc(review[t.id][1])+'</p></details></div>':'')+
 related+(ids.length?'<h3>Дополнительные материалы</h3>'+resources(ids):'')+
 '<div class="pager">'+(t.id>1?'<a href="#topic-'+(t.id-1)+'">← Назад</a>':'<a href="#contents">Оглавление</a>')+(t.id<topics.length?'<a href="#topic-'+(t.id+1)+'">Следующая тема →</a>':'<a href="#contents">К оглавлению →</a>')+'</div>'
 if(t.id===14){
  $('#compare').hidden=false
  $('#reader h1').after($('#compare'))
 }
 if(part)$('#sub'+part).scrollIntoView()
}
function route(){
 if(toc.open)toc.close()
 $('#compare').hidden=true
 document.body.append($('#compare'))
 if(dlg.open)dlg.close()
 if(viewer.classList.contains('big'))$('#full').click()
 const hash=location.hash.slice(1),m=hash.match(/^topic-(\d+)(?:-([123]))?$/),ch=hash.match(/^chapter-([1-7])$/),t=m&&topics[Number(m[1])-1],stroke=['stroke','case'].includes(hash)
 $('header').hidden=!t&&!stroke;$('#start').hidden=!!t||stroke;$('#reader').hidden=!t;$('#stroke').hidden=!stroke
 document.title='NeuroMRI — '+(t?t.title:stroke?'Ишемический инсульт':'Введение в магнитно-резонансную томографию. Краткий курс для нейробиологов')
 window.scrollTo(0,0)
 if(t)readTopic(t,m[2])
 else if(ch)contents(ch[1]-1)
 else if(hash==='contents')contents()
 else if(hash==='case')revealCase()
}
window.addEventListener('hashchange',route)
buildIndex();route()
