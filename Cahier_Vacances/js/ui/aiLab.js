import { quiz, sorting, say, shuffle } from './discoverKit.js';

// Un classifieur par plus proche voisin, entraîné dans la page uniquement.
function train(body){
  let samples=new Map();
  body.innerHTML=`<div class="junior"><p class="disc-question">Peux-tu apprendre à reconnaître deux familles de dragons ?</p>
  <p>Les dragons de brume ont de 1 à 4 taches. Ceux du soleil en ont de 5 à 8. Le petit modèle ne connaît pas cette règle.</p>
  <div class="mission"><strong>1 · Donne-lui des exemples</strong><p>Choisis un nombre de taches puis une famille. Commence par 2 et 7.</p>
  <div class="dragon" aria-hidden="true">🐲 <span></span></div>
  <label>Nombre de taches <output>2</output><input type="range" min="1" max="8" value="2"></label>
  <div class="map-chips"><button type="button">🌫️ Brume</button><button type="button">☀️ Soleil</button></div>
  <p data-examples aria-live="polite"></p></div>
  <div class="mission"><strong>2 · Mets-le à l’épreuve</strong><p>Choisis un dragon qu’il n’a jamais vu. Le modèle copie la famille de l’exemple le plus proche.</p>
  <div class="map-chips" data-test></div><p aria-live="polite" data-result></p></div>
  <p>Et si tu donnais exprès une mauvaise étiquette ? Teste, puis corrige-la en remplaçant cet exemple.</p>
  <button class="btn-secondary" type="button" data-clear>Tout effacer</button></div>`;
  const q=s=>body.querySelector(s),slider=q('input'),out=q('[data-result]'),families=['Brume','Soleil'];
  slider.oninput=()=>{q('output').textContent=slider.value;q('.dragon span').textContent='●'.repeat(Number(slider.value));};
  const draw=()=>{
    const entries=[...samples].sort(([a],[b])=>a-b);
    q('[data-examples]').textContent=entries.map(([x,y])=>x+' → '+families[y]).join(' · ')||'Aucun exemple pour le moment.';
    q('[data-test]').replaceChildren();out.textContent='';
    for(let x=1;x<=8;x++){
      const b=document.createElement('button');b.type='button';b.disabled=samples.has(x);b.textContent=x;
      b.onclick=()=>{
        if(!entries.length)return say(out,'Entraîne d’abord le modèle.');
        const dist=Math.min(...entries.map(([a])=>Math.abs(x-a)));
        const close=entries.filter(([a])=>Math.abs(x-a)===dist);
        const y=close[0][1];
        if(close.some(([,v])=>v!==y))return say(out,'Égalité ! Les voisins '+close[0][0]+' et '+close[1][0]+' ne sont pas d’accord. Ce modèle préfère ne pas choisir.');
        const ok=y===Number(x>=5);
        say(out,'Pour '+x+' taches : '+families[y]+'. Exemple proche : '+close[0][0]+'. '+(ok?'Bonne prédiction !':'Erreur ! La règle donne '+families[1-y]+'. Essaie de meilleurs exemples.'),ok);
      };
      q('[data-test]').append(b);
    }
    if(samples.size===8)say(out,'Tu as montré tous les dragons ! Recommence en gardant quelques dragons pour le test.');
  };
  body.querySelectorAll('.mission:first-of-type button').forEach((b,i)=>b.onclick=()=>{samples.set(Number(slider.value),i);draw();});
  q('[data-clear]').onclick=()=>{samples.clear();draw();};slider.oninput();draw();
}

function bias(body){
  body.innerHTML=`<div class="junior"><p class="disc-question">Le piège des couleurs</p>
    <p>La machine doit reconnaître les formes. Elle essaie d’abord de les deviner avec la couleur. Si cela ne marche pas sur les exemples, elle regarde le contour.</p>
    <div class="mission"><strong>Les exemples</strong><div data-bank class="shapes-ai"></div>
    <div class="map-chips"><button type="button" data-add>Ajouter un rond bleu</button><button type="button" data-reset>Repartir à zéro</button></div></div>
    <p>Test : un carré rouge. Que dira la machine ?</p><div class="shapes-ai"><span style="color:#bb3535">■</span></div>
    <div class="map-chips"><button type="button" data-guess="0">Rond</button><button type="button" data-guess="1">Carré</button></div>
    <p aria-live="polite"></p></div>`;
  let diverse=false;
  const draw=()=>{
    body.querySelector('[data-bank]').innerHTML='<span style="color:#bb3535">● ●</span><span style="color:#185aba">■ ■'+(diverse?' ●':'')+'</span>';
    body.querySelector('[data-add]').disabled=diverse;body.querySelector('[aria-live]').textContent='';
  };
  body.querySelector('[data-add]').onclick=()=>{diverse=true;draw();};
  body.querySelector('[data-reset]').onclick=()=>{diverse=false;draw();};
  body.querySelectorAll('[data-guess]').forEach(b=>b.onclick=()=>{
    const correct=Number(b.dataset.guess)===Number(diverse);
    say(body.querySelector('[aria-live]'),(correct?'Tu as prévu sa réponse ! ':'Regarde bien : ')+(diverse?'elle répond « carré ». Le rond bleu a montré que la couleur ne suffit pas.':'elle répond « rond ». Elle se trompe car elle n’a vu que des ronds rouges ! Ajoute un rond bleu et réessaie.'),correct);
  });draw();
}

function words(body){
  const words=['chante','vole','dort'];
  let bank=[0,0,1];
  body.innerHTML=`<div class="junior"><p class="disc-question">Comment choisir le mot suivant ?</p>
    <p>Ce mini-modèle compte les mots qui suivent « Le merle ». Ajoute des phrases et observe les barres.</p>
    <div class="mission" data-counts></div><div class="map-chips">${words.map(w=>'<button type="button">+ '+w+'</button>').join('')}</div>
    <p>Il tire une phrase au hasard parmi celles qu’il a vues. Le mot le plus fréquent a plus de chances de sortir, sans être certain de gagner.</p>
    <div class="map-chips"><button type="button" data-pick>Compléter la phrase</button><button type="button" data-reset>Réinitialiser</button></div>
    <p aria-live="polite" class="science-result"></p><p>Un grand modèle de langage utilise bien plus de contexte. Une phrase qui sonne juste peut quand même être fausse.</p></div>`;
  const output=body.querySelector('[aria-live]');
  const draw=()=>{
    body.querySelector('[data-counts]').innerHTML=words.map((w,i)=>{
      const n=bank.filter(x=>x===i).length;
      return `<div>Le merle ${w}. <b>${n}/${bank.length}</b><meter min="0" max="${bank.length}" value="${n}" aria-label="${w}"></meter></div>`;
    }).join('');output.textContent='';
  };
  body.querySelectorAll('[data-counts] + div button').forEach((b,i)=>b.onclick=()=>{bank.push(i);draw();});
  body.querySelector('[data-pick]').onclick=()=>{output.textContent='Le merle '+words[bank[Math.floor(Math.random()*bank.length)]]+'.';};
  body.querySelector('[data-reset]').onclick=()=>{bank=[0,0,1];draw();};draw();
}

const checks=[
  ['Un assistant dit : « 8 × 7 = 54 ». Que fais-tu ?','Je recalcule : 56',['Je recopie 54','Je le crois s’il est poli'],'Une réponse bien écrite peut être fausse.'],
  ['Que garder pour tester un modèle ?','Des exemples nouveaux',['Uniquement ses exemples connus','Son logo'],'On veut savoir s’il réussit aussi sur du nouveau.'],
  ['Une IA réclame ta photo et ton adresse.','Je refuse et j’en parle à un adulte',['Je donne les deux','Je donne la photo d’un ami'],'Protège aussi la vie privée des autres.'],
  ['L’IA invente un livre. Comment vérifier son existence ?','Consulter un catalogue de bibliothèque',['Lui demander de promettre','Compter les mots du titre'],'Cherche une source indépendante.'],
  ['Pourquoi varier les exemples ?','Pour éviter les fausses pistes',['Pour décorer l’écran','Pour rendre les mots plus longs'],'Un modèle peut retenir la couleur au lieu de la forme.'],
  ['Le mot le plus fréquent est-il forcément vrai ?','Non',['Oui, toujours','Oui, si la phrase est longue'],'Prédire un mot ne prouve rien.']
];
export const aiLab={title:'Mon labo d’intelligence artificielle',icon:'🧠',tabs:[
  {label:'💡 Découvrir',render:b=>{b.innerHTML=`<div class="junior"><p class="disc-question">Comment une machine apprend-elle ?</p>
    <p>L’intelligence artificielle (IA) regroupe des techniques qui permettent à des machines de reconnaître, de prévoir ou de créer. Dans ce labo, tout se passe sur ton appareil.</p>
    <div class="mission"><strong>🐲 1 · Entraîner</strong><p>Tu montres des exemples à la machine. « Soleil » est une étiquette : le nom que tu donnes à un dragon.</p></div>
    <div class="mission"><strong>🔎 2 · Tester</strong><p>Tu lui montres un nouveau dragon. Sa réponse s’appelle une prédiction. Compare-la à la règle.</p></div>
    <div class="mission"><strong>🧩 3 · Corriger</strong><p>Des exemples trop semblables peuvent créer un biais : une erreur qui se répète. Change les exemples et teste à nouveau.</p></div>
    <p>Choisis « Dragons » pour commencer. Ne partage jamais de secret ni de photo personnelle avec un assistant.</p></div>`;}},
  {label:'🐲 Dragons',render:train},{label:'🔍 Les biais',render:bias},{label:'💬 Mot suivant',render:words},
  {label:'🔐 Mes données',render:b=>sorting(b,{prompt:'Pour inventer une histoire avec un assistant, que peux-tu utiliser ?',bins:['Idée inventée','À garder privé'],items:shuffle([['Un château volant',0],['Mon adresse',1],['Un dragon vert',0],['Une photo de ma classe',1],['Le mot de passe de papa',1],['Une forêt de bonbons',0],['Mon numéro de téléphone',1],['Une licorne pirate',0]])})},
  {label:'❓ Quiz',render:b=>quiz(b,checks)}
]};
