/* =====================================================================
   ▼ 資料の追加・差し替えは、この config.js の CONFIG の中だけを書き換えてください ▼
   ・url に PDF の共有リンク（「リンクを知っている全員」で共有したもの）を入れると
     ボタンになります。url を "" のままにすると「準備中」と表示されます。
   ・授業資料（material）だけは、"" のままならボタン自体を表示しません。
   ・文字は " " で囲み、行の最後の , を消さないようにしてください。
   ===================================================================== */
var CONFIG = {
  updated: "令和8年12月15日",

  slots: [
    { name: "公開授業①", time: "9:50～10:40（2校時）" },
    { name: "公開授業②", time: "10:50～11:40（3校時）" }
  ],

  lessons: [
    { slot: 0, title: "2年 福祉「移動介助」", subject: "福祉（生活支援技術）", teacher: "吉村 高広", room: "C棟「福祉2」",
      summary: "生成AIを活用して移動介助の手順と留意点を確かめ、安全で利用者に寄り添った介助の方法を考えます。", /* 仮・要確認 */
      plan: "", material: "" },
    { slot: 0, title: "1年 機械「力のモーメント」", subject: "工業（機械設計）", teacher: "柄本 武虎", room: "B棟「機械1」",
      summary: "生成AIを活用して、力のモーメントの考え方を身近な例と結び付け、理解を深めます。", /* 仮・要確認 */
      plan: "", material: "" },
    { slot: 0, title: "2年 情報「情報セキュリティ」", subject: "商業（ネットワーク管理）", teacher: "河野 真一", room: "商業棟「プレゼンテーションルーム」",
      summary: "先輩が作ったWebサイトを診断ツールで点検し、生成AIと対話しながら、安全に公開するための改善策を考えます。",
      plan: "https://drive.google.com/file/d/1GptkVjQO6QbbIsHEhpfReIfsIqby5-ad/view", material: "" },
    { slot: 1, title: "1年 電気「静電気」", subject: "工業（電気回路）", teacher: "藤島 旺志", room: "B棟「電気1」",
      summary: "生成AIを活用して、静電気が起こる仕組みを身近な現象と結び付けて考えます。", /* 仮・要確認 */
      plan: "", material: "" },
    { slot: 1, title: "1年 農業「肥料について」", subject: "農業（農業と環境）", teacher: "小菅 水暉", room: "C棟「地農1」",
      summary: "生成AIを活用して、肥料の種類と働きを調べ、作物に合った使い方を考えます。", /* 仮・要確認 */
      plan: "", material: "" },
    { slot: 1, title: "2年 情報「免疫」", subject: "理科（生物）", teacher: "黒田 将吾", room: "C棟「情ソ2」",
      summary: "生成AIを活用して、体を守る免疫の仕組みを整理し、理解を深めます。", /* 仮・要確認 */
      plan: "", material: "" },
    { slot: 1, title: "2年 商業「プロモーション政策」", subject: "商業（マーケティング）", teacher: "髙田 智仁", room: "商業棟「情報処理実習室」",
      summary: "生成AIを活用して、商品の魅力を伝えるプロモーションの方法を考えます。", /* 仮・要確認 */
      plan: "", material: "" }
  ],

  /* 午後の日程（doc に配布資料の共有リンクを入れるとボタンになる。"" なら「準備中」） */
  afternoon: [
    { time: "13:10～14:00", title: "研究協議", note: "授業者による説明、質疑応答・意見交換" },
    { time: "14:00～14:10", title: "休憩", note: "" },
    { time: "14:10～15:30", title: "講評・基調講演", note: "講師：中京大学 教養教育研究院 教授\n泰山 裕 様", doc: "" },
    { time: "15:30～15:40", title: "閉会", note: "" }
  ],
  common: [
    { name: "開催要項・当日の日程", url: "https://drive.google.com/file/d/1tGH3Lq03COb_Q0lK3dIaMXRaACyrOrIB/view" },
    { name: "会場案内図（教室・駐車場）", url: "https://drive.google.com/file/d/1gzVYhntPsE4eifaXnyLcbyCJnsi_yaW8/view" }
  ]
};
/* ===================== ▲ 書き換えはここまで ▲ ===================== */
