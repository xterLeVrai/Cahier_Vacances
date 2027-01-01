/** Aide affichée au moment du téléchargement de l'APK (le lien lance lui-même le téléchargement). */
export function openApkHelp() {
  if (document.querySelector('.apk-box')) return;
  const box = document.createElement('dialog');
  box.className = 'share-box apk-box';
  box.setAttribute('aria-labelledby', 'apk-title');
  box.innerHTML = `
    <header><img src="./assets/icons/icon-192.png" alt="" width="46" height="46">
    <h2 id="apk-title">Installer l’application Android</h2>
    <button class="sh-close" aria-label="Fermer" autofocus>×</button></header>
    <p class="sh-intro">Le téléchargement démarre. L’application n’est pas encore sur le Play Store : Android demande donc d’autoriser l’installation de ce fichier (APK). À faire par un adulte.</p>
    <ol>
      <li>Ouvrez le fichier <strong>CapSurLaRentree.apk</strong> (notification ou dossier <strong>Téléchargements</strong>).</li>
      <li>Si Android bloque l’installation, touchez <strong>Paramètres</strong> puis activez <strong>Autoriser cette source</strong> (les mots peuvent varier selon le téléphone).</li>
      <li>Revenez en arrière et touchez <strong>Installer</strong>. Un avertissement de Play Protect peut s’afficher.</li>
      <li>Une fois l’installation terminée, vous pouvez désactiver l’autorisation.</li>
    </ol>
    <p>Pour téléphones et tablettes Android 7 ou plus récents, pas pour iPhone ou iPad.</p>
    <p><strong>Quand l’application sera sur le Play Store :</strong> enregistrez une copie de la progression (« 💾 Enregistrer une copie »), désinstallez cette version, puis installez celle du Play Store.</p>
    <p><a class="apk-again" href="./telechargement/CapSurLaRentree.apk" download="CapSurLaRentree.apk">Relancer le téléchargement</a></p>`;
  document.body.append(box);
  box.onclose = () => box.remove();
  box.querySelector('.sh-close').onclick = () => box.close();
  box.showModal();
}
