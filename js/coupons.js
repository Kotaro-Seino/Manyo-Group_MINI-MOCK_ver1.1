document.addEventListener("DOMContentLoaded", function () {
  var COUPONS = [
    {
      id: 1,
      facility: "横浜みなとみらい万葉倶楽部",
      title: "入館料 200円引き",
      expire: "2026-09-30",
      desc: "日帰り入浴の入館料が200円引きになります。他クーポンとの併用はできません。会計時に本画面の提示が必要です。",
    },
    {
      id: 2,
      facility: "神戸ハーバーランド温泉 万葉倶楽部",
      title: "館内利用券 500円分プレゼント",
      expire: "2026-08-31",
      desc: "お食事処・売店でご利用いただける館内利用券500円分をプレゼントします。おつりは出ません。",
    },
    {
      id: 3,
      facility: "東京豊洲 万葉倶楽部",
      title: "タオルセット無料レンタル",
      expire: "2026-10-15",
      desc: "通常有料のタオルセットを1枚無料でレンタルできます。フロントにて本画面をご提示ください。",
    },
    {
      id: 4,
      facility: "京都 竹の郷温泉 万葉の湯",
      title: "岩盤浴 半額クーポン",
      expire: "2026-09-15",
      desc: "岩盤浴のご利用料金が半額になります。土日祝日は対象外となる場合があります。",
    },
  ];

  var STORAGE_KEY = "manyo_used_coupons";
  var usedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));

  var listEl = document.getElementById("coupon-list");
  var modal = document.getElementById("coupon-modal");
  var modalBody = document.getElementById("coupon-modal-body");
  var modalUseBtn = document.getElementById("coupon-use-btn");
  var modalCloseBtn = document.getElementById("coupon-modal-close");
  var activeCoupon = null;

  function saveUsed() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(usedIds)));
  }

  function render() {
    listEl.innerHTML = COUPONS.map(function (c) {
      var used = usedIds.has(c.id);
      return (
        '<li class="coupon-card' +
        (used ? " is-used" : "") +
        '">' +
        '<div class="coupon-card__facility">' +
        c.facility +
        "</div>" +
        '<div class="coupon-card__title">' +
        c.title +
        "</div>" +
        '<div class="coupon-card__expire">有効期限 ' +
        c.expire +
        " まで</div>" +
        '<button class="coupon-card__btn" data-id="' +
        c.id +
        '">' +
        (used ? "使用済み" : "詳細を見る") +
        "</button>" +
        "</li>"
      );
    }).join("");
  }

  listEl.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-id]");
    if (!btn) return;
    var id = Number(btn.dataset.id);
    var coupon = COUPONS.find(function (c) {
      return c.id === id;
    });
    if (!coupon) return;
    activeCoupon = coupon;
    openModal(coupon, usedIds.has(id));
  });

  function openModal(coupon, used) {
    modalBody.innerHTML =
      '<div class="modal__facility">' +
      coupon.facility +
      "</div>" +
      "<h3>" +
      coupon.title +
      "</h3>" +
      "<p>" +
      coupon.desc +
      "</p>" +
      "<p>有効期限：" +
      coupon.expire +
      " まで</p>";
    modalUseBtn.hidden = used;
    modal.hidden = false;
  }

  modalCloseBtn.addEventListener("click", function () {
    modal.hidden = true;
  });
  modal.addEventListener("click", function (e) {
    if (e.target === modal) modal.hidden = true;
  });

  modalUseBtn.addEventListener("click", function () {
    if (!activeCoupon) return;
    var ok = confirm(activeCoupon.title + " を使用します。よろしいですか？（モック動作）");
    if (ok) {
      usedIds.add(activeCoupon.id);
      saveUsed();
      render();
      modal.hidden = true;
    }
  });

  render();
});
