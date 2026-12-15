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
      summary: "片麻痺のある利用者の事例について、生成AIが示した介助手順を安全・尊厳・自立支援の視点で検証し、車いすで確かめながら介助方法を考えます。",
      plan: "https://drive.google.com/file/d/1tSVQYU7jWLl7ZiC9BWhG3xJtjMQ6b9Hm/view", material: "" },
    { slot: 0, title: "1年 機械「力のモーメント」", subject: "工業（機械設計）", teacher: "柄本 武虎", room: "B棟「機械1」",
      summary: "長さの違うスパナを回す体験から、身近な道具の仕組みを考えます。生成AIの説明を計算とばねばかりの測定で確かめ、力のモーメントで説明します。",
      plan: "https://drive.google.com/file/d/1LjfUrXEscO26IG74DK_oFKCbDmY4fxyP/view", material: "" },
    { slot: 0, title: "2年 情報「情報セキュリティ」", subject: "商業（ネットワーク管理）", teacher: "河野 真一", room: "商業棟「プレゼンテーションルーム」",
      summary: "先輩が作ったWebサイトを診断ツールで点検し、生成AIと対話しながら、安全に公開するための改善策を考えます。",
      plan: "https://drive.google.com/file/d/1GptkVjQO6QbbIsHEhpfReIfsIqby5-ad/view", material: "" },
    { slot: 1, title: "1年 電気「静電気」", subject: "工業（電気回路）", teacher: "藤島 旺志", room: "B棟「電気1」",
      summary: "身近な静電気現象について、生成AIの説明をはく検電器などの実験と教科書で確かめ、電荷の移動や静電誘導を使って説明します。",
      plan: "https://drive.google.com/file/d/1jJbNzG9Q46LOjVWOWI59tBmWIrtribTR/view", material: "" },
    { slot: 1, title: "1年 農業「肥料について」", subject: "農業（農業と環境）", teacher: "小菅 水暉", room: "C棟「地農1」",
      summary: "栽培中の作物に合った施肥を考えます。生成AIの回答を肥料袋の成分表示や教科書で確かめ、環境への影響も踏まえて判断します。",
      plan: "https://drive.google.com/file/d/1AXA19uCXOcwFw_hXXL7XbmMzY2XQeMEZ/view", material: "" },
    { slot: 1, title: "2年 情報「免疫」", subject: "理科（生物）", teacher: "黒田 将吾", room: "C棟「情ソ2」",
      summary: "獲得免疫の仕組みについて、生成AIの説明やたとえ話を教科書・資料集で確かめて誤りを修正し、図に整理して説明します。",
      plan: "https://drive.google.com/file/d/169uVvYR28PzKz3s7FjXrRrU2AxflwGWM/view", material: "" },
    { slot: 1, title: "2年 商業「プロモーション政策」", subject: "商業（マーケティング）", teacher: "髙田 智仁", room: "商業棟「情報処理実習室」",
      summary: "地域商品のターゲットを自分たちで決め、生成AIが出したキャッチコピーやSNS投稿案を、ターゲットへの適合性と表示の適切さで選び・修正して提案します。",
      plan: "https://drive.google.com/file/d/13X8Z8HLm8-Exn9B9aTGFTt8uftfC8WeZ/view", material: "" }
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
