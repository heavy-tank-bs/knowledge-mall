// Firebase 連携を再開するときの差し替え用ファイルです。
// 現在のアプリは `auth-profile-service.js` のモック実装を利用しています。
// 将来的に Firebase Authentication / Firestore を導入する場合は、
// このファイルに実処理を実装し、`app.js` の import を切り替えてください。

function notReady() {
  throw new Error("Firebase連携は未設定です。現在は auth-profile-service.js のモック実装を利用してください。");
}

export async function getCurrentUser() {
  return notReady();
}

export async function registerWithEmail() {
  return notReady();
}

export async function loginWithEmail() {
  return notReady();
}

export async function loadUserProfile() {
  return notReady();
}

export async function saveUserProfile() {
  return notReady();
}

export async function signOutUser() {
  return notReady();
}
