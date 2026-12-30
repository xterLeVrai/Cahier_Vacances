// Simulations schématiques : une variable à la fois, sans son imposé ni minuteur.
const fr = n => Number(n.toFixed(2)).toLocaleString('fr-FR');
const dot = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const line = (x,y,X,Y,c='#195378',w=3) => `<path d="M${x} ${y} L${X} ${Y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const ball = (x,y,r=12) => dot(x,y,r,'#b94421')+dot(x,y-2,r-1,'#ff853f')+dot(x-r/3,y-r/2,r/4,'#fff1bf');
const labs = [
  {
    name:'Le pendule', icon:'🕰️', ask:'Comment ralentir le balancier sans le retenir ?',
    inputs:[['Longueur du fil',10,100,10,30,'cm']],
    draw:([l],t)=>{
      const period=2*Math.PI*Math.sqrt(l/981), a=.22*Math.cos(2*Math.PI*t/period);
      const x=160+l*Math.sin(a),y=20+l*Math.cos(a);
      return [line(104,14,216,14,'#244970',9)+line(160,19,x,y)+dot(160,18,5,'#137976')+ball(x,y),
        'Un aller-retour en '+fr(period)+' s'];
    },
    goal:'Compare 20 cm et 80 cm. Pour doubler la durée, par combien faut-il multiplier la longueur ?',
    why:'Par quatre ! Pour de petits mouvements, un fil quatre fois plus long donne un aller-retour deux fois plus lent. Ici, on néglige les frottements.'
  },
  {
    name:'Le miroir',icon:'🪞',ask:'Où repart le rayon de lumière ?',
    inputs:[['Angle d’arrivée',0,70,5,40,'°']],
    draw:([deg])=>{
      const a=deg*Math.PI/180,x=118*Math.sin(a),y=118*Math.cos(a);
      return ['<rect x="15" y="128" width="290" height="10" rx="4" fill="#438bab"/><path d="M160 4V128" stroke="#264661" stroke-dasharray="4 4"/>'+
        line(160-x,128-y,160,128,'#cc461b',4)+line(160,128,160+x,128-y,'#00736b',3)+
        dot(160-x,128-y,7,'#f67525')+`<path d="M-6 9L0 -4L6 9Z" fill="#00736b" transform="translate(${160+x} ${128-y}) rotate(${deg})"/>`,
        'Arrivée : '+deg+'° · Retour : '+deg+'°'];
    },
    goal:'Mets le rayon orange à 30°. Quel angle fait le rayon vert avec les pointillés ?',
    why:'30° aussi ! Les angles se mesurent à partir de la ligne en pointillés, perpendiculaire au miroir. À 0°, les deux rayons se superposent.'
  },
  {
    name:'Les sons',icon:'🎵',ask:'À quoi ressemble un son plus aigu ?',
    inputs:[['Fréquence',100,600,50,200,'Hz'],['Amplitude',1,5,1,3,'']],
    draw:([f,a])=>{
      const pts=Array.from({length:301},(_,i)=>[10+i,75-a*11*Math.sin(2*Math.PI*i*f/30000)].join(',')).join(' ');
      return [line(10,75,310,75,'#91b8cf',2)+`<polyline points="${pts}" stroke="#6941b3" stroke-width="4" fill="none"/>`,fr(f/100)+' oscillation(s) en 0,01 s'];
    },
    goal:'Passe de 200 à 400 Hz, puis augmente seulement l’amplitude. Les vagues se resserrent-elles dans les deux cas ?',
    why:'Non. La fréquence indique le nombre de vibrations par seconde : plus elle augmente, plus le son est aigu. À fréquence égale, une plus grande amplitude correspond ici à un son plus fort. Ce dessin est silencieux.'
  },
  {
    name:'Le ressort',icon:'🌀',ask:'Comment étirer davantage un ressort ?',
    inputs:[['Force exercée',0,6,1,2,'N'],['Raideur',1,4,1,2,'N/cm']],
    draw:([f,k])=>{
      const y=56+f/k*10;
      const pts=Array.from({length:15},(_,i)=>[160+(i===0||i===14?0:i%2?15:-15),14+i*(y-14)/14].join(',')).join(' ');
      return [line(112,12,208,12,'#244970',8)+`<polyline points="${pts}" stroke="#156a89" stroke-width="${2+k}" fill="none" stroke-linejoin="round"/>`+
        line(195,56,195,y,'#ec6336',4)+line(187,56,203,56)+line(187,y,203,y)+ball(160,y+12,11),
        'Allongement : '+fr(f/k)+' cm'];
    },
    goal:'Garde une force de 4 N. Essaie une raideur de 1 puis de 2 N/cm. Que devient l’allongement ?',
    why:'Il passe de 4 à 2 cm. Un ressort deux fois plus raide s’allonge deux fois moins pour la même force. Le newton (N) est une unité de force.'
  },
  {
    name:'La chute',icon:'🌙',ask:'Une balle tombe-t-elle aussi vite sur la Lune que sur Terre ?',
    inputs:[['Temps écoulé',0,16,1,5,'dixièmes de seconde']],
    draw:([n])=>{
      const fall=g=>Math.min(2,g*(n/10)**2/2);
      return [line(16,134,304,134,'#116a62',6)+[9.81,1.62].map((g,i)=>{
        const x=80+160*i,y=31+45*fall(g);
        return `<text x="${x}" y="16" font-size="15" text-anchor="middle" fill="#173655">${i?'Lune':'Terre'}</text>`+line(x,31,x,y,'#87b7ca',2)+ball(x,y);
      }).join(''),'Distance parcourue : '+fr(fall(9.81))+' m et '+fr(fall(1.62))+' m'];
    },
    goal:'Lâche les balles de 2 m de haut en avançant le temps. À 7 dixièmes de seconde, laquelle a touché le sol ?',
    why:'Celle de la Terre. La Lune attire moins fortement la balle. Dans cette simulation, il n’y a ni résistance de l’air ni rebond.'
  },
  {
    name:'Les couleurs',icon:'🌈',ask:'Peux-tu fabriquer du jaune avec de la lumière ?',
    inputs:['Rouge','Vert','Bleu'].map((s,i)=>[s,0,100,10,i?0:100,'%']),
    draw:values=>{
      const c=values.map(v=>Math.round(v*255/100));
      return ['<rect width="320" height="150" rx="16" fill="#101832"/>'+c.map((v,i)=>line(35,32+i*43,194,75,['red','lime','blue'][i],1+v/12).replace('<path ',`<path opacity="${v/255}" `)+dot(32,32+i*43,11,['red','lime','blue'][i])).join('')+dot(210,75,55,'#8993a9')+dot(210,75,52,'rgb('+c.join(',')+')'),
        ['Noir','Bleu','Vert','Cyan','Rouge','Magenta','Jaune','Blanc'][values.some(v=>v!==0&&v!==100)?-1:values.reduce((a,v)=>a*2+v/100,0)] || 'Mélange de lumières'];
    },
    goal:'Allume le rouge et le vert à 100 %, sans bleu. Puis ajoute le bleu à 100 %.',
    why:'Rouge et vert donnent du jaune. Avec le bleu en plus, on obtient du blanc. C’est le mélange des lumières d’un écran, pas celui de la peinture.'
  }
];

function experiment(body,lab) {
  const motion=lab===labs[0];
  body.innerHTML=`<div class="junior"><p class="disc-question">${lab.ask}</p>
    <svg class="science-view" viewBox="0 0 320 150" role="img" aria-label="${lab.name}"></svg>
    <p class="science-result" aria-live="polite"></p>
    ${lab.inputs.map(([label,min,max,step,v,u])=>`<label>${label} <output></output><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${label}" /></label>`).join('')}
    <div class="map-chips">${motion?'<button type="button" data-run>Faire osciller</button>':''}<button type="button" data-reset>Recommencer</button></div>
    <div class="mission"><strong>À toi de jouer</strong><p>${lab.goal}</p>
    <details><summary>Voir l’explication</summary><p>${lab.why}</p></details></div></div>`;
  const sliders=[...body.querySelectorAll('input')], svg=body.querySelector('svg'), run=body.querySelector('[data-run]');
  let frame=0, time=0, values;
  const update=()=>{
    values=sliders.map((s,i)=>{
      const u=lab.inputs[i][5];
      s.previousElementSibling.textContent=s.value+' '+u;
      s.setAttribute('aria-valuetext',s.value+' '+u);
      return Number(s.value);
    });
    const [scene,result]=lab.draw(values,time);
    svg.innerHTML=scene;
    body.querySelector('.science-result').textContent=result;
  };
  const pause=()=>{cancelAnimationFrame(frame);frame=0;if(run)run.textContent='Faire osciller';};
  if(run) run.onclick=()=>{
    if(frame)return pause();
    const start=performance.now()-time*1000;
    run.textContent='Pause';
    const tick=now=>{
      if(!body.isConnected)return;
      time=(now-start)/1000;
      svg.innerHTML=lab.draw(values,time)[0];
      frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
  };
  sliders.forEach(s=>s.oninput=update);
  body.querySelector('[data-reset]').onclick=()=>{
    pause();time=0;sliders.forEach(s=>s.value=s.defaultValue);
    body.querySelector('details').open=false;update();
  };
  update();
}
export const physicsTabs=labs.map(lab=>({label:lab.icon+' '+lab.name,render:b=>experiment(b,lab)}));
export const physicsQuestions=[
 ['Qu’est-ce qui ralentit le balancier ?','Un fil plus long',['Un fil plus court','Une autre couleur'],'Essaie le pendule.'],
 ['Un rayon arrive à 40° par rapport à la perpendiculaire au miroir. À quel angle repart-il ?','40°',['20°','80°'],'Les deux angles sont égaux.'],
 ['Quel son est le plus aigu ?','600 Hz',['100 Hz','300 Hz'],'Sa fréquence est la plus grande.'],
 ['À force égale, quel ressort s’allonge le moins ?','Le plus raide',['Le moins raide','Le plus brillant'],'Il résiste davantage à l’étirement.'],
 ['Où une balle lâchée de 2 m tombe-t-elle le plus lentement, sans air ?','Sur la Lune',['Sur Terre','À égalité'],'La gravité est plus faible sur la Lune.'],
 ['Que donnent deux lumières rouge et verte de même intensité sur notre écran ?','Du jaune',['Du bleu','Du noir'],'On additionne des lumières.']
];
