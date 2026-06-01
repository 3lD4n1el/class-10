(function(){
  const sf=document.getElementById('starField');
  for(let i=0;i<28;i++){
    const s=document.createElement('div');s.className='star';
    s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;width:${3+Math.random()*5}px;height:${3+Math.random()*5}px;animation-delay:${Math.random()*3}s;animation-duration:${1.5+Math.random()*2}s`;
    sf.appendChild(s);
  }
})();
function spawnConfetti(parent){
  const colors=['#FFD93D','#06C16A','#E91E8C','#38B6FF','#FF6B35','#9B59FF'];
  for(let i=0;i<40;i++){
    const p=document.createElement('div');p.className='confetti-piece';
    p.style.cssText=`left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*colors.length)]};animation-duration:${1.5+Math.random()*2}s;animation-delay:${Math.random()*.8}s;width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;border-radius:${Math.random()>.5?'50%':'3px'}`;
    parent.appendChild(p);
  }
}
let totalScore=0,actsDone=0;
const TOTAL=5;
function addScore(n){totalScore+=n;document.getElementById('scoreEl').textContent=totalScore;updateProg();}
function markDone(){actsDone++;updateProg();if(actsDone>=TOTAL){setTimeout(()=>{const c=document.getElementById('celeb');document.getElementById('finalScore').textContent=totalScore;c.classList.add('show');spawnConfetti(c);c.scrollIntoView({behavior:'smooth',block:'center'});},700);}}
function updateProg(){document.getElementById('progFill').style.width=Math.min(100,Math.round(actsDone/TOTAL*100))+'%';}
function showFB(id,type,msg){const icons={s:'🎉',w:'🤔'};const el=document.getElementById(id);el.className=`fb ${type} show`;el.innerHTML=`<span class="fi">${icons[type]}</span><span>${msg}</span>`;}

/* ── ACT 1: ARTÍCULOS ── */
const a1Data=[
  {id:'r1',text:'jersey',correct:'un'},
  {id:'r2',text:'camiseta',correct:'una'},
  {id:'r3',text:'vaqueros',correct:'unos'},
  {id:'r4',text:'botas',correct:'unas'},
  {id:'r5',text:'anorak',correct:'un'},
  {id:'r6',text:'falda',correct:'una'},
  {id:'r7',text:'pantalones',correct:'unos'},
  {id:'r8',text:'zapatillas de deporte',correct:'unas'},
  {id:'r9',text:'bañador',correct:'un'},
  {id:'r10',text:'bufanda',correct:'una'},
  {id:'r11',text:'guantes',correct:'unos'},
  {id:'r12',text:'gorra',correct:'una'},
];
const zoneIds={un:'drop_un',una:'drop_una',unos:'drop_unos',unas:'drop_unas'};
let a1state={};
function buildA1(){
  a1state={};a1Data.forEach(d=>a1state[d.id]=null);
  document.getElementById('pool1').innerHTML='';
  a1Data.forEach(d=>{
    const el=document.createElement('div');el.className='chip';el.id='ch_'+d.id;el.textContent=d.text;
    el.onclick=()=>openPickerA1(d.id,d.text);
    document.getElementById('pool1').appendChild(el);
  });
  Object.values(zoneIds).forEach(id=>document.getElementById(id).innerHTML='');
  document.getElementById('fb1').className='fb';
  document.getElementById('chk1').disabled=false;
}
function openPickerA1(id,text){
  if(document.getElementById('ch_'+id).classList.contains('placed'))return;
  document.getElementById('zpick')?.remove();
  const p=document.createElement('div');p.id='zpick';
  p.style.cssText='position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:white;border-radius:24px;padding:28px;box-shadow:0 24px 80px rgba(0,0,0,.25);z-index:1000;max-width:460px;width:92%;text-align:center;font-family:Nunito,sans-serif;';
  p.innerHTML=`<div style="font-family:'Baloo 2',cursive;font-size:1.2rem;font-weight:900;margin-bottom:12px;color:#2D0A1A">¿Qué artículo necesita?</div><div style="background:#FFF5FA;border-radius:14px;padding:12px 16px;font-size:1rem;font-weight:700;margin-bottom:20px;color:#2D0A1A">${text}</div><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
    <button onclick="placeA1('${id}','un')" style="flex:1;min-width:80px;padding:11px 10px;border:none;border-radius:12px;background:linear-gradient(135deg,#E91E8C,#B5156D);color:white;font-family:'Baloo 2',cursive;font-weight:800;font-size:.95rem;cursor:pointer;">un</button>
    <button onclick="placeA1('${id}','una')" style="flex:1;min-width:80px;padding:11px 10px;border:none;border-radius:12px;background:linear-gradient(135deg,#FF6B35,#E5561F);color:white;font-family:'Baloo 2',cursive;font-weight:800;font-size:.95rem;cursor:pointer;">una</button>
    <button onclick="placeA1('${id}','unos')" style="flex:1;min-width:80px;padding:11px 10px;border:none;border-radius:12px;background:linear-gradient(135deg,#38B6FF,#1E8FCC);color:white;font-family:'Baloo 2',cursive;font-weight:800;font-size:.95rem;cursor:pointer;">unos</button>
    <button onclick="placeA1('${id}','unas')" style="flex:1;min-width:80px;padding:11px 10px;border:none;border-radius:12px;background:linear-gradient(135deg,#06C16A,#04A358);color:white;font-family:'Baloo 2',cursive;font-weight:800;font-size:.95rem;cursor:pointer;">unas</button>
  </div><button onclick="document.getElementById('zpick').remove()" style="margin-top:14px;background:none;border:none;color:#9CA3AF;font-family:Nunito,sans-serif;font-size:.85rem;cursor:pointer;font-weight:700">✕ Cancelar</button>`;
  document.body.appendChild(p);
}
function placeA1(id,zone){
  document.getElementById('zpick')?.remove();
  const d=a1Data.find(x=>x.id===id);a1state[id]=zone;
  document.getElementById('ch_'+id).classList.add('placed');
  const el=document.createElement('div');el.className='drop-item';el.id='dp_'+id;
  el.innerHTML=`<span>${d.text}</span><button class="rm-btn" onclick="removeA1('${id}')">✕</button>`;
  document.getElementById(zoneIds[zone]).appendChild(el);
}
function removeA1(id){a1state[id]=null;document.getElementById('ch_'+id).classList.remove('placed');document.getElementById('dp_'+id)?.remove();}
function checkA1(){
  const placed=Object.values(a1state).filter(v=>v!==null).length;
  if(placed<a1Data.length){showFB('fb1','w',`Faltan ${a1Data.length-placed} prendas por clasificar.`);return;}
  let ok=0;a1Data.forEach(d=>{if(a1state[d.id]===d.correct)ok++;});
  const pts=ok*2;addScore(pts);markDone();
  showFB('fb1',ok===a1Data.length?'s':'w',`${ok}/${a1Data.length} correctas. +${pts} puntos`);
  document.getElementById('chk1').disabled=true;
}
function resetA1(){buildA1();}
buildA1();

/* ── ACT 2: DEMOSTRATIVOS ── */
const a2Data=[
  {before:'¿Cuánto cuesta',after:'jersey? (estoy tocándolo)',opts:['este','ese','esta','esa'],correct:0,hint:'💡 masculino singular, cerca del hablante → este'},
  {before:'Me gusta',after:'falda. ¿Cuánto cuesta? (está lejos)',opts:['ese','esa','este','esta'],correct:1,hint:'💡 femenino singular, lejos → esa'},
  {before:'¿Tienen',after:'zapatillas en rojo? (las estoy señalando)',opts:['estas','esas','estos','esos'],correct:0,hint:'💡 femenino plural, cerca → estas'},
  {before:'¿Me puede enseñar',after:'bolso? (está en el estante)',opts:['ese','este','esa','esta'],correct:0,hint:'💡 masculino singular, lejos → ese'},
  {before:'¿Qué es',after:'? (objeto desconocido)',opts:['esto','eso','este','ese'],correct:0,hint:'💡 género desconocido, cerca → esto'},
  {before:'¿Cuánto cuestan',after:'pantalones? (están en el mostrador)',opts:['esos','estos','esas','estas'],correct:0,hint:'💡 masculino plural, lejos → esos'},
];
let a2state=new Array(a2Data.length).fill(null),a2done=false;
function buildA2(){
  a2state=new Array(a2Data.length).fill(null);a2done=false;
  const body=document.getElementById('a2body');body.innerHTML='';
  const hint=document.createElement('div');hint.className='hint-box';
  hint.innerHTML=`<span class="hi">💡</span><span><b>este/esta/estos/estas</b> = cerca del hablante &nbsp;·&nbsp; <b>ese/esa/esos/esas</b> = lejos o cerca del oyente &nbsp;·&nbsp; <b>esto/eso</b> = género desconocido</span>`;
  body.appendChild(hint);
  a2Data.forEach((item,i)=>{
    const div=document.createElement('div');div.className='fill-row';
    div.innerHTML=`<p>${item.before} <span class="blank" id="bl2_${i}">_______</span> ${item.after}</p><div class="sub">${item.hint}</div><div class="opts" id="op2_${i}"></div>`;
    body.appendChild(div);
    const op=div.querySelector(`#op2_${i}`);
    item.opts.forEach((txt,oi)=>{
      const btn=document.createElement('button');btn.className='opt';btn.textContent=txt;
      btn.onclick=()=>selA2(i,oi,txt);op.appendChild(btn);
    });
  });
  const row=document.createElement('div');row.className='btn-row';
  row.innerHTML=`<button class="btn-check o" id="chk2" onclick="checkA2()">✅ Revisar</button><button class="btn-reset" onclick="resetA2()">🔄 Reiniciar</button><div class="fb" id="fb2"></div>`;
  body.appendChild(row);
}
function selA2(si,oi,txt){
  if(a2done)return;a2state[si]=oi;
  document.getElementById(`bl2_${si}`).textContent=txt;document.getElementById(`bl2_${si}`).className='blank';
  document.querySelectorAll(`#op2_${si} .opt`).forEach((b,i)=>b.className='opt'+(i===oi?' sel-o':''));
}
function checkA2(){
  if(a2state.some(v=>v===null)){showFB('fb2','w','Faltan oraciones.');return;}
  let ok=0;
  a2Data.forEach((item,i)=>{
    const bl=document.getElementById(`bl2_${i}`);
    if(a2state[i]===item.correct){bl.className='blank correct';ok++;}
    else{bl.className='blank wrong';bl.textContent=item.opts[item.correct]+' ✓';}
    document.querySelectorAll(`#op2_${i} .opt`).forEach(b=>b.disabled=true);
  });
  a2done=true;const pts=ok*3;addScore(pts);markDone();
  document.getElementById('chk2').disabled=true;
  showFB('fb2',ok===a2Data.length?'s':'w',`${ok}/${a2Data.length} correctas. +${pts} puntos`);
}
function resetA2(){buildA2();}
buildA2();

/* ── ACT 3: SER VS ESTAR ── */
const para=[
  {t:'text',c:'Elena y Sofía '},
  {t:'sel',id:'p1',opts:['son','están'],correct:0,tip:'amigas = relación permanente → ser'},
  {t:'text',c:' amigas. Hoy '},
  {t:'sel',id:'p2',opts:['es','está'],correct:1,tip:'hoy = ubicación temporal → estar'},
  {t:'text',c:' sábado y '},
  {t:'sel',id:'p3',opts:['son','están'],correct:1,tip:'ubicación: en el centro → estar'},
  {t:'text',c:' en el centro comercial. Elena '},
  {t:'sel',id:'p4',opts:['es','está'],correct:0,tip:'nacionalidad → ser'},
  {t:'text',c:' peruana y Sofía '},
  {t:'sel',id:'p5',opts:['es','está'],correct:0,tip:'nacionalidad → ser'},
  {t:'text',c:' española. Las dos '},
  {t:'sel',id:'p6',opts:['son','están'],correct:1,tip:'ubicación: en el colegio → estar'},
  {t:'text',c:' en el mismo colegio. Elena '},
  {t:'sel',id:'p7',opts:['es','está'],correct:0,tip:'aspecto físico y carácter → ser'},
  {t:'text',c:' morena, un poco gordita y muy simpática. Sofía '},
  {t:'sel',id:'p8',opts:['es','está'],correct:0,tip:'aspecto físico y carácter → ser'},
  {t:'text',c:' rubia y delgada, un poco tímida y muy tranquila.'},
];
let a3done=false;
function buildA3(){
  a3done=false;document.getElementById('fb3').className='fb';
  const w=document.getElementById('paraBox');w.innerHTML='';
  para.forEach(token=>{
    if(token.t==='text'){w.appendChild(document.createTextNode(token.c));}
    else{
      const sel=document.createElement('select');sel.className='psel';sel.id='ps_'+token.id;
      const def=document.createElement('option');def.value='';def.textContent='—';def.disabled=true;def.selected=true;
      sel.appendChild(def);
      token.opts.forEach((o,i)=>{const op=document.createElement('option');op.value=i;op.textContent=o;sel.appendChild(op);});
      sel.title=token.tip;w.appendChild(sel);
    }
  });
  document.getElementById('chk3').disabled=false;
}
function checkA3(){
  if(a3done)return;
  const sels=para.filter(t=>t.t==='sel');
  if(sels.some(t=>document.getElementById('ps_'+t.id).value===''))
  {showFB('fb3','w','Espacios vacíos.');return;}
  let ok=0;
  sels.forEach(t=>{
    const s=document.getElementById('ps_'+t.id);
    if(parseInt(s.value)===t.correct){s.className='psel correct';ok++;}
    else{s.className='psel wrong';s.value=t.correct;}
    s.disabled=true;
  });
  a3done=true;const pts=ok*2;addScore(pts);markDone();
  document.getElementById('chk3').disabled=true;
  showFB('fb3',ok===sels.length?'s':'w',`${ok}/${sels.length} correctos. +${pts} puntos`);
}
function resetA3(){buildA3();}
buildA3();

/* ── ACT 4: EN LA TIENDA ── */
const a4Data=[
  {before:'¿Cuánto',after:'la camiseta?',opts:['cuesta','cuestan','cuesto'],correct:0,hint:'💡 singular → cuesta'},
  {before:'¿Cuánto',after:'los pantalones?',opts:['cuesta','cuestan','cuesto'],correct:1,hint:'💡 plural → cuestan'},
  {before:'Esta chaqueta cuesta 95 euros. — ¡Uy,',after:'! No me la llevo.',opts:['qué cara','qué caro','qué caros'],correct:0,hint:'💡 chaqueta es femenina → cara'},
  {before:'Este jersey cuesta 8 euros. — ¡Ah,',after:'! Me lo llevo.',opts:['qué barato','qué barata','qué baratos'],correct:0,hint:'💡 jersey es masculino → barato'},
  {before:'¿Tiene',after:'en azul? (señalando una camiseta)',opts:['esta','este','ese'],correct:0,hint:'💡 camiseta = femenino, cerca → esta'},
  {before:'¿Cuánto',after:'esas gafas?',opts:['cuestan','cuesta','cuesto'],correct:0,hint:'💡 gafas = plural → cuestan'},
];
let a4state=[],a4done=false;
function buildA4(){
  a4state=new Array(a4Data.length).fill(null);a4done=false;
  const body=document.getElementById('a4body');body.innerHTML='';
  const hint=document.createElement('div');hint.className='hint-box';
  hint.innerHTML=`<span class="hi">🏪</span><span>¿Cuánto <b>cuesta</b> (singular) o <b>cuestan</b> (plural)? · Exclamativas: ¡Qué <b>caro/cara/caros/caras</b>! · Demostrativos concordados.</span>`;
  body.appendChild(hint);
  a4Data.forEach((item,i)=>{
    const div=document.createElement('div');div.className='fill-row';
    div.innerHTML=`<p>${item.before} <span class="blank" id="bl4_${i}">___________</span> ${item.after}</p><div class="sub">${item.hint}</div><div class="opts" id="op4_${i}"></div>`;
    body.appendChild(div);
    const op=div.querySelector(`#op4_${i}`);
    item.opts.forEach((txt,oi)=>{
      const btn=document.createElement('button');btn.className='opt';btn.textContent=txt;
      btn.onclick=()=>selA4(i,oi,txt);op.appendChild(btn);
    });
  });
  const row=document.createElement('div');row.className='btn-row';
  row.innerHTML=`<button class="btn-check s" id="chk4" onclick="checkA4()">✅ Revisar</button><button class="btn-reset" onclick="resetA4()">🔄 Reiniciar</button><div class="fb" id="fb4"></div>`;
  body.appendChild(row);
}
function selA4(si,oi,txt){
  if(a4done)return;a4state[si]=oi;
  document.getElementById(`bl4_${si}`).textContent=txt;document.getElementById(`bl4_${si}`).className='blank';
  document.querySelectorAll(`#op4_${si} .opt`).forEach((b,i)=>b.className='opt'+(i===oi?' sel-s':''));
}
function checkA4(){
  if(a4state.some(v=>v===null)){showFB('fb4','w','Selecciona opciones.');return;}
  let ok=0;
  a4Data.forEach((item,i)=>{
    const bl=document.getElementById(`bl4_${i}`);
    if(a4state[i]===item.correct){bl.className='blank correct';ok++;}
    else{bl.className='blank wrong';bl.textContent=item.opts[item.correct]+' ✓';}
    document.querySelectorAll(`#op4_${i} .opt`).forEach(b=>b.disabled=true);
  });
  a4done=true;const pts=ok*3;addScore(pts);markDone();
  document.getElementById('chk4').disabled=true;
  showFB('fb4',ok===a4Data.length?'s':'w',`${ok}/${a4Data.length} correctas. +${pts} puntos`);
}
function resetA4(){buildA4();}
buildA4();

/* ── ACT 5: ENCUENTRA EL ERROR ── */
const a5Data=[
  {segs:[{t:'Elena '}                 ,{t:'está',err:true,corr:'→ ES rubia. El aspecto físico permanente usa SER, no estar.'},{t:' rubia y bastante alta.'}]},
  {segs:[{t:'Pamela y Elsa '}        ,{t:'están',err:false},{t:' en la tienda de deportes. ✅ Correcto.'}]},
  {segs:[{t:'Mi cumpleaños es '}     ,{t:'en',err:true,corr:'→ EL 16 de julio. Para decir el día exacto: "el + número + de + mes".'},{t:' 16 de julio.'}]},
  {segs:[{t:'Quiero '}               ,{t:'una',err:true,corr:'→ UNOS vaqueros. "Vaqueros" es masculino plural → unos.'},{t:' vaqueros azules.'}]},
  {segs:[{t:'¿Cuánto '}             ,{t:'cuestan',err:true,corr:'→ CUESTA la camiseta. "Camiseta" es singular → cuesta.'},{t:' la camiseta?'}]},
  {segs:[{t:'Me gustan '}            ,{t:'esas',err:true,corr:'→ ESTAS zapatillas. Las zapatillas están cerca de quien habla → estas.'},{t:' zapatillas. (las estoy tocando)'}]},
];
let a5found=new Array(a5Data.length).fill(false),a5pts=0;
function buildA5(){
  a5found=new Array(a5Data.length).fill(false);a5pts=0;
  const body=document.getElementById('a5body');body.innerHTML='';
  const hint=document.createElement('div');hint.className='hint-box';
  hint.innerHTML=`<span class="hi">🔎</span><span>Hay un error en la mayoría de oraciones. <b>Toca la palabra incorrecta.</b> Una oración puede estar bien.</span>`;
  body.appendChild(hint);
  a5Data.forEach((item,si)=>{
    const div=document.createElement('div');div.className='err-item';
    const p=document.createElement('p');
    item.segs.forEach(seg=>{
      if(seg.err===undefined){p.appendChild(document.createTextNode(seg.t));}
      else if(seg.err){
        const sp=document.createElement('span');sp.className='underlined';sp.textContent=seg.t;
        sp.onclick=()=>{if(!a5found[si]){a5found[si]=true;a5pts++;sp.classList.add('found');sp.textContent+=' ✓';sp.onclick=null;document.getElementById('ex_'+si).classList.add('show');}};
        p.appendChild(sp);
      } else {
        const sp=document.createElement('span');sp.className='underlined';sp.style.cssText='background:#DCFCE7;border-color:var(--green);color:#04A358;cursor:default;';sp.textContent=seg.t;
        p.appendChild(sp);
      }
    });
    div.appendChild(p);
    const ex=document.createElement('div');ex.className='err-explain';ex.id='ex_'+si;
    const errSeg=item.segs.find(s=>s.err);if(errSeg)ex.textContent=errSeg.corr;
    div.appendChild(ex);
    body.appendChild(div);
  });
  const row=document.createElement('div');row.className='btn-row';
  row.innerHTML=`<button class="btn-check r" id="chk5" onclick="checkA5()">✅ Ver resultados</button><button class="btn-reset" onclick="resetA5()">🔄 Reiniciar</button><div class="fb" id="fb5"></div>`;
  body.appendChild(row);
}
function checkA5(){
  a5Data.forEach((_,si)=>{if(!a5found[si])document.getElementById('ex_'+si).classList.add('show');});
  const pts=a5pts*4;addScore(pts);markDone();
  document.getElementById('chk5').disabled=true;
  const errCount=a5Data.filter(d=>d.segs.some(s=>s.err)).length;
  showFB('fb5',a5pts>=3?'s':'w',`Encontraste ${a5pts}/${errCount} errores. +${pts} puntos`);
}
function resetA5(){buildA5();}
buildA5();