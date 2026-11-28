const STORAGE_KEY = "digiverso_state_v1";
const MAX_LEVEL = 100;

const DEFAULT_DATA = {
  creatureId: "slime",
  unlockedIds: ["slime"],
  energy: 85,
  bits: 180,
  xp: 0,
  level: 1,
  sleeping: false
};

const savedData = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
let data = { ...DEFAULT_DATA, ...savedData };

// Remove atributos antigos: o jogo passa a usar somente ENERGIA.
delete data.hunger;
delete data.health;
delete data.fun;

// Migra o saldo antigo de moedas para o saldo único de MOEDAS, sem perder progresso.
if (Object.prototype.hasOwnProperty.call(savedData, "coins")) {
  data.bits = (Number(data.bits) || 0) + (Number(savedData.coins) || 0);
  delete data.coins;
}

if (!CREATURE_TREE[data.creatureId]) data.creatureId = "slime";

// Garante que saves antigos ou alterados respeitem o limite de nível.
data.level = Math.min(MAX_LEVEL, Math.max(1, Math.floor(Number(data.level) || 1)));
data.xp = Math.max(0, Math.floor(Number(data.xp) || 0));
if (data.level >= MAX_LEVEL) data.xp = 0;

let activeTab = "arena";

const FOODS = [
  { id: "data_berry", name: "Comida 1", cost: 10, energy: 18 },
  { id: "digi_meat", name: "Comida 2", cost: 22, energy: 35 },
  { id: "core_gel", name: "Comida 3", cost: 35, energy: 50 }
];

const ARCADE_GAMES = [
  { name: "JOGO DA VELHA", desc: "Vença e ganhe 10 moedas", path: "minijogos/jogo_da_velha.html" },
  { name: "QUEDA", desc: "Desvie e colete moedas", path: "minijogos/queda.html" },
  { name: "CHUVA", desc: "Colete as moedas que caem", path: "minijogos/chuva_verde.html" },
  { name: "SNAKE", desc: "Colete moedas e cresça", path: "minijogos/snake.html" },
  { name: "NAVE", desc: "Desvie e colete moedas", path: "minijogos/nave.html" }
];

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function toast(msg) {
  const el = document.getElementById("status-toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add("hidden"), 2000);
}

function pulseBox() {
  const box = document.getElementById("creature-box");
  box.classList.remove("pulse");
  void box.offsetWidth;
  box.classList.add("pulse");
}

function gainXP(amount) {
  if (data.level >= MAX_LEVEL) {
    data.xp = 0;
    return;
  }

  data.xp += Math.max(0, Number(amount) || 0);
  while (data.level < MAX_LEVEL && data.xp >= data.level * 100) {
    data.xp -= data.level * 100;
    data.level += 1;
    data.bits += 35;
    if (data.level === MAX_LEVEL) {
      data.xp = 0;
      toast("NÍVEL MÁXIMO ALCANÇADO: 100");
    } else {
      toast("NÍVEL " + data.level + " (+35 MOEDAS)");
    }
    DigiAudio.beep(784, 0.18, "triangle");
  }
}

function renderHUD() {
  const noProximoNivel = data.level >= MAX_LEVEL;
  const xpNecessario = noProximoNivel ? 0 : data.level * 100;
  const xpRestante = noProximoNivel ? 0 : Math.max(0, xpNecessario - data.xp);
  const progressoXP = noProximoNivel
    ? 100
    : Math.min(100, (data.xp / xpNecessario) * 100);

  document.getElementById("bar-energy").style.width = data.energy + "%";
  document.getElementById("bits-val").textContent = data.bits;
  document.getElementById("arcade-bits-val").textContent = data.bits;
  document.getElementById("level-val").textContent = data.level;

  const xpValEl = document.getElementById("xp-val");
  const xpNextEl = document.getElementById("xp-next");
  const xpLeftEl = document.getElementById("xp-left");
  const xpBarEl = document.getElementById("bar-xp");
  if (xpValEl) xpValEl.textContent = noProximoNivel ? "MAX" : data.xp;
  if (xpNextEl) xpNextEl.textContent = noProximoNivel ? "MAX" : xpNecessario;
  if (xpLeftEl) {
    xpLeftEl.textContent = noProximoNivel
      ? "NÍVEL MÁXIMO"
      : `Faltam ${xpRestante} XP`;
  }
  if (xpBarEl) xpBarEl.style.width = progressoXP + "%";

  const c = CREATURE_TREE[data.creatureId];
  document.getElementById("creature-stage-label").textContent = c.stage;
  document.getElementById("creature-name").textContent = c.name;
  document.getElementById("creature-file-label").textContent = c.img;

  const imgEl = document.getElementById("creature-img");
  if (imgEl.getAttribute("src") !== c.img) {
    imgEl.src = c.img;
  }
  imgEl.alt = c.name;

  document.body.classList.toggle("sleeping", Boolean(data.sleeping));
  saveData();
}

function renderPanel() {
  const panel = document.getElementById("panel-content");
  const c = CREATURE_TREE[data.creatureId];

  if (activeTab === "arena") {
    panel.innerHTML = `<div class="grid-2">
      <button class="card-btn" onclick="trainPet()">
        <span class="card-title">TREINAR</span>
        <span class="card-sub">-10 ENERGIA | +15 XP</span>
      </button>
    </div>`;
  } else if (activeTab === "nutricao") {
    panel.innerHTML = `<div class="grid-3">${FOODS.map((f, i) => `
      <button class="card-btn" onclick="feedPet(${i})">
        <span class="card-title">${f.name}</span>
        <span class="card-sub">${f.cost} MOEDAS | +${f.energy} ENERGIA</span>
      </button>`).join("")}</div>`;
  } else if (activeTab === "evolucao") {
    const targets = c.evolvesTo || [];
    const evoCards = targets.length
      ? targets.map(tid => {
          const t = CREATURE_TREE[tid];
          const okLevel = data.level >= t.minLevel;
          const okBits = data.bits >= t.costBits;
          const disabled = !okLevel || !okBits;
          return `<button class="card-btn" ${disabled ? "disabled" : ""} onclick="evolveTo('${tid}')">
            <span class="card-title">EVOLUIR PARA ${t.name}</span>
            <span class="card-sub">REQ: NV.${t.minLevel} | ${t.costBits} MOEDAS (${t.img})</span>
          </button>`;
        }).join("")
      : `<div class="card-sub">ESTA LINHA ALCANCAR O ESTAGIO FINAL ATUAL.</div>`;

    const rosterCards = data.unlockedIds.map(uid => {
      const u = CREATURE_TREE[uid];
      const active = uid === data.creatureId;
      return `<button class="card-btn" onclick="switchCreature('${uid}')">
        <span class="card-title">${u.name} ${active ? "[ATIVO]" : ""}</span>
        <span class="card-sub">${u.stage}</span>
      </button>`;
    }).join("");

    panel.innerHTML = `<div class="evo-list">
      <div>${evoCards}</div>
      <div class="card-sub">FORMAS DESBLOQUEADAS:</div>
      <div class="grid-3">${rosterCards}</div>
    </div>`;
  } else if (activeTab === "repouso") {
    panel.innerHTML = `<div class="grid-2">
      <button class="card-btn" onclick="toggleSleep()">
        <span class="card-title">${data.sleeping ? "DESPERTAR" : "MODO REPOUSO"}</span>
        <span class="card-sub">RECUPERA ENERGIA CONTINUAMENTE</span>
      </button>
      <button class="card-btn" onclick="resetSave()">
        <span class="card-title">REINICIAR SAVE</span>
        <span class="card-sub">VOLTA PARA SLIME NV.1</span>
      </button>
    </div>`;
  } else if (activeTab === "minijogos") {
    panel.innerHTML = `<div class="grid-2">${ARCADE_GAMES.map((g, i) => `
      <button class="card-btn" onclick="launchGame(${i})">
        <span class="card-title">${g.name}</span>
        <span class="card-sub">${g.desc}</span>
      </button>`).join("")}</div>`;
  }
}

window.trainPet = () => {
  if (data.sleeping) return toast("EM REPOUSO");
  if (data.energy < 10) return toast("SEM ENERGIA");
  data.energy -= 10;
  gainXP(15);
  pulseBox();
  DigiAudio.beep(600, 0.1, "square");
  renderHUD();
  renderPanel();
};

window.feedPet = (idx) => {
  if (data.sleeping) return toast("EM REPOUSO");
  const f = FOODS[idx];
  if (data.bits < f.cost) return toast("MOEDAS INSUFICIENTES");
  data.bits -= f.cost;
  data.energy = Math.min(100, data.energy + f.energy);
  pulseBox();
  DigiAudio.beep(480, 0.1, "triangle");
  renderHUD();
  renderPanel();
};

window.evolveTo = (targetId) => {
  const current = CREATURE_TREE[data.creatureId];
  const t = CREATURE_TREE[targetId];
  // Só permite evoluir para um descendente direto da criatura atual.
  if (!current || !(current.evolvesTo || []).includes(targetId)) return;
  if (!t || data.level < t.minLevel || data.bits < t.costBits) return;
  data.bits -= t.costBits;
  data.creatureId = targetId;
  if (!data.unlockedIds.includes(targetId)) {
    data.unlockedIds.push(targetId);
  }
  pulseBox();
  DigiAudio.evolveFanfare();
  toast("EVOLUCAO: " + t.name);
  renderHUD();
  renderPanel();
};

window.switchCreature = (uid) => {
  if (!data.unlockedIds.includes(uid)) return;
  data.creatureId = uid;
  pulseBox();
  DigiAudio.beep(580, 0.1, "sine");
  renderHUD();
  renderPanel();
};

window.toggleSleep = () => {
  data.sleeping = !data.sleeping;
  toast(data.sleeping ? "REPOUSO ATIVO" : "ATIVO");
  renderHUD();
  renderPanel();
};

window.resetSave = () => {
  localStorage.removeItem(STORAGE_KEY);
  data = { ...DEFAULT_DATA, unlockedIds: ["slime"] };
  renderHUD();
  renderPanel();
};

window.launchGame = (idx) => {
  if (data.sleeping) return toast("DESPERTE PRIMEIRO");
  const g = ARCADE_GAMES[idx];
  document.getElementById("arcade-title").textContent = g.name;
  document.getElementById("arcade-frame").src = g.path;
  document.getElementById("arcade-overlay").classList.remove("hidden");
};

document.getElementById("btn-exit-game").addEventListener("click", () => {
  document.getElementById("arcade-frame").src = "about:blank";
  document.getElementById("arcade-overlay").classList.add("hidden");
  renderHUD();
  renderPanel();
});

document.getElementById("creature-box").addEventListener("click", () => {
  if (data.sleeping) return toast("Zzz...");
  gainXP(2);
  pulseBox();
  DigiAudio.beep(660, 0.07, "sine");
  renderHUD();
});

window.addEventListener("message", (ev) => {
  if (!ev.data) return;
  if (ev.data.type === "COIN_REWARD" || ev.data.type === "PET_COIN_REWARD") {
    const amount = Math.max(0, Math.floor(Number(ev.data.coins) || 0));
    if (amount > 0) {
      data.bits = (Number(data.bits) || 0) + amount;
      saveData();
      renderHUD();
      toast("+" + amount + (amount === 1 ? " MOEDA" : " MOEDAS"));
    }
  }
});

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeTab = btn.dataset.tab;
    document.body.className = "zone-" + activeTab + (data.sleeping ? " sleeping" : "");

    const mainStageEl = document.getElementById("main-stage");
    const treeViewEl = document.getElementById("tree-tab-view");

    if (activeTab === "arvore") {
      if (mainStageEl) mainStageEl.classList.add("hidden");
      if (treeViewEl) treeViewEl.classList.remove("hidden");
      renderEvolutionTree();
      setTimeout(() => centerTreeOn(data.creatureId), 30);
    } else {
      if (treeViewEl) treeViewEl.classList.add("hidden");
      if (mainStageEl) mainStageEl.classList.remove("hidden");
      renderPanel();
    }
  });
});

setInterval(() => {
  if (data.sleeping) {
    data.energy = Math.min(100, data.energy + 5);
  } else {
    data.energy = Math.max(0, data.energy - 0.8);
  }
  renderHUD();
}, 6000);

renderHUD();
renderPanel();


let treeZoom = 1;
let cachedTreeLayout = null;

function buildTreeLayout() {
  if (cachedTreeLayout) return cachedTreeLayout;
  const tree = window.CREATURE_TREE || {};
  const COL_W = 172;
  const ROW_H = 102;
  const NODE_W = 126;
  const NODE_H = 84;
  const PAD_X = 28;
  const PAD_Y = 24;

  let leafIndex = 0;
  const nodes = {};
  const branches = [];

  function walk(id, depth) {
    const item = tree[id];
    if (!item) return 0;
    const kids = (item.evolvesTo || []).filter(k => Boolean(tree[k]));
    let cy;
    if (kids.length === 0) {
      cy = PAD_Y + leafIndex * ROW_H + NODE_H / 2;
      leafIndex += 1;
    } else {
      const childCenters = kids.map(k => walk(k, depth + 1));
      cy = (childCenters[0] + childCenters[childCenters.length - 1]) / 2;
    }

    const x = PAD_X + depth * COL_W;
    const y = cy - NODE_H / 2;
    nodes[id] = { id, depth, x, y, cx: x + NODE_W / 2, cy, w: NODE_W, h: NODE_H };

    if (kids.length > 0) {
      branches.push({ parent: id, children: kids });
    }
    return cy;
  }

  walk("slime", 0);
  const allNodes = Object.values(nodes);
  const maxDepth = allNodes.length ? Math.max(...allNodes.map(n => n.depth)) : 0;
  const width = PAD_X * 2 + (maxDepth + 1) * COL_W;
  const height = Math.max(320, PAD_Y * 2 + leafIndex * ROW_H);

  cachedTreeLayout = { nodes, branches, width, height };
  return cachedTreeLayout;
}

function centerTreeOn(nodeId) {
  const layout = buildTreeLayout();
  const pos = layout.nodes[nodeId] || layout.nodes["slime"];
  const scroller = document.getElementById("tree-scroll");
  if (!pos || !scroller) return;
  scroller.scrollLeft = Math.max(0, pos.cx * treeZoom - scroller.clientWidth / 2);
  scroller.scrollTop = Math.max(0, pos.cy * treeZoom - scroller.clientHeight / 2);
}

function setTreeZoom(val) {
  treeZoom = Math.min(1.5, Math.max(0.4, Math.round(val * 100) / 100));
  const stage = document.getElementById("tree-stage");
  const label = document.getElementById("tree-zoom-text");
  if (stage) stage.style.transform = `scale(${treeZoom})`;
  if (label) label.textContent = `${Math.round(treeZoom * 100)}%`;
}


function setTreeStatus(msg) {
  const lbl = document.getElementById("tree-count-label");
  if (!lbl) return;
  lbl.textContent = msg;
  clearTimeout(window._treeStatusTimer);
  window._treeStatusTimer = setTimeout(() => {
    renderEvolutionTree();
  }, 2400);
}

function renderEvolutionTree() {
  const tree = window.CREATURE_TREE || {};
  const layout = buildTreeLayout();
  const stage = document.getElementById("tree-stage");
  const countLabel = document.getElementById("tree-count-label");
  if (!stage) return;

  const total = Object.keys(layout.nodes).length;
  const unlockedCount = data.unlockedIds.filter(id => Boolean(layout.nodes[id])).length;
  if (countLabel) {
    countLabel.textContent = `${unlockedCount} / ${total} DESBLOQUEADAS`;
  }

  stage.style.width = `${layout.width}px`;
  stage.style.height = `${layout.height}px`;
  stage.style.transform = `scale(${treeZoom})`;

  const currentObj = tree[data.creatureId];
  const nextSet = new Set(currentObj ? currentObj.evolvesTo : []);

  // Desenhar conexões ortogonais em formato de árvore (tronco -> barra vertical -> galhos filhos)
  const svgPaths = [];
  layout.branches.forEach(br => {
    const p = layout.nodes[br.parent];
    if (!p) return;
    const childPositions = br.children.map(cid => layout.nodes[cid]).filter(Boolean);
    if (!childPositions.length) return;

    const xParentRight = p.x + p.w;
    const yParent = p.cy;
    const xFirstChildLeft = childPositions[0].x;
    const xTrunk = xParentRight + (xFirstChildLeft - xParentRight) * 0.45;

    const yTop = childPositions[0].cy;
    const yBottom = childPositions[childPositions.length - 1].cy;

    const parentUnlocked = data.unlockedIds.includes(br.parent);
    const anyChildUnlocked = br.children.some(cid => data.unlockedIds.includes(cid));
    const isCurrentParent = br.parent === data.creatureId;

    let trunkClass = "tree-branch";
    if (parentUnlocked && anyChildUnlocked) trunkClass += " branch-unlocked";
    else if (isCurrentParent) trunkClass += " branch-next";

    // Linha saindo do pai até o eixo vertical
    svgPaths.push(`<path class="${trunkClass}" d="M ${xParentRight} ${yParent} L ${xTrunk} ${yParent}" />`);
    // Barra vertical conectando o primeiro ao último filho
    if (yBottom > yTop) {
      svgPaths.push(`<path class="${trunkClass}" d="M ${xTrunk} ${yTop} L ${xTrunk} ${yBottom}" />`);
    }

    // Cada ramo horizontal até cada filho
    childPositions.forEach(cp => {
      let childClass = "tree-branch";
      if (parentUnlocked && data.unlockedIds.includes(cp.id)) {
        childClass += " branch-unlocked";
      } else if (isCurrentParent && nextSet.has(cp.id)) {
        childClass += " branch-next";
      }
      svgPaths.push(`<path class="${childClass}" d="M ${xTrunk} ${cp.cy} L ${cp.x} ${cp.cy}" />`);
    });
  });

  const cardsHtml = Object.values(layout.nodes).map(pos => {
    const item = tree[pos.id];
    const isCurrent = pos.id === data.creatureId;
    const isUnlocked = data.unlockedIds.includes(pos.id);
    const isNext = nextSet.has(pos.id);
    const canEvolve = isNext && data.level >= (item.minLevel || 1) && data.bits >= (item.costBits || 0);

    let stClass = "st-locked";
    let reqText = item.minLevel ? `NV.${item.minLevel} | ${item.costBits}M` : "INÍCIO";

    if (isCurrent) {
      stClass = "st-current";
      reqText = "ATUAL";
    } else if (isUnlocked) {
      stClass = "st-unlocked";
      reqText = "USAR";
    } else if (canEvolve) {
      stClass = "st-ready";
      reqText = `EVOLUIR (${item.costBits}M)`;
    }

    return `<div class="tree-node-card ${stClass}" data-nid="${pos.id}" style="left:${pos.x}px;top:${pos.y}px;width:${pos.w}px;height:${pos.h}px;">
      <img src="${item.img}" alt="${item.name}" />
      <div class="tree-node-title">${item.name}</div>
      <div class="tree-node-req">${reqText}</div>
    </div>`;
  }).join("");

  stage.innerHTML = `<svg class="tree-svg-lines" width="${layout.width}" height="${layout.height}">${svgPaths.join("")}</svg>${cardsHtml}`;

  stage.querySelectorAll(".tree-node-card").forEach(card => {
    card.addEventListener("click", () => {
      const nid = card.getAttribute("data-nid");
      const target = tree[nid];
      if (!target) return;

      if (nid === data.creatureId) {
        return;
      }
      if (data.unlockedIds.includes(nid)) {
        window.switchCreature(nid);
        renderEvolutionTree();
        return;
      }
      if (nextSet.has(nid)) {
        if (data.level < target.minLevel) {
          setTreeStatus(`${target.name}: requer Nível ${target.minLevel}`);
          return;
        }
        if (data.bits < target.costBits) {
          setTreeStatus(`${target.name}: requer ${target.costBits} moedas`);
          return;
        }
        window.evolveTo(nid);
        renderEvolutionTree();
        return;
      }
      setTreeStatus(`${target.name} (${target.stage}) — Req: Nv.${target.minLevel} | ${target.costBits} moedas`);
    });
  });
}

document.getElementById("btn-tree-zoom-in")?.addEventListener("click", () => setTreeZoom(treeZoom + 0.15));
document.getElementById("btn-tree-zoom-out")?.addEventListener("click", () => setTreeZoom(treeZoom - 0.15));
document.getElementById("btn-tree-center")?.addEventListener("click", () => centerTreeOn(data.creatureId));

// Arrastar com o mouse para navegar livremente pela árvore
(() => {
  const scroller = document.getElementById("tree-scroll");
  if (!scroller) return;
  let isDown = false, startX = 0, startY = 0, sLeft = 0, sTop = 0;

  scroller.addEventListener("mousedown", (e) => {
    if (e.target.closest(".tree-node-card")) return;
    isDown = true;
    scroller.classList.add("dragging");
    startX = e.pageX - scroller.offsetLeft;
    startY = e.pageY - scroller.offsetTop;
    sLeft = scroller.scrollLeft;
    sTop = scroller.scrollTop;
  });

  window.addEventListener("mouseup", () => {
    isDown = false;
    scroller.classList.remove("dragging");
  });

  scroller.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - scroller.offsetLeft;
    const y = e.pageY - scroller.offsetTop;
    scroller.scrollLeft = sLeft - (x - startX);
    scroller.scrollTop = sTop - (y - startY);
  });
})();
