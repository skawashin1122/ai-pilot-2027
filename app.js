(function () {
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function isUrl(u) { return (u || "").trim() !== ""; }
  function kindOf(u) { return /\.(png|jpe?g|gif|webp)$/i.test(u.trim()) ? "画像" : "PDF"; }
  function shortName(title) { var m = title.match(/「(.+)」/); return m ? m[1] : title; }

  function button(label, url) {
    if (isUrl(url)) {
      var a = el("a", "btn", label);
      a.href = url.trim();
      a.rel = "noopener";
      var k = el("span", "kind", kindOf(url));
      a.appendChild(k);
      return a;
    }
    var s = el("span", "btn pending");
    s.setAttribute("aria-disabled", "true");
    s.textContent = label.replace(/を見る$/, "") + "：準備中";
    return s;
  }

  var groups = document.getElementById("lesson-groups");
  CONFIG.slots.forEach(function (slot, i) {
    groups.appendChild(el("h3", "slot s" + (i + 1), slot.name + "　" + slot.time));
    var ul = el("ul", "cards");
    CONFIG.lessons.filter(function (l) { return l.slot === i; }).forEach(function (l) {
      var li = el("li", "card");
      li.appendChild(el("h4", null, l.title));
      var dl = el("dl", "meta");
      [["教科・科目", l.subject], ["担当", l.teacher], ["時間", slot.time], ["教室", l.room]].forEach(function (r) {
        dl.appendChild(el("dt", null, r[0]));
        dl.appendChild(el("dd", null, r[1]));
      });
      li.appendChild(dl);
      if (l.summary) li.appendChild(el("p", "summary", l.summary));
      var act = el("div", "actions");
      var n = shortName(l.title);
      act.appendChild(button("学習指導案（" + n + "）を見る", l.plan));
      if (isUrl(l.material)) act.appendChild(button("授業資料（" + n + "）を見る", l.material));
      li.appendChild(act);
      ul.appendChild(li);
    });
    groups.appendChild(ul);
  });

  var docs = document.getElementById("common-docs");
  CONFIG.common.forEach(function (d) {
    var li = el("li");
    li.appendChild(button(d.name + "を見る", d.url));
    docs.appendChild(li);
  });

  var pm = document.getElementById("pm-list");
  CONFIG.afternoon.forEach(function (a) {
    var li = el("li");
    li.appendChild(el("span", "pm-time", a.time));
    li.appendChild(el("span", "pm-what", a.title));
    if (a.note) li.appendChild(el("span", "pm-sub", a.note));
    if (a.doc !== undefined) li.appendChild(button("配布資料を見る", a.doc));
    pm.appendChild(li);
  });

  document.getElementById("updated").textContent = CONFIG.updated;
})();
