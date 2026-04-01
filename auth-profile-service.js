const MOCK_AUTH_KEY = "knowledgeMallMockAuth";

const seedProfiles = {
  "mock-user-01": {
    uid: "mock-user-01",
    email: "user@example.com",
    password: "password123",
    profile: {
      name: "山田 花",
      role: "user",
      nearestStation: "日吉",
      phone: "090-1234-5678",
      addressOrArea: "横浜市港北区日吉2-4-18",
      createdAt: "2026-03-27T09:00:00.000Z",
      updatedAt: "2026-03-27T09:00:00.000Z"
    }
  },
  "mock-helper-01": {
    uid: "mock-helper-01",
    email: "helper@example.com",
    password: "password123",
    profile: {
      name: "森田 健",
      role: "helper",
      nearestStation: "武蔵小杉",
      phone: "090-2222-3333",
      addressOrArea: "武蔵小杉周辺",
      createdAt: "2026-03-27T09:00:00.000Z",
      updatedAt: "2026-03-27T09:00:00.000Z"
    }
  }
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function buildInitialStore() {
  return {
    currentUserId: null,
    users: clone(seedProfiles)
  };
}

function getStore() {
  const raw = localStorage.getItem(MOCK_AUTH_KEY);
  if (!raw) {
    const seeded = buildInitialStore();
    localStorage.setItem(MOCK_AUTH_KEY, JSON.stringify(seeded));
    return seeded;
  }

  try {
    const parsed = JSON.parse(raw);
    return {
      ...buildInitialStore(),
      ...parsed,
      users: {
        ...buildInitialStore().users,
        ...(parsed.users || {})
      }
    };
  } catch (error) {
    const fallback = buildInitialStore();
    localStorage.setItem(MOCK_AUTH_KEY, JSON.stringify(fallback));
    return fallback;
  }
}

function saveStore(store) {
  localStorage.setItem(MOCK_AUTH_KEY, JSON.stringify(store));
}

function normalizeUser(record) {
  if (!record) {
    return null;
  }
  return {
    uid: record.uid,
    email: record.email
  };
}

function findUserByEmail(store, email) {
  return Object.values(store.users).find((entry) => entry.email.toLowerCase() === email.toLowerCase()) || null;
}

export async function getCurrentUser() {
  const store = getStore();
  return normalizeUser(store.users[store.currentUserId] || null);
}

export async function registerWithEmail({ email, password, name, role, nearestStation }) {
  const store = getStore();
  const normalizedEmail = email.trim().toLowerCase();

  if (findUserByEmail(store, normalizedEmail)) {
    const error = new Error("このメールアドレスはすでに登録されています。");
    error.code = "auth/email-already-in-use";
    throw error;
  }

  if (!password || password.length < 6) {
    const error = new Error("パスワードは6文字以上で入力してください。");
    error.code = "auth/weak-password";
    throw error;
  }

  const uid = `mock-${Date.now()}`;
  store.users[uid] = {
    uid,
    email: normalizedEmail,
    password,
    profile: {
      name,
      role,
      nearestStation,
      phone: "",
      addressOrArea: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  };
  store.currentUserId = uid;
  saveStore(store);

  return normalizeUser(store.users[uid]);
}

export async function loginWithEmail({ email, password }) {
  const store = getStore();
  const user = findUserByEmail(store, email.trim());

  if (!user || user.password !== password) {
    const error = new Error("メールアドレスまたはパスワードが正しくありません。");
    error.code = "auth/invalid-credential";
    throw error;
  }

  store.currentUserId = user.uid;
  saveStore(store);
  return normalizeUser(user);
}

export async function loadUserProfile(uid) {
  const store = getStore();
  return clone(store.users[uid]?.profile || null);
}

export async function saveUserProfile(uid, profile) {
  const store = getStore();
  const target = store.users[uid];

  if (!target) {
    const error = new Error("プロフィールが見つかりません。");
    error.code = "auth/user-not-found";
    throw error;
  }

  target.profile = {
    ...target.profile,
    ...profile,
    updatedAt: new Date().toISOString()
  };
  saveStore(store);
}

export async function signOutUser() {
  const store = getStore();
  store.currentUserId = null;
  saveStore(store);
}

export function getSeedAccounts() {
  return [
    {
      role: "サービス利用者",
      email: "user@example.com",
      password: "password123"
    },
    {
      role: "買い物代行者",
      email: "helper@example.com",
      password: "password123"
    }
  ];
}
