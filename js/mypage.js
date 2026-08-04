document.addEventListener("DOMContentLoaded", function () {
  var loginSection = document.getElementById("login-section");
  var cardSection = document.getElementById("member-card-section");
  var demoBtn = document.getElementById("demo-login-btn");
  var lineLoginBtn = document.getElementById("line-login-btn");
  var logoutBtn = document.getElementById("logout-btn");
  var previewNote = document.getElementById("liff-context-note");

  demoBtn.addEventListener("click", function () {
    ManyoLiff.startDemo();
  });
  lineLoginBtn.addEventListener("click", function () {
    ManyoLiff.login();
  });
  logoutBtn.addEventListener("click", function () {
    ManyoLiff.logout();
  });

  ManyoLiff.onReady(function (state) {
    if (state.loggedIn && state.profile) {
      loginSection.hidden = true;
      cardSection.hidden = false;
      renderCard(state);
    } else {
      loginSection.hidden = false;
      cardSection.hidden = true;
      // LIFF環境が使えない(通常ブラウザ等)場合はLINEログインを隠し、デモのみ案内する
      lineLoginBtn.hidden = !!state.error;
      previewNote.hidden = !state.error;
    }
  });

  function renderCard(state) {
    var p = state.profile;
    document.getElementById("member-name").textContent = p.displayName || "ゲスト";

    var avatarEl = document.getElementById("member-avatar");
    avatarEl.innerHTML = p.pictureUrl ? '<img src="' + p.pictureUrl + '" alt="">' : "🙂";

    var memberId = ManyoLiff.memberIdFromUserId(p.userId);
    document.getElementById("member-id").textContent = memberId;

    var rankEl = document.getElementById("member-rank");
    rankEl.textContent = "ゴールド会員";
    var demoBadge = document.getElementById("demo-badge");
    demoBadge.hidden = !state.demo;

    renderQr(memberId);
  }

  function renderQr(memberId) {
    var el = document.getElementById("qr-code");
    el.innerHTML = "";
    if (typeof QRCode === "undefined") {
      el.textContent = "QRコードを準備できませんでした";
      return;
    }
    new QRCode(el, {
      text: "MANYO-MEMBER:" + memberId,
      width: 150,
      height: 150,
      colorDark: "#0b3168",
      colorLight: "#ffffff",
    });
  }
});
