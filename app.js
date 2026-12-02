const KEY = "yukari_soup_shokudo_v2";

const storesDefault = ["業務スーパー", "ロピア", "西友", "サミット"];

const ingredientsDefault = [
  ["玉ねぎ", "冷凍", "個", "業務スーパー", 0.5],
  ["にんじん", "冷凍", "本", "業務スーパー", 0.5],
  ["じゃがいも", "冷蔵", "個", "西友", 1],
  ["かぼちゃ", "冷凍", "g", "業務スーパー", 100],
  ["ブロッコリー", "冷凍", "g", "業務スーパー", 100],
  ["ほうれん草", "冷凍", "g", "業務スーパー", 80],
  ["コーン", "冷凍", "g", "業務スーパー", 80],
  ["枝豆", "冷凍", "g", "業務スーパー", 80],
  ["きのこミックス", "冷凍", "g", "業務スーパー", 80],
  ["しめじ", "冷蔵", "株", "サミット", 0.5],
  ["キャベツ", "冷蔵", "枚", "ロピア", 2],
  ["白菜", "冷蔵", "枚", "ロピア", 2],
  ["トマト缶", "常温", "缶", "西友", 1],
  ["カットトマト冷凍", "冷凍", "g", "業務スーパー", 100],
  ["豆乳", "冷蔵", "ml", "西友", 200],
  ["牛乳", "冷蔵", "ml", "西友", 200],
  ["水", "常温", "ml", "西友", 300],
  ["鶏むね肉", "冷凍", "g", "ロピア", 80],
  ["鶏ひき肉", "冷凍", "g", "ロピア", 80],
  ["ベーコン", "冷凍", "g", "ロピア", 40],
  ["あさり", "冷凍", "g", "業務スーパー", 80],
  ["ツナ缶", "常温", "缶", "西友", 1],
  ["ミックスビーンズ", "常温", "袋", "西友", 1],
  ["押し麦", "常温", "g", "西友", 30],
  ["オートミール", "常温", "g", "西友", 30],
  ["コンソメ", "常温", "個", "西友", 1],
  ["鶏がらスープ", "常温", "小さじ", "西友", 2],
  ["味噌", "冷蔵", "大さじ", "サミット", 1],
  ["塩", "常温", "つまみ", "西友", 1],
  ["こしょう", "常温", "つまみ", "西友", 1],
  ["オリーブオイル", "常温", "小さじ", "西友", 1],
  ["カレー粉", "常温", "小さじ", "西友", 1]
];

const recipeSeed = [
  ["かぼちゃ豆乳ポタージュ", [["かぼちゃ",160],["玉ねぎ",0.5],["豆乳",220],["コンソメ",1],["塩",1]]],
  ["ブロッコリー豆乳スープ", [["ブロッコリー",140],["玉ねぎ",0.5],["豆乳",200],["コンソメ",1]]],
  ["トマトチキンスープ", [["カットトマト冷凍",140],["鶏むね肉",80],["玉ねぎ",0.5],["水",250],["コンソメ",1]]],
  ["きのこチキンスープ", [["きのこミックス",120],["鶏むね肉",80],["水",280],["鶏がらスープ",2]]],
  ["コーンミルクスープ", [["コーン",140],["牛乳",220],["玉ねぎ",0.5],["コンソメ",1]]],
  ["ほうれん草ポタージュ", [["ほうれん草",100],["じゃがいも",1],["豆乳",220],["コンソメ",1]]],
  ["白菜と鶏ひき肉のやさしいスープ", [["白菜",3],["鶏ひき肉",90],["水",300],["鶏がらスープ",2]]],
  ["キャベツとベーコンのスープ", [["キャベツ",3],["ベーコン",50],["水",300],["コンソメ",1]]],
  ["あさり豆乳チャウダー", [["あさり",100],["じゃがいも",1],["玉ねぎ",0.5],["豆乳",220],["コンソメ",1]]],
  ["ミックスビーンズトマトスープ", [["ミックスビーンズ",1],["トマト缶",1],["玉ねぎ",0.5],["コンソメ",1]]],
  ["枝豆ポタージュ", [["枝豆",130],["豆乳",220],["玉ねぎ",0.5],["塩",1]]],
  ["にんじんポタージュ", [["にんじん",1],["玉ねぎ",0.5],["豆乳",220],["コンソメ",1]]],
  ["カレーチキンスープ", [["鶏むね肉",80],["玉ねぎ",0.5],["にんじん",0.5],["水",280],["カレー粉",1],["コンソメ",1]]],
  ["味噌豆乳スープ", [["白菜",2],["きのこミックス",80],["豆乳",200],["味噌",1]]],
  ["ツナコーンスープ", [["ツナ缶",1],["コーン",100],["水",280],["コンソメ",1]]],
  ["押し麦野菜スープ", [["押し麦",35],["キャベツ",2],["にんじん",0.5],["水",330],["コンソメ",1]]],
  ["オートミールトマトスープ", [["オートミール",35],["トマト缶",1],["水",250],["コンソメ",1]]]
];

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function initialState() {
  const ingredients = ingredientsDefault.map(([name, storage, unit, store, min]) => ({
    id: uid(),
    name,
    storage,
    unit,
    store,
    min,
    fridge: storage === "冷蔵" ? 1 : 0,
    freezer: storage === "冷凍" ? min * 2 : 0,
    pantry: storage === "常温" ? min * 2 : 0
  }));

  const byName = {};
  ingredients.forEach(i => byName[i.name] = i.id);

  return {
    stores: storesDefault,
    ingredients,
    recipes: recipeSeed.map(([name, items]) => ({
      id: uid(),
      name,
      memo: "レコルト自動調理ポット用。食材を入れて、スープまたはポタージュモードで調理。",
      items: items.map(([name, qty]) => ({ ingredientId: byName[name], qty }))
    })),
    week: ["月", "火", "水", "木", "金", "土", "日"].map(day => ({ day, recipeId: "" })),
    shopping: []
  };
}

let state = load();

function load() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : initialState();
  } catch {
    return initialState();
  }
}

function save() {
  localStorage.setItem(KEY, JSON.stringify(state));
}

function ingredient(id) {
  return state.ingredients.find(i => i.id === id);
}

function totalStock(i) {
  return Number(i.fridge || 0) + Number(i.freezer || 0) + Number(i.pantry || 0);
}

function neededForRecipe(recipeId) {
  const recipe = state.recipes.find(r => r.id === recipeId);
  if (!recipe) return [];
  return recipe.items.map(item => {
    const ing = ingredient(item.ingredientId);
    const have = ing ? totalStock(ing) : 0;
    return { ...item, ingredient: ing, shortage: Math.max(0, Number(item.qty) - have) };
  });
}

function weekNeed() {
  const map = {};
  state.week.forEach(w => {
    const r = state.recipes.find(x => x.id === w.recipeId);
    if (!r) return;
    r.items.forEach(item => {
      map[item.ingredientId] = (map[item.ingredientId] || 0) + Number(item.qty);
    });
  });

  return Object.entries(map).map(([ingredientId, qty]) => {
    const ing = ingredient(ingredientId);
    return {
      ingredientId,
      qty,
      ingredient: ing,
      shortage: ing ? Math.max(0, qty - totalStock(ing)) : 0
    };
  });
}

function createShoppingFromNeeds(needs) {
  state.shopping = needs
    .filter(n => n.shortage > 0 && n.ingredient)
    .map(n => ({
      id: uid(),
      ingredientId: n.ingredientId,
      qty: Math.ceil(n.shortage * 10) / 10,
      store: n.ingredient.store,
      done: false
    }));
  save();
  render();
}

function consumeRecipe(recipeId) {
  const needs = neededForRecipe(recipeId);

  needs.forEach(n => {
    let remain = Number(n.qty);
    const ing = n.ingredient;
    if (!ing) return;

    const fz = Math.min(Number(ing.freezer || 0), remain);
    ing.freezer -= fz;
    remain -= fz;

    const fr = Math.min(Number(ing.fridge || 0), remain);
    ing.fridge -= fr;
    remain -= fr;

    const pa = Math.min(Number(ing.pantry || 0), remain);
    ing.pantry -= pa;
  });

  save();
  render();
}

function addPurchased(itemId) {
  const item = state.shopping.find(x => x.id === itemId);
  if (!item) return;

  const ing = ingredient(item.ingredientId);
  if (!ing) return;

  if (item.done) {
    item.done = false;
  } else {
    if (ing.storage === "冷凍") ing.freezer = Number(ing.freezer || 0) + Number(item.qty);
    else if (ing.storage === "冷蔵") ing.fridge = Number(ing.fridge || 0) + Number(item.qty);
    else ing.pantry = Number(ing.pantry || 0) + Number(item.qty);
    item.done = true;
  }

  save();
  render();
}

function render() {
  renderRecipeOptions();
  renderToday();
  renderStock();
  renderRecipes();
  renderShopping();
  renderWeek();
}

function renderRecipeOptions() {
  const select = document.getElementById("todayRecipe");
  const current = select.value || state.recipes[0]?.id || "";
  select.innerHTML = state.recipes.map(r => `<option value="${r.id}">${r.name}</option>`).join("");
  select.value = current;
}

function renderToday() {
  const recipeId = document.getElementById("todayRecipe").value || state.recipes[0]?.id;
  const needs = neededForRecipe(recipeId);
  const shortage = needs.filter(n => n.shortage > 0);

  document.getElementById("todayNeed").innerHTML = shortage.length
    ? `<span class="badge bad">不足あり</span> ${shortage.map(n => `${n.ingredient.name} ${n.shortage}${n.ingredient.unit}`).join("、")}`
    : `<span class="badge good">在庫OK</span> 今日作れます`;
}

function renderStock() {
  const root = document.getElementById("stockList");

  root.innerHTML = state.ingredients.map(i => {
    const lack = totalStock(i) < Number(i.min || 0);

    return `
      <div class="item">
        <div class="item-row">
          <div>
            <div class="item-title">${i.name}</div>
            <div class="meta">${i.storage}・${i.store}・最低 ${i.min}${i.unit}</div>
            <span class="badge ${lack ? "bad" : "good"}">${lack ? "不足気味" : "在庫あり"}</span>
          </div>
          <button onclick="editIngredient('${i.id}')">編集</button>
        </div>
        <div class="qty-grid">
          <label>冷蔵
            <input type="number" step="0.1" value="${i.fridge}" onchange="updateQty('${i.id}','fridge',this.value)">
          </label>
          <label>冷凍
            <input type="number" step="0.1" value="${i.freezer}" onchange="updateQty('${i.id}','freezer',this.value)">
          </label>
          <label>常温
            <input type="number" step="0.1" value="${i.pantry}" onchange="updateQty('${i.id}','pantry',this.value)">
          </label>
          <label>単位
            <input value="${i.unit}" onchange="updateIngredientField('${i.id}','unit',this.value)">
          </label>
        </div>
      </div>
    `;
  }).join("");
}

function renderRecipes() {
  const root = document.getElementById("recipeList");

  root.innerHTML = state.recipes.map(r => `
    <div class="item">
      <div class="item-row">
        <div>
          <div class="item-title">${r.name}</div>
          <div class="meta">
            ${r.items.map(x => {
              const ing = ingredient(x.ingredientId);
              return ing ? `${ing.name}${x.qty}${ing.unit}` : "";
            }).filter(Boolean).join("、")}
          </div>
        </div>
        <button onclick="editRecipe('${r.id}')">編集</button>
      </div>
      <p class="note">${r.memo || ""}</p>
    </div>
  `).join("");
}

function renderShopping() {
  const filter = document.getElementById("shopFilter").value;
  const grouped = {};

  state.shopping
    .filter(x => filter === "all" || x.store === filter)
    .forEach(x => {
      grouped[x.store] ||= [];
      grouped[x.store].push(x);
    });

  document.getElementById("shoppingList").innerHTML = Object.keys(grouped).length
    ? Object.entries(grouped).map(([store, items]) => `
      <div class="card">
        <h3>${store}</h3>
        ${items.map(item => {
          const ing = ingredient(item.ingredientId);
          return `
            <div class="item">
              <label class="shopping-check">
                <input type="checkbox" ${item.done ? "checked" : ""} onchange="addPurchased('${item.id}')">
                <span>${ing?.name || ""} ${item.qty}${ing?.unit || ""}</span>
              </label>
            </div>
          `;
        }).join("")}
      </div>
    `).join("")
    : `<div class="card note">不足食材はありません。週間献立から計算できます。</div>`;
}

function renderWeek() {
  const root = document.getElementById("weekPlan");

  root.innerHTML = state.week.map((w, idx) => `
    <div class="item">
      <label>${w.day}曜日</label>
      <select onchange="setWeek(${idx}, this.value)">
        <option value="">未定</option>
        ${state.recipes.map(r => `<option value="${r.id}" ${w.recipeId === r.id ? "selected" : ""}>${r.name}</option>`).join("")}
      </select>
    </div>
  `).join("");
}

window.updateQty = function(id, field, value) {
  const i = ingredient(id);
  if (!i) return;
  i[field] = Number(value || 0);
  save();
  renderToday();
};

window.updateIngredientField = function(id, field, value) {
  const i = ingredient(id);
  if (!i) return;
  i[field] = value;
  save();
};

window.setWeek = function(idx, recipeId) {
  state.week[idx].recipeId = recipeId;
  save();
};

window.addPurchased = addPurchased;

function val(id) {
  return document.getElementById(id).value;
}

function openDialog(title, html, onSave) {
  document.getElementById("dialogTitle").textContent = title;
  document.getElementById("dialogBody").innerHTML = html;

  const dialog = document.getElementById("editDialog");
  const saveBtn = document.getElementById("dialogSaveBtn");

  saveBtn.onclick = function(e) {
    e.preventDefault();
    onSave();
    dialog.close();
    save();
    render();
  };

  dialog.showModal();
}

window.editIngredient = function(id) {
  const i = id
    ? ingredient(id)
    : { id: uid(), name: "", storage: "冷凍", unit: "g", store: state.stores[0], min: 0, fridge: 0, freezer: 0, pantry: 0 };

  openDialog("食材編集", `
    <label>名前<input id="ingName" value="${i.name}"></label>
    <label>保存場所
      <select id="ingStorage">
        ${["冷凍", "冷蔵", "常温"].map(s => `<option ${i.storage === s ? "selected" : ""}>${s}</option>`).join("")}
      </select>
    </label>
    <label>単位<input id="ingUnit" value="${i.unit}"></label>
    <label>購入店舗
      <select id="ingStore">
        ${state.stores.map(s => `<option ${i.store === s ? "selected" : ""}>${s}</option>`).join("")}
      </select>
    </label>
    <label>最低在庫<input id="ingMin" type="number" step="0.1" value="${i.min}"></label>
  `, function() {
    i.name = val("ingName");
    i.storage = val("ingStorage");
    i.unit = val("ingUnit");
    i.store = val("ingStore");
    i.min = Number(val("ingMin") || 0);
    if (!id) state.ingredients.push(i);
  });
};

window.editRecipe = function(id) {
  const r = state.recipes.find(x => x.id === id);

  const rows = r.items.map(x => {
    const ing = ingredient(x.ingredientId);
    return `${ing?.name || ""}:${x.qty}`;
  }).join("\n");

  openDialog("レシピ編集", `
    <label>レシピ名<input id="recipeName" value="${r.name}"></label>
    <label>材料：1行ごとに「食材名:数量」<textarea id="recipeItems">${rows}</textarea></label>
    <label>メモ<textarea id="recipeMemo">${r.memo || ""}</textarea></label>
  `, function() {
    r.name = val("recipeName");
    r.memo = val("recipeMemo");
    r.items = val("recipeItems").split("\n").map(line => {
      const [name, qty] = line.split(":").map(s => s.trim());
      const ing = state.ingredients.find(i => i.name === name);
      return ing ? { ingredientId: ing.id, qty: Number(qty || 0) } : null;
    }).filter(Boolean);
  });
};

function addRecipe() {
  const r = {
    id: uid(),
    name: "新しいスープ",
    memo: "レコルト自動調理ポット用。",
    items: []
  };

  state.recipes.push(r);
  save();
  render();
  editRecipe(r.id);
}

document.querySelectorAll(".tabs button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

document.getElementById("todayRecipe").addEventListener("change", renderToday);

document.getElementById("cookBtn").addEventListener("click", () => {
  const id = document.getElementById("todayRecipe").value;
  if (confirm("このレシピ分の在庫を減らしますか？")) consumeRecipe(id);
});

document.getElementById("calcWeekBtn").addEventListener("click", () => createShoppingFromNeeds(weekNeed()));
document.getElementById("addIngredientBtn").addEventListener("click", () => editIngredient());
document.getElementById("addRecipeBtn").addEventListener("click", addRecipe);
document.getElementById("shopFilter").addEventListener("change", renderShopping);

document.getElementById("backupBtn").addEventListener("click", () => {
  document.getElementById("backupText").value = JSON.stringify(state, null, 2);
});

document.getElementById("restoreBtn").addEventListener("click", () => {
  try {
    state = JSON.parse(document.getElementById("backupText").value);
    save();
    render();
    alert("復元しました");
  } catch {
    alert("バックアップ形式が正しくありません");
  }
});

document.getElementById("addStoreBtn").addEventListener("click", () => {
  const name = val("newStoreName").trim();
  if (!name) return;
  if (!state.stores.includes(name)) state.stores.push(name);
  document.getElementById("newStoreName").value = "";
  save();
  render();
});

document.getElementById("printRecipeBtn").addEventListener("click", () => window.print());
document.getElementById("printShoppingBtn").addEventListener("click", () => window.print());

document.getElementById("installHelpBtn").addEventListener("click", () => {
  alert("iPhoneでは、共有ボタン →「ホーム画面に追加」を選んでください。追加後はアプリのように起動できます。");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js");
  });
}

render();
