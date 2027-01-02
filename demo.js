/* La Compagnie de l'Aube : données fictives du mode aperçu (sans moteur).
 * Chargé par index.html seulement quand l'app tourne sans adresse de moteur (chargerDemo) : jamais sur les téléphones des héros.
 * Sorti d'index.html le 24/11/2026 (app 11.5) pour alléger l'app. */
window.demo = (() => {
  const a = 10, k = 2.3, seuil = 5000;
  const TITRES = [[1, "l'Apprenti"], [5, "l'Aventurier"], [10, 'le Vagabond'], [20, 'le Chevalier'], [27, 'le Preux'], [35, 'le Champion'], [50, 'le Héros'], [75, 'le Légendaire'], [100, "l'Ascendant"]];
  const now = new Date();
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const today = iso(now);
  const ilYa = n => iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() - n));
  const jourAuj = JOURS[(now.getDay() + 6) % 7];
  const vide = () => ({ fait: 0, rate: 0, repos: 0 });
  const habs = [
    { nom: 'La Course des Éclaireurs', sous: 'Course à pied', categorie: 'Perso', carac: 'Endurance', carac2: 'Agilité', type: 'Routine', jours: 'Lun, Mer, Sam', tousLes: 0, xp: 113, objectif: 3, semaine: 1, derniere: ilYa(2), serie: 5, serieNb: 5, record: 9 },
    { nom: 'Forger l\'armure', sous: 'Renforcement musculaire', categorie: 'Perso', carac: 'Force', carac2: 'Endurance', type: 'Routine', jours: 'Jeu', tousLes: 0, xp: 90, objectif: 1, semaine: 0, derniere: 'Jamais', serie: 0, serieNb: 0, record: 0 },
    { nom: 'Maîtrise de la Langue Ancienne', sous: 'Anglais 20 min', categorie: 'Perso', carac: 'Intelligence', carac2: 'Sagesse', type: 'Rythme', jours: '', tousLes: 2, xp: 100, objectif: 4, semaine: 1, derniere: ilYa(2), serie: 3, serieNb: 3, record: 6 },
    { nom: 'La Ronde des Remparts', sous: 'Vélo', categorie: 'Perso', carac: 'Agilité', carac2: 'Endurance', type: 'Semaine', jours: '', tousLes: 3, xp: 95, objectif: 3, semaine: 1, derniere: ilYa(2), serie: 2, serieNb: 2, record: 4, hebdo: { n: 3, faits: 1, reste: 2, jours: 3 }, marge: 1 },
    { nom: 'Le Couvre-feu du Mage', sous: 'Coucher avant 22 h 30', categorie: 'Perso', carac: 'Endurance', carac2: 'Volonté', type: 'Routine', jours: 'Dim, Lun, Mar, Mer, Jeu', tousLes: 0, xp: 60, objectif: 5, semaine: 3, derniere: ilYa(1), serie: 3, serieNb: 3, record: 4 }
  ].map(h => Object.assign(h, { jour: vide() }));
  // Pour que l'aperçu montre une routine du jour, la course tombe aujourd'hui
  habs[0].jours = jourAuj === 'Lun' || jourAuj === 'Mer' || jourAuj === 'Sam' ? 'Lun, Mer, Sam' : `Lun, Mer, ${jourAuj}`;
  const annexes = [
    { nom: 'Taverne de la Compagnie', sous: 'Voir des amis', categorie: 'Perso', carac: 'Charisme', carac2: '', repetable: true, echeance: '', xp: 90, fois: 0 },
    { nom: 'Déchiffrer un grimoire', sous: 'Lire un chapitre', categorie: 'Perso', carac: 'Sagesse', carac2: 'Intelligence', repetable: true, echeance: '', xp: 120, fois: 2 },
    { nom: 'L\'Alchimie des fourneaux', sous: 'Cuisiner un vrai repas maison', categorie: 'Perso', carac: 'Volonté', carac2: '', repetable: true, echeance: '', xp: 75, fois: 0 },
    { nom: 'Pèlerinage aux Anciens', sous: 'Aller voir mes grands-parents à Perpignan', categorie: 'Perso', carac: 'Charisme', carac2: 'Sagesse', repetable: true, echeance: '', xp: 225, fois: 0 },
    { nom: 'Entraînement de Force', sous: '20 pompes, en plusieurs fois si besoin', categorie: 'Perso', carac: 'Force', carac2: '', repetable: false, entrainement: true, idees: 3, suivantes: ['3 séries de 15 squats', 'Porter tes courses à pied, sans chariot'], echeance: '', xp: 80, fois: 0 }
  ].map(x => Object.assign(x, { jour: vide() }));
  const objectifs = [
    { nom: 'Le Codex des Langues Oubliées', sous: 'Anglais : 60 séances avant fin mars', categorie: 'Perso', habitude: 'Maîtrise de la Langue Ancienne', debut: ilYa(20), echeance: ilYa(-140), visees: 60, recompense: 1500, faites: 9 },
    { nom: 'La Traversée des Contrées', sous: 'Course : 70 sorties avant fin avril', categorie: 'Perso', habitude: 'La Course des Éclaireurs', debut: ilYa(20), echeance: ilYa(-170), visees: 70, recompense: 1500, faites: 7 },
    { nom: 'La Bibliothèque des Sages', sous: 'Lecture : ma pile de livres en un an', categorie: 'Perso', habitude: 'Lire (20 min)', debut: ilYa(45), echeance: ilYa(-320), visees: 180, recompense: 2500, faites: 41,
      livres: { estime: 2, minutes: 820, minParLivre: 360, corrige: '' } } // livres estimés (14/12/2026)
  ];
  const stats = { Force: 520, Endurance: 6300, 'Agilité': 1400, Intelligence: 2900, Sagesse: 1650, 'Volonté': 980, Charisme: 270 };
  window.tenDemo = { cur: 1, l: [{ nom: 'De voyage', o: { poche: 'luciole', sol: 'petales' } }, null, null] }; // tenues enregistrées (aperçu)
  const regDemo = { vacances: [], pauses: [], decalages: [], rappel: { actif: true, heure: 20, dimanche: true, quotidien: true },
    confort: { animations: true, vibrations: true }, devise: '', sauvegarde: { derniere: '', dossier: '', gardees: 8 },
    difficulte: { niveau: 'Normal', depuis: '', prochainChangement: '', modes: [], unique: true, uniqueDepuis: '2026-12-14' } }; // mode de jeu supprimé (01/12, 23 h)
  let d20Demo = null, sortDemo = '', restauDemo = false;
  // pièges (15/12) : même forme que le moteur (piegesEtatApp_) ; #piege = déjà pris au piège
  let piegesDemo = { liste: [{ nom: 'Commander à manger le soir', rep: 'Cuisiner un vrai repas le lendemain' }, { nom: 'Scroller au lit', rep: 'Lire 10 pages au lit à la place' }], pris: /piege/.test(location.hash) ? { nom: 'Commander à manger le soir', rep: 'Cuisiner un vrai repas le lendemain', du: '', express: 1, annulable: true } : null, libere: null };
  const rbDemo = () => location.hash === '#voleur' || herosActif === 'Kael';
  function capaDemo() {
    if (estLyra()) return { niveau: 2, roublard: false, sortPrepare: '', restaurables: [], liste: [] }; // apprentie : pas encore de pouvoirs
    const rb = rbDemo();
    return { niveau: 12, roublard: rb, sortPrepare: rb ? '' : sortDemo,
      restaurables: [],
      liste: rb ? [{ n: 5, debloquee: true, statut: 'Prête : ta prochaine quête annexe rapporte ×2' }, { n: 20, debloquee: false, statut: '' }, { n: 50, debloquee: false, statut: '' }, { n: 100, debloquee: false, statut: '' }]
        : [{ n: 5, debloquee: true, statut: sortDemo ? `Préparé sur « ${sortDemo} » : accomplis-la pour ×1,5` : 'À préparer : choisis la quête de la semaine', action: 'preparer' },
          { n: 20, debloquee: false, statut: '' }, { n: 50, debloquee: false, statut: '' }, { n: 100, debloquee: false, statut: '' }] };
  }
  let vacDemo = false, xp = 3400, rates = 0, pvDemo = 35, jokers = 1, log = [], nouveaux = [];
  const xpVrai = () => xp, pvVrai = () => pvDemo; // lus par etat() (qui les masque pour la 3e héroïne)
  const lundi = ilYa((now.getDay() + 6) % 7);
  // Camp et Saga (duo seulement, même forme que le moteur : camp_ et mjPublic_) : le script de publication contrôle ainsi
  // les rappels en haut de Quêtes (pacte à proposer, chapitre à voter) et l'onglet Compagnie (24/11)
  let pacteDemo = null, voteDemo = null;
  const maqEns = () => { try { return localStorage.getItem('maqEns') === 'scelle'; } catch (e) { return false; } }; // maquette (13/12) : semaine en cours, pacte scellé, chapitre décidé
  // #trois (08/12) : la Compagnie à trois, la 3e héroïne (Lyra) APPRENTIE jusqu'au 31/12 (comme le moteur : hors camp, pacte, votes, boss)
  // #troisjanvier : la même Compagnie après le 01/01, Lyra n'est plus apprentie (Lien d'armes, votes, pacte et boss à trois)
  const trois = () => location.hash === '#trois' || location.hash === '#troisjanvier', duo = () => location.hash === '#duo' || location.hash === '#rattrape' || location.hash === '#solo' || location.hash === '#prevu' || trois(), enRodage = () => location.hash === '#trois',
    lyraMoi = () => trois() && herosActif === 'Lyra', estLyra = () => enRodage() && herosActif === 'Lyra';
  const LYRA = { nom: 'Lyra', classe: 'Apprentie', get apprenti() { return enRodage(); }, look: '', niveau: 2, titre: "l'Apprentie", palierSaison: 0, pv: 92, faitsAujourdhui: 1, quetesDuJour: 2, xpSemaine: 310 };
  const moiDemo = () => lyraMoi() ? 'Lyra' : herosActif === 'Kael' ? 'Kael' : 'Theron Corvane', autreDemo = () => moiDemo() === 'Kael' ? 'Theron Corvane' : 'Kael';
  const MODELES_PACTE = [{ id: 'zero_rate', texte: 'Zéro raté dans toute la Compagnie cette semaine' }, { id: 'chaque_jour', texte: 'Chacun valide au moins une quête chaque jour (vacances exceptées)' },
    { id: 'annexes', texte: 'Au moins 3 quêtes annexes chacun' }, { id: 'boss', texte: 'Abattre le boss de la semaine avant dimanche soir' }];
  let encDemo = false; const chatDemo = [{ id: 1, date: today, h: '08:12', de: 'Kael', texte: 'Course faite, à ton tour ! 💪', enc: false }, { id: 2, date: today, h: '08:40', de: 'Lyra', texte: 'Je m\'y mets ce soir ! 🌙', enc: false }, { id: 3, date: today, h: '08:50', de: 'Kael', texte: 'est tombé dans son piège', enc: false, sys: 'piege' }];
  const campDemo = () => !duo() ? null : { aujourdhui: estLyra() ? [{ nom: 'Theron Corvane', faits: 1, moi: false }, { nom: 'Kael', faits: 0, moi: false }] : [{ nom: moiDemo(), faits: 1, moi: true }, { nom: autreDemo(), faits: 0, moi: false }].concat(trois() && !enRodage() && !lyraMoi() ? [{ nom: 'Lyra', faits: 2, moi: false }] : lyraMoi() ? [{ nom: 'Theron Corvane', faits: 2, moi: false }] : []), ensemble: maqEns() ? 3 : 1,
    fil: maqEns() ? [[0, '⚔ Kael frappe la Liche du Scroll : −268 PV'], [0, '🔥 Kael : série 7 jours sur « Lecture »'], [-1, '🤝 Pacte scellé : « Au moins 3 quêtes annexes chacun »'], [-1, '📜 Chapitre 4 : la Compagnie traverse le gué'], [-2, '🏆 Theron passe niveau 12'], [-3, '⚔ La Harpie du Bruit est vaincue']].map(([k, texte]) => ({ date: ilYa(-k), texte }))
      : [{ date: lundi, texte: '🔥 ' + autreDemo().split(' ')[0] + ' : série 7 jours sur « Lecture »' }],
    pacte: maqEns() ? { id: 'annexes', texte: 'Au moins 3 quêtes annexes chacun', par: autreDemo(), accepte: true, ok: false, detail: 'toi 1/3 · Kael 0/3' } : pacteDemo,
    pactePrecedent: maqEns() ? { texte: 'Au moins 3 quêtes annexes chacun', statut: 'Tenu' } : null, modeles: MODELES_PACTE, lundi, encourage: encDemo, chat: { messages: chatDemo.filter(m => m.de !== 'Lyra' || trois() || lyraMoi()), nonLus: 0, max: 120 }, encouragementSoi: 5,
    messages: ['Courage, on lâche rien ! ⚔️', 'Bien joué aujourd\'hui ! 👏', 'Le boss tremble, continue ! 🐉', 'Fier de toi, compagnon. 🌅'],
    recap: { lundi: ilYa((now.getDay() + 6) % 7 + 7), heros: [{ nom: estLyra() ? 'Theron Corvane' : moiDemo(), xp: 1240, faits: 12 }, { nom: estLyra() ? 'Kael' : autreDemo(), xp: 860, faits: 9 }], chronique: '', pacte: null, bilan: bilanDemo() } };
  // Bilan de la Compagnie du lundi (moteur 6.44, même forme que bilanDeuxEtat_) : en haut de l'onglet jusqu'au mercredi (dans l'aperçu : toute la semaine)
  function bilanDemo() { const l = ilYa((now.getDay() + 6) % 7 + 7);
    return { lundi: l, dimanche: ilYa((now.getDay() + 6) % 7 + 1), jusqua: ilYa(-7), note: 78, cas: 3, mot: 'Le boss est tombé. Chacun a porté sa part : on recommence cette semaine.', // boss vaincu, note < 85 % : cas « vaincu » (comme le moteur)
      lignes: ['Pacte tenu : +150 XP chacun'],
      heros: [{ nom: lyraMoi() ? 'Theron Corvane' : moiDemo(), moi: !lyraMoi(), prevues: 15, faites: 12, pct: 80, annexes: 4, express: 3, coups: 2140, series: { n: 1, xp: 50 }, repos: false },
        { nom: lyraMoi() ? 'Kael' : autreDemo(), moi: false, prevues: 25, faites: 19, pct: 76, annexes: 3, express: 0, coups: 1860, series: { n: 0, xp: 0 }, repos: false }].concat(trois() && !enRodage() ? [{ nom: 'Lyra', moi: lyraMoi(), prevues: 10, faites: 8, pct: 80, annexes: 2, express: 4, coups: 940, series: { n: 0, xp: 0 }, repos: false }] : []),
      commun: { faites: 31, prevues: 40, pct: 78, lien: 6, lienSur: 7, boss: { nom: 'La Liche du Scroll', vaincu: true, pv: 0, pvMax: 3200, justesse: false }, pacte: { texte: 'Au moins 3 quêtes annexes chacun', tenu: true, xp: 150 }, xpEnsemble: 5230 } }; }
  const mjDemo = () => !duo() ? { lundi, pret: false } : { lundi, pret: true, numero: 4, titre: 'Le gué des brumes',
    texte: 'La Compagnie atteint un gué noyé de brume. À gauche, un long sentier contourne le lac ; à droite, un ermite garde le passage et pose ses questions. Il faut choisir avant la nuit.', suite: 'Traverser le marais sans se retourner',
    choix: [{ texte: 'Contourner le lac par le long sentier', effet: 'carac_Endurance', effetTexte: 'XP ×1,2 sur les quêtes d\'Endurance' }, { texte: 'Répondre aux questions de l\'ermite', effet: 'carac_Sagesse', effetTexte: 'XP ×1,2 sur les quêtes de Sagesse' }],
    monVote: maqEns() ? 0 : voteDemo == null ? undefined : voteDemo, votes: maqEns() ? { [moiDemo()]: 0, [autreDemo()]: 0 } : voteDemo == null ? {} : { [moiDemo()]: voteDemo }, decision: maqEns() ? 0 : null, parMJ: false, destin: null, rebond: null, rebondPossible: false };
  /* Scores de l'aperçu : répartition de classe (15 · 14 · 13 · 12 · 10 · 10 · 8, favorites d'abord) + 1 point par tranche de XP, comme le Sheet ;
   * talents à 12/15/18 et défaut à 8, comme le moteur (TALENTS_ de Boss.js, dates fictives : éveillés il y a un mois) */
  const scoresDemo = fav => { const ordre = [fav.fav1, fav.fav2].concat(['Endurance', 'Volonté', 'Agilité', 'Sagesse', 'Intelligence', 'Charisme', 'Force'].filter(c => c !== fav.fav1 && c !== fav.fav2)), base = [15, 14, 13, 12, 10, 10, 8];
    return Object.keys(stats).map(n => ({ nom: n, xp: stats[n], score: Math.min(20, base[ordre.indexOf(n)] + Math.floor(stats[n] / seuil)) })); };
  const talentsDemo = st => ({ liste: st.map(x => { const n = x.score >= 18 ? 3 : x.score >= 15 ? 2 : x.score >= 12 ? 1 : 0;
    return n ? { carac: x.nom, nom: TALENTS_APP[x.nom].nom, niveau: n, depuis: ilYa(30) } : x.score <= 8 ? { carac: x.nom, nom: TALENTS_APP[x.nom].defaut.nom, niveau: 0, defaut: true, depuis: ilYa(30) } : null; }).filter(Boolean), surmontes: [] });
  let pvReglesDemo = { rate: 8, souffle: 1, piege: 6, jour: 1, libere: 4, ref: 0 }, difDemo = 0, difDemoLe = '', mailModeDemo = 'tout', tableauRange = 0, bugsTraites = false;
  const CRANS_D = [{ cran: -2, nom: 'Plus facile', pct: 8 }, { cran: -1, nom: 'Un peu plus facile', pct: 4 }, { cran: 0, nom: 'Normal', pct: 0 }, { cran: 1, nom: 'Un peu plus dur', pct: 4 }, { cran: 2, nom: 'Plus dur', pct: 8 }];
  function suiviDemo() {
    const d = CRANS_D.find(x => x.cran === difDemo);
    return { global: 'orange', boss: { pastille: 'vert', semaines: 34, mois: 8, jusqua: '2027-08-01' },
      saisons: [{ nom: 'Le Rodage', debut: '2026-11-02', fin: '2026-12-31', prete: true, enCours: true, pastille: 'vert', texte: 'en cours' },
        { nom: 'Saison 1', debut: '2027-01-01', fin: '2027-06-30', prete: true, enCours: false, pastille: 'vert', texte: 'prête' },
        { nom: 'Saison 2', debut: '2027-08-02', fin: '2028-01-30', prete: true, enCours: false, pastille: 'vert', texte: 'prête' },
        { nom: 'Saison 3', debut: '2028-01-31', fin: '', prete: true, enCours: false, pastille: 'vert', texte: 'prête' }], // aperçu public : les dates du vrai calendrier, aucun nom de saison à venir (10/12)
      saisonsPastille: 'vert', erreurs: bugsTraites ? { pastille: 'vert', n: 0, lentes: 1, liste: [] } : { pastille: 'orange', n: 2, lentes: 1, derniere: { quand: today + ' 09:12', action: '' }, liste: [{ quand: today + ' 08:40', source: 'app', action: 'exemple', message: 'Erreur fictive de l\'aperçu', version: '' }, { quand: today + ' 09:12', source: 'serveur', action: 'exemple', message: 'Erreur fictive de l\'aperçu', version: '' }] },
      nuit: { pastille: 'vert', le: today + ' 00:31' }, ia: { pastille: 'vert', cle: true, n: 0, ok: today, le: '', motif: '', usd: 0.04, appels: 37 }, mail: { pastille: mailModeDemo === 'aucun' ? 'gris' : 'vert', actif: mailModeDemo !== 'aucun', coupe: mailModeDemo === 'aucun', mode: mailModeDemo, dernier: '', adresse: 'ton adresse (aperçu)' }, // adresse fictive (la vraie vient du moteur)
      pvRegles: { rate: { nom: 'PV perdus par raté', min: 2, max: 15, aujourdhui: 8, demain: pvReglesDemo.rate, origine: 8 }, souffle: { nom: 'bonus du second souffle', min: 0, max: 8, aujourdhui: 1, demain: pvReglesDemo.souffle, origine: 1 }, piege: { nom: 'PV perdus par piège', min: 0, max: 12, aujourdhui: 6, demain: pvReglesDemo.piege, origine: 6 }, jour: { nom: 'PV perdus par jour passé dans le piège', min: 0, max: 5, aujourdhui: 1, demain: pvReglesDemo.jour, origine: 1 }, libere: { nom: 'PV rendus à la libération', min: 0, max: 6, aujourdhui: 4, demain: pvReglesDemo.libere, origine: 4 }, ref: { nom: 'quêtes de référence du raté', min: 0, max: 12, aujourdhui: 0, demain: pvReglesDemo.ref, origine: 0 } },
      difficulte: { cran: d.cran, nom: d.nom, mult: 1, le: difDemoLe }, crans: CRANS_D, notes: [],
      // Derniers boss terminés (boss du Rodage déjà affrontés, aucun boss à venir) : vaincu ou enfui, jour de chute, cran
      bossRecents: [['semaine', 'La Harpie du Bruit', -9, 'vaincu', 'samedi', 0, 'harpie', 0.96], ['mois', 'La Procrastination', -39, 'vaincu', 'jour 24/30', 0, 'procrastination', null],
        ['semaine', 'Le Basilic de la Malbouffe', -16, 'vaincu', 'vendredi', 0, 'basilic', 1.02], ['semaine', 'Le Spectre du « Demain »', -23, 'enfui', '', 0, 'spectre', 0.9],
        ['semaine', 'Le Troll des Nuits Blanches', -30, 'vaincu', 'dimanche', -1, 'troll', null], ['semaine', 'Le Golem de la Flemme', -37, 'vaincu', 'jeudi', 0, 'golem', null]]
        .map(([type, nom, k, issue, jour, dif, visuel, force]) => ({ type, nom, visuel, debut: ilYa(-k), fin: ilYa(-k - (type === 'mois' ? 29 : 6)), issue, victoire: issue === 'vaincu' ? ilYa(-k - 4) : '', jour,
          pvMax: 3000, pvReste: issue === 'vaincu' ? 0 : 420, force, difficulte: dif })),
      formeEnCours: { force: 0.92, taux: 0.81 },
      tableau: { cellules: 412000, limite: 1e7, pct: 4.1, journal: 2100, erreurs: 38 - tableauRange, archivees: tableauRange }, // moteur 6.70 : ménage du tableau
      roulementFin: { nom: 'Saison 22', fin: '2038-01-17', n: 19 } }; // aperçu : force du boss en cours calée sur la forme (moteur : fixe.forme, à partir du 14/12)
  }
  function etat() {
    // la 3e héroïne (#trois, #troisjanvier) a ses propres chiffres : niveau 2, l'Apprentie (DA, 08/12 : l'arène montrait ceux de Theron)
    const xp = lyraMoi() ? Math.round(a * Math.pow(2.4, k)) : xpVrai(), pvDemo = lyraMoi() ? 92 : pvVrai();
    const niv = Math.max(1, Math.floor(Math.pow(xp / a, 1 / k)));
    const bas = niv === 1 ? 0 : a * Math.pow(niv, k), haut = a * Math.pow(niv + 1, k);
    const pv = Math.max(0, Math.min(100, pvDemo));
    const titre = lyraMoi() ? "l'Apprentie" : TITRES.filter(t => t[0] <= niv).pop()[1];
    objectifs.forEach(o => {
      o.progression = o.faites / o.visees;
      o.temps = ecartJours(o.debut, today) / ecartJours(o.debut, o.echeance);
      o.statut = o.faites >= o.visees ? 'Accompli' : o.progression >= o.temps ? 'Dans les temps' : 'En retard';
    });
    habs.forEach(h => {
      h.decalages = regDemo.decalages.filter(x => x.nom === h.nom);
      h.enPause = regDemo.pauses.some(x => x.nom === h.nom);
      h.aFaire = !h.enPause && (h.type === 'Semaine' ? !!(h.hebdo && h.hebdo.reste > 0) : h.type === 'Routine' ? prevu(Object.assign({}, h), today)
        : h.derniere === 'Jamais' || ecartJours(h.derniere, today) >= h.tousLes);
    });
    regDemo.vacances.forEach(v => { v.enCours = v.debut <= today && (!v.fin || today <= v.fin); });
    const classeD = lyraMoi() ? { nom: 'Apprentie', fav1: 'Charisme', fav2: 'Sagesse', bonus: 1.1 } : location.hash === '#voleur' || herosActif === 'Kael' ? { nom: 'Roublard assassin', fav1: 'Volonté', fav2: 'Charisme', bonus: 1.1 }
      : { nom: 'Magicien', fav1: 'Intelligence', fav2: 'Sagesse', bonus: 1.1, epiques: 1.2 };
    const statsD = scoresDemo(classeD), talD = talentsDemo(statsD), tD = c => talentDe({ talents: talD }, c);
    const malusD = tD('Endurance').talent ? TALENTS_APP.Endurance.valeurs[tD('Endurance').talent - 1] : tD('Endurance').defaut ? 0.8 : 0.85;
    const penD = tD('Volonté').talent ? Math.floor(10 * (10 - tD('Volonté').talent) / 10) : tD('Volonté').defaut ? 11 : 10;
    return { today, heros: duo() ? (moiDemo()) : 'Ton nom de héros', apprenti: estLyra() ? { jusqua: '2026-12-31', arrivee: ilYa(2) } : null,
      // Lien d'armes (comme le moteur) : rien pour l'apprentie ; à trois en janvier, Lyra n'a pas encore combattu (manque = qui on attend)
      lienArmes: !duo() || estLyra() ? null : location.hash === '#troisjanvier'
        ? (lyraMoi() ? { actif: false, moi: false, compagnon: true, joursSemaine: 2, bonus: 0.05, vacances: { moi: false, compagnon: false }, manque: [] }
          : { actif: false, moi: true, compagnon: false, joursSemaine: 2, bonus: 0.05, vacances: { moi: false, compagnon: false }, manque: ['Lyra'] })
        : { actif: true, moi: true, compagnon: true, joursSemaine: 4, bonus: 0.05, vacances: { moi: false, compagnon: false } },
      titre, niveau: niv, xpTotale: xp, xpSuivant: Math.round(haut - xp),
      progression: Math.max(0, Math.min(1, (xp - bas) / (haut - bas))), pv, pvMax: 100,
      etat: pv <= 0 ? 'À terre' : pv >= 40 ? 'En forme' : 'Épuisé (XP ×' + String(malusD).replace('.', ',') + ')', xpParPoint: seuil,
      apercu2027: { date: '2027-01-01', stats: [['Intelligence', 11], ['Sagesse', 11], ['Agilité', 10], ['Endurance', 10], ['Volonté', 10], ['Force', 8], ['Charisme', 8]].map(([nom, score]) => ({ nom, score, base: score, dans: 0, cout: 2000, reste: 2000, max: 0, bareme: 1 })),
        talents: [], defauts: [{ carac: 'Force', nom: 'Bras lourds', leve: 9, xp: 2000 }, { carac: 'Charisme', nom: 'Solitaire', leve: 9, xp: 2000 }] },
      voieGain: { total: 240, heros: { [moiDemo()]: 90 } },
      stats: statsD, talents: talD, encouragement: encouragementApp({ talents: talD }), malusSansTalent: 0.85,
      habitudes: JSON.parse(JSON.stringify(habs)),
      annexes: JSON.parse(JSON.stringify(annexes.filter(x => x.repetable || x.fois === 0 || x.jour.fait))),
      objectifs: JSON.parse(JSON.stringify(objectifs)),
      vacances: vacDemo || regDemo.vacances.some(v => v.enCours) ? { depuis: today } : null,
      reglages: Object.assign(JSON.parse(JSON.stringify(regDemo)), { tenues: JSON.parse(JSON.stringify(tenDemo)), vise: tenDemo.vise || '' }), sheetUrl: 'https://docs.google.com/spreadsheets/',
      suivi: !duo() || moiDemo() === 'Theron Corvane' ? suiviDemo() : null, // suivi du maître de la Compagnie (1er héros seulement)
      regles: { courbe: { a: 10, k: 2.3 }, rend: [1, 0.5, 0.25], soinHab: 5, soinAnnexe: 10, pen: penD, penSansTalent: 10, xpMult: 1 },
      classe: classeD,
      look: herosActif === 'Kael' ? '#c99a74,#2b1d14,#3d6e9e' : '',
      compagnie: duo() ? [{ nom: 'Theron Corvane', classe: 'Magicien', moi: moiDemo() === 'Theron Corvane' }, { nom: 'Kael', classe: 'Voleur assassin', moi: moiDemo() === 'Kael' }].concat(trois() ? [{ nom: 'Lyra', classe: 'Apprentie', moi: lyraMoi(), apprenti: enRodage() }] : []) : [{ nom: 'Ton nom de héros', classe: 'Magicien' }],
      compagnons: !duo() ? [] : [{ nom: 'Theron Corvane', classe: 'Magicien', look: '', niveau: 14, titre: 'le Vagabond', palierSaison: 5, pv: 85, faitsAujourdhui: 2, quetesDuJour: 4, quetes: [{ nom: 'Lire 15 min', carac: 'Sagesse', carac2: '' }, { nom: 'Séance de sport', carac: 'Force', carac2: 'Endurance' }, { nom: 'Coucher avant 23 h', carac: 'Endurance', carac2: 'Volonté' }, { nom: 'Méditer', carac: 'Volonté', carac2: '' }], xpSemaine: 1240 },
        { nom: 'Kael', classe: 'Voleur assassin', look: '#c99a74,#2b1d14,#3d6e9e', niveau: 9, titre: "l'Aventurier", palierSaison: 3, pv: 28, faitsAujourdhui: 0, quetesDuJour: 3, quetes: [{ nom: 'Lecture', carac: 'Sagesse', carac2: '' }, { nom: 'Pompes', carac: 'Force', carac2: 'Endurance' }, { nom: 'Marche 30 min', carac: 'Endurance', carac2: 'Agilité' }], xpSemaine: 860 }]
        .concat(trois() ? [LYRA] : []).filter(c => c.nom !== moiDemo()),
      camp: campDemo(), mj: mjDemo(),
      jokersRestants: jokers, jokersParSemaine: 1, nouveauxBonus: nouveaux.splice(0), seuilEpuise: 40, malus: malusD, arc: null, // ×0,85 (moteur, migration du 19/11/2026), Endurci / Souffle court compris
      d20: d20Demo, capacites: capaDemo(), pieges: Object.assign({ mult: 0.9, plancher: 0.8, chute: 6, jour: 1, soin: 4 }, piegesDemo, piegesDemo.pris && !piegesDemo.pris.du ? { pris: Object.assign({}, piegesDemo.pris, { du: ilYa(1) }) } : {}),
      bilan: { semaine: { lundi, dimanche: ilYa((now.getDay() + 6) % 7 - 6), xp: lyraMoi() ? 310 : Math.round(xp - 1220), faits: 7 + log.filter(l => l.statut === 'Fait').length,
          rates: rates, jokers: 1 - jokers, bonus: 2, aJour: 2, total: 4, caracs: { 'Agilité': 120 } },
        precedente: { lundi: ilYa((now.getDay() + 6) % 7 + 7), dimanche: ilYa((now.getDay() + 6) % 7 + 1), xp: 540, faits: 9, rates: 1, jokers: 1, bonus: 1, aJour: 2, total: 4, caracs: { 'Agilité': 420 } } } };
  }
  const trouver = nom => habs.find(x => x.nom === nom) || annexes.find(x => x.nom === nom);
  function gain(q) { const n = q.jour.fait; return q.xp * (n === 1 ? 1 : n === 2 ? 0.5 : 0.25); }
  return {
    getState: etat,
    proposerPacte(id) { const m = MODELES_PACTE.find(x => x.id === id); if (m) pacteDemo = { id: m.id, texte: m.texte, par: moiDemo(), accepte: false }; return etat(); },
    accepterPacte() { if (pacteDemo) Object.assign(pacteDemo, { accepte: true, scelleLe: today, ok: true, detail: 'en bonne voie' }); return etat(); }, // comme evaluerPacte_ du moteur
    voterMJ(i) { voteDemo = Number(i); return etat(); },
    recapSemaine(lundi) { const d = new Date(lundi + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 6); return { lundi, debut: lundi, dimanche: d.toISOString().slice(0, 10), xp: 1240, xpAvant: 1080, faits: 24, rates: 2, bonus: 3, jours: 6, top: ['Course à pied', 4], boss: [{ nom: 'Le Golem de la Flemme', visuel: 'golem' }], ensemble: 3120, heros: trois() ? 3 : 2 }; },
    carnetChasse() { return ((typeof state !== 'undefined' && state && state.trophees) || []).map((t, i) => ({ nom: t.nom, date: t.date, jours: 3 + i % 4, final: { heros: i % 2 ? moiDemo() : autreDemo(), quete: i % 2 ? 'Course à pied' : 'Lecture' } })); },
    retroSaison(id) { const rodage = id === 'rodage'; const T = [[moiDemo(), 612, 9, 47, [['Coucher avant 22 h 30', 128], ['Anglais 20 min', 117], ['Course à pied', 66]]], [autreDemo(), 540, 8, 53, [['Lecture', 101]]]].concat(trois() ? [['Lyra', 388, 9, 29, [['Lecture', 90]]]] : []);
      return { id, saison: id === 'essai' ? 's1' : id, debut: rodage ? '2026-11-02' : '2027-01-01', fin: rodage ? '2026-12-31' : id === 'essai' ? today : '2027-06-30', boss: 21, ...(rodage ? { niveaux: { [moiDemo()]: 14 }, annee: { texte: 'Deux mois de forge et de sueur : la Compagnie a trouvé son pas. Les premiers boss sont tombés, l\'Aube peut se lever.', honneurs: { [moiDemo()]: 'Le Veilleur infatigable' } } } : {}), semaine: { lundi: '2027-04-12', tenues: trois() ? 61 : 44, prevues: trois() ? 63 : 44 }, heros: T.filter((h, i, L) => L.findIndex(y => y[0] === h[0]) === i).map(([nom, faits, tenues, serie, top]) => ({ nom, faits, tenues, serie, top })) }; },
    encourager(msg, cible) { encDemo = true; chatDemo.push({ id: chatDemo.length + 1, date: today, h: '20:15', de: moiDemo(), texte: '📣 ' + String(msg || 'Courage !'), enc: true, a: cible && cible !== 'tous' ? cible : '' }); return etat(); },
    reagirChat(id, e) { const m = chatDemo.find(x => x.id === id); if (m) { m.r = Object.assign({}, m.r); if (e) m.r[moiDemo()] = e; else delete m.r[moiDemo()]; } return etat(); },
    ecrireChat(t) { t = String(t || '').trim().slice(0, 120); if (t) chatDemo.push({ id: chatDemo.length + 1, date: today, h: '20:16', de: moiDemo(), texte: t, enc: false }); return etat(); },
    voirCompagnon(nom) { let v = 92; const J = {}; [[2, 1, 0], [3, 0, 10], [1, 2, 0], [0, 1, 0], [4, 0, 10], [2, 1, 0], [1, 0, 0]].forEach(([n, r, c], i) => { const avant = v, plus = n * 4 + c, moins = r * 8, b = avant + plus - moins; v = Math.min(100, b); J[ilYa(6 - i)] = { avant, plus, moins, n, r, perdu: Math.max(0, b - 100), complete: c, apres: v }; });
      Object.assign(J[ilYa(4)], { piege: 6, moins: J[ilYa(4)].moins + 6 }); Object.assign(J[ilYa(2)], { libere: 4, plus: J[ilYa(2)].plus + 4 });
      return Object.assign(etat(), { heros: nom, moi: false, vise: { id: 'cape_bleue', f: 4, n: 7, t: '7 jours d\'affilée tenus' }, pvJours: J, pv: v, piege: { pris: null, liste: [{ nom: 'Scroller au lit', rep: 'Lire 10 pages au lit à la place' }, { nom: 'Commander à manger le soir', rep: 'Cuisiner un vrai repas le lendemain' }], recents: [{ nom: 'Scroller au lit', du: ilYa(4), fin: ilYa(2), par: 'express' }] } }); }, // fiche du compagnon (contrôle d'écran, 25/11)
    maitreDuJeu() { return mjDemo(); },
    getHeros() {
      return duo() ? [{ nom: 'Theron Corvane', classe: 'Magicien', titre: 'le Vagabond', niveau: 12, look: '' },
        { nom: 'Kael', classe: 'Voleur assassin', titre: "l'Aventurier", niveau: 9, look: '#c99a74,#2b1d14,#3d6e9e' }].concat(trois() ? [{ nom: 'Lyra', classe: 'Apprentie', titre: "l'Apprentie", niveau: 2, look: '' }] : [])
        : [{ nom: 'Ton nom de héros', classe: 'Magicien', titre: 'le Vagabond', niveau: 12, look: '' }];
    },
    toggleVacances() { vacDemo = !vacDemo; return etat(); },
    journalRecent() {
      const j = k => ilYa(k);
      return { today, quotidiennes: ['Anglais 20 min', 'Course', 'Coucher avant minuit'], annexes: ['Ranger le bureau'], jours: [0, 1, 2, 3, 4, 5, 6, 7].map(k => ({ date: j(k),
        saisies: k === 1 ? [{ quete: 'Course', statut: 'Fait', note: '', xp: 45 }, { quete: 'Coucher avant minuit', statut: 'Raté', note: 'Raté (auto)', xp: 0, auto: true }]
          : k === 2 ? [{ quete: 'Anglais 20 min', statut: 'Repos', note: 'Joker (auto)', xp: 0, auto: true }, { quete: 'Course', statut: 'Bonus', note: 'Série 3 jours', xp: 30 }]
          : k === 0 ? [] : [{ quete: 'Coucher avant minuit', statut: 'Fait', note: '', xp: 23 }] })) };
    },
    corrigerJour() { const e = etat(); e.journalQuetes = demo.journalRecent(); return e; },
    retirerSaisie() { const e = etat(); e.journalQuetes = demo.journalRecent(); return e; },
    getProfil() {
      const naiss = '1998-11-30', sem = Math.floor(ecartJours(naiss, today) / 7) + 1;
      let g = '';
      for (let i = 0; i < 4160; i++) g += i < sem - 1 - 3 ? '1' : i < sem - 1 ? '3423'[i % 4] : i === sem - 1 ? '6' : '0';
      return { naissance: naiss, semaineVie: sem, grille: g, records: { quetes: 87, bonusSerie: 9, meilleureSerie: { nom: 'La Course des Éclaireurs', jours: 12 },
        meilleureSemaine: { xp: 1340, lundi: ilYa(14) }, semainesChroniquees: 3, parfaites: 1, reussies: 2, jours: 24 },
        histoire: ['Ton héros est un mage de la Ville Rose. (Texte de démonstration : en vrai, il vient de ta Fiche du héros.)', 'Point fort : la soif d\'apprendre · Ennemi juré : la procrastination.'] };
    },
    planifierVacances(d, f) { if (f < d) throw new Error('La fin doit être après le début'); regDemo.vacances.push({ index: regDemo.vacances.length, debut: d, fin: f }); return etat(); },
    supprimerVacances(i) { regDemo.vacances = regDemo.vacances.filter(v => v.index !== i); return etat(); },
    basculerPause(nom) { const k = regDemo.pauses.findIndex(x => x.nom === nom); if (k >= 0) regDemo.pauses.splice(k, 1); else regDemo.pauses.push({ nom, depuis: today }); return etat(); },
    decalerSeance(nom, de, a) { regDemo.decalages.push({ nom, de, a }); return etat(); },
    annulerDecalage(nom, de, a) { regDemo.decalages = regDemo.decalages.filter(x => !(x.nom === nom && x.de === de && x.a === a)); return etat(); },
    reglerRappel(cfg) { regDemo.rappel = cfg; return etat(); },
    testerRappel() { return etat(); },
    reglerConfort(c) { regDemo.confort = c; return etat(); },
    renommerQuete(a, n) { if (habs.concat(annexes).some(q => q.nom === n)) throw new Error('Une quête porte déjà ce nom'); const q = habs.concat(annexes).find(x => x.nom === a); q.nom = n; return etat(); },
    copierVersServeur() { return { jour: today, figees: 0, exemplesFigees: [], ecarts: 0, exemples: [], heros: [{ nom: 'Toi', niveau: 7, xp: 5230, pv: 86, pareil: true, ecarts: 0 }, { nom: 'Compagnon', niveau: 6, xp: 4410, pv: 92, pareil: true, ecarts: 0 }] }; },
    sauvegarderMaintenant() { regDemo.sauvegarde.derniere = today; regDemo.sauvegarde.dossier = 'https://drive.google.com/'; return etat(); },
    viserCarac(c) { regDemo.caracVisee = c || ''; return etat(); },
    viserObjet(id) { regDemo.vise = id || ''; return etat(); },
    reglerDevise(t) { regDemo.devise = String(t || '').trim(); return etat(); },
    voterRevanche(k) { const e = JSON.parse(JSON.stringify(typeof state !== 'undefined' && state ? state : etat())), V = e.boss && e.boss.revanche; if (V) { V.votes = Object.assign({}, V.votes, { [e.heros]: k }); V.monVote = k; } return e; }, // aperçu : la carte n'existe que si on l'a injectée
    reglerPV(c, v) { const b = { rate: [2, 12], souffle: [0, 6], piege: [0, 12], jour: [0, 5], libere: [0, 6], ref: [0, 12] }[c]; v = Number(v); if (!b || !(v >= b[0] && v <= b[1])) throw new Error('Choisis une valeur entière entre ' + (b ? b[0] + ' et ' + b[1] : '0 et 0') + '.'); pvReglesDemo[c] = v; return etat(); },
    reglerDifficulteBoss(c) { if (![-2, -1, 0, 1, 2].includes(Number(c))) throw new Error('Choisis un cran entre Plus facile et Plus dur.'); difDemo = Number(c); difDemoLe = today; return etat(); },
    mailTestSuivi() { return Object.assign(etat(), { mailTest: { envoye: true, a: 't…@exemple.fr' } }); },
    toutMarquerTraite() { const n = bugsTraites ? 0 : 2; bugsTraites = true; return Object.assign(etat(), { traitees: { n } }); },
    nettoyerTableau() { const n = tableauRange ? 0 : 12; tableauRange += n; return Object.assign(etat(), { nettoyage: { rangees: n } }); },
    reglerMailSuivi(a) { if (!['tout', 'graves', 'aucun'].includes(a)) throw new Error('Choisis Tout, Graves ou Aucun.'); mailModeDemo = a; return etat(); },
    lancerD20(o) {
      if (!d20Demo) {
        const forcer = /d20=(\d+)/.exec(location.hash), recu = o && Number(o.d1) ? d20Local(state, Number(o.d1), Number(o.d2) || Number(o.d1)).de : 0; // le dé tiré sur le téléphone : pas de faux « autre appareil »
        const de = forcer ? Number(forcer[1]) : recu >= 1 && recu <= 20 ? recu : 1 + Math.floor(Math.random() * 20), mod = 0, total = de + mod;
        const r = de === 20 ? [1.5, 'COUP CRITIQUE !', 'Les dieux sont avec toi : XP ×1,5 sur toutes tes quêtes du jour.']
          : de === 1 ? [0.8, 'Échec critique…', 'Ton grimoire t\'est tombé sur le pied. XP ×0,8 aujourd\'hui : le destin rit, à toi de lui prouver qu\'il a tort.']
          : total >= 18 ? [1.25, 'Inspiration héroïque', 'XP ×1,25 sur toutes tes quêtes du jour.']
          : total >= 10 ? [1.1, 'Bon présage', 'XP ×1,1 sur toutes tes quêtes du jour.'] : [1, 'Journée ordinaire', 'Ni bonus ni malus : aujourd\'hui, c\'est toi qui fais la différence.'];
        d20Demo = { de, mod, carac: rbDemo() ? 'Volonté' : 'Intelligence', total, mult: r[0], titre: r[1], texte: r[2] };
      }
      return etat();
    },
    preparerSort(q) { sortDemo = q; return etat(); },
    piegesRegler(L) { if (piegesDemo.pris) throw new Error('Piège : impossible de changer tes pièges tant que tu es pris. Libère-toi d\'abord.'); piegesDemo.liste = (L || []).slice(0, 2); return etat(); },
    piegeTomber(i) { const p = piegesDemo.liste[i]; if (!p) throw new Error('Piège : aucun piège posé.'); pvDemo -= 6; piegesDemo.pris = { nom: p.nom, rep: p.rep, du: today, express: 0, annulable: true }; piegesDemo.libere = null; return etat(); },
    piegeLiberer() { if (!piegesDemo.pris) throw new Error('Piège : tu n\'es pas pris au piège.'); pvDemo += 4; piegesDemo.pris = null; piegesDemo.libere = { par: 'rep', annulable: true }; return etat(); },
    piegeAnnuler() { if (piegesDemo.libere) { pvDemo -= 4; piegesDemo.libere = null; piegesDemo.pris = { nom: piegesDemo.liste[0].nom, rep: piegesDemo.liste[0].rep, du: today, express: 0, annulable: true }; } else if (piegesDemo.pris && piegesDemo.pris.annulable) { pvDemo += 6; piegesDemo.pris = null; } else throw new Error('Piège : rien à annuler aujourd\'hui.'); return etat(); },
    utiliserRestauration() { restauDemo = true; return etat(); },
    saisirHorsLigne(liste) {
      const res = [];
      (liste || []).forEach(x => {
        try { if (x.type === 'd20') this.lancerD20(); else if (x.type === 'undo') this.undoToday(x.quete); else this.logAction(x.quete, x.statut); res.push({ id: x.id, ok: true }); }
        catch (e) { res.push({ id: x.id, ok: false, message: e.message }); }
      });
      return Object.assign(etat(), { horsLigne: res });
    },
    logAction(nom, statut) {
      const q = trouver(nom);
      if (statut === 'Fait') {
        const mult = pvDemo < 40 ? 0.75 : 1; if (!q.jour.fait) pvDemo += q.fois !== undefined ? 10 : 5;
        q.jour.fait++; const g = gain(q) * mult; xp += g; stats[q.carac] += g; if (q.carac2) stats[q.carac2] += g / 2;
        if (q.semaine !== undefined) { q.semaine++; q.derniere = today; }
        if (q.fois !== undefined) q.fois++;
        const o = objectifs.find(o => o.habitude === nom); if (o) o.faites++;
        if (q.serie !== undefined) { q.serieNb++; q.serie = q.serieNb; q.record = Math.max(q.record || 0, q.serie); if (q.nom === 'Maîtrise de la Langue Ancienne' && q.serie === 4) { nouveaux.push({ titre: '🔥 Série 7 jours', texte: q.nom + ' · 4 validations d\'affilée · +75 XP' }); xp += 75; } }
        log.push({ nom, statut, g });
      } else if (statut === 'Raté') { q.jour.rate++; rates++; pvDemo -= etat().regles.pen; log.push({ nom, statut }); }
      else { if (jokers <= 0) throw new Error('Plus de joker cette semaine'); jokers--; q.jour.repos++; log.push({ nom, statut }); }
      return etat();
    },
    undoToday(nom) {
      const i = log.map(l => l.nom).lastIndexOf(nom); if (i < 0) return etat();
      const l = log.splice(i, 1)[0], q = trouver(nom);
      if (l.statut === 'Fait') {
        q.jour.fait--; xp -= l.g; if (!q.jour.fait) pvDemo -= q.fois !== undefined ? 10 : 5; stats[q.carac] -= l.g; if (q.carac2) stats[q.carac2] -= l.g / 2;
        if (q.semaine !== undefined) q.semaine--; if (q.fois !== undefined) q.fois--;
        const o = objectifs.find(o => o.habitude === nom); if (o) o.faites--;
      } else if (l.statut === 'Raté') { q.jour.rate--; rates--; pvDemo += 10; } else { q.jour.repos--; jokers++; }
      return etat();
    }
  };
})();
/* Aperçu : une armurerie de démonstration (le vrai catalogue vient du moteur) */
(function () {
  const CAT = {"liste":[{"id":"cape_rouge","slot":"cape","rarete":"commun","nom":"Cape de laine rouge","butin":true,"saison":"pre","comment":"Coffres et marchand"},{"id":"cape_verte","slot":"cape","rarete":"commun","nom":"Cape du chasseur","butin":true,"saison":"pre","comment":"Coffres et marchand"},{"id":"cape_bleue","slot":"cape","rarete":"commun","nom":"Cape du voyageur","butin":true,"saison":"pre","comment":"Coffres et marchand"},{"id":"bandeau","slot":"tete","rarete":"commun","nom":"Diadème de bronze","saison":"pre","comment":"Palier 2 de la pré-saison"},{"id":"fleurs","slot":"tete","rarete":"commun","nom":"Couronne de fleurs","butin":true,"saison":"pre","comment":"Coffres et marchand"},{"id":"aura_etincelles","slot":"aura","rarete":"rare","nom":"Aura d'étincelles","saison":"pre","comment":"Palier 7 de la pré-saison"},{"id":"tr_etincelles","slot":"trainee","rarete":"rare","nom":"Traînée d'étincelles","saison":"pre","comment":"Palier 4 de la pré-saison"},{"id":"tr_petales","slot":"trainee","rarete":"rare","nom":"Traînée de pétales","butin":true,"saison":"pre","comment":"Coffres et marchand"},{"id":"tr_flammes","slot":"trainee","rarete":"epique","nom":"Traînée de flammes","butin":true,"saison":"reserve","comment":"Une prochaine saison"},{"id":"vi_etoiles","slot":"victoire","rarete":"epique","nom":"Coup de grâce : pluie d'étoiles","butin":true,"saison":"pre","comment":"Coffres et marchand"},{"id":"sc_givre","slot":"sceau","rarete":"commun","nom":"Rune de givre","butin":true,"saison":"pre","comment":"Coffres et marchand"},{"id":"sc_laurier","slot":"sceau","rarete":"rare","nom":"Laurier du vainqueur","butin":true,"saison":"pre","comment":"Coffres et marchand"},{"id":"sc_braise","slot":"sceau","rarete":"epique","nom":"Braise de la forge","butin":true,"saison":"pre","comment":"Coffres et marchand"},{"id":"sc_aube","slot":"sceau","rarete":"legendaire","nom":"Soleil de l'Aube","butin":true,"horsCoffre":true,"prix":400,"saison":"pre","comment":"Chez le marchand"},{"id":"vi_foudre","slot":"victoire","rarete":"legendaire","nom":"Coup de grâce : foudre","butin":true,"saison":"reserve","comment":"Une prochaine saison"},{"id":"fa_dragon","slot":"familier","rarete":"epique","nom":"Dragon de l'Aube","comment":"Une série de 7 jours sur une quête","saison":"pre"},{"id":"fa_loup","slot":"familier","rarete":"epique","nom":"Loup des neiges","butin":true,"saison":"reserve","comment":"Une prochaine saison"},{"id":"fa_chouette","slot":"familier","rarete":"epique","nom":"Chouette astrale","butin":true,"saison":"reserve","comment":"Une prochaine saison"},{"id":"cape_aube","slot":"cape","rarete":"epique","nom":"Cape de l'Aube","comment":"Palier 9 de la pré-saison","saison":"pre"},{"id":"aura_aube","slot":"aura","rarete":"legendaire","nom":"Aura de l'Aube","butin":true,"saison":"pre","comment":"Coffres et marchand"},{"id":"tete_aube","slot":"tete","rarete":"legendaire","nom":"Couronne de l'Aube","comment":"Palier 15 de la pré-saison","saison":"pre"},{"id":"mo_destrier","slot":"monture","rarete":"epique","nom":"Destrier","comment":"Niveau 25","saison":"pre"},{"id":"mo_griffon","slot":"monture","rarete":"legendaire","nom":"Griffon","comment":"Niveau 50","saison":"pre"},{"id":"re_clairiere","slot":"repaire","rarete":"commun","nom":"La clairière","niveau":1,"saison":"pre","comment":"Niveau 1"},{"id":"re_campement","slot":"repaire","rarete":"rare","nom":"Le campement","niveau":10,"saison":"pre","comment":"Niveau 10"},{"id":"re_taverne","slot":"repaire","rarete":"epique","nom":"La taverne","niveau":20,"saison":"pre","comment":"Niveau 20"},{"id":"re_tour","slot":"repaire","rarete":"epique","nom":"La tour","niveau":35,"saison":"pre","comment":"Niveau 35"},{"id":"re_trone","slot":"repaire","rarete":"legendaire","nom":"La salle du trône","niveau":50,"saison":"pre","comment":"Niveau 50"},{"id":"cape_corsaire","slot":"cape","rarete":"epique","nom":"Cape du corsaire","saison":"reserve"},{"id":"plumes","slot":"tete","rarete":"rare","nom":"Coiffe de plumes","saison":"reserve"},{"id":"cornes","slot":"tete","rarete":"epique","nom":"Cornes du conquérant","saison":"reserve"},{"id":"aura_lune","slot":"aura","rarete":"rare","nom":"Aura lunaire","butin":true,"saison":"reserve","comment":"Une prochaine saison"},{"id":"aura_abysses","slot":"aura","rarete":"epique","nom":"Aura des abysses","saison":"reserve"},{"id":"tr_bulles","slot":"trainee","rarete":"rare","nom":"Traînée de bulles","butin":true,"saison":"reserve","comment":"Une prochaine saison"},{"id":"fa_renard","slot":"familier","rarete":"epique","nom":"Renard des braises","butin":true,"saison":"reserve","comment":"Une prochaine saison"},{"id":"fa_golem","slot":"familier","rarete":"epique","nom":"Petit golem","butin":true,"saison":"reserve","comment":"Une prochaine saison"},{"id":"cape_procrastination","slot":"cape","rarete":"epique","nom":"Cape du Sablier","butin":true,"panoplie":"procrastination","saison":"reserve","comment":"Boss du mois"},{"id":"tete_procrastination","slot":"tete","rarete":"legendaire","nom":"Couronne du Sablier","butin":true,"panoplie":"procrastination","saison":"reserve","comment":"Boss du mois"},{"id":"aura_procrastination","slot":"aura","rarete":"legendaire","nom":"Aura du Sablier","butin":true,"panoplie":"procrastination","saison":"reserve","comment":"Boss du mois"},{"id":"cape_dissipation","slot":"cape","rarete":"epique","nom":"Cape des Tourbillons","butin":true,"panoplie":"dissipation","saison":"reserve","comment":"Boss du mois"},{"id":"tete_dissipation","slot":"tete","rarete":"legendaire","nom":"Couronne des Tourbillons","butin":true,"panoplie":"dissipation","saison":"reserve","comment":"Boss du mois"},{"id":"aura_dissipation","slot":"aura","rarete":"legendaire","nom":"Aura des Tourbillons","butin":true,"panoplie":"dissipation","saison":"reserve","comment":"Boss du mois"},{"id":"cape_oubli","slot":"cape","rarete":"epique","nom":"Cape du Néant","butin":true,"panoplie":"oubli","saison":"reserve","comment":"Boss du mois"},{"id":"tete_oubli","slot":"tete","rarete":"legendaire","nom":"Couronne du Néant","butin":true,"panoplie":"oubli","saison":"reserve","comment":"Boss du mois"},{"id":"aura_oubli","slot":"aura","rarete":"legendaire","nom":"Aura du Néant","butin":true,"panoplie":"oubli","saison":"reserve","comment":"Boss du mois"},{"id":"cape_fatigue","slot":"cape","rarete":"epique","nom":"Cape des Brumes","butin":true,"panoplie":"fatigue","saison":"reserve","comment":"Boss du mois"},{"id":"tete_fatigue","slot":"tete","rarete":"legendaire","nom":"Couronne des Brumes","butin":true,"panoplie":"fatigue","saison":"reserve","comment":"Boss du mois"},{"id":"aura_fatigue","slot":"aura","rarete":"legendaire","nom":"Aura des Brumes","butin":true,"panoplie":"fatigue","saison":"reserve","comment":"Boss du mois"},{"id":"cape_doute","slot":"cape","rarete":"epique","nom":"Cape des Mille Yeux","butin":true,"panoplie":"doute","saison":"reserve","comment":"Boss du mois"},{"id":"tete_doute","slot":"tete","rarete":"legendaire","nom":"Couronne des Mille Yeux","butin":true,"panoplie":"doute","saison":"reserve","comment":"Boss du mois"},{"id":"aura_doute","slot":"aura","rarete":"legendaire","nom":"Aura des Mille Yeux","butin":true,"panoplie":"doute","saison":"reserve","comment":"Boss du mois"},{"id":"cape_tentation","slot":"cape","rarete":"epique","nom":"Cape de la Pomme d'Or","butin":true,"panoplie":"tentation","saison":"reserve","comment":"Boss du mois"},{"id":"tete_tentation","slot":"tete","rarete":"legendaire","nom":"Couronne de la Pomme d'Or","butin":true,"panoplie":"tentation","saison":"reserve","comment":"Boss du mois"},{"id":"aura_tentation","slot":"aura","rarete":"legendaire","nom":"Aura de la Pomme d'Or","butin":true,"panoplie":"tentation","saison":"reserve","comment":"Boss du mois"}],"prix":{"commun":40,"rare":100,"epique":250,"legendaire":600},"panoplies":{"procrastination":{"nom":"du Sablier","couleur":"#b48cff","saison":"reserve"},"dissipation":{"nom":"des Tourbillons","couleur":"#5ae6be","saison":"reserve"},"oubli":{"nom":"du Néant","couleur":"#dfe3ff","saison":"reserve"},"fatigue":{"nom":"des Brumes","couleur":"#9fb0e0","saison":"reserve"},"doute":{"nom":"des Mille Yeux","couleur":"#ff5a5a","saison":"reserve"},"tentation":{"nom":"de la Pomme d'Or","couleur":"#ff78aa","saison":"reserve"}},"chemins":{"pre":{"1":{"item":"cape_rouge"},"2":{"item":"bandeau"},"3":{"coffre":"commun"},"4":{"item":"tr_etincelles"},"5":{"coffre":"rare"},"6":{"eclats":60},"7":{"item":"aura_etincelles"},"8":{"coffre":"rare"},"9":{"item":"cape_aube"},"10":{"coffre":"epique"},"11":{"eclats":60},"12":{"coffre":"rare"},"13":{"eclats":60},"14":{"coffre":"legendaire"},"15":{"item":"tete_aube"}}}};
  const arm = { saison: { id: 'pre', nom: 'Pré-saison · le Rodage', paliers: 15, palier: 4, xp: 2180, cout: 500, dansPalier: 180, prochaine: { coffre: 'rare' } },
    possede: ['cape_rouge', 'bandeau', 're_clairiere', 're_campement', 'fa_dragon', 'sc_givre', 'sc_aube', 'dp_liche', 'dpo_liche', 'dp_procrastination', 'dpp_procrastination'], butins: [{ id: 'dpp_procrastination', slot: 'depouille', saison: 'butin', nom: 'Sablier de la Procrastination (platine)', rarete: 'legendaire', comment: 'le mois le mieux tenu de la Compagnie contre La Procrastination' }, { id: 'dp_procrastination', slot: 'depouille', saison: 'butin', nom: 'Sablier de la Procrastination', rarete: 'epique', comment: 'arraché à La Procrastination le 24/11' }, { id: 'dpo_liche', slot: 'depouille', saison: 'butin', nom: 'Griffe de la Liche (or)', rarete: 'legendaire', comment: 'la semaine la mieux tenue de la Compagnie contre La Liche du Scroll' }, { id: 'dp_liche', slot: 'depouille', saison: 'butin', nom: 'Griffe de la Liche', rarete: 'rare', comment: 'arraché à La Liche du Scroll le 03/12' }], eclats: 120, ouverts: 0, joursActifs: 15, recordSerie: 23,
    coffres: [{ source: 'palier|4', type: 'commun', origine: 'Palier 4' }, { source: 'boss|2026-11-12|La Liche du Scroll', type: 'rare', origine: 'La Liche du Scroll' }] };
  /* #defis : le Sac tel qu'il sera en saison à défis (moteur 6.90, A.hautsFaits), sur les objets du Rodage (rien de la saison à venir) :
   * avancement, défi de Compagnie 🤝, défi secret 🤫, objet de boss d'un mois à venir « ??? », objets possédés gagnés. */
  const defisDemo = A => { const T = [['Valider 20 quêtes annexes', 13, 20], ['7 jours d\'affilée sans raté', 5, 7], ['Vaincre 20 boss de la semaine', 6, 20, 1], ['', 0, 1, 0, 1], ['Vaincre le boss du mois', 0, 1, 1, 0, 1], ['Vaincre le boss du mois avant le 20', 0, 1, 1, 0, 0, 1], ['10 coups spéciaux de boss contrés', 0, 10, 1], ['100 quêtes du jour réussies', 87, 100], ['3 semaines solides', 1, 3], ['Obtenir 20 au d20 du jour, 3 fois', 2, 3]];
    const o = {}; CAT.liste.filter(x => x.saison === 'pre').forEach((x, i) => { const ok = A.possede.includes(x.id), t = T[i % T.length];
      o[x.id] = ok ? { t: t[0] || 'Valider une quête un 1er du mois', f: t[2], n: t[2], ok: 1, c: t[3] ? 1 : 0, s: t[4] ? 1 : 0, mystere: 0 }
        : { t: t[0], f: t[1], n: t[2], ok: 0, c: t[3] ? 1 : 0, s: t[4] ? 1 : 0, mystere: t[5] ? 1 : 0, perdu: t[6] ? 1 : 0, d: T.indexOf(t) < 2 ? 1 : 0 }; }); // d : défis de départ (« Tes 3 premiers défis »)
    return { saison: 's1', objets: o }; };
  const ornDemo = { familier: 'fa_dragon' }; // le Dragon de l'Aube porté : les contrôles d'écran le dessinent (série 23 j → Jeune dragon)
  Object.keys(demo).forEach(k => { const f = demo[k]; if (typeof f !== 'function') return;
    demo[k] = function () { const r = f.apply(this, arguments); if (r && r.habitudes && r.heros) { if (!r.titres) r.titres = { choisi: 'golem', liste: [ // titres de l'aperçu, avec leurs compteurs (16/12)
          { id: 'golem', nom: 'Pourfendeur de Golems', desc: 'Abattre un boss de la semaine avec la Compagnie.', obtenu: '2026-11-12', objet: { id: 'et_golem', nom: 'Étendard de la pierre brisée', rarete: 'commun' } },
          { id: 'aventurier', nom: 'Le Baroudeur', desc: '40 quêtes annexes accomplies (hors express).', avance: { n: 37, but: 40, quand: '' }, objet: { id: 'et_aventurier', nom: 'Étendard du voyageur', rarete: 'rare' } },
          { id: 'toucheatout', nom: 'Touche-à-tout', desc: 'Une quête réussie dans chacune des 7 caractéristiques, la même semaine (annexes et express comptent).', avance: { n: 5, but: 7, quand: 'cette semaine' } },
          { id: 'fer', nom: 'Main de fer', desc: '4 semaines solides : au plus 1 raté pour 5 quêtes du jour réussies.', avance: { n: 1, but: 4, quand: '' } },
          { id: 'freres', nom: '???', desc: 'Titre secret : à toi de le découvrir.', secret: true }] }; r.trophees = [{ date: '2026-12-03', nom: 'La Liche du Scroll', visuel: 'liche', type: 'semaine', trophee: 'Écran brisé', xp: 300 }, { date: '2026-11-12', nom: 'La Liche du Scroll', visuel: 'liche', type: 'semaine', trophee: 'Écran brisé', xp: 300 }, { date: '2026-11-08', nom: 'Le Golem de la Flemme', visuel: 'golem', type: 'semaine', trophee: 'Cœur de pierre', xp: 200 }, { date: '2026-10-31', nom: 'La Procrastination', visuel: 'procrastination', type: 'mois', trophee: 'Sablier brisé', xp: 500 }]; r.catalogueCosm = CAT; r.armurerie = JSON.parse(JSON.stringify(arm)); r.armurerie.etendards = [{ id: 'et_golem', slot: 'etendard', saison: 'titre', nom: 'Étendard de la pierre brisée', rarete: 'commun', comment: 'Gagné avec le titre « Pourfendeur de Golems »' }]; r.armurerie.possede.push('et_golem'); if (location.hash === '#defis') r.armurerie.hautsFaits = defisDemo(r.armurerie); if (r.reglages) r.reglages.ornements = Object.assign({}, r.reglages.ornements, ornDemo); } return r; }; });
  /* Un boss de la semaine et un du mois (boss du Rodage, déjà publics), même forme que le moteur (Code.js, état d'un combat) :
   * l'onglet Combat existe ainsi en mode aperçu, et le script de publication le contrôle comme les autres (24/11/2026). */
  const jIso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const bossDemo = r => {
    const n = new Date(), lun = new Date(n.getFullYear(), n.getMonth(), n.getDate() - (n.getDay() + 6) % 7), plus = k => jIso(new Date(lun.getFullYear(), lun.getMonth(), lun.getDate() + k));
    // apprentie (#trois, Lyra) : comme le moteur, ce sont les deux autres qui frappent ; elle n'a aucun coup
    const moi = r.apprenti ? 'Theron Corvane' : r.heros, lui = r.apprenti ? 'Kael' : ((demo.getHeros() || []).find(h => h.nom !== moi) || {}).nom || 'ton compagnon d\'armes';
    const auj = jIso(n), dem = jIso(new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1));
    const coups = [{ date: auj, heros: moi, quete: 'Lire 20 pages', type: 'coup', valeur: 312, faible: true, resiste: false, lien: true },
      { date: auj, heros: lui, quete: 'Course à pied', type: 'coup', valeur: 268, faible: false, resiste: false, lien: true },
      { date: plus(0), heros: lui, quete: 'Sommeil', type: 'riposte', valeur: 180 },
      { date: plus(0), heros: moi, quete: 'Anglais', type: 'coup', valeur: 205, faible: false, resiste: true }];
    // rang 7 (Théo, 09/12 : un boss qui revient a une étoile de plus, sans plafond) : l'aperçu montre « ★×7 » ; le boss du mois a 2 étoiles (champ etoiles, moteur 6.64)
    const semaine = { coups, type: 'semaine', nom: 'La Liche du Scroll', rang: 7, faible: 'Intelligence', resiste: 'Sagesse', debut: plus(0), fin: plus(6),
      pvMax: 3200, pv: 1420, riposte: 180, degats: { [moi]: 1030, [lui]: 930 }, statut: 'En cours', vaincuLe: '', xp: 600, visuel: 'liche',
      incarne: 'Le défilement sans fin', description: 'Elle se nourrit des minutes perdues à faire défiler l\'écran.', conseil: 'Pose le téléphone, ouvre un livre.', trophee: '',
      nouvellesRegles: true, stade: 1, nomStade: 'La Liche du Scroll', teinte: 0, attribut: '', phase: 'normal', sbire: null, enhardi: '', coupDuJour: null,
      coupDemain: null, capacites: [], // boss simples (moteur 7.43, Théo 31/12) : ni coup spécial, ni armure
      // moteur 6.40 (décision de Théo du 01/12) : armure du lundi-mardi, « le boss apprend », soin par raté ; l'aperçu les montre pour que les contrôles d'écran les voient
      armure: null, regulateur: { mult: 1.1, facteur: 1.1, raison: 'le précédent est tombé mercredi : +10 %', plancher: 2900 }, riposteParRate: 0.005,
      // moteur 6.45 (Théo, 01/12) : compteur en direct (projectionBoss_) ; lundi : trop tôt, ensuite il tombe dimanche, 1 annexe chacun de plus → samedi
      projection: auj === plus(0) ? { pvReste: 1420, jourChute: plus(6), pvFin: 0, annexesPour: { vendredi: 2, samedi: 1, dimanche: 0 }, annexesAvecExpress: null, heros: 2, base: 'rythme', fiable: false, gardeFou: true }
        : { pvReste: 1420, jourChute: plus(6), pvFin: 0, annexesPour: { vendredi: auj <= plus(4) ? 2 : null, samedi: auj <= plus(5) ? 1 : null, dimanche: 0 }, annexesAvecExpress: { vendredi: null, samedi: null, dimanche: null }, heros: 2, base: 'mixte', fiable: true, gardeFou: false,
          parCran: [[-2, 4], [-1, 5], [0, 6], [1, 6], [2, null]].map(([cran, j]) => ({ cran, jourChute: j == null ? null : plus(j), actuel: cran === 0 })) } }; // moteur 6.70 : effet d'un cran sur le boss en cours
    const m1 = jIso(new Date(n.getFullYear(), n.getMonth(), 1)), mFin = jIso(new Date(n.getFullYear(), n.getMonth() + 1, 0));
    const mois = { coups: coups.slice(0, 2), type: 'mois', nom: 'La Procrastination', rang: 0, etoiles: 2, faible: 'Endurance', resiste: 'Charisme', debut: m1, fin: mFin,
      pvMax: 14000, pv: 9800, riposte: 540, degats: { [moi]: 2300, [lui]: 1900 }, statut: 'En cours', vaincuLe: '', xp: 2000, visuel: 'procrastination',
      incarne: 'Le « je le ferai demain »', description: 'Plus on la repousse, plus elle grandit.', conseil: 'Commence par cinq minutes.', trophee: '',
      nouvellesRegles: true, stade: 1, nomStade: 'La Procrastination', teinte: 0, attribut: '', phase: 'normal', sbire: null, enhardi: '', coupDuJour: null, coupDemain: null,
      capacites: [], armure: null, regulateur: null, riposteParRate: 0.00125, renforce: { le: plus(1) < auj ? plus(1) : auj, pvAvant: 11000 },
      projection: { pvReste: 9800, jourChute: null, pvFin: 1300, annexesPour: { fin: 2 }, annexesAvecExpress: null, heros: 2, base: 'mixte', fiable: n.getDate() >= 8, gardeFou: false } };
    // à trois (08/12) : qui est dans chaque combat (comme le moteur 6.56) ; en janvier, les trois frappent (l'avocat : la barre à trois couleurs doit être contrôlée)
    if (location.hash === '#trois' || location.hash === '#troisjanvier') {
      const tous = ['Theron Corvane', 'Kael', 'Lyra'], tiers = tous.filter(h => h !== moi && h !== lui)[0];
      if (location.hash === '#troisjanvier') {
        [semaine, mois].forEach(b => { b.combattants = tous.slice(); b.degats[tiers] = b.type === 'mois' ? 1200 : 640; });
        semaine.coups.unshift({ date: auj, heros: tiers, quete: 'Gammes', type: 'coup', valeur: 140, faible: false, resiste: false, lien: true });
      } else [semaine, mois].forEach(b => { b.combattants = ['Theron Corvane', 'Kael']; });
    }
    return { semaine, mois, regles: { faible: 1.2, faibleMage: 1.2, resiste: 0.8, sort: 1.2, annexeRoublard: 1.2, ripSemaine: 0.005, ripMois: 0.00125 } };
  };
  Object.keys(demo).forEach(k => { const f = demo[k]; if (typeof f !== 'function' || k === 'getHeros') return;
    demo[k] = function () { const r = f.apply(this, arguments); if (r && r.habitudes && r.heros && !r.boss) r.boss = bossDemo(r); return r; }; });
  demo.enregistrerTenue = (i, nom, seul) => { const x = tenDemo.l[i - 1]; tenDemo.l[i - 1] = { nom: nom || (x && x.nom) || 'Tenue ' + i, o: seul && x ? x.o : Object.assign({}, ornDemo) }; if (!seul) tenDemo.cur = i; return demo.getState(); };
  demo.porterTenue = (i, o) => { Object.keys(ornDemo).forEach(k => delete ornDemo[k]); Object.assign(ornDemo, o); tenDemo.cur = i; return demo.getState(); };
  demo.viserObjet = id => { tenDemo.vise = id || ''; return demo.getState(); };
  demo.viderTenue = i => { tenDemo.l[i - 1] = null; if (tenDemo.cur === i) tenDemo.cur = 0; return demo.getState(); };
  demo.equiperOrnement = (slot, id) => { ornDemo[slot] = id || ''; return demo.getState(); };
  demo.ouvrirCoffre = src => { const c = arm.coffres.shift(); const item = ['tr_petales', 'cape_procrastination', 'fa_loup'][arm.ouverts++ % 3];
    if (!arm.possede.includes(item)) arm.possede.push(item); const e = demo.getState(); e.coffreOuvert = { source: src, type: c ? c.type : 'rare', origine: c ? c.origine : '', item, eclats: 0 }; return e; };
  demo.acheterCosmetique = id => { arm.possede.push(id); arm.eclats -= 100; return demo.getState(); };
})();
/* Grimoire de l'aperçu (Théo, 01/12/2026) : « Mes quêtes » et le Journal de l'XP, même forme que le moteur 6.41 (etat.mesQuetes, journalXp).
 * Quatre quêtes inventées (celles de l'aperçu), une en pause, un changement prévu, une proposition d'objectif ; huit semaines de faux chiffres. */
(function () {
  const jIso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const n0 = new Date(), auj = jIso(n0), plus = k => jIso(new Date(n0.getFullYear(), n0.getMonth(), n0.getDate() + k));
  const lun = plus(-((n0.getDay() + 6) % 7)), l1 = plus(7 - (n0.getDay() + 6) % 7), l2 = plus(14 - (n0.getDay() + 6) % 7);
  const lunPlus = k => { const d = new Date(lun.slice(0, 4), Number(lun.slice(5, 7)) - 1, Number(lun.slice(8)) + k); return jIso(d); };
  let nId = 1; const id = () => 'pdemo' + nId++;
  const MQ = { pauses: { 'Forger l\'armure': { debut: plus(-3), fin: '', reprise: '' } }, prevus: [{ id: id(), quete: 'La Course des Éclaireurs', champ: 'jours', avant: 'Lun, Mer, Sam', apres: 'Lun, Mer, Ven', effet: l1 }],
    ajouts: [], cibles: { 'La Course des Éclaireurs': [35, 'min'], 'Forger l\'armure': [20, 'min'], 'Maîtrise de la Langue Ancienne': [20, 'min'], 'Le Couvre-feu du Mage': [] },
    props: [{ quete: 'Maîtrise de la Langue Ancienne', sous: 'Anglais 20 min', sens: 'monter', de: 20, vers: 25, unite: 'min', galon: { niveau: 2, record: 20, rang: 'Émérite', max: false }, niveau: { de: 12, deNom: 'Normal', vers: 10, versNom: 'Normal' } },
      { quete: 'La Course des Éclaireurs', sous: '', sens: 'niveau', niveau: { de: 18, deNom: 'Dur', vers: 14, versNom: 'Exigeant' } }], vu: null, noms: {}, suppr: [],
    // niveau de chaque quête (Théo, 01/12, 23 h : barème sur 25) ; la Langue Ancienne a un DD non standard (« Normal · 12/25 »)
    ddA: { 'Taverne de la Compagnie': 6, 'Déchiffrer un grimoire': 8, 'L\'Alchimie des fourneaux': 5, 'Pèlerinage aux Anciens': 15 },
    dd: { 'La Course des Éclaireurs': 18, 'Maîtrise de la Langue Ancienne': 12, 'Le Couvre-feu du Mage': 6, 'Forger l\'armure': 14 },
    histo: [{ id: 'pdemo0', le: plus(-3), quete: 'Forger l\'armure', champ: 'pause', avant: '', apres: '', effet: plus(-3), statut: 'appliqué', origine: 'app', applique: plus(-3) }] };
  // Rangs des quêtes (Théo, 01/12/2026 ; moteur 6.44) : une quête Aguerri, une Chevronné, une Novice, la quête commune sans rang
  const GAL = { 'La Course des Éclaireurs': [1, 35, 'min', false], 'Maîtrise de la Langue Ancienne': [2, 20, 'min', false], 'Forger l\'armure': [3, 25, 'min', false] }; // Forger l'armure : Émérite (en pause dans l'aperçu)
  const galon = nom => { const g = GAL[nom]; if (!g) return null; const N = ['Novice', 'Aguerri', 'Chevronné', 'Émérite'];
    return { niveau: g[0], nom: N[g[0]], record: g[1], unite: g[2], depuis: g[0] ? plus(-21) : '', max: g[0] >= 3, constance: g[3], prevu: null,
      prog: g[0] >= 3 ? null : { reussites: g[0] === 1 ? 4 : 7, sur: 9, semaines: 3, surSem: 6 } }; };
  const fois = q => q.type === 'Routine' ? String(q.jours || '').split(',').filter(x => x.trim()).length : q.type === 'Semaine' ? Math.min(7, Number(q.tousLes) || 0) : Number(q.tousLes) > 0 ? 7 / Number(q.tousLes) : 0;
  const ddDe = nom => MQ.dd[nom] || 10;
  const mesQuetes = r => {
    const fav = c => c === r.classe.fav1 || c === r.classe.fav2;
    const actives = r.habitudes.filter(h => !MQ.pauses[h.nom]), n = actives.reduce((t, h) => t + fois(h), 0), poids = actives.reduce((t, h) => t + fois(h) * ddDe(h.nom), 0);
    const D = Math.max(poids, 70, n > 0 ? poids * 7 / n : 0), part = dd => 1500 * dd / D, base = part(10); // les deux planchers du moteur
    const quetes = r.habitudes.map(h => { const P = MQ.pauses[h.nom], c = MQ.cibles[h.nom] || [];
      return { nom: h.nom, sous: h.sous, carac: h.carac, carac2: h.carac2, categorie: h.categorie, type: h.type, jours: h.jours, tousLes: h.tousLes, cible: c[0] || '', unite: c[1] || '',
        enPause: !!P && P.debut <= auj, pause: P ? { debut: P.debut, fin: P.fin, reprise: P.reprise } : null, partagee: h.nom === 'Le Couvre-feu du Mage', carnet: /course/i.test(h.nom) ? 'run' : null,
        dd: ddDe(h.nom), fois: Math.round(fois(h) * 1000) / 1000, xpParReussite: Math.round(part(ddDe(h.nom)) * (fav(h.carac) ? 1.1 : 1)), horsEnveloppe: !!P, galon: galon(h.nom), prevus: MQ.prevus.filter(p => p.quete === h.nom).map(p => ({ id: p.id, champ: p.champ, avant: p.avant, apres: p.apres, effet: p.effet })) }; });
    MQ.ajouts.forEach(a => quetes.push(Object.assign({ enPause: false, pause: null, partagee: false, carnet: null, xpParReussite: null, aVenir: a.effet, prevus: [{ id: a.id, champ: 'ajout', avant: '', apres: {}, effet: a.effet }] }, a.q)));
    return { quetes, supprimees: MQ.suppr.slice().reverse(), prochainsLundis: [l1, l2], historique: MQ.histo.slice(-8).reverse(), limite: { max: 40, utilisees: 9 + MQ.ajouts.length },
      enveloppe: { lundi: lun, n: Math.round(n * 1000) / 1000, poids: Math.round(poids * 1000) / 1000, plancher: 70, xp: Math.round(base), total: poids > 0 ? Math.round(1500 * poids / D) : 0 }, // l'aperçu montre la règle du 14/12 (le moteur envoie null avant)
      enveloppeProchaine: { lundi: l1, n: Math.round(n * 1000) / 1000, poids: Math.round(poids * 1000) / 1000, plancher: 70, q: {} },
      niveaux: [{ nom: 'Facile', dd: 6 }, { nom: 'Normal', dd: 10 }, { nom: 'Exigeant', dd: 14 }, { nom: 'Dur', dd: 18 }, { nom: 'Épique', dd: 22 }], ddMin: 5, ddMax: 25,
      uniqueDepuis: '2026-12-14', modeUniqueDepuis: '2026-12-14', propositions: MQ.props.slice(), vu: { 'regles-2026-12b': MQ.vu } };
  };
  const ligne = (quete, champ, avant, apres, effet, statut) => { const x = { id: id(), le: auj, quete, champ, avant, apres, effet, statut, origine: 'app', applique: statut === 'appliqué' ? auj : '' }; MQ.histo.push(x); return x; };
  Object.keys(demo).forEach(k => { const f = demo[k]; if (typeof f !== 'function' || k === 'getHeros') return;
    demo[k] = function () { const r = f.apply(this, arguments);
      if (r && r.habitudes && r.heros && r.classe && !r.mesQuetes) {
        r.habitudes = r.habitudes.filter(h => !MQ.suppr.some(x => x.nom === h.nom));
        r.habitudes.forEach(h => { const P = MQ.pauses[h.nom]; if (P && P.debut <= auj) { h.enPause = true; h.aFaire = false; } if (MQ.noms[h.nom]) h.sous = MQ.noms[h.nom]; h.galon = galon(h.nom);
          const c = MQ.cibles[h.nom]; if (c && c[0]) { h.cible = c[0]; h.unite = c[1]; } });
        r.mesQuetes = mesQuetes(r);
        // annexes et épiques modifiables (10/12) : copiées une fois de l'aperçu, puis modifiées ici
        if (!MQ.ed) MQ.ed = { annexes: (r.annexes || []).filter(a => !a.entrainement).map(a => ({ nom: a.nom, sous: a.sous || '', categorie: a.categorie || 'Perso', carac: a.carac, carac2: a.carac2 || '', dd: MQ.ddA[a.nom] || 10,
            repetable: a.repetable !== false, frequence: a.repetable === false ? 'Non' : 'Oui', echeance: a.echeance || '', fois: a.fois || 0, statut: 'Disponible', modifiable: true, commune: false, speciale: false })),
          epiques: (r.objectifs || []).map(o => ({ nom: o.nom, sous: o.sous || '', categorie: o.categorie || 'Perso', habitude: o.habitude, debut: o.debut, echeance: o.echeance, visees: o.visees, recompense: o.recompense, faites: o.faites, statut: 'Dans les temps', modifiable: true })) };
        r.mesQuetes.edition = { annexes: MQ.ed.annexes.map(a => Object.assign({}, a)), epiques: MQ.ed.epiques.map(e => Object.assign({}, e)),
          liables: r.habitudes.map(h => h.nom).concat(MQ.ed.annexes.filter(a => a.frequence !== 'Non').map(a => a.nom)), epiqueBornes: { dureeMin: 28, dureeMax: 366, seancesMin: 2, enCoursMax: 6, gelFin: 30 }, annexesJour: { max: 3, depuis: '2026-12-11', ddMaxApp: 15 } }; }
      return r; }; });
  demo.planifierQuete = chg => {
    chg = chg || {}; const c = chg.champs || {}, L = [l1, l2], e = L[Number(chg.effet) || 0];
    if (chg.action === 'ajouter') {
      if (!c.nom) throw new Error('Le nom de la quête est vide.');
      const q = { nom: c.nom, sous: c.sous || '', carac: c.carac, carac2: c.carac2 || '', categorie: c.categorie || 'Perso', type: c.type, jours: c.jours || '', tousLes: Number(c.tousLes) || 0, cible: c.cible || '', unite: c.unite || '', dd: Number(c.dd) || 10 };
      const x = ligne(c.nom, 'ajout', '', '', e, 'prévu'); MQ.ajouts.push({ id: x.id, effet: e, q });
    } else if (chg.action === 'modifier') {
      if (chg.quete === 'Le Couvre-feu du Mage') throw new Error('Quête commune : tu peux seulement la mettre en pause pour toi (le reste se décide à deux).');
      Object.keys(c).forEach(ch => { if (ch === 'sous') { const h = demo.getState().habitudes.find(x => x.nom === chg.quete); ligne(chg.quete, 'sous', h ? h.sous : '', c.sous, auj, 'appliqué'); MQ.noms[chg.quete] = c.sous; return; }
        MQ.prevus = MQ.prevus.filter(p => !(p.quete === chg.quete && p.champ === ch));
        const x = ligne(chg.quete, ch, '', c[ch], e, 'prévu'); MQ.prevus.push({ id: x.id, quete: chg.quete, champ: ch, avant: '', apres: c[ch], effet: e }); });
    } else if (chg.action === 'pause') {
      const d = chg.effet === 'maintenant' ? auj : e; MQ.pauses[chg.quete] = { debut: d, fin: '', reprise: c.reprise || '' }; ligne(chg.quete, 'pause', '', c.reprise || '', d, d <= auj ? 'appliqué' : 'prévu');
    } else if (chg.action === 'reprendre') { delete MQ.pauses[chg.quete]; ligne(chg.quete, 'reprise', '', auj, auj, 'appliqué'); }
    else if (chg.action === 'supprimer') { const a = MQ.ajouts.find(x => x.q.nom === chg.quete), h = demo.getState().habitudes.find(x => x.nom === chg.quete);
      if (a) MQ.ajouts = MQ.ajouts.filter(x => x !== a); else { if (MQ.ed.epiques.some(x => x.habitude === chg.quete)) throw new Error('Elle compte pour une quête épique : change ou abandonne d\'abord l\'épique'); MQ.suppr.push({ nom: chg.quete, sous: (h && h.sous) || '', le: auj }); ligne(chg.quete, 'suppression', '', '', auj, 'appliqué'); } }
    else if (chg.action === 'restaurer') { MQ.suppr = MQ.suppr.filter(x => x.nom !== chg.quete); ligne(chg.quete, 'restauration', '', '', auj, 'appliqué'); }
    else throw new Error('Choisis ajouter, modifier, pause ou reprendre.');
    return demo.getState();
  };
  const ecartJ = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
  const xpEp = (deb, ech, n, dd, pl) => { const m = Math.min(12, Math.max(1, ecartJ(deb, ech) / 30.44)), d = Math.min(22, Math.max(6, dd || 10));
    let x = Math.min(3000, Math.max(250, Math.round(250 * m * ((d + 15) / 30) * (0.5 + 0.5 * Math.min(1, n / m)) / 50) * 50)); if (pl) x = Math.min(x, Math.round(pl.xp * Math.min(1, n / pl.visees) / 50) * 50); return x; };
  demo.modifierAnnexe = chg => { demo.getState(); const c = chg.champs || {}, A = MQ.ed.annexes;
    if (chg.action === 'ajouter') { if (!c.nom) throw new Error('Donne un nom à ta quête'); if ((c.dd || 10) > 15) throw new Error('Niveau : Exigeant (15/25) au plus pour une annexe'); if (A.some(a => a.nom.toLowerCase() === c.nom.toLowerCase())) throw new Error('Une quête porte déjà ce nom');
      A.push({ nom: c.nom, sous: '', categorie: c.categorie || 'Perso', carac: c.carac, carac2: c.carac2 || '', dd: c.dd || 10, repetable: c.repetable !== false, frequence: c.repetable === false ? 'Non' : 'Oui', echeance: c.echeance || '', fois: 0, statut: 'Disponible', modifiable: true, commune: false, speciale: false });
    } else { const a = A.find(x => x.nom === chg.quete); if (!a) throw new Error('Quête introuvable');
      if (chg.action === 'retirer') { if (MQ.ed.epiques.some(e => e.habitude === a.nom)) throw new Error('Elle compte pour une quête épique : change ou abandonne d\'abord l\'épique'); MQ.ed.annexes = A.filter(x => x !== a); }
      else { Object.assign(a, c); if ('repetable' in c) a.frequence = c.repetable ? 'Oui' : 'Non'; } }
    return demo.getState(); };
  demo.modifierEpique = chg => { demo.getState(); const c = chg.champs || {}, P = MQ.ed.epiques;
    const ddL = n => { const x = MQ.ed.annexes.find(y => y.nom === n); return MQ.dd[n] || (x && x.dd) || 10; };
    if (chg.action === 'ajouter') { if (!c.nom) throw new Error('Donne un nom à ta quête épique'); if (c.debut < auj) throw new Error('Une nouvelle quête épique commence aujourd\'hui ou plus tard');
      const j = ecartJ(c.debut, c.echeance); if (j < 28 || j > 366) throw new Error('Une quête épique dure de 28 jours à un an');
      P.push({ nom: c.nom, sous: '', categorie: 'Perso', habitude: c.habitude, debut: c.debut, echeance: c.echeance, visees: c.visees, recompense: xpEp(c.debut, c.echeance, c.visees, ddL(c.habitude)), faites: 0, statut: c.debut > auj ? 'À venir' : 'Dans les temps', modifiable: true });
    } else { const e = P.find(x => x.nom === chg.quete); if (!e) throw new Error('Quête épique introuvable');
      if (chg.action === 'abandonner') MQ.ed.epiques = P.filter(x => x !== e);
      else { if (c.visees <= e.faites) throw new Error('Tu as déjà ' + e.faites + ' séances : vise au moins ' + (e.faites + 1));
        const pl = { xp: e.recompense, visees: e.visees }; Object.assign(e, c); const j = ecartJ(e.debut, e.echeance); if (j < 28 || j > 366) throw new Error('Une quête épique dure de 28 jours à un an');
        e.recompense = xpEp(e.debut, e.echeance, e.visees, ddL(e.habitude), pl); } }
    return demo.getState(); };
  demo.annulerChangement = i => { const n = MQ.prevus.length + MQ.ajouts.length; MQ.prevus = MQ.prevus.filter(p => p.id !== i); MQ.ajouts = MQ.ajouts.filter(a => a.id !== i);
    if (n === MQ.prevus.length + MQ.ajouts.length) throw new Error('Changement introuvable.'); MQ.histo.forEach(h => { if (h.id === i) h.statut = 'annulé'; }); return demo.getState(); };
  demo.repondreProposition = (q, oui) => { const p = MQ.props.find(x => x.quete === q); if (!p) throw new Error('Aucune proposition pour cette quête.');
    MQ.props = MQ.props.filter(x => x !== p);
    if (oui === 'niveau' || (oui && p.sens === 'niveau')) { const x = ligne(q, 'dd', p.niveau.de, p.niveau.vers, l1, 'prévu'); MQ.prevus.push({ id: x.id, quete: q, champ: 'dd', avant: String(p.niveau.de), apres: String(p.niveau.vers), effet: l1 }); }
    else if (oui) { const x = ligne(q, 'cible', p.de, p.vers, l1, 'prévu'); MQ.prevus.push({ id: x.id, quete: q, champ: 'cible', avant: p.de, apres: p.vers, effet: l1 }); } return demo.getState(); };
  demo.marquerVu = cle => { MQ.vu = auj; return { cle, le: auj }; };
  const plusJ = (d, n) => { const t = new Date(d + 'T12:00:00'); t.setDate(t.getDate() + n); return t.toISOString().slice(0, 10); };
  demo.journalXp = () => {
    const fil = [[0, 'Maîtrise de la Langue Ancienne', 'quotidien', 143, [['semaine', 150, true, false, 0.5, true]]], [0, 'Déchiffrer un grimoire', 'annexes', 180, [['semaine', 95, false, false, 0.5, true], ['mois', 189, false, false, null, true]]],
      [-1, 'La Course des Éclaireurs', 'quotidien', 130, [['semaine', 33, false, true, 0.5, false]]], [-1, 'Série 7 jours', 'series', 75, []], [-2, 'Le Couvre-feu du Mage', 'quotidien', 130, [['mois', 137, false, false, null, true]]],
      [-3, 'Taverne de la Compagnie', 'annexes', 135, [['semaine', 142, false, false, null, true]]], [-3, 'Maîtrise de la Langue Ancienne', 'quotidien', 143, [['semaine', 286, true, false, null, false]]],
      [-4, 'Pacte : zéro raté', 'pacte', 150, []], [-5, 'La Course des Éclaireurs', 'quotidien', 130, [['semaine', 130, false, false, null, true]]], [-6, 'Le Couvre-feu du Mage', 'quotidien', 130, []],
      [-7, 'L\'Alchimie des fourneaux', 'annexes', 113, []], [-8, 'La Course des Éclaireurs', 'quotidien', 120, []], [-9, 'Maîtrise de la Langue Ancienne', 'quotidien', 110, []], [-10, 'Encouragement de ton compagnon d\'armes', 'encouragements', 10, []], [-11, 'Le Couvre-feu du Mage', 'quotidien', 60, []]]
      .map(([k, q, s, xp, cs]) => ({ date: plus(k), quete: q, source: s, xp, note: '', coups: cs.map(([type, degats, faible, resiste, armure, lien]) => ({ boss: type === 'mois' ? 'La Procrastination' : 'La Liche du Scroll', type, degats, faible, resiste, armure, lien, talent: '' })) }))
      .filter(f => f.date <= auj);
    const W = [[980, 640], [1420, 910], [1290, 520], [1500, 1180], [1130, 300], [870, 760], [1460, 1040], [1210, 450]];
    return { semaine: { lundi: lun, quotidien: 980, prevu: 1500, extras: { annexes: 428, boss: 0, series: 75, pacte: 150, defis: 0, encouragements: 10, d20: 48, classe: 62, effets: -35, autres: 0 } },
      fil, semaines: W.map((w, k) => ({ lundi: lunPlus(-7 * k), quotidien: w[0], prevu: 1500, extras: w[1], total: w[0] + w[1], jours: [.16, .2, .11, .15, .18, .12, .08].map((p, j) => plusJ(lunPlus(-7 * k), j) > auj ? 0 : k < 2 ? fil.filter(f => f.date === plusJ(lunPlus(-7 * k), j)).reduce((t, f) => t + f.xp, 0) : Math.round(p * (w[0] + w[1]))) })) };
  };
})();
/* Annexe express du jour de l'aperçu (Théo, 01/12/2026 ; même forme que le moteur 6.42 : etat.express, expressAutreIdee, expressEcarter).
 * Une caractéristique par jour de la semaine, idées de la liste fixe du moteur ; non faite au départ. */
(function () {
  const IDEES = { Force: ['10 pompes', '20 squats', '30 secondes de gainage', 'Porter ou ranger quelque chose de lourd'],
    Endurance: ['5 minutes de marche rapide', 'Monter deux étages à pied', '1 minute de jumping jacks', '2 minutes de montées de genoux'],
    Agilité: ['3 minutes d\'étirements', '1 minute en équilibre sur chaque pied', '2 minutes de jonglage avec une balle', 'Délier épaules et nuque 2 minutes'],
    Intelligence: ['Apprendre 3 mots d\'anglais', 'Lire un article de fond', '5 minutes d\'un tuto sur un sujet nouveau', 'Une grille de sudoku ou de mots'],
    Sagesse: ['Lire 5 pages', '3 minutes de respiration lente', 'Noter 3 bonnes choses d\'hier', '5 minutes au calme, sans écran'],
    Volonté: ['Ranger 5 minutes', 'Faire la petite tâche repoussée', 'Vider 10 mails', 'Préparer ses affaires de demain'],
    Charisme: ['Envoyer un message à un proche', 'Appeler un proche 5 minutes', 'Faire un vrai compliment', 'Remercier quelqu\'un par écrit'] };
  const ORDRE = ['Volonté', 'Force', 'Sagesse', 'Endurance', 'Charisme', 'Agilité', 'Intelligence']; // lundi → dimanche
  const nomEx = c => 'Express ' + (/^[AEIOUÉ]/.test(c) ? 'd\'' : 'de ') + c;
  const jIso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const caracDu = d => ORDRE[(d.getDay() + 6) % 7];
  const ecartees = [], X = { k: 0, fait: false, texte: '', g: 0 };
  const idees = c => IDEES[c].filter(t => !ecartees.includes(t));
  const etatEx = r => { const c = caracDu(new Date()), L = idees(c), fav = r.classe && (r.classe.fav1 === c || r.classe.fav2 === c);
    return { date: r.today, carac: c, nom: nomEx(c), texte: X.fait ? X.texte : L[X.k % L.length], xp: Math.round(45 * (fav ? 1.1 : 1)), fait: X.fait, idees: L.length, dd: 3 }; };
  Object.keys(demo).forEach(k => { const f = demo[k]; if (typeof f !== 'function' || k === 'getHeros') return;
    demo[k] = function () { const r = f.apply(this, arguments); if (r && r.habitudes && r.heros && !('express' in r)) r.express = etatEx(r); return r; }; });
  const log = demo.logAction, undo = demo.undoToday;
  demo.logAction = function (nom, statut) {
    const e = demo.getState().express; if (!/^Express d/.test(String(nom))) return log.apply(this, arguments);
    if (statut !== 'Fait') throw new Error('Express : elle se valide seulement comme faite (ni raté ni joker).');
    if (nom !== e.nom) throw new Error('Express : celle du jour est « ' + e.nom + ' ».');
    if (X.fait) throw new Error('Express : déjà faite ce jour-là.');
    X.fait = true; X.texte = e.texte; return demo.getState();
  };
  demo.undoToday = function (nom) { if (/^Express d/.test(String(nom))) { X.fait = false; return demo.getState(); } return undo.apply(this, arguments); };
  demo.expressAutreIdee = () => { if (X.fait) throw new Error('Express : déjà faite aujourd\'hui, l\'idée ne change plus.'); X.k++; return demo.getState(); };
  demo.expressEcarter = t => { const c = Object.keys(IDEES).find(x => IDEES[x].includes(t)); if (!c) throw new Error('Express : idée inconnue.');
    if (!ecartees.includes(t)) { if (idees(c).length <= 1) throw new Error('Express : garde au moins une idée pour cette caractéristique.'); ecartees.push(t); } return demo.getState(); };
  const jr = demo.journalRecent; // chaque jour dit quelle express il accepte (corrigerJour)
  demo.journalRecent = function () { const J = jr.apply(this, arguments);
    J.jours.forEach(j => { const c = caracDu(new Date(j.date + 'T12:00:00')); j.express = { nom: nomEx(c), carac: c }; });
    const hier = J.jours[1]; if (hier) hier.saisies.push({ quete: hier.express.nom, statut: 'Fait', note: 'Idée : ' + IDEES[hier.express.carac][0], xp: 45 });
    return J; };
  const jx = demo.journalXp; // rubrique à part « express » des extras (moteur 6.42)
  demo.journalXp = function () { const J = jx.apply(this, arguments); J.semaine.extras.express = 135; return J; };
})();
/* Entraînement de l'aperçu : « Une autre idée » et « Ne plus me proposer » (moteur 7.28, Théo 30/12) */
(function () {
  let L = ['20 pompes, en plusieurs fois si besoin', '3 séries de 15 squats', 'Porter tes courses à pied, sans chariot'];
  Object.keys(demo).forEach(k => { const f = demo[k]; if (typeof f !== 'function' || k === 'getHeros') return;
    demo[k] = function () { const r = f.apply(this, arguments), a = r && r.habitudes && (r.annexes || []).find(x => x.entrainement); if (a) { a.sous = L[0]; a.idees = L.length; a.suivantes = L.slice(1); } return r; }; });
  demo.entrAutreIdee = () => { L = L.slice(1).concat(L[0]); return demo.getState(); };
  demo.entrEcarter = (nom, t) => { if (L.length <= 1) throw new Error('Rien à changer : garde au moins une idée pour cette caractéristique.'); L = L.filter(x => x !== t); return demo.getState(); };
})();
/* Jet de sauvegarde (moteur 6.49, app 16.7, Théo 04/12 : lancé automatiquement au raté, révélé au toucher) : deux ratés dont le dé est déjà lancé,
 * pas encore vus : hier (raté, 8 + 1), avant-hier (réussi, 14 + 1) ; « Compris » les retire */
(() => {
  const vus = {};
  const jour = (r, n) => { const h = new Date(r.today + 'T12:00:00'); h.setDate(h.getDate() - n); return h.toISOString().slice(0, 10); };
  const jets = r => { const pen = Number((r.regles || {}).pen) || 8, perdus = Math.floor(pen * 3 / 4);
    return [[2, 'La Course des Éclaireurs', 14, 'reussie', perdus], [1, 'Le Couvre-feu du Mage', 8, 'ratee', pen]].map(([n, q, de, res, p]) => { const d = jour(r, n);
      return { id: d + '|' + q, date: d, quete: q, carac: 'Endurance', score: 12, de, mod: 1, total: de + 1, res, dd: 10, pen, perdus: p, rendus: pen - p, esquive: false, auto: false, lance: true, vu: false, mode: 'auto' }; }); };
  Object.keys(demo).forEach(k => { const f = demo[k]; if (typeof f !== 'function' || k === 'getHeros') return;
    demo[k] = function () { const r = f.apply(this, arguments); if (r && r.habitudes && r.heros && !('jets' in r)) r.jets = jets(r).filter(j => !vus[j.id]); return r; }; });
  const mv = demo.marquerVu; // « Compris » : 'jet|date|quête'
  demo.marquerVu = cle => { const m = /^jet\|(.+)$/.exec(String(cle || '')); if (!m) return mv(cle); vus[m[1]] = true; return { cle, le: demo.getState().today }; };
})();
/* Congé d'un compagnon (moteur 6.65, Théo 09/12 : « je joue seul ») : même forme que le moteur (etat_, congesPourApp_, accueilConge_).
 * #duo : les Réglages de Theron montrent « Congés de la Compagnie » (Kael présent) ; #solo : Kael est en congé, Theron joue seul ;
 * #conge : l'accueil de Kael pendant son congé (sa clé n'ouvre que ça) ; #prevu : congé demandé, il commence lundi prochain (état « part »).
 * Le congé de #solo commence ce lundi : le boss de la semaine est pour un ; celui du mois le compte s'il a commencé avant (comme le moteur). Le bouton de l'aperçu suit les mêmes états que le moteur. */
(() => {
  const n = new Date(), j = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const lun = k => j(new Date(n.getFullYear(), n.getMonth(), n.getDate() - (n.getDay() + 6) % 7 + k)), prochain = lun(7);
  const KAEL = { nom: 'Kael', classe: 'Voleur assassin', look: '#c99a74,#2b1d14,#3d6e9e' };
  const CG = location.hash === '#solo' ? { etat: 'conge', du: lun(0), au: '' } : location.hash === '#prevu' ? { etat: 'part', du: prochain, au: '' } : { etat: 'present', du: '', au: '' };
  const debutMois = j(new Date(n.getFullYear(), n.getMonth(), 1));
  const solo = () => location.hash === '#solo';
  const herosDe = r => r && r.habitudes && r.heros;
  const enSolo = r => {
    r.compagnie = (r.compagnie || []).filter(c => c.nom !== 'Kael'); r.compagnons = (r.compagnons || []).filter(c => c.nom !== 'Kael');
    r.conges = [Object.assign({}, KAEL, { du: CG.du, au: CG.au })]; r.solo = true; r.lienArmes = null;
    if (r.camp) {
      const P = { zero_rate: 'Zéro raté cette semaine', chaque_jour: 'Valider au moins une quête chaque jour (vacances exceptées)', annexes: 'Au moins 3 quêtes annexes' };
      r.camp.solo = true; r.camp.modeles = r.camp.modeles.map(m => Object.assign({}, m, { texte: P[m.id] || m.texte }));
      r.camp.aujourdhui = r.camp.aujourdhui.filter(c => c.nom !== 'Kael'); r.camp.fil = [{ date: CG.du, texte: '🏕️ Kael part en congé : son héros garde tout, et les boss suivants se calculent pour les héros présents.' }];
      if (r.camp.pacte && !r.camp.pacte.accepte) Object.assign(r.camp.pacte, { accepte: true, scelleLe: r.today, seul: true, ok: true, detail: 'en bonne voie' }); // en solo, le pacte est scellé aussitôt
      const R = r.camp.recap; R.heros = R.heros.filter(h => h.nom !== 'Kael');
      const B = R.bilan; B.heros = B.heros.filter(h => h.nom !== 'Kael'); B.lignes = ['Pacte tenu : +150 XP'];
      B.mot = 'Le boss est tombé. Tu as tenu la route seul : on recommence cette semaine.';
      Object.assign(B.commun, { faites: 12, prevues: 15, pct: 80, lien: 0, lienSur: 0, xpEnsemble: 2140, pacte: { texte: 'Au moins 3 quêtes annexes', tenu: true, xp: 150 } });
    }
    if (r.mj && r.mj.pret && r.mj.monVote != null) r.mj.decision = r.mj.monVote; // seul votant : son vote décide tout de suite
    if (r.boss) { // le boss de la semaine (commencé sans Kael) est calibré pour un ; celui du mois, commencé avant son congé, le garde (comme le moteur)
      const S = r.boss.semaine; S.combattants = [r.heros]; S.degats = { [r.heros]: S.degats[r.heros] || 0 }; S.coups = S.coups.filter(c => c.heros === r.heros);
      S.pvMax = 1600; S.pv = Math.max(0, 1600 - S.degats[r.heros]); if (S.projection) S.projection.heros = 1;
      const M = r.boss.mois; // compté au boss du mois seulement si ce boss a commencé avant son congé
      if (CG.du > debutMois) { // règle B (Théo, 09/12) : le lundi du départ, le boss du mois perd une fois la part de PV de Kael (jamais sous dégâts faits + 10 %)
        M.combattants = [r.heros, 'Kael']; const avant = M.pvMax, faits = M.pvMax - M.pv; M.pvMax = Math.min(avant, Math.max(Math.round(avant * 0.8), Math.round(faits + avant * 0.1))); M.pv = Math.max(0, M.pvMax - faits);
        if (r.camp) r.camp.fil.unshift({ date: CG.du, texte: '🏕️ ' + M.nom + ' s\'affaiblit : Kael est en congé (' + avant.toLocaleString('fr-FR') + ' → ' + M.pvMax.toLocaleString('fr-FR') + ' PV, les coups déjà portés comptent).' }); }
      else { M.combattants = [r.heros]; if (M.degats) M.degats = { [r.heros]: M.degats[r.heros] || 0 }; if (M.coups) M.coups = M.coups.filter(c => c.heros === r.heros); }
      if (M.projection) M.projection.heros = 1; // la projection ne compte que les héros présents
    }
    return r;
  };
  Object.keys(demo).forEach(k => { const f = demo[k]; if (typeof f !== 'function' || k === 'getHeros') return;
    demo[k] = function () {
      if (location.hash === '#conge' && k === 'getState') return { enConge: true, heros: 'Kael', classe: 'Voleur assassin', look: KAEL.look, niveau: 9, titre: "l'Aventurier", conge: { du: lun(0), au: '' }, today: j(n), numeroMoteur: '6.65', hote: 'Theron Corvane' };
      const r = f.apply(this, arguments); if (!herosDe(r)) return r;
      if (r.heros === 'Theron Corvane' && (location.hash === '#duo' || location.hash === '#prevu' || solo())) r.congeHeros = [{ nom: 'Kael', classe: 'Voleur assassin', etat: CG.etat, du: CG.du, au: CG.au, prochain, apprenti: false }];
      else r.congeHeros = null;
      r.conges = r.conges || []; r.congePrevu = null;
      r.congesPrevus = r.heros === 'Theron Corvane' && CG.etat === 'part' ? [Object.assign({}, KAEL, { du: CG.du })] : [];
      return solo() ? enSolo(r) : r; }; });
  // même règle que congeHeros du moteur : effet au prochain boss (lundi), jamais en plein combat
  demo.congeHeros = function (o) {
    const actif = !!(o && o.actif);
    if (actif) { if (CG.etat === 'revient') Object.assign(CG, { etat: 'conge', au: '' }); else if (CG.etat === 'present') Object.assign(CG, { etat: 'part', du: prochain }); else throw new Error('Congé : Kael est déjà en congé.'); }
    else if (CG.etat === 'part') Object.assign(CG, { etat: 'present', du: '' }); else if (CG.etat === 'conge') Object.assign(CG, { etat: 'revient', au: prochain }); else throw new Error('Congé : Kael n\'est pas en congé.');
    return demo.getState(); };
  const enc = demo.encourager; demo.encourager = function () { if (solo()) throw new Error('On ne peut encourager personne aujourd\'hui : ton compagnon d\'armes est en congé.'); return enc.apply(this, arguments); };
})();
/* Onglet « Hier » (moteur 6.71, Théo 10/12) : h.hier / a.hier = { prevue, fait, rate, repos, auto }, r.hierDate, r.annexesHier.
 * Aperçu : hier, la 1re quête du jour est faite, la 2e ratée seule la nuit (auto), la 3e prévue sans saisie ; une annexe faite. */
(() => {
  const H = {}; let init = false;
  const veille = r => { const d = new Date(r.today + 'T12:00:00'); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const vide = p => ({ prevue: !!p, fait: 0, rate: 0, repos: 0, auto: false });
  Object.keys(demo).forEach(k => { const f = demo[k]; if (typeof f !== 'function' || k === 'getHeros') return;
    demo[k] = function () {
      if (k === 'saisirHorsLigne') { const L = arguments[0] || [], h = L.filter(x => x && x.hier && (x.type === 'saisie' || x.type === 'undo')), autres = L.filter(x => !(x && x.hier && (x.type === 'saisie' || x.type === 'undo')));
        h.forEach(x => { const v = H[x.quete] || (H[x.quete] = vide(false)); if (x.type === 'undo') { v.fait = 0; return; } v.fait = 1; v.rate = 0; v.repos = 0; v.auto = false; });
        const r0 = f.call(this, autres); r0.horsLigne = (r0.horsLigne || []).concat(h.map(x => ({ id: x.id, ok: true }))); return decorer(r0); }
      return decorer(f.apply(this, arguments)); }; });
  function decorer(r) {
      if (!r || !r.habitudes || !r.heros || !r.today) return r;
      if (!init) { init = true; const cf = r.habitudes.find(x => x.nom === 'Le Couvre-feu du Mage'), q = r.habitudes.filter(x => !x.enPause && x !== cf);
        if (q[0]) H[q[0].nom] = Object.assign(vide(true), { fait: 1 });
        const rt = cf || q[2]; if (rt) H[rt.nom] = Object.assign(vide(true), { rate: 1, auto: true }); // même quête que le jet de sauvegarde d'hier de l'aperçu
        if (q[1]) H[q[1].nom] = vide(true);
        const a = (r.annexes || []).find(x => !x.entrainement); if (a) H[a.nom] = Object.assign(vide(false), { fait: 1 }); }
      r.hierDate = veille(r);
      r.habitudes.forEach(x => { x.hier = H[x.nom] ? Object.assign({}, H[x.nom]) : null; });
      (r.annexes || []).forEach(x => { x.hier = H[x.nom] ? Object.assign({}, H[x.nom]) : null; });
      r.annexesHier = r.annexesHier || [];
      if (location.hash === '#rattrape' && r.boss && r.boss.semaine) r.boss.semaine.rattrape = { le: r.today, nom: 'Le Golem de la Flemme', visuel: 'golem' }; if (location.hash === '#rattrape' && r.camp && r.camp.recap && r.camp.recap.bilan) r.camp.recap.bilan.commun.boss.nom = 'Le Golem de la Flemme'; // la ligne « rattrapé » du bilan (11/12) // aperçu de la scène « Rattrapé ! »
      return r; }
})();
/* Onglet Stats de l'aperçu (Théo, 13/12/2026) : même forme que le moteur 6.76 (statsHeros) ; Carnet inventé (course à la montre, renfo, anglais). */
(function () {
  const jIso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const n0 = new Date(), plus = k => jIso(new Date(n0.getFullYear(), n0.getMonth(), n0.getDate() + k)), lun = -((n0.getDay() + 6) % 7);
  let g = 7; const h = () => { g = (g * 16807) % 2147483647; return (g % 1000) / 1000; };
  demo.statsCote = () => { const st = (typeof state !== 'undefined' && state) || {}, moi = st.heros || 'Ton nom de héros';
    const courbe = (b, d) => Array.from({ length: 8 }, (_, k) => ({ lundi: plus(lun - 7 * k), taux: Math.max(40, Math.min(100, b - k * d + (k % 3) * 4)), xp: 900 + Math.round((b - k * d) * 12) + (k % 2) * 180, annexes: 1 + ((k + b) % 4) }));
    const L = [{ nom: moi, moi: 1, semaine: { taux: 83, xp: 1180, faites: 10, annexes: 3 }, reussite4: 78, reussite4Avant: 71, solides: 1, solidesRecord: 3, meilleureXp: { lundi: plus(lun - 35), xp: 2133 }, pvSauves: 6, des: 13, courbe: courbe(83, 2), annexes4: 9, epiques: [{ nom: 'Semi-marathon', faites: 14, visees: 30 }] }];
    (st.compagnons || []).forEach((c, i) => L.push({ nom: c.nom, semaine: { taux: 90 - 6 * i, xp: 1460 - 200 * i, faites: 12, annexes: 2 }, reussite4: 84 - 5 * i, reussite4Avant: 86 - 5 * i, solides: 2, solidesRecord: 4, meilleureXp: { lundi: plus(lun - 21), xp: 2410 }, pvSauves: 4, des: 9, courbe: courbe(88 - 4 * i, -1), annexes4: 7, epiques: [{ nom: 'Lire 12 livres', faites: 5, visees: 12 }] }));
    (st.reserveHeros || []).forEach(r => L.push({ nom: r.nom, reserve: 1 })); if (!(st.reserveHeros || []).length) L.push({ nom: 'Lyra', reserve: 1 });
    L.forEach(h => { if (h.courbe && h.semaine) Object.assign(h.courbe[0], { taux: h.semaine.taux, xp: h.semaine.xp, annexes: h.semaine.annexes }); }); // même semaine que le tableau (DA 13/12)
    const T = {}; [0, 1, 2, 3].forEach(k => { const L0 = plus(lun - 7 * k); T[L0] = { p: { 0: [[14, 23], [21, 23], [17, 23], [18, 23]][k], 1: [[9, 11], [9, 11], [10, 11], [7, 11]][k], 2: [[15, 31], [25, 31], [22, 31], [27, 31]][k] } }; if (k) T[L0].g = [[], [0], [1], [2]][k]; });
    L.filter(h => !h.reserve).forEach((h, i) => { h.i = i; h.xps = (h.courbe || []).map(w => [w.lundi, w.xp]); });
    return { le: jIso(n0), heros: L, tenue: T, tenueMin: 7, platine: { mois: plus(-n0.getDate()).slice(0, 7), g: [1] } }; };
  demo.statsHeros = () => {
    const semaines = [];
    for (let k = 0; k < 26; k++) {
      const debut = k > 20, prev = debut ? 0 : 14 + Math.round(h() * 6), faites = k === 0 ? 6 : Math.round(prev * (0.6 + 0.2 * (1 - k / 26) + h() * 0.12));
      const ratees = Math.max(0, (k === 0 ? 7 : prev) - faites), annexes = debut ? 0 : Math.round(h() * 5), express = k < 2 ? Math.round(h() * 5) : 0;
      semaines.push({ lundi: plus(lun - 7 * k), faites: debut ? 0 : faites, ratees: debut ? 0 : ratees, annexes, express, xpAnnexes: annexes * 150 + Math.round(h() * 60), xp: debut ? 0 : Math.round(faites * 72 + annexes * 160 + express * 45 + h() * 120),
        taux: debut ? null : Math.round(100 * faites / Math.max(1, faites + ratees)) });
    }
    const best = semaines.reduce((m, w) => w.xp > m.xp ? w : m, semaines[0]);
    return { le: plus(0), semaines, sauvegarde: { lances: 23, critiques: 2, reussies: 12, ratees: 9, pvSauves: 40, pvPerdus: 72, depuis: plus(-10) },
      records: { semaineXp: { lundi: best.lundi, xp: best.xp }, semaineFaites: { lundi: best.lundi, faites: best.faites }, solides: 2, solidesRecord: 4, annexes: { lundi: best.lundi, n: 6 } },
      annexes: [['Taverne de la Compagnie', 6, 810], ['Déchiffrer un grimoire', 4, 720], ['L\'Alchimie des fourneaux', 3, 339], ['Entraînement de Force', 2, 260]].map(([quete, n, xp]) => ({ quete, n, xp })),
      quetes: [['La Course des Éclaireurs', 15, 5], ['Le Couvre-feu du Mage', 27, 13], ['Maîtrise de la Langue Ancienne', 14, 4], ['Forger l\'armure', 6, 2]].map(([quete, faites, ratees]) => ({ quete, faites, ratees, taux: Math.round(100 * faites / (faites + ratees)) })),
      // les mêmes que le bilan (la Liche, vaincue la semaine dernière) et que les trophées de l'aperçu (4 victoires · 3 boss)
      boss: [['semaine', 'La Liche du Scroll', 'vaincu', 'samedi', -7, 'liche'], ['semaine', 'Le Spectre du « Demain »', 'enfui', '', -14, 'spectre'], ['semaine', 'La Liche du Scroll', 'vaincu', 'dimanche', -28, 'liche'],
        ['semaine', 'Le Golem de la Flemme', 'vaincu', 'jeudi', -35, 'golem'], ['mois', 'La Procrastination', 'vaincu', 'jour 24/30', -44, 'procrastination']].map(([type, nom, issue, jour, k, visuel]) => ({ type, nom, visuel, issue, jour, debut: plus(lun + k), pvMax: 3000, pvReste: issue === 'enfui' ? 420 : 0 })),
      compagnie: { pactes: { tenus: 5, sur: 7 }, ensembleRecord: 9, bossVaincus: { semaine: 5, mois: 1 } } };
  };
  demo.carnetEtat = () => { g = 7; // mêmes chiffres d'un sous-onglet à l'autre (ergonome B5)
    const logs = {}, str = {}, sess = [];
    for (let k = 83; k >= 1; k--) { const d = plus(-k), j = new Date(n0.getFullYear(), n0.getMonth(), n0.getDate() - k).getDay();
      if (j === 1 || j === 3 || j === 6) { const km = j === 6 ? 8 + (83 - k) / 20 + h() * 1.5 : 5 + h() * 2, allure = Math.round(352 - (83 - k) * 0.5 + h() * 14 - (j === 3 ? 18 : 0));
        logs['r' + k] = { date: d, km: Math.round(km * 100) / 100, min: Math.round(km * allure / 60), allure, auto: true }; }
      if (j === 4) str['s' + k] = { date: d, min: 25 };
      if (j === 2 || j === 0 || (j === 4 && k % 3)) sess.push({ date: d, mod: 'travail', min: 12 + Math.round(h() * 14) }); }
    sess.slice(-6).forEach((x, i) => { if (i % 2) x.mod = 'conv'; else if (i % 3 === 0) x.mod = 'voyage'; });
    const deck = []; for (let i = 0; i < 180; i++) deck.push({ en: 'w' + i, reps: i < 64 ? 4 : i < 120 ? 1 : 0 });
    return { run: { goal: '42:00', ref: '43:55', logs }, str: { logs: str }, en: { sessions: sess, deck } };
  };
})();
window.dispatchEvent(new Event('demo-pret'));
/* Faire entrer (13/12) : dans l'aperçu, une héroïne de réserve prête (maquette seulement : localStorage maqEntree = 1). */
(function () {
  let entree = false; const base = demo.getState;
  demo.getState = (...a) => { const s = base(...a); try { if (localStorage.getItem('maqEntree') !== '1' || entree) return s; } catch (e) { return s; }
    s.reserveHeros = [{ nom: 'Lyra', classe: '', entree: '', creation: { etat: 'pret', classe: 'Barde', nomHeros: 'Lyra Chantelune', devise: 'Une note juste chaque jour', favs: ['Charisme', 'Sagesse'],
      look: null, quetes: [{ nom: 'Course du matin', rythme: '3', niveau: 'Moyen' }, { nom: 'Lire 10 pages', rythme: 'tous', niveau: 'Facile' }], annexes: ['Appeler une amie'], epiques: ['Courir un 10 km'] } }];
    return s; };
  demo.entreeReserve = (nom, faire) => { const a = { nom, nomHeros: 'Lyra Chantelune', classe: 'Barde', favs: ['Charisme', 'Sagesse'], date: new Date().toISOString().slice(0, 10), debutQuetes: new Date(Date.now() + 864e5).toISOString().slice(0, 10), devise: '', bonus: 1.1, scores: [['Force', 8], ['Endurance', 10], ['Agilité', 13], ['Intelligence', 12], ['Sagesse', 14], ['Volonté', 10], ['Charisme', 15]],
    quetes: [{ nom: 'Course du matin', carac: 'Endurance', carac2: '', jours: 'Lun, Mer, Ven', dd: 10, devinee: true }, { nom: 'Lire 10 pages', carac: 'Intelligence', carac2: '', jours: 'Lun, Mar, Mer, Jeu, Ven, Sam, Dim', dd: 6, devinee: true }],
    annexes: [{ nom: 'Appeler une amie', carac: 'Charisme', carac2: '', dd: 10, devinee: true }], epiques: ['Courir un 10 km'], rappel: true, naissance: true, manques: [], fait: !!faire };
    if (faire) entree = true; return a; };
})();
