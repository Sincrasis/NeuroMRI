const introSrc=file=>typeof asset==='undefined'?'intro/'+file:asset['intro/'+file]
const introPlanes=[
 ['Аксиальная','axial.png','Горизонтальный срез. Разделяет верхнюю и нижнюю части мозга.',2,'#caa7ff'],
 ['Сагиттальная','sagittal.png','Вид сбоку. Плоскость проходит между левой и правой частями мозга.',0,'#83decd'],
 ['Корональная','coronal.png','Вид спереди. Эту плоскость также называют фронтальной. Она разделяет переднюю и заднюю части мозга.',1,'#ffb888']
]
function renderIntro(t,n){
 const order=topics.indexOf(t),prev=topics[order-1],next=topics[order+1]
 const total=t.parts.length/2
 const base='#topic-'+t.id
 const root=$('#reader')
 const lessons={
  1:[signalLesson,seriesLesson,contrastLesson],
  2:[magnetLesson,gradientLesson,receiverLesson],
  3:[teslaLesson,fieldLesson,settingsLesson],
  5:[screeningLesson,implantLesson,protectionLesson],
  8:[pulseLesson,modeLesson,clinicalQuestions],
  12:[gadoliniumLesson,pairedLesson,contrastSafety],
  13:[motionArtifacts,fieldArtifacts,metalArtifacts],
  14:[planeLesson,planeLesson,planeLesson,obliqueLesson]
 }
 const inlineStroke=t.id===23&&n===1
 const anatomy=anatomyPages[t.id+'-'+n]
 const refBuilder={1:introRefs,2:scannerRefs,3:fieldRefs,5:safetyRefs,8:pulseRefs,12:gadoliniumRefs,13:artifactRefs,14:planeRefs}[t.id]
 const {related='',refs=''}=inlineStroke?{}:anatomy?{refs:anatomyRefs(anatomy)}:refBuilder?{refs:refBuilder(n)}:otherLesson(t)
 const text=t.parts[n*2-1]
 const body=anatomy?anatomyLesson(anatomy,text):lessons[t.id]?lessons[t.id][n-1](text,n):`<p>${esc(text)}</p>`
 root.innerHTML=`
 <div class="crumb"><a href="#contents">Оглавление</a> › <a href="#chapter-${t.c+1}">${esc(t.chapter)}</a></div>
 <div class="eyebrow">Тема ${t.c+1}.${t.j+1}</div><h1>${esc(t.title)}</h1>
 <nav class="introTabs" aria-label="Подтемы">${Array.from({length:total},(_,k)=>k+1).map(i=>`<a href="${base}-${i}" ${n===i?'aria-current="page"':''}><b>0${i}</b>${esc(t.parts[i*2-2])}</a>`).join('')}</nav>
 ${body}${related}
 ${refs?`<details class="introRefs"><summary>Источники и материалы</summary>${refs}</details>`:''}
 <div class="pager"><a href="${n>1?base+'-'+(n-1):prev?'#topic-'+prev.id+'-'+(prev.parts.length/2):'#contents'}">${n===1&&!prev?'Оглавление':'← Назад'}</a>
 <a href="${n<total?base+'-'+(n+1):next?'#topic-'+next.id:'#contents'}">${esc(n<total?t.parts[n*2]:next?.title||'К оглавлению')} →</a></div>`
 if(inlineStroke)embedStroke()
 if(t.id===2&&n===2) setupGradient(root)
 if(t.id===1&&n===2) startSlices(root.querySelector('.mpr'))
 if(t.id===3&&n===2) setupFields(root)
 if(t.id===5&&n===3) setupCallDemo(root)
 if(t.id===12&&n===2) setupPair(root)
 if(t.id===13) setupArtifactPair(root)
 if(t.id===14) startSlices(root.querySelector(".planeStack"),n)
 root.querySelectorAll('.scanStrip button').forEach(button=>button.onclick=()=>{
  const img=button.querySelector('img')
  modal(img.alt,`<img style="width:100%;max-height:70vh;object-fit:contain;background:black" src="${img.src}" alt="${img.alt}">`)
 })
}

function introRefs(n){
 return `${resources(n===1?[0,1]:[1,4])}
 ${n>1?'<p>МРТ · A. Babayan и соавторы, MPI-Leipzig Mind-Brain-Body, CC0. Серия T1, sub-010001, ses-02. Уменьшен фоновый шум, настроена яркость, обрезаны края.</p>':''}
 ${n===3?`<p>Рентген · Ptrump16, <a href="https://commons.wikimedia.org/wiki/File:Paranasal_sinuses_radiograph_lateral.jpg">Paranasal sinuses radiograph lateral</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
 <p>КТ · Aaron G. Filler, <a href="https://commons.wikimedia.org/wiki/File:Brain_CT_scan.jpg">Brain CT scan</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</p>`:''}`
}
function molecule(fat){
 const atoms=fat?[[78,91,'C'],[158,91,'C'],[78,25,'H'],[78,157,'H'],[158,25,'H'],[158,157,'H']]:[[119,65,'O'],[50,118,'H'],[188,118,'H']]
 return `<svg viewBox="0 0 238 182" role="img" aria-label="${fat?'Фрагмент цепи жирной кислоты с двумя группами CH₂':'В молекуле воды два атома водорода соединены с кислородом'}">
 <path d="${fat?'M8 91H230 M78 25V157 M158 25V157':'M50 118L119 65L188 118'}" stroke="#847499" stroke-width="4" fill="none"/>
 ${atoms.map(([x,y,a])=>`<g transform="translate(${x} ${y})"><circle r="${a==='H'?21:28}" fill="${a==='H'?'#d7beff':'#352c46'}" stroke="#c6a6f5"/><text y="7" text-anchor="middle" fill="${a==='H'?'#241436':'white'}" font-size="21" font-weight="800">${a}</text></g>`).join('')}</svg>`
}
function signalLesson(text){
 return `<h2>Где в организме есть вода и жир?</h2>
 <div class="chemistry">
 <div>${molecule(false)}<h3>Вода</h3><p>Вода есть внутри нейронов и клеток глии, в пространстве между клетками и в плазме крови. Она составляет основу ликвора — жидкости, которая заполняет желудочки мозга и окружает мозг.</p></div>
 <div>${molecule(true)}<h3>Жир</h3><p>Жир хранится в клетках подкожной клетчатки, вокруг внутренних органов и в жёлтом костном мозге. На схеме виден фрагмент жирной кислоты, которая входит в состав жиров.</p></div></div>
 <h2>Что общего у этих молекул?</h2><p>${text}</p>
 <p>Буквой <strong>H</strong> на схемах обозначен водород. Ядро его самого распространённого изотопа — один протон. У протона есть магнитный момент, поэтому его можно представить как крошечный магнит.</p>
 <h2>Как катушка улавливает отклик?</h2>
 <p>В поле томографа чуть больше протонов ориентируется по полю, чем против него. Так у ткани появляется суммарная намагниченность. Короткий радиоимпульс отклоняет её от направления поля.</p>
 <p>После импульса поперечная составляющая намагниченности вращается. Магнитный поток через приёмную катушку меняется, и в ней возникает переменное напряжение. Это и есть измеряемый сигнал.</p>
 <p>Вода и жир по-разному восстанавливают намагниченность. Если изменить время между импульсами и момент регистрации отклика, одна и та же ткань на снимке станет светлее или темнее.</p>`
}
function strip(items){
 return `<div class="scanStrip">${items.map(([name,file,caption,,color])=>`<figure>
 <button aria-label="Увеличить · ${name}"><img src="${introSrc(file)}" alt="${name}"></button>
 <figcaption><h3 style="color:${color||'var(--c)'}">${name}</h3>${caption}</figcaption></figure>`).join('')}</div>`
}
function seriesLesson(text){
 return `<p>${text}</p><h2>Три плоскости одного мозга</h2>${strip(introPlanes)}
 <h2>Симулятор срезов</h2>
 <p>Начните с аксиального среза. Найдите две тёмные полости по обе стороны от средней линии мозга. Это боковые желудочки. Передвиньте первый ползунок на несколько миллиметров и проследите, как меняется их форма.</p>
 <div class="mpr"><div role="status">Загружаем серию срезов…</div></div>
 <p>Нажмите на интересующую точку среза. Линии покажут её на двух других видах. Перетащите объёмную модель или измените углы ползунками, чтобы получить косые срезы. Все три плоскости остаются взаимно перпендикулярными.</p>
 <p>Симулятор строит срезы из одного МР-исследования. Смещения указаны относительно начальной точки. Чёрные участки за границами объёма означают, что там нет данных.</p>`
}
function contrastLesson(text){
 return `<p>${text}</p><h2>Одна область тела, три метода</h2>
 <p>Это разные исследования. Сначала — боковая проекция головы, далее — два поперечных среза на разных уровнях. Нажмите на снимок, чтобы увеличить его.</p>
 ${strip([
 ['Рентген','xray.jpg','Проследите светлый контур черепа. Кости с обеих сторон головы накладываются друг на друга.'],
 ['КТ','ct.jpg','По краю среза видна яркая костная дуга. Внутри неё можно различить ткань мозга и более тёмные желудочки.'],
 ['МРТ','axial.png','Сравните серую полоску коры с более светлым белым веществом под ней. Ликвор в желудочках выглядит тёмным.']
 ])}
 <h2>Почему изображения различаются?</h2>
 <p><strong>Рентгенография</strong> показывает, насколько ткани ослабили рентгеновские лучи на всём пути от источника до детектора. Хорошо видны кости и заполненные воздухом пазухи. Серое и белое вещество мозга на такой проекции различить практически невозможно.</p>
 <p><strong>Компьютерная томография (КТ)</strong> тоже использует рентгеновское излучение. Аппарат собирает проекции под разными углами и рассчитывает, как каждый участок ткани ослабляет лучи. За короткое время можно получить послойное изображение, рассмотреть кости черепа и увидеть свежее кровоизлияние.</p>
 <p><strong>МРТ</strong> обходится без ионизирующего излучения. Она позволяет проследить границу коры и белого вещества, рассмотреть мозолистое тело, извилины и борозды, очертания ствола мозга и мозжечка. Исследование обычно занимает больше времени, чем КТ.</p>`
}

// The atlas packs 176 axial slices in 16 rows of 11 tiles, 1 mm per voxel.
let volumePromise
async function decodeVolume(){
 const atlas=new Image()
 atlas.src=introSrc('t1.png')
 const data=new Uint8Array(176*220*176)
 await atlas.decode()
 const buffer=document.createElement('canvas')
 buffer.width=atlas.width
 buffer.height=atlas.height
 const ctx=buffer.getContext('2d')
 ctx.drawImage(atlas,0,0)
 const raw=ctx.getImageData(0,0,atlas.width,atlas.height).data
 let k=0
 for(let z=0;z<176;z++)for(let y=0;y<220;y++){
  let p=((Math.floor(z/11)*220+y)*atlas.width+z%11*176)*4
  for(let x=0;x<176;x++,p+=4)data[k++]=raw[p]
 }
 return data
}
async function startSlices(host,plane){
 const size=232, mid=size/2, stride=176*220
 let data
 try{
  data=await (volumePromise??=decodeVolume())
 }catch{
  volumePromise=null
  host.innerHTML='Не удалось загрузить серию. <button>Повторить</button>'
  host.querySelector('button').onclick=()=>startSlices(host,plane)
  return
 }
 if(!host.isConnected)return
 if(plane)return renderPlane(host,plane,data)
 const axes=[[0,1],[1,2],[0,2]], colors=introPlanes.map(p=>p[4])
 const range=(label,max,color)=>`<label style="--ink:${color}">${label}<output></output><input type="range" min="-${max}" max="${max}" value="0" aria-label="${label}"></label>`
 host.innerHTML=`<div class="mprTop"><strong>Шаг среза · 1 мм</strong><button>↺ Сбросить</button></div>
 <div class="mprGrid">${introPlanes.map(([title,,,axis,color])=>`<div><canvas width="232" height="232" aria-label="${title} плоскость"></canvas>${range(title,axis===1?98:axis===2?60:75,color)}</div>`).join('')}
 <div class="tilt"><canvas width="420" height="420" aria-label="Вращение плоскостей"></canvas>
 <div><strong>Поворот плоскостей</strong>${['Наклон','Поворот','Крен'].map(s=>range(s,90,'#dfcef9')).join('')}</div></div></div>`
 const inputs=[...host.querySelectorAll('input')], canvases=[...host.querySelectorAll('canvas')]
 const slices=canvases.slice(0,3).map(c=>c.getContext('2d'))
 const frame=slices[0].createImageData(size,size)
 const model=canvases[3],g=model.getContext('2d')
 const add=(a,b,s=1)=>a.map((x,i)=>x+s*b[i])
 const dot=(a,b)=>a.reduce((r,x,i)=>r+x*b[i],0)
 function sample(x,y,z){
  if(x<0||y<0||z<0||x>=175||y>=219||z>=175)return 0
  const i=(x|0)+176*(y|0)+stride*(z|0)
  x%=1;y%=1;z%=1
  const j=i+stride
  return (1-z)*((1-y)*((1-x)*data[i]+x*data[i+1])+y*((1-x)*data[i+176]+x*data[i+177]))+
          z*((1-y)*((1-x)*data[j]+x*data[j+1])+y*((1-x)*data[j+176]+x*data[j+177]))
 }
 function draw(){
  const [z,x,y,a,b,c]=inputs.map((el,i)=>{
   el.previousElementSibling.textContent=el.value+(i<3?' мм':'°')
   return i<3?Number(el.value):el.value*Math.PI/180
  })
  const pos=[x,y,z]
  const {cos,sin}=Math
  const basis=[[1,0,0],[0,1,0],[0,0,1]].map(([u,v,w])=>{
   ;[v,w]=[v*cos(a)-w*sin(a),v*sin(a)+w*cos(a)]
   ;[u,v]=[u*cos(b)-v*sin(b),u*sin(b)+v*cos(b)]
   return [u*cos(c)+w*sin(c),v,w*cos(c)-u*sin(c)]
  })
  const center=basis.reduce((p,d,i)=>add(p,d,pos[i]),[87,114,100])
  const quads=[]
  const project=p=>[dot(p,[.8,.6,0]),dot(p,[-.3,.4,-.866]),dot(p,[.52,-.693,.5])]
  axes.forEach(([u,v],n)=>{
   const sign=v===2?-1:1, dx=basis[u],dy=basis[v].map(t=>t*sign)
   const cx=mid+pos[u],cy=mid+sign*pos[v]
   const origin=add(add(center,dx,-cx),dy,-cy)
   let k=0
   for(let row=0;row<size;row++){
    let [i,j,l]=add(origin,dy,row)
    for(let col=0;col<size;col++){
     const intensity=sample(i,j,l)
     frame.data[k++]=intensity;frame.data[k++]=intensity;frame.data[k++]=intensity;frame.data[k++]=255
     i+=dx[0];j+=dx[1];l+=dx[2]
    }
   }
   const ctx=slices[n]
   ctx.putImageData(frame,0,0)
   ctx.fillStyle=colors[(u+1)%3]+'aa';ctx.fillRect(cx,0,1,size)
   ctx.fillStyle=colors[(v+1)%3]+'aa';ctx.fillRect(0,cy,size,1)
   // Divide at the common intersection to paint far quadrants first.
   const h=project(dx),d=project(dy),o=project(add(origin,[87,114,100],-1))
   for(const [left,width] of [[0,cx],[cx,size-cx]])for(const [top,height] of [[0,cy],[cy,size-cy]]){
    const depth=Number((left?1:-1)*h[2]>0)+Number((top?1:-1)*d[2]>0)
    quads.push({depth,paint(){
     g.setTransform(...h.slice(0,2),...d.slice(0,2),210+o[0],210+o[1])
     g.globalAlpha=.87
     g.drawImage(canvases[n],left,top,width,height,left,top,width,height)
     g.strokeStyle=colors[n];g.lineWidth=2;g.strokeRect(left,top,width,height)
    }})
   }
  })
  g.resetTransform();g.clearRect(0,0,420,420)
  quads.sort((a,b)=>a.depth-b.depth).forEach(q=>q.paint())
 }
 host.oninput=draw
 host.querySelector('button').onclick=()=>{inputs.forEach(el=>el.value=0);draw()}
 slices.forEach(({canvas},n)=>canvas.onclick=e=>{
  const [u,v]=axes[n]
  inputs[(u+1)%3].value=Math.round(size*e.offsetX/canvas.clientWidth-mid)
  inputs[(v+1)%3].value=Math.round((size*e.offsetY/canvas.clientHeight-mid)*(v===2?-1:1))
  draw()
 })
 model.onpointerdown=e=>{
  model.setPointerCapture(e.pointerId)
  const a=+inputs[3].value,b=+inputs[4].value
  model.onpointermove=m=>{
   inputs[3].value=Math.round(a+(m.clientY-e.clientY)*.6)
   inputs[4].value=Math.round(b+(m.clientX-e.clientX)*.6)
   draw()
  }
 }
 model.onlostpointercapture=()=>model.onpointermove=null
 draw()
}

// Topic 1.2. The diagrams are schematic, independent of scanner model.
function magnetLesson(text){
 const labels=[
 ['Корпус и магнит','Под цилиндрическим кожухом вокруг туннеля расположены обмотки главного магнита. Ток в них создаёт основное поле.'],
 ['Туннель (bore)','Так называется отверстие внутри магнита. Исследуемую область стараются поместить ближе к центру туннеля, где поле особенно однородно.'],
 ['Подвижный стол','На столе лежит человек. Стол плавно перемещается вдоль оси туннеля.'],
 ['Труба отвода гелия','При быстром переходе магнита из сверхпроводящего состояния в обычное жидкий гелий может резко испариться. Труба отводит газ из здания наружу.']
 ]
 return `<p>${text}</p>
 <div class="machinePanel">
 <svg viewBox="0 -74 640 574" role="img" aria-label="Схема сверхпроводящего томографа. В центре корпуса виден туннель. Перед ним выдвинут стол, сверху отходит труба для отвода гелия.">
 <defs>
 <linearGradient id="shell" x2="0" y2="1"><stop stop-color="#dfdbee"/><stop offset=".24" stop-color="#9b99b6"/><stop offset=".63" stop-color="#656680"/><stop offset="1" stop-color="#2d2c49"/></linearGradient>
 <linearGradient id="face" x2=".6" y2="1"><stop stop-color="#fff"/><stop offset=".68" stop-color="#c5c6e0"/><stop offset="1" stop-color="#8486a7"/></linearGradient>
 <linearGradient id="bore"><stop stop-color="#777b99"/><stop offset=".8" stop-color="#141327"/></linearGradient>
 <linearGradient id="pipe"><stop stop-color="#616479"/><stop offset=".34" stop-color="#e2deee"/><stop offset="1" stop-color="#6e7493"/></linearGradient>
 </defs>
 <ellipse cx="327" cy="421" rx="265" ry="36" fill="#060510"/>
 <path d="M259 350H539V391L355 442H259Z" fill="#53516e"/>
 <path d="M288 78L452 34A143 175 0 0 1 526 371L362 415Z" fill="url(#shell)"/>
 <path d="M415 44A143 175 0 0 1 489 381" fill="none" stroke="#48465c" opacity=".55" stroke-width="3"/>
 <path d="M455 -74H491V38Q474 46 455 38Z" fill="url(#pipe)"/>
 <path d="M450 -45H496M450 21H496" stroke="#adb0c9" stroke-width="6"/>
 <ellipse cx="325" cy="246" rx="143" ry="175" fill="url(#face)"/>
 <ellipse cx="325" cy="246" rx="102" ry="125" fill="#686388"/>
 <ellipse cx="325" cy="246" rx="95" ry="117" fill="url(#bore)" stroke="#d8c0ff" stroke-width="6"/>
 <path d="M251 177Q321 78 396 177" fill="none" stroke="#f4eaff" stroke-width="5" stroke-linecap="round"/>
 <rect x="417" y="200" width="32" height="41" rx="7" fill="#28273e"/>
 <path d="M424 213H442M424 221H437" stroke="#8fead8" stroke-width="3"/>
 <path d="M116 409L253 371L317 412L183 458L112 438Z" fill="#777892"/>
 <path d="M134 349L262 314V404L177 437L134 419Z" fill="url(#shell)"/>
 <path d="M177 351L262 325V405L177 437Z" fill="#666780"/>
 <path d="M42 362L313 286L393 310V328L123 411L42 380Z" fill="#757692"/>
 <path d="M42 362L313 286L393 310L123 393Z" fill="#ebedf9"/>
 <path d="M54 355L315 282L381 304L124 382L54 363Z" fill="#9388c0"/>
 <path d="M54 355L315 282L381 304L124 374Z" fill="#c6bbec"/>
 <g fill="none" stroke="#d9c6ff" stroke-width="2.5"><path d="M521 176L569 120H603M331 222L161 172H91M160 354L84 290H48M473 -27H366"/></g>
 ${[[521,176],[331,222],[160,354],[473,-27]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#e2d1ff" stroke="#544478" stroke-width="2"/>`).join('')}
 ${[[603,120],[91,172],[48,290],[366,-27]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="23" fill="#d2b6ff"/><text x="${x}" y="${y+9}" font-size="26" text-anchor="middle" fill="#211530" font-weight="800">${i+1}</text>`).join('')}
 </svg>
 <ol>${labels.map(([title,desc])=>`<li><strong>${title}</strong><div>${desc}</div></li>`).join('')}</ol></div>
 <h2>Зачем магниту гелий?</h2>
 <p>В традиционном сверхпроводящем томографе жидкий гелий охлаждает обмотки почти до абсолютного нуля. При такой температуре материал обмоток теряет электрическое сопротивление. Ток может долго циркулировать по замкнутому контуру и поддерживать поле даже между исследованиями.</p>
 <h2>Что означает «безгелиевый»?</h2>
 <p>Есть современные модели, которым при обычной работе не нужна дозаправка гелием. Например, в магните Philips BlueSeal всего 7 литров жидкого гелия в герметичном контуре. Для такой конструкции отдельная труба отвода гелия не требуется. Поэтому у разных томографов верхняя часть корпуса может выглядеть по-разному.</p>`
}

function gradientLesson(text){
 return `<p>${text}</p>
 <h2>Как поле меняется вдоль туннеля?</h2>
 <p>Представьте три точки на одной линии вдоль стола. В однородном поле магнитные моменты ядер водорода во всех трёх точках прецессируют с одинаковой частотой, то есть описывают конус вокруг направления поля. Включите градиент и сравните точки А и В.</p>
 <div class="gradDemo">
 <svg viewBox="0 0 620 228" role="img" aria-label="Упрощённая схема пары градиентных катушек вдоль туннеля. Три точки внутри отмечены буквами А, Б и В.">
 <defs><linearGradient id="field"><stop stop-color="#79e3dc"/><stop offset=".5" stop-color="#c4b5ff"/><stop offset="1" stop-color="#ffbf90"/></linearGradient></defs>
 <path d="M72 30H548A38 83 0 0 1 548 196H72Z" fill="#27243c" stroke="#827e9e" stroke-width="2"/>
 <ellipse cx="72" cy="113" rx="38" ry="83" fill="#141128" stroke="#827e9e" stroke-width="2"/>
 ${[130,490].map(x=>[0,9,18].map(o=>`<ellipse cx="${x+o}" cy="113" rx="42" ry="89" fill="none" stroke="#e4ab84" stroke-width="5"/>`).join('')).join('')}
 <rect id="gradBar" x="182" y="74" width="280" height="78" rx="39" fill="url(#field)"/>
 ${['А','Б','В'].map((l,i)=>`<text x="${222+i*100}" y="123" text-anchor="middle" font-weight="800" font-size="28" fill="#130f23">${l}</text>`).join('')}
 </svg>
 <div class="gradBtns" role="group" aria-label="Направление градиента"><button>Выключен</button><button>Вправо →</button><button>← Влево</button></div>
 <div class="gradResult" aria-live="polite"></div></div>
 <p>На схеме показана одна пара катушек. Голубой цвет обозначает более слабое поле, оранжевый — более сильное. В томографе есть три системы градиентных катушек, по одной для каждого направления в пространстве. Меняя ток в них, можно выбрать плоскость среза и определить положение источников сигнала внутри неё.</p>
 <h2>Почему томограф стучит?</h2>
 <p>На проводники с током в сильном магнитном поле действует сила. Когда ток быстро меняется, обмотки слегка вибрируют. Мы слышим эти колебания как стук или гул. Чем чаще повторяются переключения, тем быстрее ритм.</p>
 <div class="scanSound"><strong>Звук работающего томографа</strong>
 <audio controls preload="metadata" aria-label="Запись работы мобильного томографа" src="${introSrc('scanner.mp3')}"></audio>
 Запись сделана снаружи мобильной установки. Начните с небольшой громкости. Попробуйте уловить, как меняется высота гула.</div>`
}
function setupGradient(root){
 const buttons=root.querySelectorAll('.gradBtns button')
 const notes=[
  'Поле одинаково во всех трёх точках. По частоте сигнала их различить нельзя.',
  'Поле усиливается от А к В. В точке А частота ниже, в точке В выше, чем в центре.',
  'Поле усиливается от В к А. Теперь самая высокая частота в точке А, самая низкая в точке В.'
 ]
 buttons.forEach((button,i)=>button.onclick=()=>{
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  root.querySelector('#gradBar').setAttribute('fill',i?'url(#field)':'#c4b5ff')
  root.querySelector('#field').setAttribute('x1',i===2?'100%':'0%')
  root.querySelector('#field').setAttribute('x2',i===2?'0%':'100%')
  root.querySelector('.gradResult').textContent=notes[i]
 })
 buttons[0].click()
}
function receiverLesson(text){
 const examples=[
 ['Головная','Жёсткая рамка окружает голову. Через отверстия в передней части можно смотреть наружу.',
 `<path d="M56 151V94Q55 21 148 24Q219 27 219 93V151L173 179H87Z" fill="#8587a9"/>
 <path d="M54 158V98Q54 33 120 33Q188 33 188 98V158Z" fill="#19182b" stroke="#deddee" stroke-width="14"/>
 <path d="M71 142Q63 69 121 69Q174 69 169 143L149 165H88Z" fill="#585574"/>
 <path d="M53 119Q119 140 189 119L216 105M121 35V61L73 125M121 61L168 125M54 151H187" stroke="#d7d9f1" stroke-width="12"/>
 <path d="M52 136Q116 155 189 136L217 120" stroke="#aa8cf1" stroke-width="4"/>`],
 ['Коленная','Две половины корпуса смыкаются вокруг коленного сустава. С обоих концов остаются отверстия для ноги.',
 `<path d="M34 166L182 122L235 153L94 190Z" fill="#8284a1"/>
 <path d="M81 63L163 32C235 10 253 123 198 144L114 174Z" fill="#afb1ce"/>
 <ellipse cx="97" cy="118" rx="56" ry="60" fill="#e1e3f3"/>
 <ellipse cx="97" cy="118" rx="37" ry="41" fill="#444566"/>
 <ellipse cx="101" cy="114" rx="30" ry="35" fill="#17172a"/>
 <path d="M41 118H59M134 118H154L233 87" stroke="#8c6aca" stroke-width="5"/>
 <path d="M182 98V119L196 114V93Z" fill="#e2deff"/>
 <path d="M110 56Q162 48 176 98" stroke="#f4f3fc" stroke-width="4"/>`],
 ['Для туловища','Гибкую панель укладывают на грудь или живот. Она повторяет форму тела и часто работает вместе с элементами, встроенными в стол.',
 `<path d="M35 135Q92 -2 224 56L235 138Q126 95 59 179Z" fill="#8584a9"/>
 <path d="M30 122Q104 -6 218 46L235 130Q124 90 55 170Z" fill="#dadcef"/>
 <path d="M49 121Q114 19 205 56L217 113Q131 85 61 147Z" fill="#a5a6c8"/>
 <path d="M60 130Q115 48 210 85M78 83L94 118M115 57L128 106M159 48L169 105" stroke="#e5e6f4" stroke-width="5"/>
 <path d="M128 119Q135 166 184 167T243 188" stroke="#9692bc" stroke-width="8"/>
 <rect x="114" y="106" width="38" height="19" rx="6" fill="#8160c1"/>`]
 ]
 return `<p>${text}</p><h2>Как форма катушки связана с задачей?</h2>
 <div class="coilTypes">${examples.map(([name,caption,art])=>`<figure><svg viewBox="0 0 270 210" role="img" aria-label="Схема катушки · ${name}"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${art}</g></svg><figcaption><h3>${name}</h3>${caption}</figcaption></figure>`).join('')}</div>
 <p>На схемах показаны примеры внешней формы. Внутри корпуса или гибкой панели обычно несколько приёмных элементов. Каждый лучше всего улавливает сигнал из ближайшей к нему области.</p>
 <h2>Как сигнал попадает на экран?</h2>
 <ol class="signalPath"><li><strong>Приём</strong>Изменения магнитного потока вызывают в каждом элементе катушки слабое переменное напряжение.</li>
 <li><strong>Оцифровка</strong>Электроника усиливает сигнал и измеряет его через короткие интервалы времени. Получается ряд чисел для каждого элемента.</li>
 <li><strong>Реконструкция</strong>Компьютер учитывает, как менялось поле при работе градиентных катушек. Из измерений он восстанавливает распределение сигнала в срезе и объединяет данные приёмных элементов.</li>
 <li><strong>Изображение</strong>Каждому участку среза соответствует пиксель. Чем сильнее восстановленный сигнал, тем светлее этот пиксель при обычной шкале отображения.</li></ol>`
}
function scannerRefs(n){
 const refs=[
 `<p><a href="https://assets.publishing.service.gov.uk/media/6abcc48b386b60b8c599ea05/MHRA_MRI_Guidance_v5-0-04.pdf">MHRA · Безопасность МРТ</a> · <a href="https://www.documents.philips.com/assets/20210121/27235e0da9124800a627acb700f3163b.pdf#page=13">Philips · Устройство магнита BlueSeal</a></p>`,
 `<p><a href="https://mriquestions.com/gradient-coils.html">MRI Questions · Градиентные катушки</a></p>
 <p>Звук · Andy Mabbett, <a href="https://commons.wikimedia.org/wiki/File:MRI_-_2020-03-22_-_Andy_Mabbett.ogg">MRI, 22 марта 2020</a>. Запись преобразована в MP3, громкость снижена на 5 дБ. Исходная и обработанная записи распространяются по лицензии <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>`,
 `<p><a href="https://mriquestions.com/uploads/3/4/5/7/34572113/kwok-2022-basic-principles-of-and-practical-guide-to-clinical-mri-radiofrequency-coils.pdf">W. E. Kwok · Basic Principles of and Practical Guide to Clinical MRI Radiofrequency Coils</a></p>`
 ]
 return resources([0])+refs[n-1]+'<p>Схемы NeuroMRI упрощены и выполнены без соблюдения масштаба.</p>'
}

// Topic 1.3. Show regions of the original figures at their native aspect ratios.
function teslaLesson(text){
 return `<p>${text}</p>
 <h2>Какое поле указано на корпусе?</h2>
 <p>Числа 1,5 и 3 Тл относятся к постоянному полю главного магнита в центре туннеля. Градиентные катушки вносят в него небольшие изменения во время съёмки.</p>
 <div class="teslaScale" aria-label="Сравнение магнитной индукции">
 <div>1,5 Тл<span style="width:50%"></span></div><div>3 Тл<span></span></div></div>
 <p>Оба томографа используют для исследования мозга. Удвоение магнитной индукции само по себе не означает, что на снимке удастся различить вдвое более мелкие структуры.</p>`
}
function fieldImage(file,box,alt){
 const [x,y,w,h]=box
 const width=file==='iseult.png'?1058:2200
 return `<span class="paperView" style="aspect-ratio:${w}/${h}"><img alt="${alt}" src="${introSrc(file)}" style="width:${100*width/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></span>`
}
function fieldLesson(text){
 return `<p>${text}</p>
 <h2>От 3 до 11,7 Тл за одинаковое время</h2>
 <p>В проекте Iseult исследователи сравнили снимки мозга человека при 3, 7 и 11,7 Тл. Каждая съёмка длилась <strong>4 минуты 17 секунд</strong>. Толщина среза во всех трёх случаях составляла 1 мм. Настройки подбирали отдельно для каждого томографа.</p>
 <div class="fieldGallery">
 <div class="gradBtns" role="group" aria-label="Масштаб снимков"><button aria-pressed="true">Весь срез</button><button aria-pressed="false">Увеличить фрагмент</button></div>
 <div class="fieldRow">${['3','7','11,7'].map((field,i)=>`<figure>
 <figcaption><strong>${field} Тл</strong>Пиксель · ${['0,5','0,325','0,2'][i]} мм</figcaption>
 ${fieldImage('iseult.png',[[1,253,217,266],[220,253,216,266],[438,253,216,266]][i],'Аксиальный срез мозга человека при '+field+' Тл')}
 ${fieldImage('iseult.png',[[3,523,214,202],[221,523,214,202],[440,523,213,202]][i],'Увеличенная область затылочной доли при '+field+' Тл')}
 </figure>`).join('')}</div>
 </div>
 <p>Жёлтые рамки отмечают область увеличения. Сравните, насколько отчётливо видны тонкие тёмные линии в глубине борозд. Чем меньше сторона пикселя, тем меньше участок ткани, сигнал которого он объединяет. При 11,7 Тл на миллиметр приходится пять пикселей, при 3 Тл в этом исследовании — два.</p>
 <p>Это примеры из разных исследований. Форма извилин у людей различается. Сравнивайте различимость деталей, а не точное совпадение контуров.</p>
 <h2>Что можно рассмотреть при 11,7 Тл?</h2>
 <div class="researchPair">
 ${fieldImage('iseult.png',[661,1,396,377],'Сагиттальный срез мозга человека с выделенной областью мозжечка')}
 ${fieldImage('iseult.png',[662,384,392,346],'Увеличенный фрагмент мозжечка при 11,7 Тл')}</div>
 <p>На снимке томографа Iseult видны тонкие складки мозжечка — его листки. На увеличенном фрагменте проследите, как они расходятся от более крупных ветвей. Этот срез получили за 8 минут 30 секунд.</p>
 <h2>Когда мозг исследуют после смерти?</h2>
 <p>Снимки мозга человека выше получили у живых добровольцев. Для особенно подробного изучения анатомии учёные также проводят посмертные исследования (<em lang="la">post mortem</em>). В этом случае можно сканировать образец ткани много часов без движений головы и пульсации сосудов.</p>
 <p>Например, в одном исследовании на томографе 7 Тл съёмка целого донорского мозга заняла около 100 часов. Размер каждого элемента объёма составлял всего 0,1 мм по каждой из трёх осей.</p>
 <h2>Ещё сильнее — 21,1 Тл</h2>
 <p><strong>Здесь показан мозг крысы.</strong> В лабораторном томографе при 21,1 Тл исследователи получили снимки в двух плоскостях, чтобы выбрать участок мозга для изучения его химического состава.</p>
 <div class="researchPair rodent">${[[58,60,407,323],[58,430,407,323]].map((box,i)=>`<figure>${fieldImage('rodent.png',box,'Мозг крысы при 21,1 Тл, '+(i?'вид сбоку':'вид спереди'))}<figcaption>${i?'Сагиттальный':'Корональный'} срез</figcaption></figure>`).join('')}</div>`
}
function setupFields(root){
 const gallery=root.querySelector('.fieldGallery')
 const buttons=gallery.querySelectorAll('button')
 buttons.forEach((b,i)=>b.onclick=()=>{
  gallery.classList.toggle('zoomField',i===1)
  buttons.forEach(other=>other.setAttribute('aria-pressed',String(b===other)))
 })
}
function settingsLesson(text){
 return `<p>${text}</p>
 <p>Например, воздух в околоносовых пазухах и окружающие ткани по-разному влияют на магнитное поле. Рядом с пазухами поле становится менее однородным. На снимке контуры могут сместиться, а часть изображения — потемнеть из-за потери сигнала. При 7 Тл эти эффекты обычно заметнее, чем при 3 Тл.</p>
 <p>Подбор параметров съёмки помогает уменьшить искажения. На качество снимка также влияют приёмная катушка и движения человека.</p>
 <h2>Сколько сигнала даёт один пиксель?</h2>
 <p>Представьте один и тот же срез на двух снимках. Если уменьшить сторону пикселя вдвое, его площадь уменьшится в четыре раза. При неизменной толщине среза сигнал для каждого пикселя теперь поступает из вчетверо меньшего объёма ткани. На фоне шума его будет труднее различить.</p>
 <h2>Как выбирают настройки?</h2>
 <p>Чтобы увидеть мелкие детали, можно потратить больше времени на повторные измерения. Но если человек пошевелится, границы структур могут размыться. Поэтому при выборе настроек учитывают и размер интересующей структуры, и время, в течение которого человек сможет лежать неподвижно.</p>
 <p>В исследовании Iseult время съёмки оставили одинаковым. Выигрыш в сигнале использовали, чтобы уменьшить размер пикселя.</p>`
}
function fieldRefs(n){
 return resources([0])+`<p><a href="https://doi.org/10.1038/s41592-024-02472-7">N. Boulant и соавт. In vivo imaging of the human brain with the Iseult 11.7-T MRI scanner</a>. Nature Methods, 2024. Рис. 2b и 2c.</p>`+
 (n===2?`<p><a href="https://doi.org/10.1371/journal.pone.0185232">N. Shemesh и соавт. Distinguishing neuronal from astrocytic subcellular microstructures using in vivo Double Diffusion Encoded ¹H MRS at 21.1 T</a>. PLOS ONE, 2017. Рис. 5a, левый столбец.</p>
 <p>Оба рисунка опубликованы по лицензии <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Показаны отдельные фрагменты с русскими подписями. Увеличения взяты из публикации.</p>
 <p><a href="https://doi.org/10.1038/s41597-019-0254-8">B. L. Edlow и соавт. 7 Tesla MRI of the ex vivo human brain at 100 micron resolution</a>. Scientific Data, 2019.</p>`:'')+
 (n===2||n===3?'<p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11673481/">How to Implement Clinical 7T MRI—Practical Considerations and Experience with Ultra-High-Field MRI</a>. Обзор артефактов при 7 Тл.</p>':'')
}

// Topic 1.4. The questionnaires are public blank forms, with no patient input.
function screeningLesson(text){
 return `<p>${text}</p>
 <h2>О чём спрашивают в анкете?</h2>
 <p>Сравните два бланка. В одном вопрос об имплантах объединяет несколько видов устройств, в другом отдельно упомянуты даже провода кардиостимулятора. Ниже вопросы переданы сокращённо.</p>
 <div class="safetyExamples">
 <div><h3>Детская больница Святой Ольги</h3><span>Санкт-Петербург · на русском</span>
 <p>Есть ли кардиостимулятор или другой электронный, механический либо магнитный имплант?</p>
 <p>Были ли ранения глаза металлической стружкой или осколком?</p>
 <a href="https://dgbso.ru/wp-content/uploads/2019/01/%D0%90%D0%BD%D0%BA%D0%B5%D1%82%D0%B0-%D0%BD%D0%B0-%D0%9C%D0%A0%D0%A2.pdf" target="_blank" rel="noopener">Открыть анкету PDF ↗</a></div>
 <div><h3>Oregon Health &amp; Science University</h3><span>США · на русском и английском</span>
 <p>Имплантировали ли вам кардиостимулятор или его электроды?</p>
 <p>Работали ли вы с металлом? Могла ли частица попасть в глаз при сварке или шлифовании?</p>
 <a href="https://www.ohsu.edu/sites/default/files/2020-10/Diagnostic%20Radiology%20MRI%20Questionaire%20for%20Eovist%20contrast%2009042020-%20Russian.pdf" target="_blank" rel="noopener">Открыть анкету PDF ↗</a></div></div>
 <p><strong>Формулировки разные, цель одна.</strong> Сотрудникам нужно заранее узнать, какие предметы или устройства могут оказаться в магнитном поле. Если вы не уверены в ответе, скажите об этом сотруднику. Ответ «да» означает, что нужны уточнения.</p>
 <h2>Что происходит с металлом?</h2>
 <p><strong>Ещё до съёмки.</strong> Железо и некоторые виды стали сильно притягиваются к магниту. Такие материалы называют ферромагнитными. Незакреплённый предмет может развернуться и с большой скоростью полететь к туннелю. Даже маленький осколок в глазу опасен, если он сдвинется и повредит окружающие ткани.</p>
 <p><strong>Во время съёмки.</strong> Радиочастотное поле может вызвать электрические токи в проводниках. Из-за этого металл и ткани рядом с ним могут нагреваться. Так возникает риск ожога даже у предмета, который почти не притягивается к магниту. Кроме того, металл может исказить изображение соседних тканей.</p>
 <h2>А если есть татуировка?</h2>
 <p>О татуировках и перманентном макияже стоит сообщить заранее. В области рисунка во время МРТ в редких случаях возникают жжение или отёк. Иногда пигмент мешает разглядеть ткани на снимке. Сама по себе татуировка обычно не препятствует исследованию.</p>
 <p>Если во время съёмки кожа под рисунком заметно нагревается или начинает жечь, сразу сожмите сигнальную грушу. Не ждите окончания серии.</p>`
}
function implantLesson(text){
 return `<p>${text}</p>
 <h2>Почему особого внимания требует кардиостимулятор?</h2>
 <p>Кардиостимулятор регистрирует электрическую активность сердца и при необходимости посылает импульсы по электродам. Некоторым людям собственный ритм не позволяет поддерживать достаточное кровообращение без такой помощи.</p>
 <p>Помеху от томографа устройство может принять за собственное сокращение сердца и пропустить нужный импульс. Возможны также сбой настроек и нагрев ткани у кончика электрода. Особенно опасна пауза в стимуляции, если пациент от неё зависит.</p>
 <h2>Когда МРТ возможна?</h2>
 <p>Маркировка <strong>MR Conditional</strong> означает, что систему можно использовать в МР-среде при выполнении определённых условий. Важно, чтобы им соответствовала вся система, включая генератор и электроды. Например, разрешение на исследование при 1,5 Тл автоматически не распространяется на 3 Тл.</p>
 <ol class="signalPath">
 <li><strong>До сканирования</strong>Специалист проверяет устройство, заряд батареи и работу электродов, оценивает собственный ритм сердца и выбирает режим для МРТ. Если устройство совмещено с дефибриллятором, на время исследования отключают автоматическую терапию опасных быстрых аритмий.</li>
 <li><strong>Во время сканирования</strong>Команда следит за ЭКГ, насыщением крови кислородом и артериальным давлением. На месте должны быть специалисты, обученные расширенной сердечно-лёгочной реанимации, и оборудование для экстренной помощи, включая наружный дефибриллятор.</li>
 <li><strong>После сканирования</strong>Специалист повторно проверяет параметры устройства, восстанавливает рабочие настройки и убеждается, что система действует правильно.</li></ol>
 <p>Даже для некоторых систем без маркировки MR Conditional исследование возможно в специализированном центре. Решение принимают кардиолог и команда МРТ после индивидуальной оценки риска.</p>
 <h2>Какие смертельные случаи описаны?</h2>
 <div class="safetyExamples">
 <div><h3>Кислородный баллон</h3><span>США · 2001 год</span>
 <p>Во время обследования шестилетнего ребёнка в кабинет внесли ферромагнитный кислородный баллон. Магнит притянул его к томографу. Ребёнок получил травму головы и умер через два дня.</p>
 <a href="https://pubmed.ncbi.nlm.nih.gov/11575283/" target="_blank" rel="noopener">Статья в PubMed ↗</a></div>
 <div><h3>Пациенты со стимуляторами</h3><span>Германия · 1992–2001 годы</span>
 <p>В медицинском обзоре описаны шесть смертей при МРТ у пациентов с кардиостимуляторами. Во всех случаях обследование проходило без мониторинга. Точный механизм смерти установить не удалось.</p>
 <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3345344/" target="_blank" rel="noopener">Обзор случаев ↗</a></div></div>
 <p>Эти случаи показывают, зачем проверяют оборудование и наблюдают за пациентом. Для сравнения, в регистре MagnaSafe проанализировали 1 500 исследований при 1,5 Тл. Пациенты со стимуляторами или дефибрилляторами прошли предварительный отбор. Исследовали области вне грудной клетки. Во время МРТ смертей не зарегистрировали.</p>
 <h2>Телефоны, смарт-часы и обычные часы</h2>
 <p><strong>Телефон и смарт-часы</strong> содержат магниты и металлические детали. Устройство может притянуться к томографу, повредиться или создать помехи на снимке. Выключение питания и авиарежим не устраняют эти риски.</p>
 <p><strong>Механические часы</strong> могут намагнититься и начать спешить или отставать даже после выхода из кабинета. У стрелочных кварцевых часов магнитное поле может нарушить работу двигателя и остановить стрелки. Любые наручные часы и телефон оставляют за пределами кабинета.</p>`
}
function protectionLesson(text){
 return `<p>${text}</p>
 <h2>Насколько шумно внутри томографа?</h2>
 <p>Когда ток в градиентных катушках быстро меняется, они вибрируют. Слышны гул, щелчки и серии ударов, похожие на работу отбойного молотка. Между сериями может наступить тишина.</p>
 <p>На одном из томографов 3 Тл исследователи измерили средний по энергии уровень шума за время разных серий. Получилось <strong>от 110 до 116 дБА</strong> до учёта защиты слуха. По громкости 110 дБА сопоставимы с очень громким концертом. Буква «А» означает, что измерение учитывает разную чувствительность слуха к разным частотам. Громкость зависит от аппарата и программы съёмки.</p>
 <h2>Как защищают слух?</h2>
 <p>Громкий звук может повредить чувствительные волосковые клетки внутреннего уха. Риск зависит и от громкости, и от продолжительности воздействия.</p>
 <div class="safetyExamples">
 <div><h3>Беруши</h3><p>Мягкие вкладыши закрывают слуховой проход. Если вкладыш сидит неплотно, часть звука проходит мимо него.</p></div>
 <div><h3>Защитные наушники</h3><p>Чашки плотно охватывают уши снаружи. В некоторых моделях через наушники можно услышать голос оператора.</p></div></div>
 <p>Иногда используют оба средства одновременно. Защиту подбирают и проверяют до начала съёмки. Если беруша выпала или наушник сдвинулся, сразу сообщите оператору.</p>
 <h2>Как позвать оператора?</h2>
 <p>Перед исследованием в руку дают мягкую сигнальную грушу и показывают, как её сжать. Попробуйте сделать это на схеме.</p>
 <div class="callDemo">
 <button type="button" class="callBulb" aria-controls="callStatus">
 <svg viewBox="0 0 220 145" aria-hidden="true">
 <defs><radialGradient id="bulbPaint" cx=".35" cy=".24" r=".8"><stop stop-color="#f2e7ff"/><stop offset=".58" stop-color="#ba96f3"/><stop offset="1" stop-color="#694caa"/></radialGradient></defs>
 <path d="M143 79C201 51 203 147 125 135S32 124 17 150" stroke="#9584b4" stroke-width="7" fill="none"/>
 <rect x="134" y="67" width="26" height="22" rx="6" fill="#9283bb"/>
 <path class="rubber" fill="url(#bulbPaint)" d="M145 66Q126 64 109 47C84 20 34 31 34 77C34 120 79 133 110 107Q126 91 145 90Z"/>
 </svg><span>Сжать грушу</span></button>
 <div class="callConsole"><span>Пульт оператора · учебная схема</span>
 <div id="callStatus" role="status"><strong>Ожидание вызова</strong>Оператор следит за ходом исследования.</div>
 <button type="button" class="resetCall" hidden>Повторить</button></div></div>
 <p>В комнате оператора раздаётся сигнал вызова. В зависимости от модели на пульте может также загореться индикатор. Оператор приостанавливает съёмку, связывается с пациентом по переговорному устройству и при необходимости помогает выехать из туннеля.</p>
 <p><strong>Груша вызывает сотрудника.</strong> Она не отключает главный магнит. Если стало больно, горячо, слишком громко или страшно, сожмите её сразу. Говорить поверх шума и ждать конца серии не нужно.</p>`
}
function setupCallDemo(root){
 const demo=root.querySelector('.callDemo')
 const bulb=demo.querySelector('.callBulb'),reset=demo.querySelector('.resetCall')
 function setCall(active){
  demo.classList.toggle('calling',active)
  reset.hidden=!active
  bulb.querySelector('span').textContent=active?'Вызов передан':'Сжать грушу'
  demo.querySelector('#callStatus').innerHTML=active?
   '<strong>Сигнал от пациента</strong>Оператор слышит вызов, останавливает серию и по связи уточняет самочувствие пациента.':
   '<strong>Ожидание вызова</strong>Оператор следит за ходом исследования.'
 }
 bulb.onclick=()=>{setCall(true)}
 reset.onclick=()=>{setCall(false);bulb.focus()}
}
function safetyRefs(n){
 const lists=[
  [['Подготовка к МРТ · RadiologyInfo','https://www.radiologyinfo.org/en/info/how-to-prepare-for-mri-exam'],['Магнитное поле и нагрев · FDA','https://www.fda.gov/radiation-emitting-products/mri-magnetic-resonance-imaging/benefits-and-risks'],['Татуировки и МРТ · FDA','https://www.fda.gov/consumers/consumer-updates/think-you-ink-tattoo-safety']],
  [['МРТ и сердечные устройства · American College of Cardiology','https://www.acc.org/Latest-in-Cardiology/Articles/2024/05/21/10/30/Current-State-of-MRI-With-Cardiac-Devices'],['Регистр MagnaSafe · NEJM, 2017','https://pubmed.ncbi.nlm.nih.gov/28225684/'],['Личные вещи и электроника · RadiologyInfo','https://www.radiologyinfo.org/en/info/how-to-prepare-for-mri-exam'],['Как магнитное поле влияет на часы · Seiko','https://www.seikowatches.com/us-en/customerservice/faq/care-maintenance-5']],
  [['Защита слуха и связь с персоналом · NHS','https://www.nhs.uk/tests-and-treatments/mri-scan/'],['Измерения шума томографа 3 Тл · PubMed','https://pubmed.ncbi.nlm.nih.gov/17378177/'],['Шум и повреждение слуха · NIDCD','https://www.nidcd.nih.gov/health/noise-induced-hearing-loss'],['Сигнальная груша · George Mason University','https://www.jacklab.chss.gmu.edu/mri']]
 ]
 return lists[n-1].map(([title,url])=>`<a class="row" href="${url}" target="_blank" rel="noopener">${title}${badge('arrow-up-right')}</a>`).join('')
}

// Chapter II. Stable public links for the sequence and contrast lessons.
function pulseLesson(text){
 return `<p>${text}</p>
 <h2>Что можно изменить в этом расписании?</h2>
 <p>Томографу задают, в какой момент послать радиоимпульс, как изменить магнитное поле с помощью градиентов и когда зарегистрировать отклик. Даже если человек лежит неподвижно, изменение этих интервалов меняет вид снимка.</p>
 <h2>Почему один и тот же мозг выглядит по-разному?</h2>
 <p>Вспомните желудочки мозга. В одной серии жидкость внутри них выглядит тёмной, в другой — светлой. Жидкость осталась на месте. Изменился вклад её сигнала в изображение по сравнению с сигналом окружающей ткани.</p>
 <p>Можно также настроить съёмку так, чтобы выделить движение молекул воды или сделать заметнее мелкие вены. Поэтому у одного исследования обычно несколько серий. Каждая серия — набор снимков, полученных с определёнными настройками.</p>`
}
function modeLesson(text){
 const views=[
  ['T1','seq-t1','Хорошо видна граница коры и белого вещества. Ликвор в желудочках тёмный.'],
  ['T2','seq-t2','Ликвор в тех же полостях светлый. Хорошо видны борозды, заполненные жидкостью.'],
  ['DWI','seq-dwi','Снимок чувствителен к перемещению молекул воды. Участки, где их движение ограничено, могут выглядеть ярче.'],
  ['SWI','seq-swi','Снимок чувствителен к тому, как разные вещества изменяют местное магнитное поле. Тонкие тёмные линии на этом срезе помогают проследить вены.']
 ]
 return `<p>${text}</p>
 <div class="scanStrip modeGrid">${views.map(([name,file,caption])=>`<figure>
 <button aria-label="Увеличить снимок ${name}"><img src="${introSrc(file+'.png')}" alt="${name} · головной мозг, аксиальный срез"></button>
 <figcaption><h3>${name}</h3>${caption}</figcaption></figure>`).join('')}</div>
 <p>Нажмите на снимок, чтобы увеличить его. Для начала найдите боковые желудочки на T1 и T2, затем сравните рисунок вен на T2 и SWI.</p>
 <h2>STIR · почему это называют жироподавлением?</h2>
 <p>На снимках глазниц жир окружает глазные яблоки и зрительные нервы. На T1 он светлый. В последовательности STIR момент измерения подбирают так, чтобы сигнал от жира был очень слабым. Жир остаётся на месте, но выглядит тёмным. На этом фоне легче заметить жидкость и отёк.</p>
 <div class="researchPair orbitPair">${['T1','STIR'].map((name,i)=>`<figure><img alt="Глазницы здорового участника · ${name}" src="${introSrc(i?'orbit-stir.png':'orbit-t1.png')}"><figcaption>${name} · ${i?'с подавлением сигнала жира':'без жироподавления'}</figcaption></figure>`).join('')}</div>
 <p>Эта пара снимков взята из другого исследования. На обоих изображениях одного здорового участника авторы отметили стрелкой один и тот же участок в глазодвигательной мышце.</p>`
}
function clinicalQuestions(text){
 return `<p>${text}</p>
 <h2>Какой вопрос стоит перед врачом?</h2>
 <ol class="signalPath">
 <li><strong>Есть ли признаки острой ишемии?</strong>Когда клеткам не хватает кислорода, движение воды в ткани может ограничиваться. Изменения на DWI могут появиться уже в первые минуты. Чтобы проверить, действительно ли диффузия ограничена, врач сопоставляет снимок с картой подвижности воды (ADC).</li>
 <li><strong>Есть ли следы кровоизлияния?</strong>Некоторые продукты распада крови заметно меняют местное магнитное поле. На SWI даже небольшие их скопления могут выделяться как тёмные точки. Так же могут выглядеть сосуды, поэтому важны и другие серии.</li>
 <li><strong>Как образование влияет на соседние ткани?</strong>На T1 удобно оценить расположение структур и их смещение. На T2 можно увидеть, как далеко распространяется отёк вокруг образования.</li>
 <li><strong>Есть ли отёк в глазнице?</strong>При подозрении на воспаление зрительного нерва важно отделить его сигнал от яркого сигнала окружающего жира. Для этого можно использовать STIR.</li>
 </ol>
 <p>Чем больше серий, тем дольше придётся лежать неподвижно. Врач выбирает сочетание, которое поможет ответить на клинический вопрос. Такой набор серий называют протоколом исследования.</p>`
}
function gadoliniumLesson(text){
 return `<p>${text}</p>
 <h2>Куда вводят препарат?</h2>
 <p>Для МРТ головного мозга медицинский работник обычно устанавливает катетер в вену на руке. Через него препарат поступает в кровоток и вместе с кровью достигает сосудов головы.</p>
 <h2>Кто определяет объём?</h2>
 <p>Врач решает, нужен ли контраст, и назначает препарат. Оператор сверяет назначение с протоколом и рассчитывает или проверяет объём раствора для введения. Он зависит от массы тела, дозы и концентрации конкретного препарата. Поэтому двум людям могут ввести разные объёмы.</p>
 <div class="vialPair">${['Magnevist','Omniscan'].map(v=>`<figure><img src="${introSrc(v.toLowerCase()+'.jpg')}" alt="Флакон ${v}"><figcaption>${v}</figcaption></figure>`).join('')}</div>
 <p>На фото — примеры упаковки. Для снимков в следующей вкладке использовали другой препарат — гадобутрол.</p>
 <p><strong>А где же краски?</strong> Гадобутрол во флаконе — прозрачный раствор, бесцветный или слегка желтоватый. На снимке сосуды с контрастом могут стать почти белыми. Радуга в комплект не входит.</p>`
}
function pairedLesson(text){
 return `<p>${text}</p>
 <h2>Как увидеть контраст в сосудах головы?</h2>
 <p>Обычно усиление оценивают по паре снимков <strong>Т1 ВИ</strong> до и после введения препарата. На них особенно хорошо видно, какие участки стали светлее. Перед вами два корональных среза одного участника исследования.</p>
 <div class="pairTool">
 <div role="group" class="gradBtns" aria-label="Сравнение снимков">
 <button aria-pressed="true">Весь срез</button><button aria-pressed="false">Увеличить синус</button></div>
 <div class="contrastPair">${['До введения','После введения'].map((label,i)=>`<figure><figcaption>${label} · Т1 ВИ</figcaption>
 <div class="sinusFrame"><div class="sinusLayer" style="--target-x:${i?50.6:51.3}%;--target-y:${i?12.4:15.5}%">
 <img src="${introSrc(i?'post.png':'pre.png')}" alt="${label} гадобутрола. Верхний сагиттальный синус ${i?'стал ярким':'выглядит тёмным'}">
 <svg class="sinusArrow" viewBox="0 0 100 50" aria-hidden="true"><path d="M5 6L91 44M71 45L91 44L80 26" fill="none" stroke="#ffca63" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>
 </div></div></figure>`).join('')}</div>
 <label><input type="checkbox" checked> Показывать стрелки</label></div>
 <p>Найдите над полушариями небольшой треугольник. Это <strong>верхний сагиттальный синус</strong> — венозный канал в твёрдой оболочке мозга. До введения он тёмный, после введения — яркий. Так видно, что препарат достиг сосудов головы.</p>
 <p>Внутри синуса препарат находится в крови. Усиление сигнала в этом месте ожидаемо и само по себе не говорит о нарушении гематоэнцефалического барьера.</p>`
}
function setupPair(root){
 const tool=root.querySelector('.pairTool')
 const buttons=tool.querySelectorAll('button')
 buttons.forEach((button,i)=>button.onclick=()=>{
  tool.classList.toggle('focusSinus',i===1)
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 })
 tool.querySelector('input').onchange=e=>tool.classList.toggle('hideMarks',!e.target.checked)
}
function contrastSafety(text){
 return `<p>${text}</p>
 <h2>Когда усиление меняет ответ?</h2>
 <p>Если нужно уточнить границы некоторых опухолей, оценить воспаление оболочек мозга или активность очагов при рассеянном склерозе, врачу важно знать, где препарат выходит за пределы сосудов. Чтобы выявить признаки острой ишемии на DWI, вводить контраст обычно не нужно.</p>
 <h2>Какие риски учитывают?</h2>
 <p><strong>Аллергические реакции.</strong> Они редки. Возможны зуд и крапивница, в очень редких случаях — тяжёлая реакция с затруднением дыхания.</p>
 <p><strong>Почки.</strong> Большинство препаратов для МРТ мозга выводится с мочой. Нефротоксичность — способность вещества повреждать почки. При стандартных дозах современных препаратов низкого риска, например гадобутрола, вероятность такого повреждения очень мала.</p>
 <p>При остром повреждении почек или выраженном снижении их функции препарат выводится медленнее. Врач отдельно оценивает риск нефрогенного системного фиброза — редкого заболевания, при котором уплотняются кожа и другие ткани.</p>
 <h2>Почему часть гадолиния остаётся в мозге?</h2>
 <p>После введения препарата небольшие количества гадолиния могут задерживаться в тканях даже при нормальной работе почек. После повторных введений его обнаруживали, в частности, в бледном шаре — одном из базальных ганглиев — и в зубчатом ядре мозжечка.</p>
 <p>В <a href="https://pubmed.ncbi.nlm.nih.gov/28653860/" target="_blank" rel="noopener">исследовании Макдональда и соавторов (Radiology, 2017) ↗</a> учёные посмертно исследовали образцы ткани мозга. У пяти человек, которым при жизни вводили гадодиамид от 4 до 18 раз, в обеих структурах обнаружили гадолиний. В образцах десяти человек, которым такой контраст не вводили, его содержание было ниже предела обнаружения.</p>
 <p>Имеет значение, насколько прочно молекула удерживает ион гадолиния. У линейных препаратов молекула огибает ион, у макроциклических окружает его замкнутым кольцом. Такие кольцевые комплексы обычно устойчивее, и после их применения в тканях остаётся меньше гадолиния.</p>`
}
function pulseRefs(n){
 return resources([0,2])+`
 <p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6707490/">MR Imaging in Neurocritical Care</a> · применение серий в нейровизуализации.</p>
 <p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8627536/">Advances in magnetic resonance imaging of orbital disease</a> · МРТ глазниц.</p>`+
 (n===2?`<p>Головной мозг · N. E. Fullerton и соавт. <a href="https://doi.org/10.3389/fnins.2026.1811488">Frontiers in Neuroscience, рис. 11</a>. Четыре фрагмента, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
 <p>Глазницы · R. D. S. Pitceathly и соавт. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4666274/">European Radiology, рис. 2, панели A и C</a>. Только контрольный участник, <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a>. Панели выделены из общего рисунка, добавлены русские подписи.</p>`:'')
}
function gadoliniumRefs(n){
 const common=`<p><a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/201277s028lbl.pdf">FDA · Инструкция к гадобутролу</a></p>
 <p><a href="https://www.ema.europa.eu/en/medicines/human/referrals/gadolinium-containing-contrast-agents">EMA · Препараты гадолиния и ограничения применения</a></p>`
 if(n===1)return common+`<p>Фотографии на Wikimedia Commons · <a href="https://commons.wikimedia.org/wiki/File:Magnevist_Bottle.JPG">Magnevist Bottle, Zereshk</a>, общественное достояние. <a href="https://commons.wikimedia.org/wiki/File:Omniscan_nima.JPG">Omniscan nima, زرشک</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Оригиналы без изменений.</p>`
 if(n===2)return `<p>M. Absinta и соавт. <a href="https://doi.org/10.7554/eLife.29738">eLife, 2017, рисунок 1</a>. Две верхние панели с МРТ человека до и после введения гадобутрола. <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>. Добавлены русские подписи, переключаемые стрелки и увеличение.</p>`+resources([1])
 return common+`<p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7873723/">ACR и NKF · Гадолиний при заболеваниях почек</a></p>
 <p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10791848/">ESMRMB-GREC · Обзор исследований накопления гадолиния</a></p>
 <p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8869263/">Механизмы задержки гадолиния в тканях</a></p>`
}

// Topic 2.3. Endpoints are percentages of each published panel, independent of screen size.
function artifactPair(panels,arrows,description){
 const marks=arrows.map(([x,y,tx,ty])=>`<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" marker-end="url(#artifactTip)"/>`).join('')
 return `<div class="pairTool artifactTool">
 <div class="contrastPair">${panels.map(([file,label,alt],i)=>`<figure>
 <figcaption>${label}</figcaption>
 <div class="artifactScan"><img src="${introSrc(file+'.png')}" alt="${alt}">
 ${i?`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
 <defs><marker id="artifactTip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" markerUnits="userSpaceOnUse" orient="auto"><path d="M1 1L7 4L1 7" fill="none" stroke="#ffca63" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
 <g fill="none" stroke="#ffca63" stroke-width="1.3" stroke-linecap="round">${marks}</g></svg>`:''}</div></figure>`).join('')}</div>
 <label><input type="checkbox" checked> Показывать стрелки</label></div>
 <p>${description}</p>`
}
function setupArtifactPair(root){
 const tool=root.querySelector('.artifactTool')
 tool.querySelector('input').onchange=e=>tool.classList.toggle('hideMarks',!e.target.checked)
}
function motionArtifacts(text){
 return `<p>${text}</p>
 <p>Рассмотрим три распространённых источника артефактов — движение, неоднородность магнитного поля у границ разных сред и присутствие металла.</p>
 <h2>Что будет, если пошевелиться?</h2>
 <p>Томограф собирает данные для одного изображения постепенно. Если человек повернул или наклонил голову, часть данных описывает мозг в прежнем положении, а часть — уже в новом. Когда компьютер объединяет эти измерения, границы тканей могут размыться, а контуры — повториться.</p>
 ${artifactPair([
 ['still','Без заметного движения','Аксиальный срез. Различимы отдельные извилины и граница коры с белым веществом.'],
 ['moved','При движении головы','Срез того же участника. Контуры коры размыты, через изображение проходят полосы.']
 ],[[5,12,29,30],[87,93,53,78]],'В одной серии участник лежал неподвижно, а в другой по команде кивал головой. Верхняя стрелка показывает, где стало трудно различать извилины. Нижняя указывает на полосы, которые пересекают ткань мозга.')}
 <p>Обратите внимание на тёмные полости в центре — боковые желудочки. Их всё ещё можно узнать, хотя мелкие детали коры уже плохо видны. Именно поэтому даже небольшое движение иногда требует повторной съёмки.</p>`
}
function fieldArtifacts(text){
 return `<p>${text}</p>
 <h2>Почему это происходит рядом с пазухами?</h2>
 <p>Воздух и ткани по-разному влияют на магнитное поле. Рядом с их границей поле немного меняется даже на очень коротком расстоянии. Сигналы от соседних участков начинают частично гасить друг друга. На изображении появляется тёмная область. Ещё одно возможное последствие — компьютер помещает часть сигнала не туда, откуда он пришёл.</p>
 ${artifactPair([
 ['early','Раннее эхо','Сигнал в передних отделах мозга частично сохранён.'],
 ['late','Позднее эхо','На том же уровне над пазухами видна более широкая тёмная область.']
 ],[[12,9,47,30]],'Два изображения одного среза получили в ходе одной съёмки. Эхо — это отклик, который регистрирует томограф. (А не я, персональный помощник Лэйн 😁) Найдите глаза вверху снимка и посмотрите на область между ними и чуть глубже. Стрелка указывает на участок, где потеря сигнала стала заметнее.')}
 <h2>В каких сериях это особенно заметно?</h2>
 <p><strong>DWI и функциональная МРТ.</strong> Для них часто используют быстрый способ сбора данных — эхопланарную съёмку (EPI). Она чувствительна к неоднородности поля. Контуры могут растягиваться, сжиматься или смещаться. На примере выше показана EPI для функциональной МРТ.</p>
 <p><strong>SWI и T2*.</strong> В этих сериях особенно заметна потеря сигнала. Та же чувствительность, которая помогает увидеть мелкие вены, может мешать рассмотреть нижнюю поверхность лобных долей рядом с пазухами.</p>`
}
function metalArtifacts(text){
 return `<p>${text}</p>
 <p><a href="#topic-5-1">Вернуться к теме о безопасности МРТ →</a></p>
 <h2>Как брекеты меняют изображение?</h2>
 <p>Металл может сильно изменить магнитное поле вокруг себя. В результате часть сигнала пропадает, а часть смещается и накладывается на сигнал соседних участков. Зона искажения на снимке может быть гораздо больше самого предмета.</p>
 ${artifactPair([
 ['plain','Без брекетов','Сагиттальный срез головы. Видны губы, язык и нёбо.'],
 ['braces','Со стальными брекетами','У того же участника тёмная область закрывает часть полости рта, контуры языка и нёба искажены.']
 ],[[6,44,21,72],[61,83,41,81]],'Снимки одного добровольца получили при 3 Тл. Проследите контур нёба от передних зубов к глотке. Первая стрелка указывает на выпадение сигнала в передней части рта, вторая — на искажённый контур над языком.')}
 <p>Размер артефакта зависит от материала, формы предмета и настроек съёмки. Даже если с конкретной конструкцией разрешено пройти МРТ, она может ухудшить видимость нужной области.</p>`
}
function artifactRefs(n){
 const refs=[
 ['Á. Nárai и соавт. · MR-ART, Scientific Data, 2022, рис. 1. Аксиальные срезы STAND и HM2, повёрнуты на 90°','10.1038/s41597-022-01694-8'],
 ['D. Kang и соавт. · Sensors, 2023, рис. 2. Первый и третий отклики одной серии','10.3390/s23094329'],
 ['M. Sonesson и соавт. · Imaging Science in Dentistry, 2021, рис. 2. Панели B и A','10.5624/isd.20200199']
 ]
 const [title,doi]=refs[n-1]
 return `<p><a href="https://doi.org/${doi}" target="_blank" rel="noopener">${title} ↗</a></p>
 <p>Фрагменты опубликованного рисунка с русскими подписями и отключаемыми стрелками. Лицензия <a href="https://creativecommons.org/licenses/${n===3?'by-nc/3.0':'by/4.0'}/">${n===3?'CC BY-NC 3.0':'CC BY 4.0'}</a>.</p>`+
 (n===2?`<p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6593278/">Искажения при диффузионной МРТ</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3805391/">Принципы SWI</a></p>`:'')
}

// Topic 3.1. Atlas axes increase toward the patient's left, posterior and superior.
function planeLesson(text,n){
 const hints=[
  'На этом срезе R обозначает правую сторону человека, L — левую. Лобные доли находятся вверху изображения.',
  'Метка A обозначает переднюю часть головы, P — заднюю. Метки R и L на шкале показывают направление прокрутки.',
  'R и L обозначают правую и левую стороны человека. Верх изображения соответствует верхней части головы.'
 ]
 return `<p>${text}</p><div class="planeStack" role="region" aria-label="Просмотр срезов">Загрузка серии Т1…</div><p>${hints[n-1]}</p>`
}
function obliqueLesson(text){
 return `<p>${text}</p>
 <h2>Зачем смотреть с трёх сторон?</h2>
 <p>Представьте, что вы прослеживаете боковой желудочек. На аксиальных срезах видно, насколько далеко он тянется от лба к затылку. На корональных удобно сравнить высоту и ширину правого и левого желудочков. Сагиттальные помогают проследить изгиб полости сбоку.</p>
 <p>Врач может просмотреть один объём данных в трёх плоскостях, если его сняли с достаточной детализацией по всем направлениям. Именно так устроен этот просмотрщик. В других случаях нужные серии снимают отдельно. Выбор плоскостей зависит от задачи исследования.</p>
 <h2>Когда нужен косой срез?</h2>
 <p>Не все структуры мозга идут вдоль стандартных плоскостей. Например, чтобы рассмотреть гиппокамп в поперечнике, плоскость среза наклоняют перпендикулярно его длинной оси.</p>
 <p>Ниже — пример наклона корональной плоскости. Измените угол и проследите, как движется линия на боковом виде. При 0° срез снова станет корональным.</p>
 <div class="planeStack" role="region" aria-label="Наклон плоскости среза">Загрузка серии Т1…</div>
 <p>Угол здесь выбран для демонстрации. При исследовании гиппокампа его подбирают по анатомии конкретного человека.</p>`
}
function planeRefs(n){
 return resources([4])+`<p>A. Babayan и соавт. · MPI-Leipzig Mind-Brain-Body, OpenNeuro ds000221, sub-010001, ses-02, CC0. Серия T1 MP2RAGE с шагом 1 мм. Уменьшен фоновый шум, скорректирована яркость, обрезаны края. В исходных открытых данных часть лица скрыта для обезличивания.</p>`+
 (n===4?`<p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3032195/">Построение срезов из трёхмерного объёма</a></p>
 <p><a href="https://www.ilae.org/files/ilaeGuideline/RecommendationsForUseOf-StructuralMRI-Bernasconi_et_al-2019-Epilepsia.pdf#page=6">Рекомендации ILAE · ориентация срезов для изучения гиппокампа</a></p>`:'')
}
function renderPlane(host,n,data){
 const oblique=n===4
 const [title,min,max,initial,from,to]=[
  ['Аксиальный срез',36,164,100,'Снизу','Вверх'],
  ['Сагиттальный срез',16,158,87,'R · Справа','Слева · L'],
  ['Корональный срез',64,200,114,'Спереди','Назад'],
  ['Косой срез',-35,35,18,'−35°','+35°']
 ][n-1]
 const side=n===2
 const name=oblique?'Угол наклона':'Номер среза'
 host.innerHTML=`
 <div class="planeTop"><strong>Т1 · MP2RAGE</strong><span>${title}</span></div>
 <div class="planeWork">
 <div class="planeImage">
 <span>${side?'A':'R'}</span><canvas width="232" height="232" aria-label="${title} мозга"></canvas><span>${side?'P':'L'}</span></div>
 <div class="planeLocator"><canvas width="232" height="232" aria-label="Положение среза на ${side?'аксиальном':'сагиттальном'} изображении"></canvas>
 <strong>${side?'Вид снизу':'Вид сбоку'}</strong>
 <div>Линия показывает положение среза</div></div></div>
 <div class="planeControls">
 <div class="planeTop"><output></output><button type="button" class="planeReset">↺ Сбросить</button></div>
 <div class="planeTrack"><button type="button" aria-label="${oblique?'Уменьшить угол':'Предыдущий срез'}">−</button>
 <input type="range" min="${oblique?min:1}" max="${oblique?max:max-min+1}" aria-label="${name}">
 <button type="button" aria-label="${oblique?'Увеличить угол':'Следующий срез'}">+</button></div>
 <div class="planeTop"><span>${from}</span><span>${to}</span></div>
 </div>
 <div class="planeHint">${oblique?'Меняйте угол':'Листайте срезы'} ползунком, колёсиком мыши или движением пальца по снимку.</div>`
 const [main,guide]=Array.from(host.querySelectorAll('canvas'),el=>el.getContext('2d'))
 const slider=host.querySelector('input'),out=host.querySelector('output')
 const [back,next]=host.querySelectorAll('.planeTrack button')
 const frame=main.createImageData(232,232)
 const stride=176*220
 function paint(ctx,mode,level){
  const angle=level*Math.PI/180,s=Math.sin(angle),c=Math.cos(angle)
  let k=0
  for(let j=0;j<232;j++){
   const h=116-j
   for(let i=0;i<232;i++){
    const x=mode===2?level:i-29
    const y=mode===1?j-6:mode===2?i-6:mode===3?level:114+h*s
    const z=mode===1?level:mode===4?88+h*c:88+h
    let value=0
    if(x>=0&&x<176&&y>=0&&y<220&&z>=0&&z<176){
     const idx=x+176*Math.floor(y)+stride*Math.floor(z)
     if(mode===4&&y<219&&z<175){
      const a=y%1,b=z%1
      value=(1-b)*((1-a)*data[idx]+a*data[idx+176])+b*((1-a)*data[idx+stride]+a*data[idx+stride+176])
     }else value=data[idx]
    }
    frame.data[k++]=value;frame.data[k++]=value;frame.data[k++]=value;frame.data[k++]=255
   }
  }
  ctx.putImageData(frame,0,0)
 }
 paint(guide,side?1:2,side?100:87)
 const background=guide.getImageData(0,0,232,232)
 function redraw(){
  const value=Number(slider.value),level=oblique?value:min+value-1
  const label=oblique?'Наклон '+level+'°':'Срез '+value+' из '+slider.max
  out.textContent=label
  slider.setAttribute('aria-valuetext',label)
  if(oblique)host.querySelector('.planeTop span').textContent=level?title:'Корональный срез'
  back.disabled=level===min;next.disabled=level===max
  paint(main,n,level)
  guide.putImageData(background,0,0)
  guide.strokeStyle='#89f3dd';guide.lineWidth=2
  guide.beginPath()
  if(n===1){guide.moveTo(6,204-level);guide.lineTo(226,204-level)}
  else if(oblique){
   const dx=Math.sin(level*Math.PI/180)*110,dy=Math.cos(level*Math.PI/180)*110
   guide.moveTo(120+dx,116-dy);guide.lineTo(120-dx,116+dy)
  }else{
   const x=level+(side?29:6)
   guide.moveTo(x,6);guide.lineTo(x,226)
  }
  guide.stroke()
 }
 function set(value){slider.value=value;redraw()}
 function step(d){set(+slider.value+d)}
 const reset=()=>set(oblique?initial:initial-min+1)
 slider.oninput=redraw
 host.querySelector('.planeReset').onclick=reset
 back.onclick=()=>step(-1)
 next.onclick=()=>step(1)
 const canvas=main.canvas
 let delta=0
 canvas.addEventListener('wheel',e=>{
  if(e.ctrlKey||!e.deltaY)return
  const dir=Math.sign(e.deltaY)
  if((dir>0&&next.disabled)||(dir<0&&back.disabled))return
  e.preventDefault()
  delta=(Math.sign(delta)===dir?delta:0)+e.deltaY*(e.deltaMode?20:1)
  if(Math.abs(delta)>=25){step(dir);delta=0}
 },{passive:false})
 canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId)
  const start=+slider.value
  canvas.onpointermove=m=>{
   if(m.pointerId!==e.pointerId)return
   const dy=e.clientY-m.clientY,dx=m.clientX-e.clientX
   set(start+Math.round((Math.abs(dy)>Math.abs(dx)?dy:dx)/5))
  }
 }
 canvas.onlostpointercapture=()=>canvas.onpointermove=null
 reset()
}

// Координаты стрелок заданы в системе соответствующего среза.
const axialT1='Аксиальная плоскость · T1 MP2RAGE'
const mriViews={
 a127:[176,220,axialT1],a97:[176,220,axialT1],
 c131:[176,176,'Корональная плоскость · T1 MP2RAGE'],
 c117:[176,176,'Корональная плоскость · T1 MP2RAGE'],
 s89:[220,176,'Сагиттальная плоскость · T1 MP2RAGE'],
 post:[450,437.5,'Корональная плоскость · T1 MPRAGE после контраста'],
 'seq-t2':[300,372,'Аксиальная плоскость · T2'],
 'pc-plan':[364,337,'Сагиттальная проекция · 3D-фазово-контрастная МР-ангиография'],
 'pc-velocity':[364,337,'Косой аксиальный срез · Фазово-контрастная МРТ (PC Velocity)'],
 tof:[180,202.5,'Аксиальная проекция · Времяпролётная МР-ангиография (TOF) · Проекция максимальной интенсивности (MIP)'],
 veins:[180,202.5,'Аксиальная проекция · SWI · Из серии срезов выбраны самые тёмные точки, чтобы лучше показать вены.'],
 csf:[250,270,'Сагиттальная плоскость · фазово-контрастная cine-МРТ'],
 younger:[176,220,axialT1],older:[176,220,axialT1],
 sulci:[660,248,'Сагиттальная плоскость · T1'],
 ...Object.fromEntries([4,12,72].map(age=>['child'+age,[180,214,'Аксиальная плоскость · T2']]))
}
const hippo=['c131','Гиппокампы в медиальных отделах височных долей',[[37,130,64,104],[140,130,112,104]]]
const amygdala=['c117','Миндалевидные тела кпереди от гиппокампов',[[39,128,65,103],[138,128,111,103]]]
const arteries=['tof','Артерии у основания мозга. Проследите, как от центра расходятся ветви к полушариям.',[[45,55,64,88],[136,55,115,89]]]
const sinus=['post','Верхний сагиттальный синус у места прикрепления серпа к черепу',[[286,27,228,55]]]
const anatomyPages={
 '15-1':{sources:['mpi'],images:[['a127','Кора идёт по краю извилин и продолжается в глубину борозд.',[[12,83,51,107],[161,128,132,137],[30,193,48,167]]]]},
 '15-2':{sources:['mpi'],images:[['a127','Тот же срез. Светлые участки под корой продолжаются внутрь извилин.',[[20,91,61,113],[157,103,112,123]]]]},
 '16-1':{sources:['mpi','deep'],images:[['a97','Таламусы по обе стороны от узкой тёмной щели третьего желудочка',[[47,167,77,139],[129,167,99,139]]]]},
 '16-2':{sources:['mpi','deep'],images:[['a97','Два базальных ядра в одном полушарии. Верхняя стрелка указывает на головку хвостатого ядра, нижняя — на скорлупу.',[[53,80,78,112],[27,141,63,124]]]]},
 '16-3':{sources:['mpi','deep'],images:[['a97','Задние ножки внутренних капсул — светлые полоски по наружному краю таламусов.',[[40,155,68,133],[137,155,107,133]]]]},
 '17-1':{sources:['mpi','hip'],images:[hippo]},
 '17-2':{sources:['mpi','deep'],images:[amygdala]},
 '17-3':{sources:['mpi','hip','network'],before:'Вспомните, как вы впервые вошли в незнакомую аудиторию. Гиппокамп помогает связать событие с местом, а миндалевидное тело участвует в запоминании его эмоциональной значимости. Поясная извилина помогает направлять внимание на важные события. Один из путей, по которому сигналы от гиппокампа идут к другим областям, — свод мозга.',
 images:[['s89','Поясная извилина над светлой дугой мозолистого тела',[[86,22,115,56]]],hippo,amygdala],
 after:'На срезах отмечены отдельные участки лимбической системы. Например, при обследовании по поводу приступов врач сравнивает объём, внутреннее строение и сигнал обоих гиппокампов, затем осматривает соседние области. Это помогает понять, ограничены ли изменения одной структурой. По анатомическому снимку нельзя определить, какие связи были активны в момент воспоминания.'},
 '18-1':{sources:['mpi'],images:[['s89','Сверху вниз — средний мозг, выступающая часть моста и продолговатый мозг.',[[94,86,139,99],[85,122,131,118],[96,160,139,138]]]]},
 '18-2':{sources:['mpi'],images:[['s89','Мозжечок позади моста. Внутри видны светлые ветви белого вещества.',[[199,75,167,113],[192,160,162,136]]]]},
 '19-1':{sources:['mpi'],images:[['a97','Передние рога боковых желудочков, заполненные ликвором',[[63,79,84,117],[115,79,91,117]]]]},
 '19-2':{sources:['mpi'],images:[['c131','Третий желудочек между таламусами',[[58,65,88,82]]],['s89','Четвёртый желудочек между мостом и мозжечком',[[185,80,153,119]]]]},
 '19-3':{sources:['flow'],before:'Ликвородинамика — это движение спинномозговой жидкости. С каждым ударом сердца объём крови в сосудах мозга немного меняется, и ликвор смещается то в сторону позвоночного канала, то обратно.',
 images:[['csf','Запустите видео и следите за полоской позади спинного мозга. Светлый и тёмный сигнал соответствуют противоположным направлениям потока.',[[209,163,168,200]]]],
 after:'При фазово-контрастной МРТ измеряют скорость движения жидкости в разные фазы сердечного цикла. Из измерений собирают короткую кинопетлю (cine). Видимая пульсация показывает движение туда и обратно. По ней одной нельзя судить, сколько жидкости прошло за весь цикл.\nПри гидроцефалии такое исследование помогает проверить, проходит ли ликвор через узкий водопровод мозга. После операции можно проверить поток через созданное хирургом отверстие в дне третьего желудочка.'},
 '20-1':{sources:['dura','layers'],images:[['post','Серп большого мозга. Тонкая светлая линия спускается между полушариями.',[[165,106,228,76]]]]},
 '20-2':{sources:['full','layers'],images:[['seq-t2','Светлый ликвор под паутинной оболочкой заполняет борозды. Сама оболочка перекидывается через них и отдельно здесь не видна.',[[20,77,74,114],[283,73,239,112]]]]},
 '20-3':{sources:['full','layers'],images:[['seq-t2','Стрелки показывают поверхность коры у границы с ликвором. По этому контуру проходит мягкая оболочка, отдельно её здесь не различить.',[[20,127,68,147],[282,156,232,140]]]]},
 '21-1':{sources:['full','angio'],images:[arteries]},
 '21-2':{sources:['full','dura'],images:[['veins','Тёмные ветвящиеся линии на SWI — вены.',[[37,93,76,73],[139,94,101,76]]],sinus]},
 '21-3':{sources:['full','angio','venogram','pc'],before:[
  'Чтобы увидеть артерии и вены, иногда достаточно того, что кровь движется. Как это помогает обойтись без контрастного препарата?',
  'Посмотрите на светлые ветви артерий. Во время съёмки томограф несколько раз подряд посылает радиоимпульсы в один и тот же слой. Сигнал от неподвижных тканей постепенно слабеет. В сосуды постоянно поступает кровь, которая ещё не успела получить столько импульсов. Её сигнал ярче, поэтому сосуды хорошо видны на тёмном фоне. Такой способ съёмки называют времяпролётной ангиографией (TOF, от английского «time of flight»).'
 ],
 images:[arteries],after:[
  'Как на одном изображении поместились сосуды с разных срезов? Представьте, что вы положили срезы друг на друга. В каждой точке будущей картинки компьютер просматривает всю стопку в глубину и выбирает самую яркую точку. Так можно проследить изгиб артерии, даже если она переходит с одного среза на другой. Полученное изображение называют проекцией максимальной интенсивности (MIP).',
  'А как увидеть вены? При исследовании вен — венографии — можно использовать тот же принцип, что и при изучении движения ликвора. Томограф дважды измеряет сигнал, каждый раз немного по-разному изменяя магнитное поле. У движущейся крови возникает сдвиг между двумя сигналами. По нему можно определить скорость и направление кровотока. Такой способ съёмки называют фазово-контрастной МРТ.',
  'Если кровь течёт медленно, участок сосуда может быть плохо виден. Иногда для уточнения картины вводят контрастный препарат.'
 ],flowImages:[
  ['pc-plan','A · Зелёная линия показывает, где измеряли скорость кровотока в голове. Жёлтая линия отмечает другой срез на шее.',[[317,41,270,77]]],
  ['pc-velocity','B · Карта скорости кровотока. Белые стрелки справа указывают на прямой синус (SS) и верхний сагиттальный синус (SSS).',[]]
 ]},
 '22-1':{sources:['child'],images:[['child4','4 месяца',[[25,42,68,67]]],['child12','1 год',[[25,42,57,69]]],['child72','6 лет',[[25,42,67,65]]]],
 after:'Сравните белое вещество рядом с передними рогами боковых желудочков у трёх детей. По мере созревания оно становится темнее на T2. На сигнал влияют и накопление миелина, и изменение содержания воды. Саму оболочку отдельного аксона здесь увидеть нельзя.'},
 '22-2':{sources:['ages'],images:[['younger','20–25 лет',[[48,54,84,98],[142,179,116,156]]],['older','75–80 лет',[[48,54,78,110],[142,179,133,155]]]],
 after:'На втором снимке передние рога боковых желудочков шире, а некоторые борозды глубже раскрыты. Это два участника одной исследовательской выборки. Срезы близки по уровню, но форма мозга у каждого своя. По этой паре нельзя определить скорость изменений или провести границу между нормой и заболеванием.'},
 '22-3':{sources:['variation'],images:[['sulci','Варианты борозд на внутренней поверхности полушария. Красные линии нанесены авторами исследования.',[[76,27,92,60],[291,33,300,85],[530,28,535,76]]]],
 after:'Ближе к мозолистому телу проходит поясная борозда. Над ней может идти ещё одна — парапоясная. В примере A она длинная, в B короче, а в C отсутствует и видна только поясная борозда. Все три варианта встречаются у здоровых людей.'}
}

function anatomyLesson(page,text){
 const paragraphs=value=>value?(Array.isArray(value)?value:value.split('\n')).map(s=>'<p>'+esc(s)+'</p>').join(''):''
 function plate(images){
 const figures=images.map(([name,caption,arrows],i)=>{
  const [w,h,mode]=mriViews[name]
  const file=name==='sulci'?'sulci.jpg':name+'.png'
  const media=name==='csf'?`<video width="500" height="540" aria-label="Пульсация ликвора" controls playsinline loop muted preload="auto" src="${introSrc('csf.mp4')}"></video>`:`<img alt="${esc(caption)}" src="${introSrc(file)}" width="${w}" height="${Math.round(h)}">`
  return `<figure><div class="mrFrame">${media}
   <svg aria-hidden="true" viewBox="0 0 ${w} ${h}">
    <defs><marker id="mrTip${images[0][0]}-${i}" orient="auto" markerWidth="5" markerHeight="5" refX="5" refY="2.5"><path d="M0 0L5 2.5L0 5Z" fill="#ffdb75"/></marker></defs>
    ${arrows.map(([x,y,u,v])=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke-width="${w/110}" stroke="#ffdb75" marker-end="url(#mrTip${images[0][0]}-${i})"/>`).join('')}
   </svg></div>
   <figcaption><strong>${esc(caption)}</strong><span>${mode}</span></figcaption></figure>`
 }).join('')
 return `<section class="mrPlate">
 <label><input type="checkbox" checked>Показать стрелки</label>
 <div class="mrSet" style="--columns:${images.length}">${figures}</div></section>`
 }
 const main=paragraphs(text)+paragraphs(page.before)+plate(page.images)+paragraphs(page.after)
 if(!page.flowImages)return main
 return main+'<h2>Венография · PC Velocity</h2>'+
  paragraphs('По венозным синусам кровь оттекает от мозга к сердцу. Найдите на снимке A светлую дугу вдоль свода черепа — верхний сагиттальный синус. В месте пересечения с зелёной линией его можно увидеть в поперечном сечении на снимке B.')+
  plate(page.flowImages)+
  paragraphs('На карте B оттенок серого показывает скорость и направление движения крови через плоскость среза. В этом исследовании поток к сердцу показан тёмным, а в обратном направлении — светлым. Поэтому внизу видны тёмные точки венозных синусов, а вверху — светлые точки артерий. Белые стрелки и буквы входят в исходный рисунок.')
}
function anatomyRefs(page){
 const sources={
 mpi:['https://openneuro.org/datasets/ds000221','A. Babayan и соавт. · MPI-Leipzig Mind-Brain-Body, sub-010001, ses-02. CC0. Срезы из объёма T1, скорректированы фон, кадрирование и яркость.'],
 ages:['https://openneuro.org/datasets/ds000221','A. Babayan и соавт. · MPI-Leipzig Mind-Brain-Body, sub-010008 (ses-02) и sub-010047 (ses-01). CC0. Возрастные группы из participants.tsv. Скорректированы фон, кадрирование и яркость.'],
 deep:['https://pmc.ncbi.nlm.nih.gov/articles/PMC8741717/','A. Alkemade и соавт. · Границы подкорковых структур на МРТ'],
 hip:['https://pmc.ncbi.nlm.nih.gov/articles/PMC5359145/','S. Dekeyzer и соавт. · Анатомия гиппокампа на МРТ'],
 network:['https://pmc.ncbi.nlm.nih.gov/articles/PMC6520067/','Лимбическая система и изменения медиальных отделов височных долей'],
 flow:['https://doi.org/10.1186/s13244-019-0686-x','S. A. Mohammad и соавт. · Исследование ликвородинамики, дополнительное видео S2'],
 dura:['https://doi.org/10.7554/eLife.29738','M. Absinta и соавт. · eLife, рис. 1. Фрагмент, CC0.'],
 layers:['https://pmc.ncbi.nlm.nih.gov/articles/PMC7121769/','Мозговые оболочки на МРТ'],
 full:['https://doi.org/10.3389/fnins.2026.1811488','N. E. Fullerton и соавт. · Frontiers in Neuroscience, рис. 11'],
 angio:['https://pmc.ncbi.nlm.nih.gov/articles/PMC6708018/','Бесконтрастная МР-ангиография'],
 pc:['https://doi.org/10.3390/biomedicines13051106','Monnier и соавт. · Biomedicines, 2025, рис. 3A и 3B. Сохранены обозначения авторов'],
 venogram:['https://pmc.ncbi.nlm.nih.gov/articles/PMC8415042/','Методы МР-венографии'],
 child:['https://doi.org/10.1007/s00247-021-05109-5','F. Kühne и соавт. · Pediatric Radiology, рис. 5, ряд T2'],
 variation:['https://doi.org/10.1038/srep42033','Wei и соавт. · Scientific Reports, рис. 1, варианты парапоясной борозды']
 }
 return resources([7])+page.sources.map(key=>{
  const [url,title]=sources[key]
  const credit=['pc','flow','full','child','variation'].includes(key)?' · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. '+(key==='variation'?'Добавлены стрелки.':'Изменено кадрирование, добавлены стрелки.'):''
  return `<p><a href="${url}">${title}</a>${credit}</p>`
 }).join('')
}
