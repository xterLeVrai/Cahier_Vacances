import { say, reward, shuffle } from './discoverKit.js';

const names=['Segment','Droite','Demi-droite','Parallèles','Angle droit'];
const symbols=['[AB]','(AB)','[AB)'];
const tips=[
  'Le segment [AB] s’arrête en A et en B. Tu peux commencer par l’un ou l’autre.',
  'La droite (AB) passe par A et B. Elle continue sans fin des deux côtés.',
  'La demi-droite [AB) part de A, passe par B et continue après B. L’ordre compte !',
  'Deux droites parallèles distinctes gardent le même écart. Elles ne se rencontrent jamais.',
  'Un angle droit mesure 90°. Imagine le coin d’une feuille, même si la feuille est tournée.'
];
const sub=([x,y],[a,b])=>[x-a,y-b];
const cross=([x,y],[a,b])=>x*b-y*a;
const dot=([x,y],[a,b])=>x*a+y*b;
const pt=([x,y])=>[24+50*x,24+50*y];
function trace(a,b,type,color) {
  const [x,y]=pt(a),[u,v]=sub(pt(b),[x,y]);
  const from=type===1?-9:0,to=type===0?1:9;
  return `<line x1="${x+u*from}" y1="${y+v*from}" x2="${x+u*to}" y2="${y+v*to}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`;
}
const rounds=[
  [[1,1],[3,1],[1,3]],[[2,3],[2,1],[4,2]],[[1,3],[3,1],[2,3]],
  [[3,3],[1,1],[1,3]],[[1,1],[3,2],[2,3]],[[3,1],[2,3],[1,2]]
];
function construct(body,kind,level) {
  let n=0, score=0;
  const list=shuffle(rounds.slice(0,[3,4,6][level]));
  function next(){
    if(n===list.length){
      body.innerHTML=`<p class="disc-score">⭐ ${score} sur ${n} du premier coup</p><button type="button" class="btn-primary">Rejouer</button>`;
      body.querySelector('button').onclick=()=>construct(body,kind,level);return;
    }
    const [a,b,c]=list[n], vector=sub(b,a);
    let chosen=[],tool=-1,won=false,first=true;
    const ask=kind<3?'Choisis un outil et touche les deux points pour tracer '+symbols[kind]+'.':
      kind===3?'Par C, trace une parallèle à (AB). Touche un autre point du quadrillage.':
      'Touche un point pour former un angle droit en A avec le rayon bleu.';
    body.innerHTML=`<div class="junior"><p class="disc-step">Défi ${n+1} sur ${list.length}</p><p class="disc-question">${ask}</p>
      ${kind<3?'<div class="map-chips">'+names.slice(0,3).map((s,i)=>`<button type="button" data-tool="${i}" aria-pressed="false">${s}</button>`).join('')+'</div>':''}
      <div class="plot"><svg viewBox="0 0 248 248" aria-hidden="true"></svg></div>
      <p aria-live="polite" class="disc-feedback"></p>
      <div class="map-chips"><button type="button" data-undo>Effacer</button><button type="button" data-next hidden>Suivant →</button></div>
      <details ${level===0?'open':''}><summary>Un indice</summary><p>${tips[kind]}</p></details></div>`;
    const plot=body.querySelector('.plot'),svg=plot.querySelector('svg'),msg=body.querySelector('.disc-feedback');
    const buttons=body.querySelectorAll('[data-tool]');
    const undo=body.querySelector('[data-undo]'),go=body.querySelector('[data-next]');
    const base=kind===3?c:a;
    const draw=()=>{
      let ink=kind===3?trace(a,b,1,'#1656ae'):kind===4?trace(a,b,2,'#1656ae'):'';
      if(chosen.length===2)ink+=trace(...chosen,kind===3?1:kind===4?2:tool,won?'#007450':'#cb541a');
      if(won&&kind===4){
        const unit=([x,y])=>[x*14/Math.hypot(x,y),y*14/Math.hypot(x,y)];
        const [x,y]=pt(a),[i,j]=unit(vector),[k,l]=unit(sub(chosen[1],a));
        ink+=`<path d="M${x+i} ${y+j}l${k} ${l}l${-i} ${-j}" stroke="#007450" stroke-width="2" fill="none"/>`;
      }
      svg.innerHTML=ink;
      plot.querySelectorAll('button').forEach((el,i)=>{
        el.setAttribute('aria-pressed',String(chosen.some(([x,y])=>i===x+5*y)));
        el.disabled=won;
      });
    };
    const select=p=>{
      if(won)return;
      if(kind<3&&tool<0)return say(msg,'Choisis d’abord un outil.');
      if(chosen.length===2)chosen=[];
      if(kind>=3)chosen=[base];
      if(chosen[0]&&dot(sub(p,chosen[0]),sub(p,chosen[0]))===0)return say(msg,'Choisis un autre point.');
      chosen.push(p);draw();
      if(chosen.length===1)return say(msg,'Touche maintenant le deuxième point.');
      const [s,t]=chosen,d=sub(t,s),eq=(p,q)=>p[0]===q[0]&&p[1]===q[1];
      won=kind===3?cross(d,vector)===0:kind===4?dot(d,vector)===0:
        tool===kind&&(kind===0?(eq(s,a)&&eq(t,b))||(eq(s,b)&&eq(t,a)):
          kind===1?cross(d,vector)===0&&cross(sub(s,a),vector)===0:eq(s,a)&&cross(d,vector)===0&&dot(d,vector)>0);
      if(!won){first=false;return say(msg,(kind<3&&tool!==kind?'Vérifie ton outil. ':'Essaie encore. ')+tips[kind],false);}
      if(first)score++;
      draw();buttons.forEach(el=>el.disabled=true);undo.hidden=true;go.hidden=false;
      say(msg,'Bravo ! '+tips[kind],true);reward(go);
    };
    for(let i=0;i<25;i++){
      const p=[i%5,Math.floor(i/5)],el=document.createElement('button');
      const tag=[a,b,...(kind===3?[c]:[])].findIndex(q=>q[0]===p[0]&&q[1]===p[1]);
      el.type='button';el.textContent=tag<0?'':'ABC'[tag];
      el.setAttribute('aria-label',(el.textContent||'Point')+', colonne '+(p[0]+1)+', ligne '+(p[1]+1));
      const [x,y]=pt(p);el.style.left=x/248*100+'%';el.style.top=y/248*100+'%';
      el.onclick=()=>select(p);plot.append(el);
    }
    buttons.forEach((el,i)=>el.onclick=()=>{
      tool=i;chosen=[];buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===el)));draw();say(msg,'Choisis ton premier point.');
    });
    undo.onclick=()=>{chosen=[];draw();say(msg,'À toi de tracer.');};
    go.onclick=()=>{n++;next();};
    draw();
  }
  next();
}
export const constructionTabs=level=>names.map((s,i)=>({label:['📍','↔️','➡️','🛤️','📐'][i]+' '+s, render:b=>construct(b,i,level())}));
