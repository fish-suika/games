/*
  ===== ゲームの追加の仕方 =====
  1. ゲーム本体のフォルダを games/ の下に置く（例：games/mygame/index.html）。
  2. サムネイル（16:9 推奨、SVG/PNG/JPG）を thumbs/ に置く。無くてもOK（文字入りの代わり画像が出ます）。
  3. 下の配列の最後に、次の雛形をコピーして書き換える（最後の } のあとのカンマを忘れずに）。

  {
    id: "mygame",                     // 半角英数。一意。play.html?id=mygame の mygame
    title: "ゲームのタイトル",
    genre: "アクション",
    description: "ゲームの短い説明。",
    thumbnail: "thumbs/mygame.svg",   // 省略可
    url: "games/mygame/index.html",   // 相対パス or https://... 。空 "" だと「準備中」表示
    mode: "embed"                     // "embed"=同じタブでゲームを直接開く / "external"=新しいタブで開く。省略時 embed
  },

  ※ url は http(s) か相対パスのみ有効です（それ以外は準備中扱い）。
  ※ 文字列に " を入れたいときは \" と書いてください。
*/
window.GAMES = [
  {
    id: "last-leaf",
    title: "窓の外の一葉",
    genre: "2D・耐久",
    description: "病院の窓の外、枝に残った最後の一枚の葉になって、風に耐える。長押しでしがみつき、離して力を戻す。突風の予兆を読んで、窓の向こうの人が退院する7日目まで。スマホの縦画面で遊べる。",
    thumbnail: "thumbs/last-leaf.jpg",
    url: "https://fish-suika.github.io/last-leaf/",
    mode: "embed"
  },
  {
    id: "nikai-megusuri",
    title: "二階から目薬",
    genre: "2D・狙い撃ち",
    description: "ことわざを文字どおりに。二階の窓から、下で「オーライ」と構える人の目に目薬を1滴。風と足取りを読んで入れば、次は屋上、電波塔、飛行機、宇宙……そして月から。結果は目薬差し認定証で。スマホの縦画面で遊べる。",
    thumbnail: "thumbs/nikai-megusuri.jpg",
    url: "https://fish-suika.github.io/nikai-megusuri/",
    mode: "embed"
  },
  {
    id: "kawarawari",
    title: "割りすぎ瓦割り",
    genre: "2D・連打",
    description: "昇段審査の瓦割り。5秒間とにかく連打して気合をためたら、あとは一撃。力が強すぎると、瓦だけでなく道場、町、山、そして……どこまで割れるかは連打しだい。結果は段位認定証（または破門状）で。スマホの縦画面で遊べる。",
    thumbnail: "thumbs/kawarawari.jpg",
    url: "https://fish-suika.github.io/kawarawari/",
    mode: "embed"
  },
  {
    id: "tataite-kabutte",
    title: "叩いて被って五人抜き",
    genre: "2D・反射神経",
    description: "町内の叩いて被ってジャンケンポン大会に出場！ グー・チョキ・パーを選んで勝負し、勝ったらハンマー、負けたらヘルメットを相手より速くタップ。負けてハンマーを取ったら反則。相手のクセを読んで、5人勝ち抜けば優勝。スマホの縦画面で遊べる。",
    thumbnail: "thumbs/tataite-kabutte.jpg",
    url: "https://fish-suika.github.io/tataite-kabutte/",
    mode: "embed"
  },
  {
    id: "okashi-halloween",
    title: "お菓子を食べ続けないと死ぬゲーム",
    genre: "2D・ランナー",
    description: "ハロウィンの夜を走る子どもは、お菓子を勝手に食べ続ける。切れたらお化けにイタズラされる！ 指を左右に動かしてお菓子を拾い、カボチャ・おばけ・魔女をよけて、朝までお菓子を切らさず生き延びよう。スマホの縦画面で遊べる。",
    thumbnail: "thumbs/okashi-halloween.jpg",
    url: "https://fish-suika.github.io/okashi-halloween/",
    mode: "embed"
  },
  {
    id: "hanpuku-yokotobi",
    title: "分身反復横とび",
    genre: "2D・体力測定",
    description: "体力測定の反復横とびを、速く跳びすぎて分身する。画面の左右をタップして、右・左・左・右の順に20秒。分身するほど記録がふくらみ、引換券で強くなって、クラスの体力測定から宇宙大会まで9つの大会を勝ち上がる。スマホの縦画面でもパソコンでも遊べる。",
    thumbnail: "thumbs/hanpuku-yokotobi.jpg",
    url: "https://fish-suika.github.io/hanpuku-yokotobi/",
    mode: "embed"
  },
  {
    id: "death-simulator",
    title: "死亡シミュレーター",
    genre: "2D・図鑑",
    description: "「死ぬ」を押すと、現実のまれな死に方がランダムに流れる。年間の死者数と「防ぐには」つき。13枚の図鑑を全部集めよう。",
    thumbnail: "thumbs/death-simulator.jpg",
    url: "https://fish-suika.github.io/death-simulator/",
    mode: "embed"
  },
  {
    id: "broom-balance",
    title: "ほうき立て",
    genre: "2D・バランス",
    description: "掃除の時間、手のひらにほうきを立てる。指をドラッグして真下に手を入れ続け、風やぶつかる友だち、飛んでくる黒板消しをしのいで、60秒のチャイムまで落とさない。立て直すと教室が沸く。スマホの縦画面でも遊べる。",
    thumbnail: "thumbs/broom-balance.jpg",
    url: "https://fish-suika.github.io/broom-balance/",
    mode: "embed"
  },
  {
    id: "dolphin-show",
    title: "本日の主役はイルカです",
    genre: "3D・イルカショー",
    description: "イルカショーの主役のイルカになる。深く潜って勢いを溜め、水面を割って大ジャンプ。トレーナーの合図どおりに演目をこなして、客席を沸かせよう。スマホの縦画面でも遊べる。",
    thumbnail: "thumbs/dolphin-show.jpg",
    url: "https://fish-suika.github.io/dolphin-show/",
    mode: "embed"
  },
  {
    id: "mole-tease",
    title: "叩かれないモグラ",
    genre: "3D・からかい",
    description: "モグラ叩きを、モグラ側で。押している間だけ顔を出し、ハンマーが来る直前に引っ込んで空振りさせる。ムキになった人間はだんだん大げさに。スマホの縦画面でも遊べる。",
    thumbnail: "thumbs/mole-tease.jpg",
    url: "https://fish-suika.github.io/mole-tease/",
    mode: "embed"
  },
  {
    id: "tablecloth-pull",
    title: "テーブルクロス名人",
    genre: "3D・1スワイプ",
    description: "ちょうどいい速さでテーブルクロスを引き抜く。遅いと引きずり、速いと跳ねる。載る物はだんだん大げさに。スマホの縦画面でも遊べる。",
    thumbnail: "thumbs/tablecloth-pull.jpg",
    url: "https://fish-suika.github.io/tablecloth-pull/",
    mode: "embed"
  },
  {
    id: "mado-hitofude",
    title: "窓の向こうに、ひと筆。",
    genre: "2D・癒やし",
    description: "走る車の曇った窓に、指で絵や文字を描く。描いた跡は、少しずつ曇りに戻っていく。スマホの縦画面でも遊べる。",
    thumbnail: "thumbs/mado-hitofude.png",
    url: "https://fish-suika.github.io/mado-hitofude/",
    mode: "embed"
  },
  {
    id: "mosquito",
    title: "蚊のステルスゲーム",
    genre: "3D・ステルス",
    description: "蚊になって、眠る人間に見つからないように血を吸う。PC向け（キーボード＋マウス）。",
    thumbnail: "thumbs/mosquito.jpg",
    url: "https://fish-suika.github.io/mosquito/",
    mode: "embed"
  },
  {
    id: "moji-katanuki",
    title: "文字型抜き",
    genre: "2D・手さばき",
    description: "砂糖菓子に刻まれた文字を、割らないように針で切り抜くゲーム。",
    thumbnail: "thumbs/moji-katanuki.jpg",
    url: "https://fish-suika.github.io/moji-katanuki/",
    mode: "embed"
  },
  {
    id: "jelly-through",
    title: "ゼリースルー",
    genre: "3D・アクション",
    description: "ゼリーを引っぱって形を変え、迫ってくるパネルの穴をくぐり抜ける。",
    thumbnail: "thumbs/jelly-through.jpg",
    url: "https://fish-suika.github.io/jelly-through/",
    mode: "embed"
  },
  {
    id: "folded-world",
    title: "カミと折り目の世界",
    genre: "3D・横スクロール",
    description: "紙の生き物になって、紙の世界を折り目で折り返し、道を作って進む。",
    thumbnail: "thumbs/folded-world.jpg",
    url: "https://fish-suika.github.io/folded-world/",
    mode: "embed"
  },
  {
    id: "sorting-center",
    title: "荷物仕分けセンター",
    genre: "3D・仕分け",
    description: "コンベアを流れてくる荷物を、通常と特殊に仕分けていく。",
    thumbnail: "thumbs/sorting-center.jpg",
    url: "https://fish-suika.github.io/sorting-center/",
    mode: "embed"
  },
  {
    id: "dino-escape",
    title: "DINO ESCAPE",
    genre: "3D・アクション",
    description: "恐竜に乗って、噴火した火山から逃げ切る。",
    thumbnail: "thumbs/dino-escape.jpg",
    url: "https://fish-suika.github.io/dino-escape/",
    mode: "embed"
  },
  {
    id: "elevator",
    title: "エレベーター係",
    genre: "3D・バカゲー",
    description: "ボタンを押すだけの仕事。なのに、客の注文がどんどん面倒になっていく。",
    thumbnail: "thumbs/elevator.jpg",
    url: "https://fish-suika.github.io/elevator/",
    mode: "embed"
  },
  {
    id: "bullet-time",
    title: "BULLET TIME",
    genre: "3D・パズル",
    description: "撃たれた銃弾になって、未来を書き換えるパズル。",
    thumbnail: "thumbs/bullet-time.jpg",
    url: "https://fish-suika.github.io/bullet-time/",
    mode: "embed"
  },
  {
    id: "bakudan-volley",
    title: "爆弾バレー",
    genre: "3D・スポーツ",
    description: "爆弾をボールにして打ち合う、ちょっと危ないバレーボール。",
    thumbnail: "thumbs/bakudan-volley.jpg",
    url: "https://fish-suika.github.io/bakudan-volley/",
    mode: "embed"
  },
  {
    id: "santa",
    title: "ハイジャンプ・デリバリー",
    genre: "3D・アクション",
    description: "ジャンプ力が高すぎるサンタになって、雪の夜の街にプレゼントを届ける。",
    thumbnail: "thumbs/santa.jpg",
    url: "https://fish-suika.github.io/santa/",
    mode: "embed"
  },
  {
    id: "disarm",
    title: "DISARM",
    genre: "パズル",
    description: "配線・ダイヤル・レバーなどの仕掛けを、1つずつ外して爆弾を解除する。",
    thumbnail: "thumbs/disarm.jpg",
    url: "https://fish-suika.github.io/disarm/",
    mode: "embed"
  },
  {
    id: "command",
    title: "COMMAND",
    genre: "スコアアタック",
    description: "表示される矢印を、制限時間内にすばやく正確に入力する。",
    thumbnail: "thumbs/command.jpg",
    url: "https://fish-suika.github.io/command/",
    mode: "embed"
  },
  {
    id: "kaerimichi",
    title: "帰り道",
    genre: "3D・ホラー",
    description: "一人称で歩く3Dホラー。",
    thumbnail: "thumbs/kaerimichi.jpg",
    url: "https://fish-suika.github.io/kaerimichi/",
    mode: "embed"
  }
];
