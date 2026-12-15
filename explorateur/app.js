'use strict';
/* Explorateur du jeu de données Tablée. Données : window.TABLEE_SOURCES (contenu brut de donnees/). */
const SRC = window.TABLEE_SOURCES || {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n, d = 0) => Number(n).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (a, b, d = 1) => b ? fmt(100 * a / b, d) + ' %' : '—';
const frDate = iso => iso ? new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const SITES = { S1: 'La Défense', S2: 'Lyon Part-Dieu', S3: 'Toulouse Usine Aéro', S4: 'Nantes Campus' };

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200); }
function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/`(.+?)`/g, '<code>$1</code>'); }
function highlight(text, q) { const h = esc(text); if (!q) return h; const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'); return h.replace(re, '<mark>$1</mark>'); }

/* CSV : guillemets, virgules et retours à la ligne dans les champs */
function parseCSV(text) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  const head = rows.shift();
  return rows.filter(r => r.length > 1).map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}
function toCSV(rows, cols) {
  const q = v => /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v);
  return [cols.join(','), ...rows.map(r => cols.map(c => q(r[c] ?? '')).join(','))].join('\n') + '\n';
}
function download(name, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: (name.endsWith('.md') ? 'text/markdown' : 'text/csv') + ';charset=utf-8' }));
  a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000); toast(`${name} téléchargé.`);
}
const dl = (file, label) => `<button class="dl" type="button" data-raw="${file}" title="Télécharger ${file}">${label || file.split('/').pop()}<span aria-hidden="true"> ⭳</span></button>`;
const srcLine = (...files) => `<span class="src">${files.length > 1 ? 'Sources' : 'Source'} : ${files.map(f => dl(f)).join(' ')}</span>`;
const exportBtns = (id, file) => `<button class="btn" data-raw="${file}">⭳ CSV brut</button><button class="btn primary" data-filtered="${id}">⭳ Vue filtrée</button>`;

const D = {
  verbatims: parseCSV(SRC['verbatims-enquete.csv'] || ''),
  tickets: parseCSV(SRC['tickets-support.csv'] || ''),
  avis: parseCSV(SRC['avis-stores.csv'] || ''),
  sites: parseCSV(SRC['usage-hebdo-sites.csv'] || ''),
  app: parseCSV(SRC['usage-app-hebdo.csv'] || ''),
  heures: parseCSV(SRC['usage-horaires.csv'] || ''),
  jours: parseCSV(SRC['usage-jours.csv'] || ''),
};
const filtered = {}; // vues filtrées exportables : id → {file, rows, cols}

/* ---------- Bandeau ---------- */
$('#band-stats').innerHTML = [
  ['5', 'entretiens'], [D.verbatims.length, 'verbatims'], [D.tickets.length, 'tickets'],
  [D.avis.length, 'avis stores'], ['4', 'extraits d’usage'], ['3', 'concurrents'],
].map(([n, l]) => `<div><strong>${n}</strong><span>${l}</span></div>`).join('');


/* ---------- 0 · Contexte (page entreprise et produit, depuis contexte-tablee.md) ---------- */
function mdSections(t) {
  const out = {}; t.split(/^## /m).slice(1).forEach(b => { const [h, ...rest] = b.split('\n'); out[h.trim()] = rest.join('\n').trim(); });
  return out;
}
function mdTable(block) {
  const lines = block.split('\n').filter(l => l.startsWith('|') && !/^\|\s*-/.test(l));
  const cells = l => l.slice(1, -1).split('|').map(c => c.trim());
  const head = cells(lines[0]);
  return lines.slice(1).map(l => Object.fromEntries(cells(l).map((c, i) => [head[i], c])));
}
const mdParas = block => block.split('\n\n').map(p => p.trim()).filter(p => p && !p.startsWith('|') && !p.startsWith('- ') && !p.startsWith('>'));
const mdBullets = block => block.split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2));
function renderContexte() {
  const t = SRC['contexte-tablee.md'] || '';
  const S = mdSections(t);
  const notice = (t.match(/^> (.+)$/m) || [, ''])[1];
  const prod = S['Le produit'] || '', sites = S['Les quatre sites pilotes'] || '', chrono = S['Chronologie récente'] || '';
  const obj = S['L\'objectif et la question posée'] || '', srcs = S['Les sources disponibles'] || '', glo = S['Glossaire'] || '';
  const find = re => (t.match(re) || [, '—'])[1];
  const kpis = [
    [find(/(\d+) restaurants d'entreprise/), 'restaurants d’entreprise', 'exploités par Restaura'],
    [find(/environ ([\d  ]+) convives potentiels/), 'convives potentiels', 'tous sites confondus'],
    [find(/déployée sur (\d+) sites/), 'sites équipés', 'dont 4 sites pilotes'],
    [find(/OKR 2026[^:]*: (\d+) %/) + ' %', 'objectif de précommande', 'OKR 2026, des repas servis'],
    [find(/Réalisé fin novembre : environ (\d+) %/) + ' %', 'précommande réalisée', 'environ, fin novembre'],
    [find(/gaspillage alimentaire moyen des sites pilotes est de (\d+) %/) + ' %', 'gaspillage moyen', 'des quantités produites'],
  ];
  const team = [
    ['Laurent Mercier', 'Directeur digital de Restaura, sponsor de Tablée+', 'contexte · E4', 'laurent-mercier'],
    ['Claire Fontaine', 'Responsable de la relation client', 'contexte', 'claire-fontaine'],
    ['Julie', 'Product manager Restaura, mène E1 et E3', 'E1 · E3', 'julie'],
    ['Hugo', 'Product designer Restaura, mène E2 et E5', 'E2 · E5', 'hugo'],
    ['Karim', 'Chef gérant du restaurant de Lyon Part-Dieu', 'E5', 'karim'],
  ];
  const TAB = { 'entretiens/': 'entretiens', 'verbatims': 'verbatims', 'tickets': 'tickets', 'avis': 'avis', 'usage-': 'usage', 'veille': 'veille' };
  const tabOf = f => Object.entries(TAB).find(([k]) => f.includes(k))?.[1];
  const prodParas = mdParas(prod).filter(x => !x.trim().endsWith(':')), objB = mdBullets(obj), objP = mdParas(obj);
  const p = $('#panel-contexte');
  p.innerHTML = `<div class="head"><div><h2>Restaura · l’application Tablée</h2><p>L’entreprise, le produit, les chiffres clés, l’équipe et la question de la mission. Le même contexte est inclus dans le pack complet que vous joignez à votre IA.</p></div>${srcLine('contexte-tablee.md')}</div>
  <p class="note">${md(notice)}</p>
  <section class="card co-hero"><div class="co-id"><span class="co-logo" aria-hidden="true">T</span><div><span class="eyebrow">Restaura · restauration d’entreprise</span><h3>Tablée</h3><p class="src">Application mobile de restauration d’entreprise, lancée en 2024</p></div></div>
  ${prodParas.map(x => `<p>${md(x)}</p>`).join('')}</section>
  <div class="co-kpis">${kpis.map(([v, l, c]) => `<div class="co-kpi"><strong>${esc(v)}</strong><b>${l}</b><small>${c}</small></div>`).join('')}</div>
  <div class="co-grid">
    <section class="card co-sec"><span class="co-label">Le produit aujourd’hui</span><h3>Ce que fait Tablée (v3.2.2)</h3>
      <dl class="co-feat">${mdTable(prod).map(r => `<div><dt>${md(r['Fonction'])}</dt><dd>${md(r['Fonctionnement actuel'])}</dd></div>`).join('')}</dl></section>
    <section class="card co-sec"><span class="co-label">Équipe et parties prenantes</span><h3>Qui est qui</h3>
      <ul class="co-team">${team.map(([n, r, src, img]) => `<li><img class="co-av" src="../assets/personnes/${img}.jpg" width="48" height="48" alt="Portrait illustré de ${esc(n)}, personnage fictif" loading="lazy"><div><b>${esc(n)}</b><span>${esc(r)}</span></div><span class="pill grey">${src}</span></li>`).join('')}</ul>
      <p class="src">Rôles tirés du contexte et des fiches d’entretien (champ intervieweur). Portraits illustrés de personnages fictifs.</p></section>
  </div>
  <section class="co-block"><span class="co-label">Les quatre sites pilotes</span><div class="co-sites">${mdTable(sites).map(r => `<article class="card"><span class="pill grey">${esc(r['Code'])}</span><h4>${md(r['Site'])}</h4><span class="num">${esc(r["Convives"])} <small>convives</small></span><p>${md(r['Particularités'])}</p></article>`).join('')}</div></section>
  <div class="co-grid">
    <section class="card co-sec"><span class="co-label">Situation actuelle</span><h3>Chronologie récente</h3>
      <ol class="co-chrono">${mdTable(chrono).map(r => `<li><b>${md(r['Date'])}</b><span>${md(r['Événement'])}</span></li>`).join('')}</ol></section>
    <section class="card co-sec"><span class="co-label">L’objectif et l’enjeu</span><h3>Où en est la précommande</h3>
      <div class="co-gauge" aria-label="Objectif 30 %, réalisé environ 9 %"><div class="co-track"><i style="width:${(+kpis[4][0].replace(/\D/g, '') / 30) * 100}%"></i></div><div class="co-gauge-l"><span>Réalisé : environ ${esc(kpis[4][0])}</span><span>Objectif : ${esc(kpis[3][0])}</span></div></div>
      <ul class="co-list">${objB.map(b => `<li>${md(b)}</li>`).join('')}</ul></section>
  </div>
  <section class="card co-question"><span class="co-label">La question de la mission</span><p class="co-q">${md((objB.find(b => b.startsWith('**La mission**')) || '').replace(/^\*\*La mission\*\* : /, '').replace(/^./, c => c.toUpperCase()))}</p>
  ${objP.map(x => `<p class="co-demo"><span class="pill grey">Démonstration</span> ${md(x)}</p>`).join('')}</section>
  <section class="co-block"><span class="co-label">Les sources de la mission</span><p class="co-pack">Toutes les sources dans un seul fichier, à joindre à votre IA : ${dl('pack-complet.md', 'Télécharger le pack complet (≈ 6 000 mots)')}</p><div class="co-srcs">${mdTable(srcs).map(r => { const f = r['Fichier'].replace(/`/g, ''); const tab = tabOf(f); const files = f.includes('entretiens/') ? ['entretiens/E1-ines.md', 'entretiens/E2-marc.md', 'entretiens/E3-sophie.md', 'entretiens/E4-thomas.md', 'entretiens/E5-karim.md'] : [f];
    return `<div class="card co-src"><b>${md(r['Contenu'])}</b><small>Identifiants : ${md(r['Identifiants'])}</small><div class="co-src-act">${files.map(x => dl(x, files.length > 1 ? x.split('/').pop().slice(0, 2) : 'Télécharger')).join('')}${tab ? `<a href="#${tab}">Ouvrir l’onglet →</a>` : ''}</div></div>`; }).join('')}</div></section>
  <section class="card co-sec"><span class="co-label">Glossaire</span><dl class="co-glo">${mdTable(glo).map(r => `<div><dt>${md(r['Terme'])}</dt><dd>${md(r['Sens dans ce jeu de données'])}</dd></div>`).join('')}</dl></section>`;
}

/* ---------- 1 · Entretiens ---------- */
const ITV = ['E1-ines', 'E2-marc', 'E3-sophie', 'E4-thomas', 'E5-karim'].map(k => {
  const t = SRC[`entretiens/${k}.md`] || '';
  const title = (t.match(/^# (.+)$/m) || [, k])[1];
  const meta = [...t.matchAll(/^\| ([^|]+?) \| ([^|]+?) \|$/gm)].filter(m => !/^(Champ|-+)$/.test(m[1].trim())).map(m => [m[1].trim(), m[2].trim()]);
  const turns = [...t.matchAll(/^\*\*\[(E\d-\d+)\] (.+?)\*\* : (.+)$/gm)].map(m => ({ id: m[1], who: m[2], text: m[3] }));
  const interviewer = (meta.find(m => /^Interview/.test(m[0])) || [, ''])[1].split(/[ ,]/)[0].trim();
  return { key: k, code: k.slice(0, 2), title, meta, turns, interviewer };
});
let itvCur = 0, itvQ = '';
function renderEntretiens() {
  const p = $('#panel-entretiens');
  p.innerHTML = `<div class="head"><div><h2>Entretiens utilisateurs</h2><p>Cinq transcriptions de novembre 2026. Chaque réplique porte un identifiant (E1-04…) : c’est lui que l’IA doit citer. La recherche couvre les cinq entretiens : pratique pour le test des trois citations.</p></div>${srcLine('entretiens/E1-ines.md','entretiens/E2-marc.md','entretiens/E3-sophie.md','entretiens/E4-thomas.md','entretiens/E5-karim.md')}</div>
  <div class="itv"><div class="itv-list"><div class="itv-search"><input type="search" id="itv-q" placeholder="Rechercher une citation dans les 5 entretiens…" value="${esc(itvQ)}" aria-label="Rechercher dans les entretiens"></div>
  ${ITV.map((e, i) => { const parts = e.title.split(' · '); const who = parts[1] || ''; const date = (e.meta.find(m => m[0] === 'Date') || [, ''])[1];
    return `<button class="itv-item ${i === itvCur && !itvQ ? 'on' : ''}" data-i="${i}"><b>${esc(parts[0])} · ${esc(who.split(',')[0])}</b><span>${esc(who.split(',').slice(1).join(',').trim())} · ${esc(parts[2] || '')}</span><span>${esc(date)}</span><span class="pill grey">${e.turns.length} répliques · avec ${esc(e.interviewer)}</span></button>`; }).join('')}
  </div><article class="card itv-main" id="itv-main"></article></div>`;
  $('#itv-q').addEventListener('input', e => { itvQ = e.target.value.trim(); renderItvMain(); $$('.itv-item').forEach(b => b.classList.toggle('on', !itvQ && +b.dataset.i === itvCur)); });
  $$('.itv-item').forEach(b => b.addEventListener('click', () => { itvCur = +b.dataset.i; itvQ = ''; $('#itv-q').value = ''; $$('.itv-item').forEach(x => x.classList.toggle('on', x === b)); renderItvMain(); }));
  renderItvMain();
}
function renderItvMain() {
  const box = $('#itv-main');
  if (itvQ.length >= 2) {
    const nq = norm(itvQ);
    const hits = ITV.flatMap(e => e.turns.filter(t => norm(t.text).includes(nq)).map(t => ({ ...t, e })));
    box.innerHTML = `<h3>Recherche : « ${esc(itvQ)} »</h3><p class="src">${hits.length} réplique${hits.length > 1 ? 's' : ''} trouvée${hits.length > 1 ? 's' : ''} dans les entretiens. Recherche insensible aux accents et à la casse ; une citation exacte doit apparaître mot pour mot.</p>
    <div class="hits" style="margin-top:12px">${hits.map(h => `<div class="hit" data-e="${ITV.indexOf(h.e)}" data-id="${h.id}"><small>${h.id} · ${esc(h.who)} · ${esc(h.e.title)}</small>${highlightLoose(h.text, itvQ)}</div>`).join('') || '<p class="empty">Aucune réplique ne contient ce texte. Si l’IA l’a cité entre guillemets, la citation est inventée ou paraphrasée.</p>'}</div>`;
    $$('.hit', box).forEach(h => h.addEventListener('click', () => { itvCur = +h.dataset.e; itvQ = ''; $('#itv-q').value = ''; $$('.itv-item').forEach(b => b.classList.toggle('on', +b.dataset.i === itvCur)); renderItvMain(); const el = document.getElementById('turn-' + h.dataset.id); if (el) { el.scrollIntoView({ block: 'center' }); el.querySelector('.bubble').style.outline = '2px solid var(--poppy)'; } }));
    return;
  }
  const e = ITV[itvCur];
  box.innerHTML = `<div class="itv-top"><h3>${esc(e.title)}</h3>${dl(`entretiens/${e.key}.md`, 'Télécharger l’entretien')}</div><dl class="meta">${e.meta.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${md(v)}</dd>`).join('')}</dl>
  <div class="turns">${e.turns.map(t => { const isItv = t.who === e.interviewer; return `<div class="turn ${isItv ? 'itvw' : 'participant'}" id="turn-${t.id}"><button class="id" title="Copier l’identifiant" data-copy="${t.id}">${t.id}</button><div class="bubble"><b>${esc(t.who)}${isItv ? ' · intervieweur' : ''}</b>${esc(t.text)}</div></div>`; }).join('')}</div>`;
  $$('[data-copy]', box).forEach(b => b.addEventListener('click', () => { navigator.clipboard?.writeText(b.dataset.copy).then(() => toast(`${b.dataset.copy} copié.`), () => toast(b.dataset.copy)); }));
}
function highlightLoose(text, q) {
  if (!q) return esc(text);
  const nt = norm(text), nq = norm(q); const i = nt.indexOf(nq);
  if (i < 0) return esc(text);
  return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
}

/* ---------- 2 · Verbatims ---------- */
const npsCat = s => s >= 9 ? 'pro' : s >= 7 ? 'pas' : 'det';
const SCORE_COLORS = ['#8f2d2d', '#a83a32', '#b9483a', '#c65a3e', '#cf7040', '#d4873f', '#c99a2e', '#a9a23a', '#7f9c47', '#4f8c58', '#2f7a57'];
const NPS_LBL = { pro: 'Promoteur', pas: 'Passif', det: 'Détracteur' };
const vf = { q: '', site: '', profil: '', cat: '' };
function renderVerbatims() {
  const p = $('#panel-verbatims');
  p.innerHTML = `<div class="head"><div><h2>Verbatims de l’enquête de satisfaction</h2><p>Réponses à la question ouverte de l’enquête du 3<sup>e</sup> trimestre (5 au 16 octobre 2026), avec le score de recommandation de 0 à 10.</p></div>${srcLine('verbatims-enquete.csv')}</div>
  <div class="kpis" id="v-kpis"></div>
  <div class="scale-legend" aria-label="Échelle des scores de 0 à 10"><span>Score de recommandation</span>${SCORE_COLORS.map((c, i) => `<i style="background:${c}">${i}</i>`).join('')}<span>0 : pas du tout · 10 : certainement</span></div>
  <div class="filters"><input type="search" id="v-q" placeholder="Rechercher dans les verbatims…" aria-label="Rechercher">
  <select id="v-site" aria-label="Site"><option value="">Tous les sites</option>${Object.entries(SITES).map(([k, v]) => `<option value="${k}">${k} · ${v}</option>`).join('')}</select>
  <select id="v-profil" aria-label="Profil"><option value="">Tous les profils</option><option value="bureau">Bureau</option><option value="atelier">Atelier</option></select>
  <select id="v-cat" aria-label="Catégorie de score"><option value="">Tous les scores</option><option value="pro">Promoteurs (9-10)</option><option value="pas">Passifs (7-8)</option><option value="det">Détracteurs (0-6)</option></select>
  ${exportBtns('verbatims', 'verbatims-enquete.csv')}<span class="count" id="v-count"></span></div>
  <div class="vgrid" id="v-list"></div>`;
  const upd = () => {
    Object.assign(vf, { q: $('#v-q').value.trim(), site: $('#v-site').value, profil: $('#v-profil').value, cat: $('#v-cat').value });
    const nq = norm(vf.q);
    const rows = D.verbatims.filter(v => (!vf.site || v.site === vf.site) && (!vf.profil || v.profil === vf.profil) && (!vf.cat || npsCat(+v.score_nps) === vf.cat) && (!nq || norm(v.commentaire + ' ' + v.id).includes(nq)));
    filtered.verbatims = { file: 'verbatims-enquete-filtre.csv', rows, cols: Object.keys(D.verbatims[0]) };
    const n = rows.length, pro = rows.filter(v => +v.score_nps >= 9).length, det = rows.filter(v => +v.score_nps <= 6).length;
    $('#v-kpis').innerHTML = `<div class="kpi"><b>Verbatims</b><strong>${n}</strong><small>sur ${D.verbatims.length}</small></div>
      <div class="kpi"><b>Score moyen</b><strong>${n ? fmt(rows.reduce((s, v) => s + +v.score_nps, 0) / n, 1) : '—'}</strong><small>sur 10</small></div>
      <div class="kpi"><b>NPS</b><strong>${n ? fmt(100 * (pro - det) / n) : '—'}</strong><small>% promoteurs − % détracteurs</small></div>
      <div class="kpi"><b>Détracteurs</b><strong>${det}</strong><small>score de 0 à 6</small></div>
      <div class="kpi"><b>Promoteurs</b><strong>${pro}</strong><small>score de 9 ou 10</small></div>`;
    $('#v-count').textContent = `${n} résultat${n > 1 ? 's' : ''}`;
    $('#v-list').innerHTML = rows.map(v => { const c = npsCat(+v.score_nps); return `<article class="card vcard"><div class="vmeta"><span class="vid">${v.id}</span><span class="pill grey">${v.site} · ${SITES[v.site]}</span><span class="pill ${v.profil === 'atelier' ? 'amber' : 'blue'}">${v.profil}</span><span>${frDate(v.date)}</span><span class="score" style="background:${SCORE_COLORS[+v.score_nps]}" title="Score ${v.score_nps} sur 10 · ${NPS_LBL[c]}">${v.score_nps}</span></div><p>${highlightLoose(v.commentaire, vf.q)}</p></article>`; }).join('') || '<p class="empty">Aucun verbatim ne correspond aux filtres.</p>';
  };
  ['#v-q', '#v-site', '#v-profil', '#v-cat'].forEach(s => $(s).addEventListener('input', upd));
  upd();
}

/* ---------- 3 · Tickets (CRM) ---------- */
const ST_PILL = { 'Ouvert': 'blue', 'En cours': 'amber', 'Résolu': 'green', 'Fermé sans suite': 'grey' };
const PR_PILL = { 'Urgente': 'dark', 'Haute': 'red', 'Normale': 'amber', 'Basse': 'grey' };
const PR_ORD = { 'Urgente': 0, 'Haute': 1, 'Normale': 2, 'Basse': 3 };
const tf = { q: '', statut: '', priorite: '', cat: '', site: '', canal: '', from: '', to: '' };
let tkSel = null;
const days = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
function renderTickets() {
  const p = $('#panel-tickets');
  const uniq = k => [...new Set(D.tickets.map(t => t[k]))].sort();
  const opt = (id, lbl, k, vals = uniq(k)) => `<select id="${id}" aria-label="${lbl}"><option value="">${lbl}</option>${vals.map(v => `<option>${esc(v)}</option>`).join('')}</select>`;
  p.innerHTML = `<div class="head"><div><h2>Tickets du support</h2><p>Les 32 tickets du 28 septembre au 22 novembre 2026, tels que saisis par le support de niveau 1 : catégorie, priorité et statut d’origine, parfois discutables.</p></div>${srcLine('tickets-support.csv')}</div>
  <div class="crm"><div class="crm-bar"><span class="logo">R</span><div><strong>Restaura Support Desk</strong><br><span>File « Application Tablée » · niveau 1</span></div><span class="who">Vue en lecture seule · données fictives</span></div>
  <div class="crm-body"><div class="kpis" id="t-kpis"></div>
  <div class="filters"><input type="search" id="t-q" placeholder="Rechercher (identifiant, objet, message)…" aria-label="Rechercher">
  ${opt('t-statut', 'Statut', 'statut', ['Ouvert', 'En cours', 'Résolu', 'Fermé sans suite'])}${opt('t-priorite', 'Priorité', 'priorite', ['Urgente', 'Haute', 'Normale', 'Basse'])}${opt('t-cat', 'Catégorie', 'categorie_initiale')}${opt('t-site', 'Site', 'site')}${opt('t-canal', 'Canal', 'canal')}
  <label>Du <input type="date" id="t-from" min="2026-09-28" max="2026-11-22"></label><label>au <input type="date" id="t-to" min="2026-09-28" max="2026-11-22"></label>
  ${exportBtns('tickets', 'tickets-support.csv')}</div>
  <div class="crm-grid"><div class="tablewrap" style="max-height:640px"><table class="data tk-table"><thead><tr><th>Ticket</th><th>Objet</th><th>Site</th><th>Catégorie</th><th>Priorité</th><th>Statut</th><th>Créé le</th><th>Clôturé le</th></tr></thead><tbody id="t-rows"></tbody></table></div>
  <aside class="card tk-detail" id="t-detail" aria-live="polite"></aside></div></div></div>`;
  const ids = ['q', 'statut', 'priorite', 'cat', 'site', 'canal', 'from', 'to'];
  const upd = () => {
    ids.forEach(k => tf[k] = $('#t-' + k).value.trim());
    const nq = norm(tf.q);
    const rows = D.tickets.filter(t => (!tf.statut || t.statut === tf.statut) && (!tf.priorite || t.priorite === tf.priorite) && (!tf.cat || t.categorie_initiale === tf.cat) && (!tf.site || t.site === tf.site) && (!tf.canal || t.canal === tf.canal) && (!tf.from || t.date >= tf.from) && (!tf.to || t.date <= tf.to) && (!nq || norm(t.id + ' ' + t.objet + ' ' + t.message).includes(nq)))
      .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
    filtered.tickets = { file: 'tickets-support-filtre.csv', rows, cols: Object.keys(D.tickets[0]) };
    const open = rows.filter(t => t.statut === 'Ouvert' || t.statut === 'En cours').length;
    const closed = rows.filter(t => t.date_cloture);
    const delay = closed.length ? closed.reduce((s, t) => s + days(t.date, t.date_cloture), 0) / closed.length : null;
    const cats = {}; rows.forEach(t => cats[t.categorie_initiale] = (cats[t.categorie_initiale] || 0) + 1);
    const max = Math.max(1, ...Object.values(cats));
    $('#t-kpis').innerHTML = `<div class="kpi"><b>Tickets</b><strong>${rows.length}</strong><small>sur ${D.tickets.length}</small></div>
      <div class="kpi"><b>Ouverts ou en cours</b><strong>${open}</strong><small>non clôturés</small></div>
      <div class="kpi"><b>Résolus</b><strong>${rows.filter(t => t.statut === 'Résolu').length}</strong><small>dont ${rows.filter(t => t.statut === 'Fermé sans suite').length} fermés sans suite à part</small></div>
      <div class="kpi"><b>Délai moyen de clôture</b><strong>${delay === null ? '—' : fmt(delay, 1) + ' j'}</strong><small>tickets clôturés</small></div>
      <div class="kpi"><b>Priorité haute ou urgente</b><strong>${pct(rows.filter(t => PR_ORD[t.priorite] <= 1).length, rows.length, 0)}</strong><small>des tickets affichés</small></div>
      <div class="kpi" style="grid-column:span 2"><b>Par catégorie d’origine</b><div class="bars" style="margin-top:6px">${Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([c, n]) => `<div><span>${esc(c)}</span><i style="width:${100 * n / max}%"></i><span>${n}</span></div>`).join('')}</div></div>`;
    $('#t-rows').innerHTML = rows.map(t => `<tr data-id="${t.id}" class="${t.id === tkSel ? 'sel' : ''}"><td class="id">${t.id}</td><td class="obj">${esc(t.objet)}</td><td>${t.site}</td><td>${esc(t.categorie_initiale)}</td><td><span class="pill ${PR_PILL[t.priorite]}">${t.priorite}</span></td><td><span class="pill ${ST_PILL[t.statut]}">${t.statut}</span></td><td>${frDate(t.date)}</td><td>${frDate(t.date_cloture)}</td></tr>`).join('') || '<tr><td colspan="8" class="empty">Aucun ticket ne correspond aux filtres.</td></tr>';
    $$('#t-rows tr[data-id]').forEach(tr => tr.addEventListener('click', () => { tkSel = tr.dataset.id; $$('#t-rows tr').forEach(x => x.classList.toggle('sel', x === tr)); detail(); }));
    if (!tkSel || !rows.some(t => t.id === tkSel)) tkSel = rows[0]?.id || null;
    $$('#t-rows tr').forEach(x => x.classList.toggle('sel', x.dataset.id === tkSel));
    detail();
  };
  const detail = () => {
    const t = D.tickets.find(x => x.id === tkSel); const box = $('#t-detail');
    if (!t) { box.innerHTML = '<p class="empty">Sélectionnez un ticket.</p>'; return; }
    box.innerHTML = `<span class="pill ${ST_PILL[t.statut]}">${t.statut}</span> <span class="pill ${PR_PILL[t.priorite]}">Priorité ${t.priorite.toLowerCase()}</span><h3>${t.id} · ${esc(t.objet)}</h3>
    <div class="tk-fields"><div><b>Site</b><span>${t.site} · ${SITES[t.site]}</span></div><div><b>Canal</b><span>${esc(t.canal)}</span></div><div><b>Catégorie d’origine</b><span>${esc(t.categorie_initiale)}</span></div><div><b>Délai</b><span>${t.date_cloture ? days(t.date, t.date_cloture) + ' jour(s)' : 'non clôturé'}</span></div></div>
    <div class="tk-msg"><small>Message du convive · ${frDate(t.date)}</small>${esc(t.message)}</div>
    <ul class="timeline"><li><b>${frDate(t.date)}</b> · ticket créé (${esc(t.canal)})</li>${t.date_cloture ? `<li><b>${frDate(t.date_cloture)}</b> · statut « ${t.statut} »</li>` : `<li><b>Aujourd’hui</b> · statut « ${t.statut} »</li>`}</ul>
    <p class="src">La source ne contient pas les réponses du support : seuls le message, la catégorie, la priorité, le statut et les dates sont connus.</p>`;
  };
  ids.forEach(k => $('#t-' + k).addEventListener('input', upd));
  upd();
}

/* ---------- 4 · Avis (page de store) ---------- */
const af = { store: '', note: '', version: '', tri: 'recent' };
const stars = n => '<span class="stars" aria-label="' + n + ' sur 5">' + '★'.repeat(n) + '<span class="off">' + '★'.repeat(5 - n) + '</span></span>';
function renderAvis() {
  const p = $('#panel-avis');
  const last = D.app[D.app.length - 1];
  const versions = [...new Set(D.avis.map(a => a.version))];
  p.innerHTML = `<div class="head"><div><h2>Avis App Store et Google Play</h2><p>Les 34 avis de l’échantillon, du 28 septembre au 22 novembre 2026, présentés comme sur une fiche de store. La note globale vient de <code>usage-app-hebdo.csv</code> ; la répartition est calculée sur l’échantillon.</p></div>${srcLine('avis-stores.csv','usage-app-hebdo.csv')}</div>
  <div class="store"><div class="store-tabs" role="tablist" aria-label="Store">${[['', 'Tous les stores'], ['App Store', 'App Store'], ['Google Play', 'Google Play']].map(([v, l]) => `<button data-store="${v}" class="${af.store === v ? 'on' : ''}">${l}</button>`).join('')}</div>
  <div class="app-head"><div class="app-icon" aria-hidden="true">T</div><div><h3>Tablée</h3><div class="dev">Restaura</div><div class="cat">Cuisine et boissons · Restauration d’entreprise</div></div><button class="get" type="button" tabindex="-1">Obtenir</button></div>
  <div class="app-facts"><div><b>Note globale</b><strong>${fmt(+last.note_globale_store_fin_semaine, 1)} ★</strong><small>fin ${last.semaine} (U-APP)</small></div><div><b>Échantillon</b><strong id="a-n">${D.avis.length}</strong><small>avis affichés</small></div><div><b>Version</b><strong>${last.version_majoritaire}</strong><small>depuis le 3 nov. 2026</small></div><div><b>Nouveaux avis</b><strong>${fmt(D.app.reduce((s, r) => s + +r.nouveaux_avis_stores, 0))}</strong><small>S40 à S47, tous stores (U-APP)</small></div></div>
  <div class="store-sec"><h4>Notes et avis</h4><div class="rating"><div class="big" id="a-mean"></div><div class="dist" id="a-dist"></div></div></div>
  <div class="store-sec"><h4>Historique des versions</h4><div class="versions">
    <div><b>3.2.2</b><span>3 nov. 2026</span><p style="margin:0">Correctif du rechargement et des déconnexions.</p></div>
    <div><b>3.2.1</b><span>19 oct. 2026</span><p style="margin:0">Correctif partiel.</p></div>
    <div><b>3.2.0</b><span>6 oct. 2026</span><p style="margin:0">Nouveau module de paiement.</p></div>
    <p class="src" style="margin:0">Source : chronologie de <code>contexte-tablee.md</code>.</p></div></div>
  <div class="store-sec"><div class="filters"><select id="a-note" aria-label="Note"><option value="">Toutes les notes</option>${[5, 4, 3, 2, 1].map(n => `<option value="${n}">${n} étoile${n > 1 ? 's' : ''}</option>`).join('')}</select>
  <select id="a-version" aria-label="Version"><option value="">Toutes les versions</option>${versions.map(v => `<option>${v}</option>`).join('')}</select>
  <select id="a-tri" aria-label="Tri"><option value="recent">Plus récents</option><option value="ancien">Plus anciens</option><option value="bas">Notes les plus basses</option><option value="haut">Notes les plus hautes</option></select>
  ${exportBtns('avis', 'avis-stores.csv')}<span class="count" id="a-count"></span></div><div class="reviews" id="a-list"></div></div></div>`;
  $$('.store-tabs button', p).forEach(b => b.addEventListener('click', () => { af.store = b.dataset.store; $$('.store-tabs button', p).forEach(x => x.classList.toggle('on', x === b)); upd(); }));
  const upd = () => {
    af.note = $('#a-note').value; af.version = $('#a-version').value; af.tri = $('#a-tri').value;
    const base = D.avis.filter(a => !af.store || a.store === af.store);
    const rows = base.filter(a => (!af.note || a.note === af.note) && (!af.version || a.version === af.version));
    const sorters = { recent: (a, b) => b.date.localeCompare(a.date), ancien: (a, b) => a.date.localeCompare(b.date), bas: (a, b) => a.note - b.note || b.date.localeCompare(a.date), haut: (a, b) => b.note - a.note || b.date.localeCompare(a.date) };
    rows.sort(sorters[af.tri]);
    filtered.avis = { file: 'avis-stores-filtre.csv', rows, cols: Object.keys(D.avis[0]) };
    const mean = base.reduce((s, a) => s + +a.note, 0) / (base.length || 1);
    $('#a-mean').innerHTML = `${fmt(mean, 1)}<small>sur 5 · moyenne de l’échantillon<br>${base.length} avis${af.store ? ' · ' + af.store : ''}</small>`;
    $('#a-dist').innerHTML = [5, 4, 3, 2, 1].map(n => { const c = base.filter(a => +a.note === n).length; return `<div><span>${stars(n)}</span><span class="track"><i style="width:${base.length ? 100 * c / base.length : 0}%"></i></span><span>${c}</span></div>`; }).join('');
    $('#a-n').textContent = base.length;
    $('#a-count').textContent = `${rows.length} avis`;
    $('#a-list').innerHTML = rows.map(a => `<article class="review"><div class="rt"><b>${esc(a.titre)}</b><span>${frDate(a.date)}</span></div><div class="rm">${stars(+a.note)}<span>${esc(a.auteur)}</span></div><p>${esc(a.texte)}</p><div class="rm"><span class="pill grey">${a.id}</span><span>${a.store}</span><code>v${a.version}</code></div></article>`).join('') || '<p class="empty">Aucun avis ne correspond aux filtres.</p>';
  };
  ['#a-note', '#a-version', '#a-tri'].forEach(s => $(s).addEventListener('input', upd));
  upd();
}

/* ---------- 5 · Usage (analytics) ---------- */
const COLORS = { S1: '#fa596b', S2: '#78bff9', S3: '#f1bf4e', S4: '#5bd295' };
const WEEKS = [...new Set(D.sites.map(r => r.semaine))];
const uf = { sites: new Set(Object.keys(SITES)), from: WEEKS[0], to: WEEKS[WEEKS.length - 1] };
function svgLine({ series, labels, yfmt = v => v, w = 560, h = 230, ymax }) {
  const pad = { l: 44, r: 12, t: 12, b: 28 }, iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const vals = series.flatMap(s => s.data.filter(v => v !== null));
  const top = ymax ?? Math.max(1, ...vals) * 1.12;
  const x = i => pad.l + (labels.length === 1 ? iw / 2 : iw * i / (labels.length - 1)), y = v => pad.t + ih - ih * v / top;
  let g = '';
  for (let k = 0; k <= 4; k++) { const v = top * k / 4; g += `<line x1="${pad.l}" x2="${w - pad.r}" y1="${y(v)}" y2="${y(v)}" stroke="#ece8e3"/><text x="${pad.l - 6}" y="${y(v) + 4}" text-anchor="end">${yfmt(v)}</text>`; }
  labels.forEach((l, i) => g += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle">${esc(l)}</text>`);
  series.forEach(s => {
    let d = '', pen = false;
    s.data.forEach((v, i) => { if (v === null) { pen = false; return; } d += (pen ? 'L' : 'M') + x(i) + ' ' + y(v); pen = true; });
    g += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round"/>`;
    s.data.forEach((v, i) => { if (v !== null) g += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${s.color}"><title>${esc(s.name)} · ${esc(labels[i])} : ${yfmt(v)}</title></circle>`; });
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img">${g}</svg>`;
}
function svgBars({ groups, labels, yfmt = v => fmt(v), w = 560, h = 230 }) {
  const pad = { l: 50, r: 12, t: 12, b: 34 }, iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const top = Math.max(1, ...groups.flatMap(gp => gp.data)) * 1.12, y = v => pad.t + ih - ih * v / top;
  const bw = iw / labels.length, inner = bw * 0.72 / groups.length;
  let g = '';
  for (let k = 0; k <= 4; k++) { const v = top * k / 4; g += `<line x1="${pad.l}" x2="${w - pad.r}" y1="${y(v)}" y2="${y(v)}" stroke="#ece8e3"/><text x="${pad.l - 6}" y="${y(v) + 4}" text-anchor="end">${yfmt(v)}</text>`; }
  labels.forEach((l, i) => {
    const x0 = pad.l + bw * i + bw * 0.14;
    groups.forEach((gp, j) => { const v = gp.data[i]; g += `<rect x="${x0 + j * inner}" y="${y(v)}" width="${inner - 3}" height="${pad.t + ih - y(v)}" rx="4" fill="${gp.color}"><title>${esc(gp.name)} · ${esc(l)} : ${yfmt(v)}</title></rect>`; });
    g += `<text x="${pad.l + bw * i + bw / 2}" y="${h - 14}" text-anchor="middle">${esc(l)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img">${g}</svg>`;
}
const legend = items => `<div class="legend">${items.map(([c, l]) => `<span><i style="background:${c}"></i>${esc(l)}</span>`).join('')}</div>`;
function table(rows, cols, num = []) {
  return `<div class="tablewrap" style="max-height:360px"><table class="data"><thead><tr>${cols.map(c => `<th class="${num.includes(c) ? 'num' : ''}">${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${cols.map(c => `<td class="${num.includes(c) ? 'num' : ''}">${esc(r[c])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function renderUsage() {
  const p = $('#panel-usage');
  p.innerHTML = `<div class="head"><div><h2>Données d’usage</h2><p>Un tableau de bord produit simulé, construit à partir des quatre extraits CSV. Les indicateurs sont recalculés en direct à partir des fichiers : recalculez-en un vous-même, c’est le réflexe n° 2.</p></div>${srcLine('usage-hebdo-sites.csv','usage-app-hebdo.csv','usage-horaires.csv','usage-jours.csv')}</div>
  <div class="filters card" style="padding:10px 12px"><span class="site-checks">${Object.entries(SITES).map(([k, v]) => `<label><input type="checkbox" value="${k}" ${uf.sites.has(k) ? 'checked' : ''}> ${k} · ${v}</label>`).join('')}</span>
  <label>De <select id="u-from">${WEEKS.map(w => `<option ${w === uf.from ? 'selected' : ''}>${w}</option>`).join('')}</select></label><label>à <select id="u-to">${WEEKS.map(w => `<option ${w === uf.to ? 'selected' : ''}>${w}</option>`).join('')}</select></label><span class="count">Les filtres s’appliquent aux sites (U-SITES) et aux semaines (U-SITES, U-APP).</span></div>
  <div class="kpis" id="u-kpis" style="margin-top:12px"></div>
  <div class="ana" id="u-charts"></div>
  <div class="ana-tables" id="u-tables"></div>`;
  const upd = () => {
    uf.sites = new Set($$('.site-checks input:checked', p).map(i => i.value));
    uf.from = $('#u-from').value; uf.to = $('#u-to').value;
    if (WEEKS.indexOf(uf.from) > WEEKS.indexOf(uf.to)) [uf.from, uf.to] = [uf.to, uf.from];
    const wk = WEEKS.slice(WEEKS.indexOf(uf.from), WEEKS.indexOf(uf.to) + 1);
    const rows = D.sites.filter(r => uf.sites.has(r.site) && wk.includes(r.semaine));
    const app = D.app.filter(r => wk.includes(r.semaine));
    filtered.sites = { file: 'usage-hebdo-sites-filtre.csv', rows, cols: Object.keys(D.sites[0]) };
    filtered.app = { file: 'usage-app-hebdo-filtre.csv', rows: app, cols: Object.keys(D.app[0]) };
    filtered.heures = { file: 'usage-horaires-filtre.csv', rows: D.heures, cols: Object.keys(D.heures[0]) };
    filtered.jours = { file: 'usage-jours-filtre.csv', rows: D.jours, cols: Object.keys(D.jours[0]) };
    const sum = k => rows.reduce((s, r) => s + (+r[k] || 0), 0), asum = k => app.reduce((s, r) => s + (+r[k] || 0), 0);
    const open = rows.filter(r => +r.repas_servis > 0);
    const gaspi = open.length ? open.reduce((s, r) => s + +r.gaspillage_pct, 0) / open.length : null;
    $('#u-kpis').innerHTML = `<div class="kpi"><b>Repas servis</b><strong>${fmt(sum('repas_servis'))}</strong><small>${wk.length} semaine(s), ${uf.sites.size} site(s)</small></div>
      <div class="kpi"><b>Précommandes validées</b><strong>${fmt(sum('precommandes_validees'))}</strong><small>taux : ${pct(sum('precommandes_validees'), sum('repas_servis'))}</small></div>
      <div class="kpi"><b>Tentatives après l’heure limite</b><strong>${fmt(sum('tentatives_apres_heure_limite'))}</strong><small>clics sur « précommande fermée »</small></div>
      <div class="kpi"><b>Annulées par le restaurant</b><strong>${fmt(sum('precommandes_annulees_restaurant'))}</strong><small>${pct(sum('precommandes_annulees_restaurant'), sum('precommandes_validees'))} des précommandes</small></div>
      <div class="kpi"><b>Refus solde insuffisant</b><strong>${fmt(sum('refus_solde_insuffisant_caisse'))}</strong><small>${pct(sum('refus_solde_insuffisant_caisse'), sum('repas_servis'))} des repas</small></div>
      <div class="kpi"><b>Gaspillage moyen</b><strong>${gaspi === null ? '—' : fmt(gaspi, 1) + ' %'}</strong><small>moyenne des semaines ouvertes</small></div>
      <div class="kpi"><b>Échec de rechargement</b><strong>${pct(asum('rechargements_en_echec'), asum('rechargements_tentes'))}</strong><small>tous sites (U-APP)</small></div>
      <div class="kpi"><b>Note globale du store</b><strong>${app.length ? fmt(+app[app.length - 1].note_globale_store_fin_semaine, 1) + ' ★' : '—'}</strong><small>fin ${app.length ? app[app.length - 1].semaine : '—'} (U-APP)</small></div>`;
    const sel = [...uf.sites];
    const rate = s => wk.map(w => { const r = D.sites.find(x => x.site === s && x.semaine === w); return r && +r.repas_servis ? 100 * r.precommandes_validees / r.repas_servis : null; });
    const perWeek = k => wk.map(w => rows.filter(r => r.semaine === w).reduce((s, r) => s + (+r[k] || 0), 0));
    $('#u-charts').innerHTML = `
      <div class="card chart"><h3>Taux de précommande par site et par semaine</h3><span class="src">précommandes validées ÷ repas servis · U-SITES</span>${svgLine({ series: sel.map(s => ({ name: s, color: COLORS[s], data: rate(s) })), labels: wk, yfmt: v => fmt(v, 0) + ' %' })}${legend(sel.map(s => [COLORS[s], `${s} · ${SITES[s]}`]))}</div>
      <div class="card chart"><h3>Précommandes validées et tentatives après l’heure limite</h3><span class="src">sites sélectionnés · U-SITES</span>${svgBars({ groups: [{ name: 'Précommandes validées', color: '#5bd295', data: perWeek('precommandes_validees') }, { name: 'Tentatives après l’heure limite', color: '#fa596b', data: perWeek('tentatives_apres_heure_limite') }], labels: wk })}${legend([['#5bd295', 'Précommandes validées'], ['#fa596b', 'Tentatives après l’heure limite']])}</div>
      <div class="card chart"><h3>Rechargements en échec et déconnexions forcées</h3><span class="src">tous sites, par semaine et version · U-APP</span>${svgLine({ series: [{ name: 'Taux d’échec de rechargement', color: '#fa596b', data: app.map(r => +r.taux_echec_rechargement_pct) }], labels: app.map(r => `${r.semaine} · ${r.version_majoritaire}`), yfmt: v => fmt(v, 0) + ' %' })}${legend([['#fa596b', 'Taux d’échec de rechargement (%)']])}<p class="src">Déconnexions forcées : ${app.map(r => `${r.semaine} ${fmt(+r.deconnexions_forcees)}`).join(' · ')}</p></div>
      <div class="card chart"><h3>Ouvertures de l’app et vues du menu par tranche horaire</h3><span class="src">semaines 44 à 47, quatre sites · U-HEURES (non filtrable)</span>${svgBars({ groups: [{ name: 'Ouvertures de l’app', color: '#78bff9', data: D.heures.map(r => +r.ouvertures_app) }, { name: 'Vues du menu', color: '#3c3c43', data: D.heures.map(r => +r.vues_menu) }], labels: D.heures.map(r => r.tranche_horaire.replace('veille ', 'veille ').replace(':00', 'h').replace(':45', 'h45').replace(':30', 'h30').replace(':00', 'h')) })}${legend([['#78bff9', 'Ouvertures de l’app'], ['#3c3c43', 'Vues du menu']])}</div>
      <div class="card chart"><h3>Repas et précommandes par jour de la semaine</h3><span class="src">moyennes par jour, semaines 44 à 47 · U-JOURS (non filtrable)</span>${svgBars({ groups: [{ name: 'Repas servis', color: '#f1bf4e', data: D.jours.map(r => +r.repas_servis_moyen_par_jour) }, { name: 'Précommandes', color: '#fa596b', data: D.jours.map(r => +r.precommandes_moyennes_par_jour) }], labels: D.jours.map(r => r.jour) })}${legend([['#f1bf4e', 'Repas servis'], ['#fa596b', 'Précommandes']])}</div>
      <div class="card chart"><h3>Refus en caisse pour solde insuffisant</h3><span class="src">sites sélectionnés, par semaine · U-SITES</span>${svgBars({ groups: [{ name: 'Refus solde insuffisant', color: '#f1bf4e', data: perWeek('refus_solde_insuffisant_caisse') }], labels: wk })}${legend([['#f1bf4e', 'Refus pour solde insuffisant']])}</div>`;
    const num = c => !['semaine', 'site', 'commentaire', 'version_majoritaire', 'tranche_horaire', 'jour'].includes(c);
    const block = (id, title, file, r, cols) => `<div><div class="tbl-head"><h3>${title}</h3>${exportBtns(id, file)}</div>${table(r, cols, cols.filter(num))}</div>`;
    $('#u-tables').innerHTML = block('sites', `usage-hebdo-sites.csv · ${rows.length} lignes affichées sur ${D.sites.length}`, 'usage-hebdo-sites.csv', rows, Object.keys(D.sites[0]))
      + block('app', `usage-app-hebdo.csv · ${app.length} lignes sur ${D.app.length}`, 'usage-app-hebdo.csv', app, Object.keys(D.app[0]))
      + block('heures', 'usage-horaires.csv · 6 lignes', 'usage-horaires.csv', D.heures, Object.keys(D.heures[0]))
      + block('jours', 'usage-jours.csv · 5 lignes', 'usage-jours.csv', D.jours, Object.keys(D.jours[0]));
  };
  p.addEventListener('input', e => { if (e.target.closest('.filters')) upd(); });
  upd();
}

/* ---------- 6 · Veille ---------- */
function renderVeille() {
  const t = SRC['veille-concurrentielle.md'] || '';
  const intro = (t.match(/^> (.+)$/m) || [, ''])[1];
  const secs = t.split(/^## /m).slice(1).map(s => { const [h, ...rest] = s.split('\n'); return { title: h.trim(), items: rest.filter(l => l.startsWith('- ')).map(l => l.slice(2)) }; });
  const comp = secs.filter(s => /^C[123] /.test(s.title)), reg = secs.find(s => /^C4 /.test(s.title));
  const conf = s => { const m = s.items.join(' ').match(/Confiance \*\*(\w+)\*\*/); return m ? m[1] : null; };
  const CONF_PILL = { élevée: 'green', moyenne: 'amber', faible: 'red' };
  const AV = { C1: '#fa596b', C2: '#78bff9', C3: '#f1bf4e' };
  const p = $('#panel-veille');
  const NR = '<td class="nr">Non renseigné</td>';
  const c = (v, src) => `<td>${v}<small>${src}</small></td>`;
  p.innerHTML = `<div class="head"><div><h2>Veille concurrentielle</h2><p>${md(intro)}</p></div>${srcLine('veille-concurrentielle.md')}</div>
  <div class="comp">${comp.map(s => { const id = s.title.slice(0, 2), name = s.title.split(' · ')[1]; const cf = conf(s); return `<article class="card comp-card"><div class="ch"><span class="av" style="background:${AV[id]}">${esc(name[0])}</span><div><h3>${esc(name)}</h3><span class="pill grey">${id}</span> ${cf ? `<span class="pill ${CONF_PILL[cf] || 'grey'}">Confiance ${cf}</span>` : ''}</div></div><p class="src" style="margin:0">${esc(s.title.split(' · ').slice(2).join(' · ').replace(/[()]/g, ''))}</p><ul>${s.items.map(i => `<li>${md(i)}</li>`).join('')}</ul></article>`; }).join('')}</div>
  ${reg ? `<article class="card reg"><h3>${esc(reg.title)}</h3><ul>${reg.items.map(i => `<li>${md(i)}</li>`).join('')}</ul></article>` : ''}
  <div class="tbl-head"><h3>Tableau comparatif</h3><span class="src">Chaque case renvoie à sa source. « Non renseigné » : la note ne dit rien sur ce point.</span></div>
  <div class="tablewrap"><table class="data cmp"><thead><tr><th>Critère</th><th>Tablée (nous)</th><th>Gustoo · C1</th><th>Plato · C2</th><th>Cantoo · C3</th></tr></thead><tbody>
  <tr><td>Taille</td>${c('38 sites équipés sur 140 restaurants', 'contexte')}${c('Environ 300 sites', 'C1')}${c('Une quarantaine de sites, sièges sociaux', 'C2')}${c('Petits traiteurs régionaux, marque blanche', 'C3')}</tr>
  <tr><td>Publication du menu</td>${c('Le jour même, vers 9 h 45', 'contexte')}${c('À J-7 pour environ 80 % des plats, plats « marché » le matin', 'C1')}${NR}${c('Menu du jour', 'C3')}</tr>
  <tr><td>Précommande</td>${c('Le jour même jusqu’à 10 h 30, retrait 11 h 45 – 13 h 30', 'contexte')}${c('Dès la veille, jusqu’à 11 h 45 le jour même', 'C1')}${c('Jusqu’à 11 h, retrait sur créneau', 'C2')}${c('Pas de précommande', 'C3')}</tr>
  <tr><td>Portion réservée</td>${c('Non : prélevée à la préparation, annulation possible', 'contexte')}${c('Oui, dès la commande', 'C1')}${NR}${NR}</tr>
  <tr><td>Paiement et recharge</td>${c('Badge prépayé, rechargement manuel', 'contexte')}${c('Recharge automatique, widget de solde', 'C1')}${NR}${c('Paiement par badge', 'C3')}</tr>
  <tr><td>Allergènes</td>${c('« Voir au comptoir » sur la plupart des plats', 'contexte')}${c('14 allergènes réglementaires, filtres par régime', 'C1')}${c('Liste déclarative saisie par le chef, sans filtre', 'C2')}${NR}</tr>
  <tr><td>Affluence</td>${c('Absente des fonctions listées', 'contexte')}${NR}${c('Temps réel par capteurs, créneaux de 15 min', 'C2')}${NR}</tr>
  <tr><td>Fidélité</td>${c('Aucune ; projet « Tablée+ » à 250 k€', 'contexte')}${c('« Gustoo Club » lancé en 2025, mis en veille (moins de 4 % d’échange de points)', 'C1')}${NR}${NR}</tr>
  <tr><td>Confiance de la note</td>${c('Référence interne', 'contexte')}<td><span class="pill amber">Moyenne</span></td><td><span class="pill red">Faible</span></td><td><span class="pill green">Élevée</span> sur le prix<small>faible sur le reste</small></td></tr>
  </tbody></table></div>`;
}

/* ---------- Onglets et exports ---------- */
const RENDER = { contexte: renderContexte, entretiens: renderEntretiens, verbatims: renderVerbatims, tickets: renderTickets, avis: renderAvis, usage: renderUsage, veille: renderVeille };
const done = new Set();
function show(tab) {
  if (!RENDER[tab]) tab = 'contexte';
  if (!done.has(tab)) { RENDER[tab](); done.add(tab); }
  $$('.panel').forEach(p => p.classList.toggle('on', p.id === 'panel-' + tab));
  $$('.tabs a').forEach(a => a.setAttribute('aria-selected', String(a.dataset.tab === tab)));
}
window.addEventListener('hashchange', () => show(location.hash.slice(1)));
document.addEventListener('click', e => {
  const raw = e.target.closest('[data-raw]'), fl = e.target.closest('[data-filtered]');
  if (raw) { e.preventDefault(); download(raw.dataset.raw.split('/').pop(), SRC[raw.dataset.raw]); }
  if (fl) { const f = filtered[fl.dataset.filtered]; if (f) download(f.file, toCSV(f.rows, f.cols)); }
});
show(location.hash.slice(1));
