const introSrc=file=>typeof asset==='undefined'?'intro/'+file:asset['intro/'+file]
const introPlanes=[
 ['Аксиальная','axial.png','Горизонтальный срез. Разделяет верхнюю и нижнюю части мозга.',2,'#caa7ff'],
 ['Сагиттальная','sagittal.png','Вид сбоку. Плоскость проходит между левой и правой частями мозга.',0,'#83decd'],
 ['Корональная','coronal.png','Вид спереди. Эту плоскость также называют фронтальной. Она разделяет переднюю и заднюю части мозга.',1,'#ffb888']
]
function renderIntro(t,n){
 const root=$('#reader')
 root.innerHTML=`
 <div class="crumb"><a href="#contents">Оглавление</a> › <a href="#chapter-1">${t.chapter}</a></div>
 <div class="eyebrow">Тема 1.1</div><h1>${t.title}</h1>
 <nav class="introTabs" aria-label="Вопросы темы">${[1,2,3].map(i=>`<a href="#topic-1-${i}" ${n===i?'aria-current="page"':''}><b>0${i}</b>${t.parts[i*2-2]}</a>`).join('')}</nav>
 ${[signalLesson,seriesLesson,contrastLesson][n-1](t.parts[2*n-1])}
 <details class="introRefs"><summary>Источники и изображения</summary>
 ${resources(n===1?[0,1]:[1,4])}
 ${n>1?'<p>МРТ · A. Babayan и соавторы, MPI-Leipzig Mind-Brain-Body, CC0. Серия T1, sub-010001, ses-02. Уменьшен фоновый шум, настроена яркость, обрезаны края.</p>':''}
 ${n===3?`<p>Рентген · Ptrump16, <a href="https://commons.wikimedia.org/wiki/File:Paranasal_sinuses_radiograph_lateral.jpg">Paranasal sinuses radiograph lateral</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
 <p>КТ · Aaron G. Filler, <a href="https://commons.wikimedia.org/wiki/File:Brain_CT_scan.jpg">Brain CT scan</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</p>`:''}</details>
 <div class="pager"><a href="${n===1?'#contents':'#topic-1-'+(n-1)}">${n===1?'Оглавление':'← Назад'}</a><a href="${n===3?'#topic-2':'#topic-1-'+(n+1)}">${n===3?'Устройство томографа':t.parts[n*2]} →</a></div>`
 if(n===2) startSlices(root.querySelector('.mpr'))
 root.querySelectorAll('.scanStrip button').forEach(button=>button.onclick=()=>{
  const img=button.querySelector('img')
  modal(img.alt,`<img style="width:100%;max-height:70vh;object-fit:contain;background:black" src="${img.src}" alt="${img.alt}">`)
 })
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
 <div class="mpr"><div role="status">Загружаем объём T1…</div></div>
 <p>Нажмите на интересующую точку среза. Линии покажут её на двух других видах. Перетащите объёмную модель или измените углы ползунками, чтобы получить косые срезы. Все три плоскости остаются взаимно перпендикулярными.</p>
 <p>Симулятор строит срезы из одного МР-исследования. Смещения указаны относительно начальной точки. Чёрные участки за границами объёма означают, что там нет данных.</p>`
}
function contrastLesson(text){
 return `<p>${text}</p><h2>Одна область тела, три метода</h2>
 <p>Это разные исследования. Сначала — боковая проекция головы, далее — два поперечных среза на разных уровнях. Нажмите на снимок, чтобы увеличить его.</p>
 ${strip([
 ['Рентген','xray.jpg','Проследите светлый контур черепа. Кости с обеих сторон головы накладываются друг на друга.'],
 ['КТ','ct.jpg','По краю среза видна яркая костная дуга. Внутри неё можно различить ткань мозга и более тёмные желудочки.'],
 ['МРТ · T1','axial.png','Сравните серую полоску коры с более светлым белым веществом под ней. Ликвор в желудочках выглядит тёмным.']
 ])}
 <h2>Почему изображения различаются?</h2>
 <p><strong>Рентгенография</strong> показывает, насколько ткани ослабили рентгеновские лучи на всём пути от источника до детектора. Хорошо видны кости и заполненные воздухом пазухи. Серое и белое вещество мозга на такой проекции различить практически невозможно.</p>
 <p><strong>Компьютерная томография (КТ)</strong> тоже использует рентгеновское излучение. Аппарат собирает проекции под разными углами и рассчитывает, как каждый участок ткани ослабляет лучи. За короткое время можно получить послойное изображение, рассмотреть кости черепа и увидеть свежее кровоизлияние.</p>
 <p><strong>МРТ</strong> обходится без ионизирующего излучения. Она позволяет проследить границу коры и белого вещества, рассмотреть мозолистое тело, извилины и борозды, очертания ствола мозга и мозжечка. Исследование обычно занимает больше времени, чем КТ.</p>
 <h2>Что ещё можно узнать с помощью МРТ?</h2>
 <p>На снимке T1 удобно изучать анатомию. На T2 ликвор обычно светлый, поэтому полости с жидкостью выделяются иначе. Диффузионная МРТ чувствительна к движению молекул воды. А функциональная МРТ косвенно отражает активность групп нейронов через изменения насыщения крови кислородом. На обычном анатомическом срезе нельзя увидеть отдельные нейроны или их импульсы.</p>`
}

// The atlas packs 176 axial slices in 16 rows of 11 tiles, 1 mm per voxel.
async function startSlices(host){
 const atlas=new Image()
 atlas.src=introSrc('t1.png')
 const size=232, mid=size/2, stride=176*220
 const data=new Uint8Array(stride*176)
 try{
  await atlas.decode()
  if(!host.isConnected)return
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
 }catch{
  host.innerHTML='Не удалось загрузить серию. <button>Повторить</button>'
  host.querySelector('button').onclick=()=>startSlices(host)
  return
 }
 const axes=[[0,1],[1,2],[0,2]], colors=introPlanes.map(p=>p[4])
 const range=(label,max,color)=>`<label style="--ink:${color}">${label}<output></output><input type="range" min="-${max}" max="${max}" value="0" aria-label="${label}"></label>`
 host.innerHTML=`<div class="mprTop"><strong>T1 · 1 мм</strong><button>↺ Сбросить</button></div>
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
