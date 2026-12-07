// ===== Bolaitubulat rendering logic =====

function renderPlayer(p) {
  document.getElementById("player-spotlight").innerHTML = `
    <div class="player-info">
      <span class="position">${p.position}</span>
      <h3>${p.name}</h3>
      <p class="club">${p.club} · ${p.age} years old</p>
      <div class="player-numbers">
        <div><strong>${p.caps}</strong><span>International Caps</span></div>
        <div><strong>${p.goals}</strong><span>Goals for Malaysia</span></div>
        <div><strong>${p.assists}</strong><span>Assists</span></div>
      </div>
    </div>`;
}

function renderCards(containerId, items) {
  document.getElementById(containerId).innerHTML = items
    .map(
      i => `
      <div class="card">
        <span class="badge">${i.tag}</span>
        <h4>${i.title}</h4>
        <p>${i.text}</p>
        <div class="meta">${i.meta || ""}</div>
      </div>`
    )
    .join("");
}

function logoFor(teamName) {
  // match longest key that appears in the name (handles variants like "Penang" vs "Penang FC")
  const key = Object.keys(CLUB_LOGOS).find(k => teamName.includes(k.replace(" FC", "").replace("Kelantan Red Warrior", "Kelantan Red Warrior")));
  return key ? CLUB_LOGOS[key] : null;
}

function crestImg(teamName, cls) {
  const src = logoFor(teamName);
  return src ? `<img src="${src}" alt="" class="${cls}">` : "";
}

function flagFor(teamName) {
  const key = Object.keys(FLAGS).find(k => teamName.includes(k));
  return key ? FLAGS[key] : null;
}

function flagImg(teamName) {
  const src = flagFor(teamName);
  return src ? `<img src="${src}" alt="" class="flag">` : "";
}

function renderStandings(rows) {
  const tbody = document.querySelector("#msl-standings tbody");
  tbody.innerHTML = rows
    .map(r => `<tr><td>${r.pos}</td><td class="club-cell">${crestImg(r.team, "crest")} ${r.team}</td><td>${r.m}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf}</td><td>${r.ga}</td><td>${r.pts}</td></tr>`)
    .join("");
}

function renderScores(containerId, items) {
  document.getElementById(containerId).innerHTML = items
    .map(
      m => `
      <div class="score-row">
        <span class="score-teams">${flagImg(m.home)}${crestImg(m.home, "crest-inline")} ${m.home} <em>vs</em> ${crestImg(m.away, "crest-inline")} ${flagImg(m.away)} ${m.away}</span>
        ${m.hs !== undefined
          ? `<span class="score-badge">${m.hs} – ${m.as}</span>`
          : `<span class="score-badge upcoming">vs</span>`}
        <span class="score-date">${m.date}</span>
      </div>`
    )
    .join("");
}

// ===== Init =====
renderPlayer(PLAYER);
renderCards("hm-results", HM_RESULTS);
renderStandings(MSL_STANDINGS);
renderCards("legends-list", LEGENDS);
renderScores("nt-results", NT_RESULTS);
renderScores("league-results", LEAGUE_RESULTS);
renderScores("league-upcoming", LEAGUE_UPCOMING);
