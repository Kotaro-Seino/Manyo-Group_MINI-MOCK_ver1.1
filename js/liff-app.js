/**
 * ManyoLiff: LIFF初期化と状態管理を共通化するモジュール。
 * すべてのページで読み込み、liff.init/liff.login/liff.getProfile をラップする。
 * LINEアプリ外（通常ブラウザでのプレビュー）でも壊れないよう、
 * 初期化失敗時はデモモードへの導線を提供する。
 */
window.ManyoLiff = (function () {
  var LIFF_ID = "2010964225-XCqG5Cu4";

  var state = {
    ready: false, // liff.init が成功したか
    loggedIn: false,
    profile: null, // { userId, displayName, pictureUrl }
    demo: false, // デモ(モック)プロフィールを表示中か
    error: null, // init失敗時のエラー
  };

  var listeners = [];

  function notify() {
    listeners.forEach(function (fn) {
      try {
        fn(state);
      } catch (e) {
        console.error(e);
      }
    });
    renderHeaderAvatar();
  }

  function renderHeaderAvatar() {
    var el = document.querySelector("[data-header-avatar]");
    if (!el) return;
    if (state.loggedIn && state.profile) {
      if (state.profile.pictureUrl) {
        el.innerHTML = '<img src="' + state.profile.pictureUrl + '" alt="">';
      } else {
        el.textContent = "🙂";
      }
    } else {
      el.textContent = "👤";
    }
  }

  async function boot() {
    if (typeof liff === "undefined") {
      state.error = new Error("LIFF SDK not loaded");
      notify();
      return;
    }
    try {
      await liff.init({ liffId: LIFF_ID });
      state.ready = true;
      if (liff.isLoggedIn()) {
        state.loggedIn = true;
        state.profile = await liff.getProfile();
      }
    } catch (err) {
      state.error = err;
      console.warn("[ManyoLiff] liff.init に失敗、またはLIFF環境外です。", err);
    }
    notify();
  }

  function login() {
    if (state.ready && !state.error) {
      liff.login({ redirectUri: location.href });
    }
  }

  function logout() {
    if (state.ready && !state.demo && typeof liff !== "undefined" && liff.isLoggedIn()) {
      liff.logout();
      location.reload();
      return;
    }
    state.demo = false;
    state.loggedIn = false;
    state.profile = null;
    notify();
  }

  function startDemo() {
    state.demo = true;
    state.loggedIn = true;
    state.profile = {
      userId: "demo-user-0001",
      displayName: "万葉 太郎",
      pictureUrl: "",
    };
    notify();
  }

  function onReady(fn) {
    listeners.push(fn);
    // 既に初期化完了 or 失敗済みなら即時コール
    if (state.ready || state.error) fn(state);
  }

  function memberIdFromUserId(userId) {
    var src = String(userId || "guest");
    var hash = 0;
    for (var i = 0; i < src.length; i++) {
      hash = (hash * 31 + src.charCodeAt(i)) >>> 0;
    }
    var digits = String(hash % 10000000000).padStart(10, "0");
    return digits.slice(0, 4) + "-" + digits.slice(4, 7) + "-" + digits.slice(7, 10);
  }

  boot();

  return {
    onReady: onReady,
    login: login,
    logout: logout,
    startDemo: startDemo,
    memberIdFromUserId: memberIdFromUserId,
    get state() {
      return state;
    },
  };
})();
