// Seul le lien canonique public est partagé, jamais l'URL de la session.
const url = document.querySelector('link[rel="canonical"]').href;
const encode = encodeURIComponent;
const dir = './assets/partage/';
const defaults = { objet: 'Cap sur la Rentrée !', message: 'Découvre ce cahier de vacances gratuit du CE1 à la 6e !' };
async function messages() {
  const result = {...defaults};
  try {
    const response = await fetch('./messages-partage.txt', { cache:'no-store', signal: AbortSignal.timeout(3500) });
    if (response.ok) for (const line of (await response.text()).split(/\r?\n/)) {
      const match = line.match(/^\s*(objet|message|mail|sms|x|story)\s*=\s*(.+)$/);
      if (match && match[2].trim()) result[match[1]] = match[2].trim();
    }
  } catch { /* Le lien reste disponible même sans le fichier de messages. */ }
  return result;
}

export function openShare() {
  if (document.querySelector('.share-box')) return;
  const box = document.createElement('dialog');
  box.className = 'share-box';
  box.setAttribute('aria-labelledby','share-title');
  box.innerHTML = `
    <header><img src="./assets/icons/icon-192.png" alt="" width="46" height="46">
    <h2 id="share-title">Partager le cahier</h2>
    <button class="sh-close" aria-label="Fermer" autofocus>×</button></header>
    <p class="sh-intro">Pour les adultes · Aucun profil ni résultat n’est partagé.</p>
    <div class="sh-main">
      <div class="sh-grid"></div>
      <div class="sh-bottom">
        <a href="${dir}qr.png" download="QR-Cap-sur-la-Rentree.png" class="sh-qr"><img src="${dir}qr.png" alt="Télécharger le QR code du cahier"></a>
        <div><strong>Scannez le QR code</strong><p>Ouvrez le cahier sur un autre appareil.</p>
        <button class="sh-copy"><img src="${dir}link-45deg.svg" alt=""> Copier le lien</button></div>
      </div>
    </div>
    <div class="sh-detail" hidden>
      <button class="sh-back">← Tous les partages</button>
      <div class="sh-story">
        <a download="Cap-sur-la-Rentree.png" href="${dir}story.png"><img src="${dir}story.png" alt="Affiche verticale du cahier avec QR code"></a>
        <div><h3></h3><p></p>
        <a class="sh-download" download="Cap-sur-la-Rentree.png" href="${dir}story.png">Télécharger l’affiche</a>
        <button class="sh-file" hidden>Partager l’affiche</button>
        <button class="sh-caption">Copier la légende</button>
        <button class="sh-link">Copier le lien</button></div>
      </div>
    </div>
    <div class="sh-status" role="status"></div>
    <textarea hidden readonly aria-label="Texte à copier manuellement"></textarea>`;
  const q = s => box.querySelector(s);
  document.body.append(box);
  box.onclose = () => box.remove();
  q('.sh-close').onclick = () => box.close();
  box.onclick = e => {
    if (e.target !== box) return;
    const r = box.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) box.close();
  };
  box.showModal();
  let msg = defaults;
  let previous;
  const text = key => (msg[key] || msg.message) + '\n' + url;
  const status = q('.sh-status');
  const field = q('textarea');
  function notify(value) {
    field.hidden = true;
    status.textContent = value;
  }
  async function copy(value, success) {
    try {
      await navigator.clipboard.writeText(value);
      notify('✓ ' + success);
      if (!document.documentElement.classList.contains('calm') && !matchMedia('(prefers-reduced-motion: reduce)').matches)
        status.animate?.([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:240});
    } catch {
      notify('Sélectionnez et copiez ce texte :');
      field.hidden = false;
      field.value = value;
      field.focus();
      field.select();
    }
  }
  q('.sh-copy').onclick = q('.sh-link').onclick = () => copy(url,'Lien copié !');
  q('.sh-caption').onclick = () => copy(text('story'),'Légende et lien copiés !');
  async function native(messenger = false, file = null) {
    if (navigator.share) {
      try {
        await navigator.share(file ? {files:[file]} : {title:msg.objet, text:msg.message, url});
        return;
      } catch (err) { if (err.name === 'AbortError') return; }
    }
    if (file) return notify('Téléchargez l’affiche puis ajoutez-la dans votre application.');
    await copy(text('message'), messenger ? 'Message copié. Collez-le dans Messenger.' : 'Message copié. Collez-le dans votre application.');
  }
  function story(name, trigger) {
    previous = trigger;
    notify('');
    q('.sh-main').hidden = true;
    q('.sh-detail').hidden = false;
    q('h3').textContent = name;
    q('.sh-story p').textContent = name === 'Instagram'
      ? 'Ajoutez l’affiche à votre story, puis collez le lien dans le sticker « Lien ».'
      : 'Ajoutez l’affiche à une publication photo dans TikTok et collez la légende.';
    box.scrollTop = 0;
    q('.sh-back').focus();
    if (navigator.canShare && navigator.share) fetch(dir + 'story.png').then(async r => {
      if (!r.ok) return;
      const file = new File([await r.blob()], 'Cap-sur-la-Rentree.png', {type:'image/png'});
      if (navigator.canShare({files:[file]})) {
        q('.sh-file').hidden = false;
        q('.sh-file').onclick = () => native(false,file);
      }
    }).catch(() => {});
  }
  q('.sh-back').onclick = () => {
    notify('');
    q('.sh-main').hidden = false;
    q('.sh-detail').hidden = true;
    previous.focus();
  };
  const u = encode(url);
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function fill() {
    const options = [
      ['Facebook','facebook','#1766d9','https://www.facebook.com/sharer/sharer.php?u='+u],
      ['WhatsApp','whatsapp','#087c54','https://wa.me/?text='+encode(text('message'))],
      ['Messenger','messenger','#6849df',() => native(true)],
      ['X','twitter-x','#18181b','https://twitter.com/intent/tweet?url='+u+'&text='+encode(msg.x || msg.message)],
      ['Instagram','instagram','#bd2464',story],
      ['TikTok','tiktok','#111827',story],
      ['LinkedIn','linkedin','#0966aa','https://www.linkedin.com/sharing/share-offsite/?url='+u],
      ['Telegram','telegram','#007ab3','https://t.me/share/url?url='+u+'&text='+encode(msg.message)],
      ['E-mail','envelope','#995314','mailto:?subject='+encode(msg.objet)+'&body='+encode(text('mail'))],
      ['SMS','chat-dots','#197345','sms:'+(ios?'&':'?')+'body='+encode(text('sms'))],
      ['Plus d’options','share','#137575',() => native()]
    ];
    const grid = q('.sh-grid');
    for (const [label,icon,color,action] of options) {
      const link = typeof action === 'string';
      const item = document.createElement(link ? 'a' : 'button');
      item.innerHTML = '<i aria-hidden="true"></i><span></span>';
      item.querySelector('span').textContent = label;
      const mark = item.firstChild.style;
      mark.backgroundColor = color;
      mark.mask = mark.webkitMask = 'url("'+dir+icon+'.svg") center / contain no-repeat';
      if (link) {
        item.href = action;
        if (action.startsWith('https:')) { item.target = '_blank'; item.rel = 'noopener noreferrer'; }
      } else item.onclick = () => action(label,item);
      if (icon === 'messenger') item.title = navigator.share ? 'Choisissez Messenger dans le menu de votre appareil' : 'Copier le message à coller dans Messenger';
      if (icon === 'share' && !navigator.share) item.lastChild.textContent = 'Copier le message';
      grid.append(item);
    }
  }
  notify('Préparation des messages…');
  messages().then(result => {
    if (!box.isConnected) return;
    msg = result;
    if (status.textContent === 'Préparation des messages…') notify('');
    fill();
  });
}
