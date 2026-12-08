/* La Compagnie de l'Aube : création de personnage d'une héroïne en réserve (Théo, 08/12/2026).
 * Chargé seulement quand la clé ouverte est celle d'une héroïne en réserve (avocat, 08/12 : 0 Ko pour les héros en jeu).
 * Variables d'état (creaEtape, creaBrouillon, creaEnvoi, creaLettre) : déclarées dans index.html. */
(function () { const st = document.createElement('style'); st.id = 'creaCss'; st.textContent = `
  .crea { text-align: left; max-width: 460px; margin: 0 auto; } .crea h1, .crea .ra-bienvenue, .crea > p, .crea .crea-portrait, .crea .ra-liste, .crea .crea-titre, .crea .crea-pas { text-align: center; }
  .crea .crea-go { display: block; margin: 16px auto 0; padding: 12px 22px; min-height: 44px; }
  .crea-pas { display: flex; justify-content: center; gap: 6px; margin: 4px 0 10px; } .crea-pas i { width: 22px; height: 5px; border-radius: 3px; background: color-mix(in srgb, var(--gold) 22%, transparent); } .crea-pas i.fait { background: color-mix(in srgb, var(--gold) 60%, transparent); } .crea-pas i.ici { background: var(--gold); }
  .crea-titre { font-size: 20px; margin: 4px 0 8px; color: var(--gold); }
  .crea-classes { display: grid; gap: 8px; } .crea-classe { display: grid; grid-template-columns: 40px 1fr; grid-template-rows: auto auto; column-gap: 10px; text-align: left; padding: 10px 12px; min-height: 56px; border-radius: 14px; border: 1px solid color-mix(in srgb, var(--cc) 45%, transparent); background: color-mix(in srgb, var(--cc) 10%, transparent); color: inherit; font: inherit; }
  .crea-classe .cc-ic { grid-row: 1 / 3; font-size: 26px; align-self: center; text-align: center; } .crea-classe b { font-size: 16px; } .crea-classe small { color: var(--muted); font-size: 13px; line-height: 1.3; }
  .crea-classe.on { border: 2px solid var(--cc); background: color-mix(in srgb, var(--cc) 24%, transparent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--cc) 20%, transparent); }
  .crea-champ { display: block; margin: 10px 0; font-weight: 600; } .crea-champ small { font-weight: 400; color: var(--muted); }
  .crea input:not([type=checkbox]), .crea select, .crea textarea { width: 100%; box-sizing: border-box; margin-top: 6px; padding: 11px 12px; min-height: 44px; border-radius: 12px; border: 1px solid color-mix(in srgb, var(--gold) 35%, transparent); background: var(--panel); color: inherit; font: 500 16px var(--f-texte, inherit); }
  .crea-portrait { display: flex; justify-content: center; margin: 6px 0 4px; } .crea-respire { transform-origin: 50% 100%; animation: creaRespire 3.2s ease-in-out infinite; }
  @keyframes creaRespire { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-1px) scale(1.015); } }
  .crea-nu { margin: 10px 0; } .crea-nu > span { display: block; font-weight: 600; margin-bottom: 6px; } .crea-nu > div { display: flex; flex-wrap: wrap; gap: 8px; }
  .crea-teinte { width: 40px; height: 40px; border-radius: 50%; border: 2px solid rgba(255,255,255,.25); padding: 0; } .crea-teinte.on { border: 3px solid var(--gold); box-shadow: 0 0 0 2px rgba(0,0,0,.5) inset; }
  .crea-carac, .crea-annexes { display: flex; flex-wrap: wrap; gap: 8px; } .crea-chip { min-height: 44px; padding: 8px 12px; border-radius: 14px; border: 1px solid color-mix(in srgb, var(--gold) 35%, transparent); background: transparent; color: inherit; font: inherit; font-size: 14px; text-align: left; }
  .crea-carac .crea-chip { display: grid; flex: 1 1 140px; } .crea-chip small { color: var(--muted); font-size: 12px; } .crea-chip.on { border: 2px solid var(--gold); background: color-mix(in srgb, var(--gold) 18%, transparent); }
  .crea-quete { border: 1px solid color-mix(in srgb, var(--gold) 22%, transparent); border-radius: 14px; padding: 8px 10px 10px; margin: 8px 0; background: var(--panel); } .crea-q1 { display: grid; grid-template-columns: 1fr auto; gap: 6px; align-items: end; } .crea-q2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 6px; } .crea-q2 label { font-size: 12px; color: var(--muted); } .crea .crea-q2 select { margin-top: 3px; padding: 10px 4px 10px 8px; font-size: 15px; }
  .crea-x { min-width: 44px; min-height: 44px; border-radius: 12px; border: 1px solid rgba(255,255,255,.15); background: transparent; color: var(--muted); font-size: 16px; }
  .crea-plus { display: block; margin: 8px auto; min-height: 44px; } .crea-ajout { display: grid; grid-template-columns: 1fr auto; gap: 8px; align-items: end; margin-top: 10px; } .crea-ajout .btn { min-height: 44px; }
  .crea-coche { display: flex; gap: 10px; align-items: center; min-height: 44px; margin: 8px 0; } .crea-coche input { width: 22px; height: 22px; }
  .crea-recap { border: 1px solid color-mix(in srgb, var(--gold) 25%, transparent); border-radius: 14px; padding: 10px 12px; background: var(--panel); text-align: left; } .crea-recap li small { white-space: nowrap; } .crea-recap p { margin: 6px 0; } .crea-recap ul { margin: 4px 0 6px 18px; padding: 0; } .crea-recap small { color: var(--muted); }
  .crea-msg { color: #ff9b8a; min-height: 1em; text-align: center; } .crea-nav { display: flex; justify-content: space-between; gap: 10px; margin: 14px 0 8px; } .crea-nav .btn { min-height: 44px; padding: 10px 16px; white-space: nowrap; } .crea-nav .crea-ret { flex: none; }
  .crea .muted b { display: inline; font-size: inherit; color: var(--gold); } .crea-chip b { color: var(--text, #f0e6d6); } .crea-chip.on b { color: var(--gold); } .crea input, .crea select, .crea textarea { color-scheme: dark; } .crea .crea-teinte { border-radius: 50%; border-color: rgba(255,255,255,.35); } .crea .crea-teinte.on { border-color: var(--gold); }
  .choix.crea:has(.crea-pas) { justify-content: flex-start; padding-top: 24px; } .crea .crea-pas { margin-top: 0; }
    .crea-lettre { position: relative; margin: 34px 4px 6px; padding: 30px 20px 18px; border-radius: 6px; color: #3b2a1a; text-align: left; font-family: var(--f-texte, Georgia, serif); font-size: 15px; line-height: 1.5;
    background: radial-gradient(120% 80% at 50% 0%, #f7ecd0, #ead8ae 70%, #dcc391); box-shadow: 0 10px 30px rgba(0,0,0,.45), inset 0 0 26px rgba(120,80,30,.35); }
  .crea .crea-lettre p { color: #3b2a1a; text-align: left; font-size: 15px; margin: 0 0 10px; } .crea .crea-lettre .cl-titre { font-family: var(--f-titre); color: #7a4a12; font-size: 21px; text-align: center; margin-bottom: 14px; }
  .crea .crea-lettre .cl-sign { text-align: right; margin: 14px 0 0; color: #5a3a1a; }
  .cl-sceau { position: absolute; top: -26px; left: 50%; width: 52px; height: 52px; margin-left: -26px; border-radius: 50%; display: grid; place-items: center; font-size: 24px; color: #ffd98a;
    background: radial-gradient(circle at 35% 30%, #c0392b, #7d1d14 70%); box-shadow: 0 3px 8px rgba(0,0,0,.5), inset 0 0 0 3px rgba(0,0,0,.18); animation: clSceau .7s ease-out both; }
  @keyframes clSceau { from { transform: scale(1.6) rotate(-20deg); opacity: 0; } to { transform: none; opacity: 1; } }
  .crea-lettre { animation: clDeplie .6s ease-out both; } @keyframes clDeplie { from { transform: scaleY(.6); opacity: 0; } to { transform: none; opacity: 1; } }
  .crea-croquis { font-size: 13px; text-align: center; margin: 2px 0 6px; } .crea textarea { resize: vertical; line-height: 1.4; }
  body.calme .crea-lettre, body.calme .cl-sceau { animation: none !important; } @media (prefers-reduced-motion: reduce) { .crea-lettre, .cl-sceau { animation: none !important; } }
  body.calme .crea-respire { animation: none !important; } @media (prefers-reduced-motion: reduce) { .crea-respire { animation: none !important; } }
  .crea .crea-recap b { font-family: inherit; }
`; document.head.appendChild(st); })();
/* ===== Création de personnage d'une héroïne en réserve (Théo, 08/12/2026) =====
 * 8 étapes ; chaque « Suivant » enregistre le brouillon au moteur (Propriétés du script, aucun calcul du jeu). */
const CREA_CLASSES = [
  ['Guérisseuse', '🌿', 'Prendre soin de soi et des autres : sommeil, cuisine, bien-être.', '#5fae7a'],
  ['Rôdeuse', '🏹', 'Sport, nature, sortir dehors, tenir le rythme.', '#7a9a4a'],
  ['Barde', '🪕', 'Créativité, musique, liens avec les gens.', '#b86fc4'],
  ['Paladine', '🛡️', 'Discipline, volonté, tenir ses engagements.', '#d2a040'],
  ['Druidesse', '🍃', 'Maison, plantes, calme, rythme des saisons.', '#4f9a8f']];
const CREA_PEAU = ['#f6d7c3', '#eac0a0', '#d9a47c', '#c68642', '#8d5524', '#5c3a21'];
const CREA_CHEVEUX = ['#1c1410', '#3b2416', '#6b3f1f', '#a5652e', '#d9b26b', '#e8d9b0', '#b0302a', '#7a7f88'];
const CREA_YEUX = ['#3a2416', '#6b4423', '#3a6b35', '#2f5d8a', '#6e8fa8', '#7a7f88'];
const CREA_CARACS = [['Force', '💪', 'muscles, efforts physiques'], ['Endurance', '❤️', 'cardio, sommeil, santé'], ['Agilité', '🏃', 'mouvement, souplesse'],
  ['Intelligence', '🧠', 'apprendre, étudier'], ['Sagesse', '📖', 'calme, recul, lecture'], ['Volonté', '🔥', 'discipline, résister'], ['Charisme', '✨', 'les autres, oser']];
const CREA_RYTHMES = [['tous', 'Chaque jour'], ['6', '6× / sem.'], ['5', '5× / sem.'], ['4', '4× / sem.'], ['3', '3× / sem.'], ['2', '2× / sem.'], ['1', '1× / sem.']];
const CREA_NIVEAUX = ['Facile', 'Moyen', 'Dur', 'Très dur'];
const CREA_ANNEXES = ['🍲 Cuisiner un vrai repas maison', '📖 Lire 15 minutes', '🚶 Marcher 10 000 pas', '🧘 10 min de méditation ou d\'étirements', '📵 Une soirée sans écran',
  '📞 Appeler un proche', '☕ Voir un ou une ami·e', '🧹 Ranger ou nettoyer une pièce', '🎨 Une activité créative', '🌳 Sortir dans la nature', '💤 Se coucher avant 23 h',
  '💌 Faire une surprise à quelqu\'un', '🧾 Régler une tâche administrative repoussée'];
const CREA_TITRES = ['', 'Ta classe', 'Ton nom', 'Ton apparence', 'Tes caractéristiques', 'Tes quêtes du jour', 'Tes quêtes annexes', 'Tes grands objectifs', 'Ton personnage'];
function creaDe(s) {
  if (!creaBrouillon) {
    let local = null; try { local = JSON.parse(localStorage.getItem('creaReserve') || 'null'); } catch (e) {}
    if (local && local.pour && local.pour !== s.heros) local = null; // brouillon d'une autre clé sur ce téléphone : ignoré
    const m = s.creation || null;
    creaBrouillon = Object.assign({ classe: '', nomHeros: '', devise: '', look: { peau: '', cheveux: '', yeux: '', style: '' }, favs: [], quetes: [], annexes: [], epiques: [], rappel: false, email: '', naissance: '', etape: 0 },
      (local && local.nonEnvoye) ? local : m || local || {}); // ergonome 08/12 : ce qui a été tapé depuis le dernier envoi n'est jamais écrasé
    creaBrouillon.look = Object.assign({ peau: '', cheveux: '', yeux: '', style: '' }, creaBrouillon.look || {});
    if (!creaBrouillon.quetes.length) creaBrouillon.quetes = [{ nom: '', rythme: 'tous', niveau: 'Moyen' }];
  }
  return creaBrouillon;
}
function creaGarder(envoye) { try { localStorage.setItem('creaReserve', JSON.stringify(Object.assign({}, creaBrouillon, { majLocale: new Date().toISOString(), nonEnvoye: !envoye, pour: (state && state.heros) || '' }))); } catch (e) {} }
/* Petit buste qui prend les couleurs choisies (peau, cheveux, yeux) et la couleur de la classe ; il respire (coupé en mode calme) */
function creaBuste(C, taille) {
  const L = C.look || {}, cl = (CREA_CLASSES.find(x => x[0] === C.classe) || [])[3] || '#8a7a66', long = /long|tress|natte|boucl/i.test(L.style || '');
  const peau = L.peau || '#d9a47c', ch = L.cheveux || '#3b2416', y = L.yeux || '#3a2416';
  const tr = 'stroke="#2b1a12" stroke-width="1.2" stroke-linejoin="round"';
  return `<svg class="crea-buste" width="${taille}" height="${taille}" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="creaMed"><circle cx="50" cy="50" r="48"/></clipPath></defs>
    <circle cx="50" cy="50" r="48" fill="${cl}" opacity=".22"/><g clip-path="url(#creaMed)"><g class="crea-respire">
    ${long ? `<path d="M30 40 Q26 70 34 84 L66 84 Q74 70 70 40 Z" fill="${ch}" ${tr}/>` : ''}
    <path d="M18 100 Q20 74 50 70 Q80 74 82 100 Z" fill="${cl}" ${tr}/><path d="M50 70 Q80 74 82 100 L60 100 Q62 80 50 70Z" fill="rgba(0,0,0,.18)"/><path d="M42 70 L50 80 L58 70" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/>
    <rect x="44" y="58" width="12" height="14" rx="5" fill="${peau}"/><ellipse cx="50" cy="44" rx="17" ry="19" fill="${peau}" ${tr}/>
    <path d="M50 25 A17 19 0 0 1 50 63 Q60 44 50 25Z" fill="rgba(60,25,10,.16)"/><path d="M44 62 Q50 66 56 62 L56 66 Q50 69 44 66Z" fill="rgba(60,25,10,.25)"/>
    <path d="M32 44 Q30 22 50 22 Q70 22 68 44 Q62 32 50 31 Q38 32 32 44 Z" fill="${ch}" ${tr}/><path d="M38 30 Q44 25 52 25" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="43.5" cy="46" r="2.4" fill="${y}"/><circle cx="56.5" cy="46" r="2.4" fill="${y}"/><circle cx="44.3" cy="45.2" r=".8" fill="#fff"/><circle cx="57.3" cy="45.2" r=".8" fill="#fff"/>
    <path d="M45 54 Q50 57 55 54" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.6" stroke-linecap="round"/></g></g>
    <circle cx="50" cy="50" r="48" fill="none" stroke="#d8a83a" stroke-width="1.5"/></svg>`;
}
function creaLettreVue() { if (creaLettre === null) { try { creaLettre = localStorage.getItem('creaLettre') === '1'; } catch (e) { creaLettre = false; } } return creaLettre; }
/* Lettre d'invitation (Théo, 08/12) : un parchemin scellé, signé du nom de héros du 1er héros, avant la création */
function creaLettreHtml(s) {
  return `<div class="crea-lettre" role="article" aria-label="Lettre d'invitation">
    <div class="cl-sceau" aria-hidden="true">☀</div>
    <p class="cl-titre">La Compagnie t'appelle…</p>
    <p>${esc(s.heros || 'Voyageuse')},</p>
    <p>Au bord du chemin, un feu brûle encore. Autour de lui, des héros qui, chaque jour, transforment leurs bonnes habitudes en quêtes, et leurs quêtes en victoires partagées.</p>
    <p>Une place t'y est gardée. Choisis ta classe, forge ton nom, prête serment : la route est plus belle à plusieurs.</p>
    <p class="cl-sign">${s.hote ? esc(s.hote) + ',<br>' : ''}<i>au nom de la Compagnie de l'Aube</i></p>
  </div>
  <button class="btn or crea-go" id="creaAccepte">J'accepte l'invitation ⚔️</button>`;
}
function creaAccueil(s, C) {
  const pret = C.etat === 'pret';
  if (!pret && !(C.etape > 0) && !creaLettreVue()) return creaLettreHtml(s);
  return `<h1><span class="ra-soleil">☀</span> La Compagnie de l'Aube</h1>
    ${pret || C.classe ? `<div class="crea-portrait">${creaBuste(C, 96)}</div>` : SIL_RESERVE.replace('class="rc-sil"', 'class="rc-sil ra-buste"')}
    <p class="ra-bienvenue">Bienvenue, <span class="ra-nom">${esc(s.heros || 'héros')}</span> !</p>
    <p>Ici, tes bonnes habitudes deviennent des quêtes, à vivre en équipe.</p>
    ${pret ? `<p><b>Ton personnage est prêt ✅</b> ${esc(C.nomHeros || '')}${C.classe ? ', ' + esc(C.classe.toLowerCase()) : ''}. La Compagnie te prépare ta place : on te préviendra le jour de ton arrivée.</p>
      <button class="btn or crea-go" data-crea-aller="8">Revoir ou modifier mon personnage</button>`
    : `<p>Ta place est gardée dans la Compagnie. Crée ton personnage : il te faut environ 5 minutes, et tu peux t'arrêter quand tu veux.</p>
      <div class="ra-liste"><span>🛡️ ta classe</span><span>🎨 ton apparence</span><span>⭐ tes caractéristiques</span><span>⚔️ tes quêtes</span><span>📜 ton serment</span></div>
      <button class="btn or crea-go" data-crea-aller="${Math.max(1, Math.min(8, C.etape || 1))}">${C.etape > 1 ? 'Reprendre ma création ›' : 'Créer mon personnage ›'}</button>`}
    <p style="margin-top:10px"><a href="#" class="ra-cle" id="creaRelire">Relire la lettre</a> · <a href="#" class="ra-cle" id="raCle">Changer de clé</a></p>`;
}
function creaPage(n, C) {
  const pas = `<div class="crea-pas" aria-label="Étape ${n} sur 8">${[1, 2, 3, 4, 5, 6, 7, 8].map(k => `<i class="${k < n ? 'fait' : k === n ? 'ici' : ''}"></i>`).join('')}</div>`;
  const nav = `<div class="crea-nav"><button class="btn crea-ret" data-crea-aller="${n - 1}">‹ Retour</button>
    ${n < 8 ? `<button class="btn or" data-crea-aller="${n + 1}">Suivant ›</button>` : `<button class="btn or" data-crea-fin="1">${C.etat === 'pret' ? 'Enregistrer ✓' : 'Envoyer ⚔️'}</button>`}</div>`;
  let corps = '';
  if (n === 1) corps = `<p class="muted">Celle qui te ressemble le plus. Ta classe donne ta tenue et tes pouvoirs.</p><div class="crea-classes">${CREA_CLASSES.map(c =>
    `<button class="crea-classe ${C.classe === c[0] ? 'on' : ''}" data-crea-classe="${c[0]}" style="--cc:${c[3]}"><span class="cc-ic">${c[1]}</span><b>${c[0]}</b><small>${c[2]}</small></button>`).join('')}</div>`;
  if (n === 2) corps = `<label class="crea-champ">Nom de ton héroïne<input data-crea-champ="nomHeros" maxlength="40" autocapitalize="words" enterkeyhint="next" value="${esc(C.nomHeros || '')}" placeholder="ex. Lyra des Brumes"></label>
    <label class="crea-champ">Ta devise <small>(facultatif)</small><input data-crea-champ="devise" maxlength="80" value="${esc(C.devise || '')}" placeholder="ex. Un pas après l'autre."></label>`;
  if (n === 3) {
    const nuancier = (cle, liste, titre) => `<div class="crea-nu"><span>${titre}</span><div>${liste.map(c => `<button class="crea-teinte ${C.look[cle] === c ? 'on' : ''}" data-crea-look="${cle}" data-v="${c}" style="background:${c}" aria-label="${titre} ${c}"></button>`).join('')}</div></div>`;
    corps = `<div class="crea-portrait">${creaBuste(C, 110)}</div><p class="muted crea-croquis">✏️ Ce portrait n'est qu'un premier croquis : ton personnage sera dessiné ensuite, avec sa tenue de classe, et amélioré selon tes envies.</p>${nuancier('peau', CREA_PEAU, 'Peau')}${nuancier('cheveux', CREA_CHEVEUX, 'Cheveux')}${nuancier('yeux', CREA_YEUX, 'Yeux')}
      <label class="crea-champ">Comment tu l'imagines ? <small>(coiffure, tenue, arme, couleur préférée, un animal…)</small><textarea data-crea-look-txt="style" maxlength="200" rows="3">${esc(C.look.style || '')}</textarea></label>`;
  }
  if (n === 4) corps = `<p class="muted">Choisis les <b>2</b> que tu veux faire progresser (${C.favs.length}/2).</p><div class="crea-carac">${CREA_CARACS.map(c =>
    `<button class="crea-chip ${C.favs.includes(c[0]) ? 'on' : ''}" data-crea-fav="${c[0]}"><span>${c[1]} <b>${c[0]}</b></span><small>${c[2]}</small></button>`).join('')}</div>`;
  if (n === 5) corps = `<p class="muted">Les habitudes à tenir régulièrement (3, c'est l'idéal ; 5 au plus). Dis à quel rythme, et si c'est facile ou dur pour toi.</p>
    ${C.quetes.map((q, i) => `<div class="crea-quete"><div class="crea-q1"><input data-crea-q="${i}" data-k="nom" maxlength="60" value="${esc(q.nom)}" placeholder="ex. Lire 20 minutes" enterkeyhint="done">
      ${C.quetes.length > 1 ? `<button class="crea-x" data-crea-qx="${i}" aria-label="Retirer cette quête">✕</button>` : ''}</div>
      <div class="crea-q2"><label>Rythme<select data-crea-q="${i}" data-k="rythme">${CREA_RYTHMES.map(r => `<option value="${r[0]}" ${q.rythme === r[0] ? 'selected' : ''}>${r[1]}</option>`).join('')}</select></label>
      <label>Difficulté<select data-crea-q="${i}" data-k="niveau">${CREA_NIVEAUX.map(v => `<option ${q.niveau === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label></div></div>`).join('')}
    ${C.quetes.length < 5 ? '<button class="btn crea-plus" data-crea-qplus="1">+ Ajouter une quête</button>' : ''}`;
  if (n === 6) corps = `<p class="muted">Des actions bonus, à faire quand tu veux (l'idéal : 5 ou 6 par semaine). Choisis celles qui te tentent (4 à 8, c'est l'idéal ; <b>${C.annexes.length}</b> choisie${C.annexes.length > 1 ? 's' : ''}).</p>
    <div class="crea-annexes">${CREA_ANNEXES.concat(C.annexes.filter(a => !CREA_ANNEXES.includes(a))).map(a => `<button class="crea-chip ${C.annexes.includes(a) ? 'on' : ''}" data-crea-ann="${esc(a)}">${esc(a)}</button>`).join('')}</div>
    <div class="crea-ajout"><input id="creaAnnIn" maxlength="60" placeholder="Ou invente la tienne…" enterkeyhint="done"><button class="btn" data-crea-annplus="1">Ajouter</button></div>`;
  if (n === 7) corps = `<p class="muted">Un ou deux grands objectifs pour les prochains mois (ce seront tes quêtes épiques).</p>
    <label class="crea-champ">Objectif 1<input data-crea-epi="0" maxlength="80" value="${esc(C.epiques[0] || '')}" placeholder="ex. Courir un 10 km"></label>
    <label class="crea-champ">Objectif 2 <small>(facultatif)</small><input data-crea-epi="1" maxlength="80" value="${esc(C.epiques[1] || '')}"></label>
    <label class="crea-coche"><input type="checkbox" data-crea-rappel="1" ${C.rappel ? 'checked' : ''}> Un petit rappel le soir si je n'ai rien validé</label>
    ${C.rappel ? `<label class="crea-champ">Ton e-mail pour le rappel<input type="email" data-crea-champ="email" maxlength="160" autocomplete="email" enterkeyhint="done" value="${esc(C.email || '')}"></label>` : ''}
    <label class="crea-champ">Ta date de naissance <small>(facultatif : pour ta grille de vie, les semaines de ta vie en petites cases)</small><input type="date" data-crea-champ="naissance" value="${esc(C.naissance || '')}"></label>`;
  if (n === 8) {
    const r = (CREA_RYTHMES.find(x => x[0] === 'tous') || []);
    corps = `<div class="crea-portrait">${creaBuste(C, 110)}</div>
      <p class="ra-bienvenue"><span class="ra-nom">${esc(C.nomHeros || 'Sans nom')}</span></p><p class="muted">${esc(C.classe || 'Classe à choisir')}${C.devise ? ' · « ' + esc(C.devise) + ' »' : ''}</p>
      <div class="crea-recap">
        <p><b>⭐ Caractéristiques</b> ${C.favs.map(esc).join(' · ') || '<i>à choisir</i>'}</p>
        <p><b>⚔️ Quêtes du jour</b></p><ul>${C.quetes.filter(q => q.nom).map(q => `<li>${esc(q.nom)} <small>· ${(CREA_RYTHMES.find(x => x[0] === q.rythme) || r)[1]} · ${esc(q.niveau)}</small></li>`).join('') || '<li><i>à ajouter</i></li>'}</ul>
        <p><b>🗺️ Quêtes annexes</b> ${C.annexes.map(esc).join(' · ') || '<i>aucune</i>'}</p>
        <p><b>🏔️ Grands objectifs</b> ${C.epiques.filter(Boolean).map(esc).join(' · ') || '<i>aucun</i>'}</p>
      </div>
      <label class="crea-champ crea-serment">📜 Ton serment d'entrée <small>(facultatif : une phrase lue par toute la Compagnie le jour de ton arrivée)</small><textarea data-crea-champ="serment" maxlength="140" rows="2" placeholder="ex. Je jure de ne jamais laisser tomber mes compagnons.">${esc(C.serment || '')}</textarea></label>
      <p class="muted">Tu pourras tout modifier jusqu'à ton arrivée, et ton apparence sera améliorée ensuite selon tes envies.</p>`;
  }
  return `${pas}<h2 class="crea-titre">${CREA_TITRES[n]}</h2>${corps}<p class="crea-msg" id="creaMsg"></p>${nav}`;
}
function creaEnregistrer(etat) {
  const C = creaBrouillon; if (!C) return Promise.resolve(null);
  C.etape = Math.max(C.etape || 0, creaEtape || 0); creaGarder();
  const d = Object.assign({}, C, { quetes: C.quetes.filter(q => q.nom.trim()), epiques: C.epiques.filter(Boolean), etat: etat || 'brouillon' });
  return api('creationReserve', d).then(r => { if (r) { creaBrouillon = Object.assign(creaBrouillon, { etat: r.etat, maj: r.maj }); if (state) state.creation = r; creaGarder(true); } return r; });
}
function creaBrancher(s) {
  const app = document.getElementById('app'), C = creaBrouillon, maj = () => vueReserve(state || s);
  const cle = document.getElementById('raCle'); if (cle) cle.onclick = e => { e.preventDefault(); ecranCle(); };
  const acc = document.getElementById('creaAccepte'); if (acc) acc.onclick = () => { creaLettre = true; try { localStorage.setItem('creaLettre', '1'); } catch (e) {} vueReserve(s); };
  const rel = document.getElementById('creaRelire'); if (rel) rel.onclick = e => { e.preventDefault(); creaLettre = false; vueReserve(s); };
  app.onclick = e => {
    const t = e.target.closest('[data-crea-aller],[data-crea-classe],[data-crea-look],[data-crea-fav],[data-crea-qplus],[data-crea-qx],[data-crea-ann],[data-crea-annplus],[data-crea-fin]');
    if (!t) return;
    if (t.dataset.creaAller !== undefined) {
      const vers = Number(t.dataset.creaAller);
      if (creaEtape >= 1 && vers > creaEtape) creaEnregistrer().catch(() => toast('Brouillon gardé sur ton téléphone : il partira à la prochaine étape'));
      creaEtape = Math.max(0, Math.min(8, vers)); maj(); window.scrollTo(0, 0); return;
    }
    if (t.dataset.creaClasse) { C.classe = t.dataset.creaClasse; creaGarder(); return maj(); }
    if (t.dataset.creaLook) { C.look[t.dataset.creaLook] = t.dataset.v; creaGarder(); return maj(); }
    if (t.dataset.creaFav) { const f = t.dataset.creaFav, i = C.favs.indexOf(f); if (i >= 0) C.favs.splice(i, 1); else { if (C.favs.length >= 2) C.favs.shift(); C.favs.push(f); } creaGarder(); return maj(); }
    if (t.dataset.creaQplus) { C.quetes.push({ nom: '', rythme: 'tous', niveau: 'Moyen' }); return maj(); }
    if (t.dataset.creaQx) { C.quetes.splice(Number(t.dataset.creaQx), 1); creaGarder(); return maj(); }
    if (t.dataset.creaAnn) { const a = t.dataset.creaAnn, i = C.annexes.indexOf(a); if (i >= 0) C.annexes.splice(i, 1); else if (C.annexes.length < 10) C.annexes.push(a); creaGarder(); return maj(); }
    if (t.dataset.creaAnnplus) { const v = (document.getElementById('creaAnnIn').value || '').trim(); const w = ('✨ ' + v).slice(0, 60); if (v && !C.annexes.includes(w) && C.annexes.length < 10) C.annexes.push(w); creaGarder(); return maj(); }
    if (t.dataset.creaFin) {
      const manque = [[!C.classe, 1, 'Ta classe'], [!(C.nomHeros || '').trim(), 2, 'Ton nom'], [C.favs.length < 2, 4, 'Tes 2 caractéristiques'], [!C.quetes.some(q => (q.nom || '').trim()), 5, 'Une quête du jour']].filter(x => x[0]);
      if (manque.length) { const mm = document.getElementById('creaMsg'); if (mm) mm.innerHTML = 'Il manque encore : ' + manque.map(x => `<button class="btn mini" data-crea-aller="${x[1]}">${x[2]} ›</button>`).join(' '); return; } // ergonome 08/12 : vérifié dans l'app, chaque manque mène à son étape
      if (creaEnvoi) return; creaEnvoi = true; t.disabled = true; const m = document.getElementById('creaMsg'); if (m) m.textContent = 'Envoi à la Compagnie…';
      creaEnregistrer('pret').then(() => { creaEnvoi = false; creaEtape = 0; maj(); window.scrollTo(0, 0); toast('⚔️ Ton personnage est prêt : la Compagnie t\'attend !'); })
        .catch(err => { creaEnvoi = false; t.disabled = false; if (m) m.textContent = String((err && err.message) || err).replace(/^Error:\s*/, ''); });
    }
  };
  app.onkeydown = e => { if (e.key === 'Enter' && e.target.id === 'creaAnnIn') { e.preventDefault(); const b = app.querySelector('[data-crea-annplus]'); if (b) b.click(); } };
  app.oninput = e => {
    const t = e.target;
    if (t.dataset.creaChamp) C[t.dataset.creaChamp] = t.value;
    else if (t.dataset.creaLookTxt) C.look[t.dataset.creaLookTxt] = t.value;
    else if (t.dataset.creaQ !== undefined) C.quetes[Number(t.dataset.creaQ)][t.dataset.k] = t.value;
    else if (t.dataset.creaEpi !== undefined) C.epiques[Number(t.dataset.creaEpi)] = t.value;
    else if (t.dataset.creaRappel) { C.rappel = t.checked; creaGarder(); return maj(); }
    else return;
    creaGarder();
  };
}
