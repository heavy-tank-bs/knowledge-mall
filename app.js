import {
  getCurrentUser,
  loadUserProfile,
  loginWithEmail,
  registerWithEmail,
  saveUserProfile,
  signOutUser,
  getSeedAccounts
} from "./auth-profile-service.js";

const STORAGE_KEY = "knowledgeMallMockState";

const defaultState = {
  mode: "user",
  session: {
    loggedIn: false,
    role: "user",
    displayName: ""
  },
  userProfile: {
    name: "山田 花",
    station: "日吉",
    address: "横浜市港北区日吉2-4-18",
    phone: "090-1234-5678"
  },
  helperProfile: {
    name: "森田 健",
    station: "武蔵小杉",
    area: "武蔵小杉周辺",
    phone: "090-2222-3333"
  },
  currentHelperId: "helper-01",
  selectedHelperId: "",
  selectedStoreId: "store-01",
  stationFilter: "すべて",
  productCategory: "すべて",
  cart: [],
  delivery: null,
  helpers: [
    {
      id: "helper-01",
      name: "森田 健",
      station: "武蔵小杉",
      intro: "週末はランニング指導もしています。丁寧な連絡とスムーズなお届けを心がけています。",
      rating: 4.9,
      online: true,
      hours: "17:00-21:00"
    },
    {
      id: "helper-02",
      name: "高橋 直子",
      station: "日吉",
      intro: "地域の買い物サポートが好きです。重い日用品も安心してご相談ください。",
      rating: 4.8,
      online: true,
      hours: "16:00-20:00"
    },
    {
      id: "helper-03",
      name: "山本 悠太",
      station: "綱島",
      intro: "ジム帰りの時間帯に対応しています。食材の代行購入が得意です。",
      rating: 4.7,
      online: true,
      hours: "18:00-22:00"
    },
    {
      id: "helper-04",
      name: "井上 未来",
      station: "菊名",
      intro: "子育て世帯向けの買い物代行をよく担当しています。やわらかい対応を大切にしています。",
      rating: 4.8,
      online: false,
      hours: "10:00-14:00"
    },
    {
      id: "helper-05",
      name: "佐々木 海",
      station: "武蔵小杉",
      intro: "自転車移動で近距離配送に強いです。スポーツコインの活用も一緒にご案内できます。",
      rating: 4.6,
      online: true,
      hours: "12:00-18:00"
    }
  ],
  products: [
    { id: "product-01", name: "カットサラダ", price: 198, category: "野菜", popular: true },
    { id: "product-02", name: "高たんぱくヨーグルト", price: 168, category: "乳製品", popular: true },
    { id: "product-03", name: "鶏むね肉 300g", price: 358, category: "肉", popular: true },
    { id: "product-04", name: "バナナ 1房", price: 258, category: "果物", popular: false },
    { id: "product-05", name: "玄米おにぎり", price: 148, category: "惣菜", popular: false },
    { id: "product-06", name: "ミネラルウォーター 2L", price: 128, category: "飲料", popular: false },
    { id: "product-07", name: "豆腐 3個パック", price: 118, category: "日配", popular: false },
    { id: "product-08", name: "プロテインバー", price: 188, category: "健康", popular: true },
    { id: "product-09", name: "冷凍ブロッコリー", price: 278, category: "冷凍", popular: false },
    { id: "product-10", name: "たまご 10個", price: 248, category: "日配", popular: true },
    { id: "product-11", name: "オートミール", price: 398, category: "健康", popular: false },
    { id: "product-12", name: "スポーツドリンク", price: 158, category: "飲料", popular: true }
  ],
  stores: [
    {
      id: "store-01",
      name: "まいばすけっと 日吉店",
      area: "日吉",
      eta: "35分",
      fee: 220,
      feature: "日用品と軽食をまとめて頼みやすい小型店です。"
    },
    {
      id: "store-02",
      name: "グリーンマート 武蔵小杉",
      area: "武蔵小杉",
      eta: "45分",
      fee: 300,
      feature: "野菜、総菜、健康志向の商品が充実しています。"
    },
    {
      id: "store-03",
      name: "ライフスタイル 綱島店",
      area: "綱島",
      eta: "50分",
      fee: 260,
      feature: "まとめ買いしやすく、ファミリー向け商品が豊富です。"
    },
    {
      id: "store-04",
      name: "ヘルシーマーケット 菊名",
      area: "菊名",
      eta: "40分",
      fee: 240,
      feature: "高たんぱく食品や冷凍食品の品ぞろえが強みです。"
    }
  ],
  gyms: [
    {
      id: "gym-01",
      name: "みどり地域ジム",
      address: "横浜市港北区日吉本町1-12-8",
      coinCost: 220,
      feature: "初心者向けマシンエリアが広く、地域交流イベントも実施。"
    },
    {
      id: "gym-02",
      name: "リバーサイドフィットネス",
      address: "川崎市中原区新丸子東2-907",
      coinCost: 340,
      feature: "ランニングマシンとストレッチスペースが充実。"
    },
    {
      id: "gym-03",
      name: "港北ウェルネスラボ",
      address: "横浜市港北区綱島西2-4-16",
      coinCost: 280,
      feature: "短時間メニューの提案と健康相談会を実施。"
    },
    {
      id: "gym-04",
      name: "まちのスポーツベース",
      address: "横浜市港北区菊名4-3-21",
      coinCost: 180,
      feature: "地域向けの軽運動プログラムが人気。"
    }
  ],
  coinBalance: 780,
  coinHistory: [
    { id: "coin-01", type: "獲得", title: "買い物代行完了", amount: 120, date: "2026-03-19" },
    { id: "coin-02", type: "ボーナス", title: "初回活動ボーナス", amount: 200, date: "2026-03-17" },
    { id: "coin-03", type: "利用", title: "みどり地域ジム 1回利用", amount: -220, date: "2026-03-15" },
    { id: "coin-04", type: "獲得", title: "日用品お届け", amount: 140, date: "2026-03-12" }
  ],
  chatMessages: [
    {
      role: "assistant",
      text: "こんにちは。運動メニューや体調に合わせた動き方を気軽に相談できます。"
    }
  ]
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function getState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seeded = clone(defaultState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }

  try {
    const parsed = JSON.parse(raw);
    return {
      ...clone(defaultState),
      ...parsed
    };
  } catch (error) {
    const fallback = clone(defaultState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    return fallback;
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function updateState(updater) {
  const state = getState();
  updater(state);
  saveState(state);
  return state;
}

function yen(value) {
  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0
  }).format(value);
}

function formatDate(dateStr) {
  const [year, month, date] = dateStr.split("-");
  return `${year}.${month}.${date}`;
}

function getHelperById(state, helperId) {
  return state.helpers.find((helper) => helper.id === helperId) || state.helpers[0];
}

function getProductById(state, productId) {
  return state.products.find((product) => product.id === productId);
}

function getCartItems(state) {
  return state.cart
    .map((item) => {
      const product = getProductById(state, item.productId);
      if (!product) {
        return null;
      }
      return {
        ...product,
        quantity: item.quantity,
        subtotal: product.price * item.quantity
      };
    })
    .filter(Boolean);
}

function getCartSummary(state) {
  const items = getCartItems(state);
  return items.reduce(
    (summary, item) => {
      summary.count += item.quantity;
      summary.total += item.subtotal;
      return summary;
    },
    { count: 0, total: 0 }
  );
}

function getStationOptions(state) {
  return ["すべて", ...new Set(state.helpers.map((helper) => helper.station))];
}

function getCategories(state) {
  return ["すべて", ...new Set(state.products.map((product) => product.category))];
}

function getStoreById(state, storeId) {
  return state.stores.find((store) => store.id === storeId) || state.stores[0];
}

function nextOrderId() {
  return `REQ-${Date.now().toString().slice(-6)}`;
}

function buildNav(page, state) {
  const nav = document.querySelector("[data-nav]");
  if (!nav) {
    return;
  }

  const isHelper = state.mode === "helper";
  const activeKey = {
    "user-home": "home",
    "helper-home": "home",
    "store-select": "request",
    "products": "request",
    "request-confirm": "request",
    "delivery-status": "request",
    "coins": "coins",
    "ai-chat": "ai",
    "my-page": "mypage"
  }[page];

  const items = isHelper
    ? [
        { key: "home", label: "ホーム", icon: "⌂", href: "helper-home.html" },
        { key: "request", label: "依頼一覧", icon: "◫", href: "delivery-status.html" },
        { key: "coins", label: "コイン", icon: "◌", href: "coins.html" },
        { key: "ai", label: "AI", icon: "◎", href: "ai-chat.html" },
        { key: "mypage", label: "マイページ", icon: "◍", href: "my-page.html" }
      ]
    : [
        { key: "home", label: "ホーム", icon: "⌂", href: "user-home.html" },
        { key: "request", label: "配達依頼", icon: "◫", href: "store-select.html" },
        { key: "mypage", label: "マイページ", icon: "◍", href: "my-page.html" }
      ];

  nav.classList.toggle("nav-five", isHelper);
  nav.classList.toggle("nav-three", !isHelper);

  nav.innerHTML = items
    .map((item) => {
      const activeClass = item.key === activeKey ? "active" : "";
      return `
        <a class="nav-item ${activeClass}" href="${item.href}" aria-label="${item.label}">
          <span class="nav-icon">${item.icon}</span>
          <span>${item.label}</span>
        </a>
      `;
    })
    .join("");
}

function getModeForPage(page, state) {
  if (state.session && state.session.loggedIn) {
    return state.session.role;
  }
  if (["helper-home"].includes(page)) {
    return "helper";
  }
  if (["user-home", "store-select", "products", "request-confirm", "delivery-status"].includes(page)) {
    return "user";
  }
  return state.mode;
}

function setText(selector, text) {
  const element = document.querySelector(selector);
  if (element) {
    element.textContent = text;
  }
}

function getHomePathByRole(role) {
  return role === "helper" ? "helper-home.html" : "user-home.html";
}

function goToHomeByRole(role) {
  window.location.replace(getHomePathByRole(role));
}

function getAuthErrorMessage(error) {
  const code = error?.code || "";
  const fallback = "入力内容を確認して、もう一度お試しください。";

  const messages = {
    "auth/email-already-in-use": "このメールアドレスはすでに登録されています。",
    "auth/invalid-email": "メールアドレスの形式が正しくありません。",
    "auth/invalid-credential": "メールアドレスまたはパスワードが正しくありません。",
    "auth/operation-not-allowed": "Firebase Authentication のメール/パスワード認証が有効になっていません。",
    "auth/unauthorized-domain": "このURLからは認証できません。Firebase の許可ドメイン設定を確認してください。",
    "auth/user-not-found": "メールアドレスまたはパスワードが正しくありません。",
    "auth/wrong-password": "メールアドレスまたはパスワードが正しくありません。",
    "auth/weak-password": "パスワードは6文字以上で入力してください。",
    "auth/missing-password": "パスワードを入力してください。",
    "auth/network-request-failed": "通信に失敗しました。接続を確認して再度お試しください。"
  };

  return messages[code] || error?.message || fallback;
}

function applyProfileToState(user, profile) {
  return updateState((current) => {
    const role = profile.role || "user";
    const name = profile.name || user.email || "";
    const station = profile.nearestStation || "";
    const addressOrArea = profile.addressOrArea || "";
    const phone = profile.phone || "";

    current.mode = role;
    current.session = {
      loggedIn: true,
      role,
      displayName: name
    };

    if (role === "helper") {
      current.currentHelperId = "helper-01";
      current.helperProfile.name = name;
      current.helperProfile.station = station || current.helperProfile.station;
      current.helperProfile.area = addressOrArea;
      current.helperProfile.phone = phone;

      const self = current.helpers.find((entry) => entry.id === current.currentHelperId);
      if (self) {
        self.name = name;
        self.station = station || self.station;
      }
    } else {
      current.userProfile.name = name;
      current.userProfile.station = station || current.userProfile.station;
      current.userProfile.address = addressOrArea;
      current.userProfile.phone = phone;
    }
  });
}

function resetLocalSession() {
  return updateState((current) => {
    current.session = {
      loggedIn: false,
      role: "user",
      displayName: ""
    };
    current.mode = "user";
    current.selectedHelperId = "";
    current.selectedStoreId = "store-01";
    current.cart = [];
    current.delivery = null;
  });
}

function initIndexPage(state) {
  const user = state.session?.loggedIn;
  if (user) {
    window.location.href = getHomePathByRole(state.session.role);
  }
}

function initLoginPage() {
  const form = document.querySelector("#login-form");
  const emailInput = document.querySelector("#login-email");
  const passwordInput = document.querySelector("#login-password");
  const authMessage = document.querySelector("[data-auth-message]");
  const submitButton = document.querySelector("[data-auth-submit]");
  const accountList = document.querySelector("[data-seed-accounts]");

  if (accountList) {
    accountList.innerHTML = getSeedAccounts()
      .map(
        (account) => `
          <div class="seed-account">
            <strong>${account.role}</strong>
            <span>${account.email}</span>
            <span>${account.password}</span>
          </div>
        `
      )
      .join("");
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    authMessage.classList.add("hidden");
    authMessage.textContent = "";
    submitButton.disabled = true;

    try {
      const user = await loginWithEmail({
        email: emailInput.value.trim(),
        password: passwordInput.value
      });
      const profile = await loadUserProfile(user.uid);
      if (!profile) {
        throw new Error("プロフィールが見つかりません。Firestore の profiles を確認してください。");
      }

      applyProfileToState(user, profile);
      goToHomeByRole(profile.role);
    } catch (error) {
      authMessage.textContent = getAuthErrorMessage(error);
      authMessage.classList.remove("hidden");
      alert(getAuthErrorMessage(error));
    } finally {
      submitButton.disabled = false;
    }
  });
}

function initRegisterPage() {
  const form = document.querySelector("#register-form");
  const emailInput = document.querySelector("#register-email");
  const nameInput = document.querySelector("#register-name");
  const stationInput = document.querySelector("#register-station");
  const passwordInput = document.querySelector("#register-password");
  const authMessage = document.querySelector("[data-auth-message]");
  const submitButton = document.querySelector("[data-auth-submit]");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const selectedRole = document.querySelector('input[name="register-role"]:checked');
    const role = selectedRole ? selectedRole.value : "user";

    authMessage.classList.add("hidden");
    authMessage.textContent = "";
    submitButton.disabled = true;

    try {
      const name = nameInput.value.trim();
      const station = stationInput.value.trim();

      if (!name || !station) {
        throw new Error("ユーザー名と最寄り駅を入力してください。");
      }

      const user = await registerWithEmail({
        email: emailInput.value.trim(),
        password: passwordInput.value,
        name,
        role,
        nearestStation: station
      });

      const profile = {
        name,
        role,
        nearestStation: station,
        phone: "",
        addressOrArea: ""
      };

      applyProfileToState(user, profile);
      goToHomeByRole(profile.role);
    } catch (error) {
      authMessage.textContent = getAuthErrorMessage(error);
      authMessage.classList.remove("hidden");
      alert(getAuthErrorMessage(error));
    } finally {
      submitButton.disabled = false;
    }
  });
}

function initUserHomePage(state) {
  state.mode = "user";
  saveState(state);

  const stationSelect = document.querySelector("#station-filter");
  const stationOptions = getStationOptions(state);
  stationSelect.innerHTML = stationOptions
    .map((station) => `<option value="${station}">${station}</option>`)
    .join("");
  stationSelect.value = state.stationFilter;

  const list = document.querySelector("#helper-list");
  const renderHelpers = () => {
    const latestState = getState();
    const filtered = latestState.helpers.filter((helper) => {
      const matchesStation =
        latestState.stationFilter === "すべて" || helper.station === latestState.stationFilter;
      return helper.online && matchesStation;
    });

    if (!filtered.length) {
      list.innerHTML = `
        <div class="empty-state">
          <p class="section-title">条件に合う代行者が見つかりませんでした</p>
          <p class="section-note">駅の絞り込みを変更すると、他のオンライン代行者が表示されます。</p>
        </div>
      `;
      return;
    }

    list.innerHTML = filtered
      .map(
        (helper) => `
          <article class="helper-card">
            <div class="card-head">
              <div class="title-row">
                <div class="icon-orb">🏃</div>
                <div>
                  <h3 class="helper-name">${helper.name}</h3>
                  <p class="muted">${helper.station}駅 / 対応 ${helper.hours}</p>
                </div>
              </div>
              <span class="status-chip online">オンライン</span>
            </div>
            <p class="helper-copy">${helper.intro}</p>
            <div class="helper-meta">
              <span class="tag">最寄駅 ${helper.station}</span>
              <span class="stars">★${helper.rating.toFixed(1)}</span>
            </div>
            <div class="actions" style="margin-top: 14px;">
              <button class="btn btn-block" data-select-helper="${helper.id}">この人に依頼する</button>
            </div>
          </article>
        `
      )
      .join("");

    document.querySelectorAll("[data-select-helper]").forEach((button) => {
      button.addEventListener("click", () => {
        const helperId = button.dataset.selectHelper;
        updateState((current) => {
          current.selectedHelperId = helperId;
          current.mode = "user";
        });
        window.location.href = "store-select.html";
      });
    });
  };

  stationSelect.addEventListener("change", () => {
    updateState((current) => {
      current.stationFilter = stationSelect.value;
    });
    renderHelpers();
  });

  renderHelpers();
}

function initStoreSelectPage(state) {
  state.mode = "user";
  saveState(state);

  if (!state.selectedHelperId) {
    document.querySelector("#store-list").innerHTML = `
      <div class="empty-state">
        <p class="section-title">依頼者を選択してください</p>
        <p class="section-note">ホーム画面から担当する代行者を選ぶと、スーパーを選択できます。</p>
      </div>
    `;
    return;
  }

  const helper = getHelperById(state, state.selectedHelperId || state.currentHelperId);
  setText("[data-store-helper]", `${helper.name} さんが対応予定`);
  setText("[data-store-helper-meta]", `${helper.station}駅 / 対応時間 ${helper.hours}`);

  const storeList = document.querySelector("#store-list");
  storeList.innerHTML = state.stores
    .map((store) => {
      const isSelected = store.id === state.selectedStoreId;
      return `
        <article class="store-card ${isSelected ? "selected" : ""}">
          <div class="card-head">
            <div>
              <h3 class="card-title">${store.name}</h3>
              <p class="muted">${store.area} / 到着目安 ${store.eta}</p>
            </div>
            <span class="tag secondary">配送料 ${yen(store.fee)}</span>
          </div>
          <p class="card-text">${store.feature}</p>
          <div class="actions" style="margin-top: 14px;">
            <button class="btn btn-block" data-select-store="${store.id}">このスーパーを選ぶ</button>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll("[data-select-store]").forEach((button) => {
    button.addEventListener("click", () => {
      updateState((current) => {
        current.selectedStoreId = button.dataset.selectStore;
      });
      window.location.href = "products.html";
    });
  });
}

function initProductsPage(state) {
  state.mode = "user";
  saveState(state);

  if (!state.selectedHelperId) {
    window.location.href = "store-select.html";
    return;
  }

  const selectedHelper = getHelperById(state, state.selectedHelperId || state.currentHelperId);
  const selectedStore = getStoreById(state, state.selectedStoreId);
  setText("[data-selected-helper-name]", selectedHelper.name);
  setText("[data-selected-helper-meta]", `${selectedHelper.station}駅 / 評価 ★${selectedHelper.rating.toFixed(1)}`);
  setText("[data-selected-store-name]", selectedStore.name);
  setText("[data-selected-store-meta]", `${selectedStore.area} / 到着目安 ${selectedStore.eta}`);

  const tabRow = document.querySelector("#category-tabs");
  const categories = getCategories(state);
  tabRow.innerHTML = categories
    .map((category) => {
      const activeClass = category === state.productCategory ? "active" : "";
      return `<button class="tab-button ${activeClass}" data-category="${category}">${category}</button>`;
    })
    .join("");

  const productList = document.querySelector("#product-list");
  const cartCount = document.querySelector("[data-cart-count]");
  const cartTotal = document.querySelector("[data-cart-total]");
  const cartLink = document.querySelector("[data-cart-link]");

  function renderProducts() {
    const latestState = getState();
    const filteredProducts = latestState.products.filter((product) => {
      return latestState.productCategory === "すべて" || product.category === latestState.productCategory;
    });

    productList.innerHTML = filteredProducts
      .map((product) => {
        const cartItem = latestState.cart.find((item) => item.productId === product.id);
        const quantity = cartItem ? cartItem.quantity : 1;
        const popularTag = product.popular ? `<span class="tag secondary">人気</span>` : "";
        return `
          <article class="product-card">
            <div class="card-head">
              <div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-meta">${product.category} / ${yen(product.price)}</p>
              </div>
              ${popularTag}
            </div>
            <div class="product-footer" style="margin-top: 14px;">
              <div class="quantity-box">
                <button class="icon-button" aria-label="数量を減らす" data-qty-minus="${product.id}">−</button>
                <span class="qty-value" data-qty-value="${product.id}">${quantity}</span>
                <button class="icon-button" aria-label="数量を増やす" data-qty-plus="${product.id}">＋</button>
              </div>
              <button class="btn-secondary" data-add-cart="${product.id}">カートに追加</button>
            </div>
          </article>
        `;
      })
      .join("");

    bindProductActions();
    renderCartSummary();
  }

  function renderCartSummary() {
    const latestState = getState();
    const summary = getCartSummary(latestState);
    cartCount.textContent = `${summary.count}点`;
    cartTotal.textContent = yen(summary.total);
    cartLink.disabled = summary.count === 0;
  }

  function bindProductActions() {
    document.querySelectorAll("[data-qty-minus]").forEach((button) => {
      button.addEventListener("click", () => {
        const productId = button.dataset.qtyMinus;
        const valueEl = document.querySelector(`[data-qty-value="${productId}"]`);
        const currentQty = Number(valueEl.textContent);
        valueEl.textContent = Math.max(1, currentQty - 1);
      });
    });

    document.querySelectorAll("[data-qty-plus]").forEach((button) => {
      button.addEventListener("click", () => {
        const productId = button.dataset.qtyPlus;
        const valueEl = document.querySelector(`[data-qty-value="${productId}"]`);
        const currentQty = Number(valueEl.textContent);
        valueEl.textContent = currentQty + 1;
      });
    });

    document.querySelectorAll("[data-add-cart]").forEach((button) => {
      button.addEventListener("click", () => {
        const productId = button.dataset.addCart;
        const qty = Number(document.querySelector(`[data-qty-value="${productId}"]`).textContent);
        updateState((current) => {
          const cartItem = current.cart.find((item) => item.productId === productId);
          if (cartItem) {
            cartItem.quantity += qty;
          } else {
            current.cart.push({ productId, quantity: qty });
          }
        });
        renderProducts();
      });
    });
  }

  tabRow.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) {
      return;
    }
    updateState((current) => {
      current.productCategory = button.dataset.category;
    });
    document.querySelectorAll("[data-category]").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.category === button.dataset.category);
    });
    renderProducts();
  });

  cartLink.addEventListener("click", () => {
    window.location.href = "request-confirm.html";
  });

  renderProducts();
}

function initRequestConfirmPage(state) {
  state.mode = "user";
  saveState(state);

  if (!state.selectedHelperId) {
    window.location.href = "store-select.html";
    return;
  }

  const helper = getHelperById(state, state.selectedHelperId || state.currentHelperId);
  const store = getStoreById(state, state.selectedStoreId);
  setText("[data-confirm-helper-name]", helper.name);
  setText("[data-confirm-helper-copy]", `${helper.station}駅 / 対応時間 ${helper.hours} / 評価 ★${helper.rating.toFixed(1)}`);
  setText("[data-confirm-store-name]", store.name);
  setText("[data-confirm-store-copy]", `${store.area} / 到着目安 ${store.eta} / 配送料 ${yen(store.fee)}`);

  const cartItems = getCartItems(state);
  const cartList = document.querySelector("#confirm-cart-list");
  const summary = getCartSummary(state);

  if (!cartItems.length) {
    cartList.innerHTML = `
      <div class="empty-state">
        <p class="section-title">カートが空です</p>
        <p class="section-note">商品を追加してから依頼内容を確認してください。</p>
      </div>
    `;
  } else {
    cartList.innerHTML = cartItems
      .map(
        (item) => `
          <div class="history-card">
            <div class="history-row">
              <div>
                <h3 class="product-name">${item.name}</h3>
                <p class="muted">${item.category} / ${item.quantity}点</p>
              </div>
              <strong>${yen(item.subtotal)}</strong>
            </div>
          </div>
        `
      )
      .join("");
  }

  setText("[data-delivery-address]", "横浜市港北区日吉2-4-18 ハイツ日吉 203");
  setText("[data-delivery-time]", "本日 18:40ごろ");
  setText("[data-request-total]", yen(summary.total + store.fee));
  setText("[data-request-count]", `${summary.count}点`);

  const submitButton = document.querySelector("[data-submit-request]");
  submitButton.disabled = !cartItems.length;

  submitButton.addEventListener("click", () => {
    updateState((current) => {
      const currentSummary = getCartSummary(current);
      current.delivery = {
        orderId: nextOrderId(),
        helperId: current.selectedHelperId,
        statusIndex: 0,
        rewardAmount: 120,
        rewardGranted: false,
        storeId: current.selectedStoreId,
        address: "横浜市港北区日吉2-4-18 ハイツ日吉 203",
        eta: "本日 18:40ごろ",
        itemCount: currentSummary.count,
        total: currentSummary.total + store.fee,
        createdAt: new Date().toISOString()
      };
    });
    window.location.href = "delivery-status.html";
  });
}

function initDeliveryStatusPage(state) {
  state.mode = state.mode || "user";
  saveState(state);

  const steps = [
    { title: "依頼中", copy: "利用者からの依頼内容を確認しています。" },
    { title: "承諾", copy: "代行者が対応可能な内容として承諾しました。" },
    { title: "買い物中", copy: "ネットスーパーの購入内容を確定しています。" },
    { title: "配達中", copy: "商品を持ってお届けに向かっています。" },
    { title: "完了", copy: "受け渡し完了。スポーツコインを付与します。" }
  ];

  const list = document.querySelector("#step-list");
  const currentTitle = document.querySelector("[data-current-step-title]");
  const currentCopy = document.querySelector("[data-current-step-copy]");
  const advanceButton = document.querySelector("[data-advance-status]");
  const resetButton = document.querySelector("[data-reset-order]");
  const rewardBanner = document.querySelector("[data-reward-banner]");

  function renderDelivery() {
    const latestState = getState();
    const delivery = latestState.delivery;

    if (!delivery) {
      list.innerHTML = `
        <div class="empty-state">
          <p class="section-title">進行中の依頼はありません</p>
          <p class="section-note">依頼を作成すると、この画面でステータスを追えます。</p>
        </div>
      `;
      currentTitle.textContent = "依頼待ち";
      currentCopy.textContent = "まずは利用者フローから依頼を作成してください。";
      advanceButton.disabled = true;
      rewardBanner.classList.add("hidden");
      return;
    }

    const helper = getHelperById(latestState, delivery.helperId);
    const store = getStoreById(latestState, delivery.storeId);
    setText("[data-delivery-order-id]", delivery.orderId);
    setText("[data-delivery-helper]", helper.name);
    setText("[data-delivery-eta]", delivery.eta);
    setText("[data-delivery-store]", store.name);

    list.innerHTML = steps
      .map((step, index) => {
        const statusClass =
          index < delivery.statusIndex ? "done" : index === delivery.statusIndex ? "active" : "";
        return `
          <div class="step-item ${statusClass}">
            <div class="step-dot"></div>
            <div>
              <p class="step-title">${step.title}</p>
              <p class="step-copy">${step.copy}</p>
            </div>
          </div>
        `;
      })
      .join("");

    currentTitle.textContent = steps[delivery.statusIndex].title;
    currentCopy.textContent = steps[delivery.statusIndex].copy;
    advanceButton.disabled = delivery.statusIndex >= steps.length - 1;

    if (delivery.statusIndex >= steps.length - 1 && delivery.rewardGranted) {
      rewardBanner.classList.remove("hidden");
      rewardBanner.classList.add("show");
      setText("[data-reward-amount]", `+${delivery.rewardAmount} Sports Coin`);
    } else {
      rewardBanner.classList.add("hidden");
      rewardBanner.classList.remove("show");
    }
  }

  advanceButton.addEventListener("click", () => {
    const latestState = updateState((current) => {
      if (!current.delivery) {
        return;
      }

      const maxIndex = steps.length - 1;
      current.delivery.statusIndex = Math.min(maxIndex, current.delivery.statusIndex + 1);

      if (current.delivery.statusIndex === maxIndex && !current.delivery.rewardGranted) {
        current.delivery.rewardGranted = true;
        current.coinBalance += current.delivery.rewardAmount;
        current.coinHistory.unshift({
          id: `coin-${Date.now()}`,
          type: "獲得",
          title: "買い物代行完了ボーナス",
          amount: current.delivery.rewardAmount,
          date: new Date().toISOString().slice(0, 10)
        });
      }
    });

    renderDelivery();

    if (latestState.delivery && latestState.delivery.rewardGranted) {
      rewardBanner.classList.remove("hidden");
      rewardBanner.classList.remove("show");
      void rewardBanner.offsetWidth;
      rewardBanner.classList.add("show");
      setText("[data-reward-amount]", `+${latestState.delivery.rewardAmount} Sports Coin`);
    }
  });

  resetButton.addEventListener("click", () => {
    updateState((current) => {
      current.cart = [];
      current.delivery = null;
    });
    renderDelivery();
  });

  renderDelivery();
}

function initHelperHomePage() {
  updateState((current) => {
    current.mode = "helper";
    current.currentHelperId = current.currentHelperId || "helper-01";
  });

  const latestState = getState();
  const helper = getHelperById(latestState, latestState.currentHelperId);
  const toggle = document.querySelector("[data-online-toggle]");
  const toggleLabel = document.querySelector("[data-online-label]");
  const requestList = document.querySelector("#helper-request-list");
  const delivery = latestState.delivery;
  const todayRequests = delivery ? 3 : 2;

  setText("[data-helper-name]", helper.name);
  setText("[data-helper-greeting]", latestState.session.displayName || helper.name);
  setText("[data-helper-station]", `${helper.station}駅`);
  setText("[data-helper-intro]", helper.intro);
  setText("[data-helper-rating]", `★${helper.rating.toFixed(1)}`);
  setText("[data-today-requests]", `${todayRequests}件`);
  setText("[data-total-coins]", `${latestState.coinBalance} Coin`);

  toggle.classList.toggle("active", helper.online);
  toggleLabel.textContent = helper.online ? "オンライン中" : "オフライン中";

  toggle.addEventListener("click", () => {
    const updated = updateState((current) => {
      const self = current.helpers.find((entry) => entry.id === current.currentHelperId);
      if (self) {
        self.online = !self.online;
      }
    });
    const self = getHelperById(updated, updated.currentHelperId);
    toggle.classList.toggle("active", self.online);
    toggleLabel.textContent = self.online ? "オンライン中" : "オフライン中";
  });

  const helperRequests = delivery
    ? [
        {
          title: `${delivery.orderId} / 配送予定 ${delivery.eta}`,
          copy: `利用者宅へ ${delivery.itemCount}点 をお届け予定です。`,
          tag: "進行中"
        },
        {
          title: "夕方の生活支援リクエスト",
          copy: "日用品の追加購入が1件待機中です。",
          tag: "候補"
        }
      ]
    : [
        {
          title: "本日17:30 日用品お届け",
          copy: "武蔵小杉駅周辺の定期依頼です。",
          tag: "完了"
        }
      ];

  requestList.innerHTML = helperRequests
    .map(
      (request) => `
        <article class="request-card">
          <div class="card-head">
            <div>
              <h3 class="card-title">${request.title}</h3>
              <p class="muted">${request.copy}</p>
            </div>
            <span class="tag blue">${request.tag}</span>
          </div>
        </article>
      `
    )
    .join("");

  document.querySelector("[data-open-ai]").addEventListener("click", () => {
    window.location.href = "ai-chat.html";
  });
}

function initMyPage() {
  const state = getState();
  const isHelper = state.mode === "helper";
  const profile = isHelper ? state.helperProfile : state.userProfile;

  setText("[data-profile-role]", isHelper ? "買い物代行者" : "サービス利用者");
  setText("[data-profile-name]", profile.name);
  setText("[data-profile-station]", profile.station);

  const form = document.querySelector("#profile-form");
  const nameInput = document.querySelector("#profile-name");
  const stationInput = document.querySelector("#profile-station-input");
  const subInput = document.querySelector("#profile-sub-input");
  const phoneInput = document.querySelector("#profile-phone");
  const saveMessage = document.querySelector("[data-profile-saved]");
  const logoutButton = document.querySelector("[data-logout]");

  nameInput.value = profile.name;
  stationInput.value = profile.station;
  subInput.value = isHelper ? profile.area : profile.address;
  phoneInput.value = profile.phone;
  subInput.previousElementSibling.textContent = isHelper ? "対応エリア" : "住所";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const nextName = nameInput.value.trim() || profile.name;
    const nextStation = stationInput.value.trim() || profile.station;
    const nextSub = subInput.value.trim();
    const nextPhone = phoneInput.value.trim();

    try {
      const user = await getCurrentUser();
      if (!user) {
        window.location.href = "index.html";
        return;
      }

      await saveUserProfile(user.uid, {
        name: nextName,
        nearestStation: nextStation,
        phone: nextPhone,
        addressOrArea: nextSub
      });

      updateState((current) => {
        const target = current.mode === "helper" ? current.helperProfile : current.userProfile;
        target.name = nextName;
        target.station = nextStation;
        target.phone = nextPhone;
        if (current.mode === "helper") {
          target.area = nextSub;
          const self = current.helpers.find((entry) => entry.id === current.currentHelperId);
          if (self) {
            self.name = nextName;
            self.station = nextStation;
          }
        } else {
          target.address = nextSub;
        }
        current.session.displayName = nextName;
      });

      setText("[data-profile-name]", nextName);
      setText("[data-profile-station]", nextStation);
      saveMessage.textContent = "設定を更新しました。";
      saveMessage.classList.remove("hidden");
      setTimeout(() => saveMessage.classList.add("hidden"), 1800);
    } catch (error) {
      saveMessage.textContent = "保存に失敗しました。もう一度お試しください。";
      saveMessage.classList.remove("hidden");
    }
  });

  logoutButton.addEventListener("click", async () => {
    await signOutUser();
    resetLocalSession();
    window.location.href = "index.html";
  });
}

function initCoinsPage() {
  const balance = document.querySelector("[data-coin-balance]");
  const historyList = document.querySelector("#coin-history-list");
  const gymList = document.querySelector("#gym-list");

  const render = () => {
    const latestState = getState();
    balance.textContent = `${latestState.coinBalance} Coin`;

    historyList.innerHTML = latestState.coinHistory
      .map((entry) => {
        const amountClass = entry.amount >= 0 ? "plus" : "minus";
        const amountText = entry.amount >= 0 ? `+${entry.amount}` : `${entry.amount}`;
        return `
          <article class="history-card">
            <div class="history-row">
              <div>
                <h3 class="card-title">${entry.title}</h3>
                <p class="muted">${entry.type} / ${formatDate(entry.date)}</p>
              </div>
              <span class="history-amount ${amountClass}">${amountText}</span>
            </div>
          </article>
        `;
      })
      .join("");

    gymList.innerHTML = latestState.gyms
      .map(
        (gym) => `
          <article class="gym-card">
            <div class="card-head">
              <div>
                <h3 class="gym-name">${gym.name}</h3>
                <p class="gym-copy">${gym.address}</p>
              </div>
              <span class="tag secondary">${gym.coinCost} Coin</span>
            </div>
            <p class="gym-copy">${gym.feature}</p>
            <div class="gym-footer" style="margin-top: 14px;">
              <span class="tag blue">地域で使えるリワード</span>
              <button class="btn-secondary" data-use-gym="${gym.id}" ${latestState.coinBalance < gym.coinCost ? "disabled" : ""}>利用する</button>
            </div>
          </article>
        `
      )
      .join("");

    document.querySelectorAll("[data-use-gym]").forEach((button) => {
      button.addEventListener("click", () => {
        const gym = latestState.gyms.find((entry) => entry.id === button.dataset.useGym);
        if (!gym || latestState.coinBalance < gym.coinCost) {
          return;
        }

        updateState((current) => {
          current.coinBalance -= gym.coinCost;
          current.coinHistory.unshift({
            id: `coin-${Date.now()}`,
            type: "利用",
            title: `${gym.name} を利用`,
            amount: -gym.coinCost,
            date: new Date().toISOString().slice(0, 10)
          });
        });

        render();
      });
    });
  };

  render();
}

function getAiReply(text) {
  if (text.includes("初心者")) {
    return "まずは週2回、スクワット10回×3セット、壁プッシュアップ10回×3セット、5分のストレッチから始めるのがおすすめです。無理なく続ける前提で組みましょう。";
  }
  if (text.includes("疲労") || text.includes("疲れ")) {
    return "疲労感がある日は、速歩き10分と股関節まわりのストレッチ、軽い体幹トレーニングに抑えると続けやすいです。強度より回復を優先しましょう。";
  }
  if (text.includes("不安") || text.includes("ジム")) {
    return "最初は滞在時間を20分に決めて、見学気分で行くのが有効です。1回で頑張りすぎず、到着できたら十分という目標設定にすると心理的ハードルが下がります。";
  }
  return "生活状況や疲労感に合わせて、無理のない運動を一緒に考えます。気になることをもう少し詳しく教えてください。";
}

function initAiChatPage() {
  const chatWindow = document.querySelector("#chat-window");
  const form = document.querySelector("#chat-form");
  const input = document.querySelector("#chat-input");
  const presetButtons = document.querySelectorAll("[data-preset]");

  function renderMessages() {
    const latestState = getState();
    chatWindow.innerHTML = latestState.chatMessages
      .map(
        (message) => `
          <article class="message ${message.role}">
            <p class="message-role">${message.role === "assistant" ? "AIサポート" : "あなた"}</p>
            <p class="message-text">${message.text}</p>
          </article>
        `
      )
      .join("");
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  function submitMessage(text) {
    if (!text.trim()) {
      return;
    }

    updateState((current) => {
      current.chatMessages.push({ role: "user", text });
      current.chatMessages.push({ role: "assistant", text: getAiReply(text) });
    });
    input.value = "";
    renderMessages();
  }

  presetButtons.forEach((button) => {
    button.addEventListener("click", () => {
      submitMessage(button.dataset.preset);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    submitMessage(input.value);
  });

  renderMessages();
}

async function initPage() {
  const page = document.body.dataset.page;
  let state = getState();
  const user = await getCurrentUser();

  if (user) {
    const profile = await loadUserProfile(user.uid);
    if (profile) {
      state = applyProfileToState(user, profile);
    }
  } else {
    state = resetLocalSession();
  }

  if ((page === "index" || page === "login" || page === "register") && user && state.session.loggedIn) {
    goToHomeByRole(state.session.role);
    return;
  }

  if (!["index", "login", "register"].includes(page) && !user) {
    window.location.href = "index.html";
    return;
  }

  if (!["index", "login", "register"].includes(page) && user && !state.session.loggedIn) {
    window.location.href = "index.html";
    return;
  }

  state.mode = getModeForPage(page, state);
  saveState(state);

  if (!["index", "login", "register"].includes(page)) {
    buildNav(page, state);
  }

  switch (page) {
    case "index":
      initIndexPage(state);
      break;
    case "login":
      initLoginPage();
      break;
    case "register":
      initRegisterPage();
      break;
    case "user-home":
      initUserHomePage(state);
      break;
    case "store-select":
      initStoreSelectPage(state);
      break;
    case "products":
      initProductsPage(state);
      break;
    case "request-confirm":
      initRequestConfirmPage(state);
      break;
    case "delivery-status":
      initDeliveryStatusPage(state);
      break;
    case "helper-home":
      initHelperHomePage();
      break;
    case "my-page":
      initMyPage();
      break;
    case "coins":
      initCoinsPage();
      break;
    case "ai-chat":
      initAiChatPage();
      break;
    default:
      break;
  }
}

document.addEventListener("DOMContentLoaded", initPage);
