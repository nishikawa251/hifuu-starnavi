/* カフェテラスの雑談データ。tools/chat-editor.html で編集・書き出しできます。
 *  startDate の日に1話目、その次の日に2話目……と1日1話ずつ進み、最後まで行ったら1話目に戻る
 *  日付は日本時間の朝6時で切り替わる
 *  1行 = [話す人, 表情, 台詞]
 *    話す人: renko / maribel
 *    表情: 蓮子 smile laugh jitome eyes_closed cry panic surprise ／ メリー smile laugh jitome eyes_closed surprise
 *  lines の代わりに night と day を書くと、夜に開いたときと昼に開いたときで別の会話になる
 *  台詞の中の {時} {分} {秒} は、開いた瞬間の時刻に置き換わる
 */
window.CLUB_CHATS_DATA = {
  "version": 1,
  "startDate": "2026-11-29",
  "episodes": [
    {
      "id": "c01",
      "title": "星の時計",
      "night": [
        ["renko", "eyes_closed", "（窓の外を見て）{時}時{分}分{秒}秒"],
        ["maribel", "jitome", "……毎回思うけど、その目、気持ち悪いわよ"],
        ["renko", "smile", "メリーにだけは言われたくないわね"],
        ["maribel", "smile", "私のは見えちゃうだけ。不可抗力よ"],
        ["renko", "smile", "私のだって見えちゃうだけよ。ついでに言うと、今のは京都の本当の時刻じゃないから"],
        ["maribel", "surprise", "どういうこと？"],
        ["renko", "smile", "日本標準時は明石の時刻なの。京都は明石より東だから、本当は3分くらい先に進んでる"],
        ["maribel", "jitome", "じゃあ蓮子の遅刻も、京都時間なら3分早く着いてることになるの？"],
        ["renko", "laugh", "そういうこと"],
        ["maribel", "jitome", "逆よ。もっと遅れてることになるの"],
        ["renko", "panic", "……あれ？"]
      ],
      "day": [
        ["renko", "smile", "メリー、今何時？"],
        ["maribel", "jitome", "自分の目で見ればいいじゃない"],
        ["renko", "jitome", "昼間は星が出てないのよ"],
        ["maribel", "smile", "不便な目ね"],
        ["renko", "smile", "そう。だから昼間の私は、ただの女子大生よ"],
        ["maribel", "jitome", "夜だって、遅刻するただの女子大生じゃない"],
        ["renko", "jitome", "時間はわかってるの。間に合わないだけで"],
        ["maribel", "smile", "もっと悪いわよ、それ"],
        ["maribel", "smile", "……ちなみに今、{時}時{分}分。スマホで見たけど"]
      ]
    },
    {
      "id": "c02",
      "title": "月の裏側",
      "lines": [
        ["maribel", "smile", "月って、いつも同じ面をこっちに向けてるのよね"],
        ["renko", "smile", "公転と自転の周期が同じだからね。地球から裏側は見えないの"],
        ["maribel", "eyes_closed", "見せたくないものがあるのかしら"],
        ["renko", "jitome", "潮の力で、そうなっただけよ"],
        ["maribel", "smile", "理由があるなら、なおさら怪しいわ"],
        ["renko", "smile", "ちなみに、ちょっと首を振ってるから、全部で6割くらいは見えてるのよ"],
        ["maribel", "surprise", "残りの4割は？"],
        ["renko", "eyes_closed", "……探査機の写真なら、クレーターだらけ"],
        ["maribel", "smile", "写真に写らないものも、あるかもしれないじゃない"],
        ["renko", "jitome", "メリーが言うと、冗談に聞こえないのよ"]
      ]
    },
    {
      "id": "c03",
      "title": "不良サークルの活動報告",
      "lines": [
        ["maribel", "smile", "蓮子、学生課から活動報告を出せって言われたんだけど"],
        ["renko", "jitome", "出せばいいじゃない"],
        ["maribel", "jitome", "何を書くのよ。先月の活動"],
        ["renko", "eyes_closed", "毎晩、空を見て時刻を確認した"],
        ["maribel", "jitome", "それは蓮子の癖でしょ"],
        ["renko", "smile", "じゃあ、メリーが結界の裂け目を三つ見つけた"],
        ["maribel", "surprise", "それ、書いたら怒られるやつよね"],
        ["renko", "laugh", "禁止されてるものね"],
        ["maribel", "smile", "……「天体観測を行った」でいいかしら"],
        ["renko", "smile", "嘘じゃないわね。曇ってたけど"],
        ["maribel", "jitome", "曇ってたら観測じゃないわよ"],
        ["renko", "smile", "雲を観測したのよ"]
      ]
    },
    {
      "id": "c04",
      "title": "赤い月",
      "lines": [
        ["maribel", "surprise", "皆既月食の月って、なんであんなに赤いの？"],
        ["renko", "smile", "地球の大気を通った光だけが、影の中まで回り込むの。夕焼けと同じ理屈よ"],
        ["maribel", "smile", "じゃあ、あの赤は地球の夕焼けの色？"],
        ["renko", "smile", "地球のぐるり一周ぶんの、夕焼けと朝焼けが全部混ざった色"],
        ["maribel", "eyes_closed", "……そう聞くと、ちょっといいわね"],
        ["renko", "laugh", "昔の人は、不吉だって大騒ぎしてたけどね"],
        ["maribel", "jitome", "今の人だって、ニュースで大騒ぎするじゃない"],
        ["renko", "smile", "騒ぎ方が変わっただけね"],
        ["maribel", "smile", "次はいつ？"],
        ["renko", "eyes_closed", "調べとく。たぶん、平日の夜中よ"],
        ["maribel", "jitome", "そういうものよね"]
      ]
    },
    {
      "id": "c05",
      "title": "流れ星に三回",
      "lines": [
        ["renko", "laugh", "流れ星に願いごとを三回言うって、あれ無理よ"],
        ["maribel", "smile", "どうして？"],
        ["renko", "smile", "流れ星が光ってるのは、長くて1秒くらい。三回言うなら、一回0.3秒"],
        ["maribel", "jitome", "計算したの？"],
        ["renko", "smile", "「バイト代」なら、ぎりぎりいけるかも"],
        ["maribel", "jitome", "夢がないわね"],
        ["renko", "smile", "「月」なら余裕よ。一文字だもの"],
        ["maribel", "smile", "じゃあ私は「蓮子が遅刻しませんように」"],
        ["renko", "panic", "長い。それは無理よ"],
        ["maribel", "eyes_closed", "でしょうね。叶わなそうだもの"]
      ]
    },
    {
      "id": "c06",
      "title": "天の川が見えない",
      "lines": [
        ["maribel", "smile", "天の川って、京都からだと見えないわよね"],
        ["renko", "jitome", "街が明るすぎるのよ。空のほうが負けてる"],
        ["maribel", "smile", "一晩だけ、街の明かりを全部消してもらえないかしら"],
        ["renko", "laugh", "大停電の夜は、天文好きが一斉に屋上に上がるらしいわよ"],
        ["maribel", "jitome", "不謹慎ね"],
        ["renko", "smile", "でも見たいでしょ"],
        ["maribel", "eyes_closed", "……見たい"],
        ["renko", "smile", "素直でよろしい"],
        ["maribel", "smile", "じゃあ、山まで行く？ 終電で"],
        ["renko", "panic", "帰りの電車がないじゃない"],
        ["maribel", "laugh", "だから一晩中見られるのよ"]
      ]
    },
    {
      "id": "c07",
      "title": "月面ツアーの値段",
      "lines": [
        ["maribel", "eyes_closed", "いつか、本物の月の上から星を見てみたいわね"],
        ["renko", "smile", "まずはバイトね"],
        ["maribel", "jitome", "……夢の話をしてたんだけど"],
        ["renko", "smile", "夢を見るにもお金がかかるのよ。月面ツアーは高過ぎるの"],
        ["maribel", "smile", "いくらくらい？"],
        ["renko", "eyes_closed", "二人で行くなら、私たちが一生バイトして……"],
        ["renko", "panic", "……ちょっと足りない"],
        ["maribel", "jitome", "一生かけて足りないなら、それはもうツアーじゃないわよ"],
        ["renko", "smile", "だから結界の切れ目を探すのよ。あっちは無料だから"],
        ["maribel", "smile", "タダより高いものはないって、どこかで聞いたわ"],
        ["renko", "laugh", "誰に？"],
        ["maribel", "eyes_closed", "……忘れた。夢の中だったかも"]
      ]
    },
    {
      "id": "c08",
      "title": "三つ星の他人",
      "lines": [
        ["maribel", "smile", "オリオンの三つ星って、仲良く並んでるわよね"],
        ["renko", "smile", "地球から見るとね。実際は、それぞれ距離がばらばらなのよ。何百光年も違う"],
        ["maribel", "surprise", "並んでるように見えるだけ？"],
        ["renko", "smile", "そう。向こうはお互いのこと、たぶん知らない"],
        ["maribel", "eyes_closed", "……なんだか寂しいわね"],
        ["renko", "smile", "星座なんて、だいたいそういうものよ。こっちの都合で線を引いてるだけ"],
        ["maribel", "smile", "じゃあ、私たちが並んで歩いてるのも、遠くから見たら星座なのかしら"],
        ["renko", "jitome", "何百光年も離れて歩いてないわよ"],
        ["maribel", "smile", "たまに、それくらい話が通じないときがあるけど"],
        ["renko", "jitome", "どっちが？"],
        ["maribel", "eyes_closed", "さあ"]
      ]
    },
    {
      "id": "c09",
      "title": "冬の観測",
      "lines": [
        ["maribel", "jitome", "寒い。なんで冬の星って、寒いときにしか見えないのよ"],
        ["renko", "smile", "冬だからよ"],
        ["maribel", "jitome", "そういうことじゃないの"],
        ["renko", "smile", "冬は空気が乾いてて澄んでるから、星がよく見えるの。寒いのは、そのおまけ"],
        ["maribel", "jitome", "おまけのほうが大きいわ"],
        ["renko", "smile", "宇宙はマイナス270℃よ。それに比べたら"],
        ["maribel", "jitome", "比べる相手がおかしいのよ"],
        ["renko", "laugh", "カイロ、二つ持ってきたけど"],
        ["maribel", "surprise", "……早く言ってよ"],
        ["renko", "smile", "一つ、レンタル料ね"],
        ["maribel", "jitome", "月面ツアーより高そう"]
      ]
    },
    {
      "id": "c10",
      "title": "動く光",
      "lines": [
        ["maribel", "surprise", "蓮子、あの星、動いてる"],
        ["renko", "smile", "人工衛星ね。太陽の光を反射してるの"],
        ["maribel", "smile", "流れ星より、ずいぶんのんびりなのね"],
        ["renko", "smile", "最近は列になって飛んでるのもあるわよ。何十機もまとめて"],
        ["maribel", "jitome", "空が渋滞してるのね"],
        ["renko", "jitome", "天文学者には評判悪いのよ。写真に線が入るから"],
        ["maribel", "eyes_closed", "星より人工衛星のほうが多くなったら、どうするの？"],
        ["renko", "eyes_closed", "そのときは、人工衛星の並びで時刻を読むしかないわね"],
        ["maribel", "smile", "読めるの？"],
        ["renko", "laugh", "時刻表があればね"]
      ]
    },
    {
      "id": "c11",
      "title": "偽物の星空",
      "lines": [
        ["maribel", "smile", "プラネタリウムって行ったことある？"],
        ["renko", "smile", "子供のころにね。最近のは本物より星が多いらしいわよ"],
        ["maribel", "jitome", "本物より多いって、それはもう本物じゃないわよね"],
        ["renko", "smile", "本物の空は、街の明かりで星が減ってるもの。どっちが本物かは難しいところよ"],
        ["maribel", "eyes_closed", "ヒロシゲの窓の富士山みたいな話ね"],
        ["renko", "laugh", "あれも本物よりきれいだったわね"],
        ["maribel", "smile", "でも私は、見えにくい本物のほうがいいわ"],
        ["renko", "smile", "どうして？"],
        ["maribel", "eyes_closed", "偽物の空には、裂け目がないから"],
        ["renko", "jitome", "……それ、理由としてはだいぶ不良よ"]
      ]
    },
    {
      "id": "c12",
      "title": "すばるの数",
      "lines": [
        ["maribel", "smile", "すばるって、いくつ星が見える？"],
        ["renko", "eyes_closed", "……6つ。調子がよければ7つ"],
        ["maribel", "smile", "私、9つ見えるわ"],
        ["renko", "surprise", "視力いいのね"],
        ["maribel", "eyes_closed", "視力っていうか……たまに、ないはずの星まで見えるの"],
        ["renko", "jitome", "それ、数に入れちゃだめなやつでしょ"],
        ["maribel", "smile", "北斗七星のミザールの横に、小さい星があるでしょ。昔はあれが見えるかどうかで、視力を試したんですって"],
        ["renko", "laugh", "メリーが受けたら、試験官が困るわね"],
        ["maribel", "jitome", "正直に答えただけなのに"]
      ]
    },
    {
      "id": "c13",
      "title": "250万年前の光",
      "lines": [
        ["maribel", "smile", "アンドロメダ銀河の光って、250万年前のものなのよ"],
        ["renko", "smile", "京都の人が好きそうね。古いから"],
        ["maribel", "jitome", "それ、京都の人の前で言わないでね"],
        ["renko", "smile", "でも本当よ。今見えてる星の中には、もう無くなってるのもあるかもしれない"],
        ["maribel", "eyes_closed", "見えてるのに、無いの？"],
        ["renko", "smile", "光が届くのが遅いだけ。向こうでは、とっくに終わってるのよ"],
        ["maribel", "smile", "じゃあ、見えてる間はあるってことにしておけばいいじゃない"],
        ["renko", "jitome", "科学的じゃないわね"],
        ["maribel", "smile", "どうせ確かめようがないんだから"],
        ["renko", "eyes_closed", "観測できないものは哲学、か……"],
        ["maribel", "jitome", "なにそれ"],
        ["renko", "smile", "こっちの話"]
      ]
    },
    {
      "id": "c14",
      "title": "ベテルギウス",
      "lines": [
        ["maribel", "smile", "ベテルギウスって、もうすぐ爆発するって本当？"],
        ["renko", "smile", "天文学の「もうすぐ」ね。10万年以内くらい"],
        ["maribel", "jitome", "それ、もうすぐって言わない"],
        ["renko", "smile", "それに、何百光年も離れてるから、もし今夜爆発しても、こっちで見えるのは何百年も先"],
        ["maribel", "surprise", "じゃあ、もう爆発してるかもしれないの？"],
        ["renko", "laugh", "かもね。確かめようがないけど"],
        ["maribel", "eyes_closed", "じゃあ、今見えてるベテルギウスは……"],
        ["renko", "smile", "何百年も前のベテルギウス。元気だったころの"],
        ["maribel", "jitome", "遺影みたいな言い方しないで"]
      ]
    },
    {
      "id": "c15",
      "title": "夜食の最小単位",
      "lines": [
        ["maribel", "laugh", "観測のお供に、コンビニの新作プリン買ってきたわ"],
        ["renko", "smile", "いいわね。……原材料、合成卵と合成ミルク"],
        ["maribel", "jitome", "いちいち読まないでよ"],
        ["renko", "smile", "細かく分けていけば、本物も合成も、だいたい同じものなのよ"],
        ["maribel", "smile", "じゃあ、味も同じ？"],
        ["renko", "eyes_closed", "……本物のほうが、ちょっと高い味がする"],
        ["maribel", "jitome", "それ、値段の味じゃない"],
        ["renko", "laugh", "値段も味のうちよ"],
        ["maribel", "smile", "なら、蓮子のぶんは私の奢りだから、タダの味ね"],
        ["renko", "smile", "一番おいしいやつね"]
      ]
    },
    {
      "id": "c16",
      "title": "星を買う",
      "lines": [
        ["maribel", "smile", "お金を払うと、星に名前をつけられるサービスがあるんだって"],
        ["renko", "jitome", "あれ、どこにも登録されないわよ。星の正式な名前は、国際天文学連合が決めるの"],
        ["maribel", "surprise", "じゃあ、何を買うの？"],
        ["renko", "smile", "証明書。紙一枚"],
        ["maribel", "eyes_closed", "でも、自分だけの星って、ちょっと素敵じゃない？"],
        ["renko", "smile", "名前をつけなくても、見てれば自分の星よ。タダで"],
        ["maribel", "smile", "蓮子は、どの星が自分の星？"],
        ["renko", "eyes_closed", "……時刻を一番よく教えてくれるやつ"],
        ["maribel", "jitome", "便利かどうかで選ぶのね"],
        ["renko", "smile", "星にとっても、そのほうが本望でしょ"]
      ]
    },
    {
      "id": "c17",
      "title": "宇宙ブーム",
      "lines": [
        ["maribel", "smile", "流星群のニュースが出ると、急にみんな空の話をするわよね"],
        ["renko", "smile", "ブームってそういうものよ。来週には誰も覚えてないわ"],
        ["maribel", "jitome", "前に彗星が来たときも、望遠鏡を買った人がいっぱいいたって"],
        ["renko", "smile", "で、押し入れにしまわれたまま"],
        ["maribel", "eyes_closed", "かわいそうな望遠鏡"],
        ["renko", "smile", "安い望遠鏡はね、ピントを合わせてるうちに星が視野から逃げていくのよ"],
        ["maribel", "surprise", "星って逃げるの？"],
        ["renko", "laugh", "地球が回ってるからね。逃げてるのは私たちのほう"],
        ["maribel", "jitome", "……なんだか、そっちのほうがかわいそうね"]
      ]
    },
    {
      "id": "c18",
      "title": "13番目の星座",
      "lines": [
        ["maribel", "laugh", "今日の星占い、私の星座が1位だったわ"],
        ["renko", "jitome", "占いの星座、実際の空とずれてるわよ"],
        ["maribel", "surprise", "そうなの？"],
        ["renko", "smile", "地球の軸が少しずつ向きを変えるから、2000年前の空のまま占ってるの。それに、太陽はへびつかい座も通ってる"],
        ["maribel", "eyes_closed", "へびつかい座の人は、どうすればいいの"],
        ["renko", "smile", "占いには入れてもらえないわね"],
        ["maribel", "jitome", "かわいそう"],
        ["renko", "laugh", "当たらない占いに入れてもらえないなら、むしろ幸運よ"],
        ["maribel", "smile", "……1位、なかったことにしようかしら"],
        ["renko", "smile", "1位はもらっておきなさいよ。タダなんだから"]
      ]
    },
    {
      "id": "c19",
      "title": "空の境界線",
      "lines": [
        ["maribel", "smile", "星座の線って、誰が決めたの？"],
        ["renko", "smile", "形は昔の人。今は国際天文学連合が境界線を決めてる"],
        ["maribel", "surprise", "境界線？ 星座にも境界があるの？"],
        ["renko", "smile", "空を88の区画に分けてるの。土地みたいにね"],
        ["maribel", "eyes_closed", "……空にまで線を引くのね、人間って"],
        ["renko", "jitome", "メリーが言うと、なんだか物騒ね"],
        ["maribel", "smile", "私に見える境界とは、ちょっと違う気がするけど"],
        ["renko", "smile", "どう違うの？"],
        ["maribel", "eyes_closed", "向こうの線は、もっと曲がってる"],
        ["renko", "jitome", "説明になってないわよ"]
      ]
    },
    {
      "id": "c20",
      "title": "誕生日の光",
      "lines": [
        ["maribel", "smile", "誕生日の星って知ってる？ 自分の歳と同じ光年だけ離れた星"],
        ["renko", "smile", "生まれた年に出た光が、ちょうど今届く星ね"],
        ["maribel", "eyes_closed", "私が生まれたときの光が、今ここに来てるのね"],
        ["renko", "smile", "正確には、その星を出た光ね。メリーの光じゃない"],
        ["maribel", "jitome", "わかってるわよ"],
        ["renko", "smile", "来年は、もう一つ遠い星になるわね"],
        ["maribel", "smile", "蓮子の星はどれ？"],
        ["renko", "eyes_closed", "……教えない"],
        ["maribel", "surprise", "なんで？"],
        ["renko", "jitome", "歳がばれるじゃない"],
        ["maribel", "laugh", "同じ学年でしょ"]
      ]
    },
    {
      "id": "c21",
      "title": "北極星の引っ越し",
      "lines": [
        ["renko", "smile", "北極星って、ずっと北極星なわけじゃないのよ"],
        ["maribel", "surprise", "そうなの？"],
        ["renko", "smile", "地球の軸がコマみたいに首を振ってるから、北の目印は少しずつ入れ替わるの。1万2千年くらい経つと、ベガがだいたい北極星"],
        ["maribel", "smile", "織姫が北極星になるのね"],
        ["renko", "laugh", "彦星は置いてけぼりね"],
        ["maribel", "jitome", "1万2千年後も、蓮子はきっと待ち合わせに遅れるわ"],
        ["renko", "jitome", "その頃には時計の基準も変わってるわよ"],
        ["maribel", "smile", "じゃあ遅刻も、なかったことになる？"],
        ["renko", "smile", "……なるかもね"],
        ["maribel", "jitome", "ならないわよ"]
      ]
    },
    {
      "id": "c22",
      "title": "月の模様",
      "lines": [
        ["maribel", "smile", "月の模様って、日本だと兎よね"],
        ["renko", "smile", "国によって違うのよ。蟹とか、本を読む女の人とか"],
        ["maribel", "eyes_closed", "私には、兎が餅をついてるように見えるけど"],
        ["renko", "smile", "日本人の目ね"],
        ["maribel", "smile", "……ううん。本当に、ついてるの"],
        ["renko", "jitome", "その話は、外ではしないこと"],
        ["maribel", "smile", "蓮子にしかしないわよ"],
        ["renko", "eyes_closed", "何をついてるかは、知りたくないわね"],
        ["maribel", "laugh", "餅よ。たぶん"]
      ]
    },
    {
      "id": "c23",
      "title": "降水確率30%",
      "lines": [
        ["maribel", "smile", "降水確率30%って、どういう意味なの？"],
        ["renko", "smile", "同じような予報が出た日が100日あったら、そのうち30日くらいは1mm以上降る、ってこと"],
        ["maribel", "jitome", "じゃあ、今日がその30日に入るかどうかは？"],
        ["renko", "eyes_closed", "……神のみぞ知る"],
        ["maribel", "jitome", "科学はどうしたのよ"],
        ["renko", "smile", "科学がいくら進んでも、最後は神頼みなの。人間ってそういうものよ"],
        ["maribel", "smile", "蓮子の目なら、わかるんじゃない？"],
        ["renko", "jitome", "雲の上の星は見えないもの。曇ってたら、私もただの人"],
        ["maribel", "eyes_closed", "じゃあ、私が見てあげる"],
        ["renko", "surprise", "雲の向こうが見えるの？"],
        ["maribel", "smile", "見えたら言うわ"],
        ["renko", "jitome", "……見えたことないんでしょ"]
      ]
    },
    {
      "id": "c24",
      "title": "冬至の夜",
      "lines": [
        ["renko", "laugh", "冬至のころは、一年で一番夜が長いのよ"],
        ["maribel", "smile", "星を見られる時間も一番長いのね"],
        ["renko", "smile", "そう。観測にはうってつけ"],
        ["maribel", "eyes_closed", "寝られる時間も一番長いけど"],
        ["renko", "jitome", "観測の話をしてるの"],
        ["maribel", "smile", "柚子湯に入って、早く寝るのが冬至の過ごし方よ"],
        ["renko", "smile", "柚子湯で温まってから観測に行くのが、うちの部の冬至"],
        ["maribel", "jitome", "湯冷めするわよ"],
        ["renko", "smile", "カイロは二つあるから"],
        ["maribel", "eyes_closed", "また、レンタル料取るんでしょ"]
      ]
    },
    {
      "id": "c25",
      "title": "スーパームーン",
      "lines": [
        ["maribel", "smile", "この前、スーパームーンだってニュースでやってたわ"],
        ["renko", "jitome", "いつもより、せいぜい1割ちょっと大きく見えるだけよ。並べて比べないと、まずわからない"],
        ["maribel", "smile", "でも、みんな見上げてたわよ"],
        ["renko", "smile", "名前がつくと、急に見るのよね。月は毎晩出てるのに"],
        ["maribel", "eyes_closed", "名前って大事ね"],
        ["renko", "smile", "「普通の満月」じゃ、ニュースにならないもの"],
        ["maribel", "smile", "じゃあ、次の普通の満月は、二人で見ましょうか"],
        ["renko", "surprise", "普通の満月を？"],
        ["maribel", "smile", "誰も見てない月のほうが、よく見えそうだから"],
        ["renko", "jitome", "……それはそうかもしれない"]
      ]
    },
    {
      "id": "c26",
      "title": "海外の蓮子",
      "lines": [
        ["maribel", "smile", "蓮子の目って、海外でも使えるの？"],
        ["renko", "jitome", "使えないわよ。私の目が読めるのは日本標準時だけ"],
        ["maribel", "surprise", "不便ね"],
        ["maribel", "smile", "時計を見ればいいじゃない"],
        ["renko", "smile", "腕時計は持ってないの。目があるから"],
        ["maribel", "jitome", "海外では？"],
        ["renko", "eyes_closed", "……現地の人に聞く"],
        ["maribel", "jitome", "目、関係ないじゃない"],
        ["renko", "laugh", "聞くときに使うのよ。相手の顔を見るのに"],
        ["maribel", "jitome", "それは普通の目の使い方"]
      ]
    },
    {
      "id": "c27",
      "title": "惑星直列",
      "lines": [
        ["maribel", "surprise", "惑星が一列に並ぶと、地球に何か起きるって本当？"],
        ["renko", "smile", "起きないわよ。重力で言えば、月一つのほうがよっぽど強い"],
        ["maribel", "smile", "じゃあ、なんで毎回騒ぐの？"],
        ["renko", "eyes_closed", "並んでるっていうのが、なんとなく不吉なんでしょうね"],
        ["maribel", "smile", "行列とか？"],
        ["renko", "jitome", "行列は不吉じゃないわよ"],
        ["maribel", "jitome", "学食の行列は不吉よ"],
        ["renko", "laugh", "それは確かに"],
        ["maribel", "smile", "で、惑星はいつ並ぶの？"],
        ["renko", "smile", "「並ぶ」の基準によるわね。ゆるく数えれば、わりとしょっちゅう"],
        ["maribel", "eyes_closed", "ゆるい世界の終わりね"]
      ]
    },
    {
      "id": "c28",
      "title": "夢の天体観測",
      "lines": [
        ["maribel", "eyes_closed", "昨日、夢の中で星を見たの"],
        ["renko", "smile", "どんな星？"],
        ["maribel", "eyes_closed", "地上から見るのと、並びが全然違ってた。たぶん、どこか遠くから見た空"],
        ["renko", "surprise", "星座の形が崩れるくらい遠く？ それ、何光年も離れてるわよ"],
        ["maribel", "smile", "夢だもの。距離は関係ないわ"],
        ["renko", "smile", "……時刻は読めそう？"],
        ["maribel", "jitome", "なんで真っ先にそれなの"],
        ["renko", "laugh", "私の目が向こうの空でも使えるか、試したいじゃない"],
        ["maribel", "smile", "じゃあ今夜、一緒に見に行く？"],
        ["renko", "smile", "行く。遅刻しないように、先に寝ておくわ"],
        ["maribel", "jitome", "夢に遅刻する人、初めて見るかも"]
      ]
    },
    {
      "id": "c29",
      "title": "土星の環が消える年",
      "lines": [
        ["renko", "smile", "土星の環って、十何年かに一度、見えなくなるのよ"],
        ["maribel", "surprise", "無くなるの？"],
        ["renko", "smile", "ちょうど真横から見る角度になるの。薄すぎて、消えたみたいに見える"],
        ["maribel", "eyes_closed", "本当はあるのに、見えない"],
        ["renko", "smile", "そう。あんなに大きいのに、厚みは場所によっては数十メートルくらいしかないらしいわ"],
        ["maribel", "surprise", "数十メートル？"],
        ["renko", "laugh", "縮尺で言えば、紙より薄い円盤ね"],
        ["maribel", "smile", "見えないのに、あるのね"],
        ["renko", "jitome", "今日はそればっかりね"],
        ["maribel", "smile", "部活のテーマだもの"]
      ]
    },
    {
      "id": "c30",
      "title": "木星の天気",
      "lines": [
        ["maribel", "smile", "木星にも天気予報ってあるのかしら"],
        ["renko", "smile", "ずっと嵐よ。大赤斑なんて、地球がすっぽり入る大きさの嵐が、記録に残ってるだけで150年以上続いてる"],
        ["maribel", "surprise", "150年も？"],
        ["maribel", "eyes_closed", "木星の降水確率は？"],
        ["renko", "laugh", "たぶん、ずっと100%"],
        ["maribel", "jitome", "外れない予報ね"],
        ["renko", "smile", "当たるのがわかってる予報ほど、つまらないものはないわね"],
        ["maribel", "smile", "地球の予報が外れるのは、優しさなのかも"],
        ["renko", "jitome", "単に難しいだけよ"]
      ]
    },
    {
      "id": "c31",
      "title": "光害",
      "lines": [
        ["renko", "jitome", "京都の夜空、明るすぎるのよ。街灯が上まで照らしてる"],
        ["maribel", "smile", "下だけ照らせばいいのにね"],
        ["renko", "smile", "そう。光害っていうのよ。光の公害"],
        ["maribel", "eyes_closed", "光が害になるなんて、変な言葉"],
        ["renko", "smile", "明るすぎる夜は、星にとっては曇りと同じ"],
        ["maribel", "smile", "蓮子の目も困る？"],
        ["renko", "jitome", "困るわよ。明るい星しか読めないから、時刻の精度が落ちる"],
        ["maribel", "surprise", "精度、落ちるの？"],
        ["renko", "eyes_closed", "秒が、たまに怪しい"],
        ["maribel", "jitome", "十分すごいわよ、それ"]
      ]
    },
    {
      "id": "c32",
      "title": "双眼鏡で十分",
      "lines": [
        ["maribel", "smile", "星を見るなら、やっぱり望遠鏡を買ったほうがいい？"],
        ["renko", "smile", "最初は双眼鏡がいいわよ。広く見えるし、すぐ使える"],
        ["maribel", "surprise", "意外。蓮子は望遠鏡派だと思ってた"],
        ["renko", "jitome", "望遠鏡は、組み立てて、向きを合わせて、ピントを合わせて……ってしてる間に寒くなるのよ"],
        ["maribel", "laugh", "経験談ね"],
        ["renko", "smile", "双眼鏡なら、月のクレーターも、すばるも、十分見えるわ"],
        ["maribel", "smile", "じゃあ、蓮子の望遠鏡は？"],
        ["renko", "eyes_closed", "……部室のオブジェ"],
        ["maribel", "jitome", "活動報告に書けないわね"]
      ]
    },
    {
      "id": "c33",
      "title": "火星へは行かない",
      "lines": [
        ["maribel", "smile", "有人火星探査、また延期ですって"],
        ["renko", "smile", "毎年言ってるわね"],
        ["maribel", "eyes_closed", "いつになったら行けるのかしら"],
        ["renko", "jitome", "行って何するの、って話になってるんじゃない"],
        ["maribel", "smile", "夢がないわね"],
        ["renko", "smile", "夢だけじゃ、ロケットは飛ばないのよ。燃料代がかかるの"],
        ["maribel", "jitome", "月面ツアーと同じ話？"],
        ["renko", "laugh", "宇宙の話は、最後はだいたいお金の話"],
        ["maribel", "eyes_closed", "地上と変わらないわね"],
        ["renko", "smile", "地上の人間が行くんだもの"]
      ]
    },
    {
      "id": "c34",
      "title": "隕石の値段",
      "lines": [
        ["maribel", "smile", "隕石って、売ってるのね。1グラムいくら、って"],
        ["renko", "smile", "星のかけらを、量り売り"],
        ["maribel", "surprise", "本物？"],
        ["renko", "jitome", "本物も偽物もあるわね。見分けるのは難しいわよ"],
        ["maribel", "eyes_closed", "宇宙から来たものを、グラムで買うのね"],
        ["renko", "smile", "流れ星が燃え残って地上に落ちたら、そうなるのよ"],
        ["maribel", "smile", "願いごと、まだ効くかしら"],
        ["renko", "laugh", "燃え尽きなかったぶん、効きそうね"],
        ["maribel", "smile", "じゃあ、1グラム買ってみる"],
        ["renko", "jitome", "学食何回分か、計算してからにしなさい"]
      ]
    },
    {
      "id": "c35",
      "title": "スマホの星空",
      "lines": [
        ["maribel", "laugh", "見て。スマホで撮ったら、目で見るより星がいっぱい写ったわ"],
        ["renko", "smile", "長いあいだ光を溜めてるからね。目より欲張りなのよ"],
        ["maribel", "smile", "じゃあ、写真のほうが本当の空？"],
        ["renko", "eyes_closed", "写真のほうが、たくさん写ってる空"],
        ["maribel", "jitome", "言い直しただけじゃない"],
        ["renko", "smile", "目で見えないものを見せてくれるのは便利よ。でも、それで見た気になるのはつまらない"],
        ["maribel", "eyes_closed", "見えないものが見えるの、つまらない？"],
        ["renko", "jitome", "……メリーに言うと、話がややこしくなるわね"],
        ["maribel", "smile", "写真も撮るし、目でも見るわ。両方"],
        ["renko", "smile", "それが正解ね"]
      ]
    },
    {
      "id": "c36",
      "title": "宇宙人の待ち合わせ",
      "lines": [
        ["maribel", "smile", "宇宙人って、いると思う？"],
        ["renko", "smile", "いてもおかしくないわね。星の数を考えれば"],
        ["maribel", "surprise", "じゃあ、なんで会えないの？"],
        ["renko", "smile", "宇宙が広すぎるのよ。待ち合わせ場所を決めても、着くまでに何万年"],
        ["maribel", "laugh", "宇宙人も遅刻してるのね"],
        ["renko", "jitome", "遅刻って言わないの。距離の問題"],
        ["maribel", "smile", "蓮子と一緒ね"],
        ["renko", "jitome", "私も距離の問題よ"],
        ["maribel", "smile", "下宿、大学から歩いて10分でしょ"],
        ["renko", "eyes_closed", "……10分は、遠いわよ"]
      ]
    },
    {
      "id": "c37",
      "title": "ブラックホールと傘",
      "lines": [
        ["maribel", "jitome", "部室に置いてた傘が、なくなったの"],
        ["renko", "smile", "ブラックホールに吸い込まれたのね"],
        ["maribel", "jitome", "部室にあるの？ ブラックホール"],
        ["renko", "smile", "物が消えて、二度と出てこない場所。定義は満たしてるわ"],
        ["maribel", "smile", "蓮子の机の引き出しのこと？"],
        ["renko", "panic", "……見たの？"],
        ["maribel", "eyes_closed", "境界がぐにゃっとしてたから、覗かなかったけど"],
        ["renko", "jitome", "覗かなくて正解よ"],
        ["maribel", "smile", "傘、あそこにあるんじゃない？"],
        ["renko", "eyes_closed", "……事象の地平線の向こうよ。諦めて"]
      ]
    },
    {
      "id": "c38",
      "title": "宇宙の果て",
      "lines": [
        ["maribel", "smile", "宇宙の果てって、どうなってるの？"],
        ["renko", "smile", "見える範囲の果てならあるわよ。光が届くのに時間がかかるから、それより先は見えない"],
        ["maribel", "eyes_closed", "境界があるのね"],
        ["renko", "jitome", "その言い方をされると、急に心配になるわ"],
        ["maribel", "smile", "その先は？"],
        ["renko", "smile", "観測できないから、物理の範囲外。哲学か、メリーの範囲"],
        ["maribel", "laugh", "私の範囲なの？"],
        ["renko", "smile", "見えるんでしょ。境界"],
        ["maribel", "eyes_closed", "……さすがに、そこまでは遠いわ"],
        ["renko", "smile", "よかった。部室から行ける距離じゃなくて"]
      ]
    },
    {
      "id": "c39",
      "title": "ビッグバンの前",
      "lines": [
        ["maribel", "smile", "ビッグバンの前って、何があったの？"],
        ["renko", "smile", "時間もビッグバンで始まったって考えるなら、「前」がないの"],
        ["maribel", "surprise", "前がない？"],
        ["renko", "smile", "北極より北はどこ、って聞くようなものよ"],
        ["maribel", "eyes_closed", "……なんとなくわかったような、わからないような"],
        ["renko", "laugh", "私もよ"],
        ["maribel", "jitome", "物理学科でしょ"],
        ["renko", "smile", "物理学科だから、わからないって言えるのよ"],
        ["maribel", "smile", "便利な学科ね"]
      ]
    },
    {
      "id": "c40",
      "title": "閏秒",
      "lines": [
        ["renko", "smile", "時計って、たまに1秒足されるのよ。閏秒っていうの"],
        ["maribel", "surprise", "なんで？"],
        ["renko", "smile", "地球の自転が、ちょっとずつ遅れるから。時計のほうを合わせるの"],
        ["maribel", "smile", "地球も遅刻するのね"],
        ["renko", "jitome", "遅刻じゃないの。ブレーキがかかってるの。月のせいで"],
        ["maribel", "eyes_closed", "月のせいにするのね"],
        ["renko", "smile", "本当に月のせいなのよ。潮の満ち引きで"],
        ["maribel", "smile", "じゃあ、蓮子の遅刻も月のせい？"],
        ["renko", "eyes_closed", "……それは、ちょっと考えさせて"]
      ]
    },
    {
      "id": "c41",
      "title": "星の色",
      "lines": [
        ["maribel", "smile", "星って、よく見ると色が違うのね"],
        ["renko", "smile", "表面の温度よ。赤いのは低くて、青白いのは高い"],
        ["maribel", "surprise", "赤いほうが熱そうなのに"],
        ["renko", "smile", "ガスの火と同じ。青い炎のほうが熱いでしょ"],
        ["maribel", "eyes_closed", "見た目で判断しちゃだめなのね"],
        ["renko", "smile", "ベテルギウスは赤くて、リゲルは青白い。同じオリオン座なのに"],
        ["maribel", "smile", "同じ部活でも、性格が違うみたいに？"],
        ["renko", "jitome", "どっちが赤いのよ"],
        ["maribel", "smile", "さあ"],
        ["renko", "jitome", "絶対、私が赤いほうでしょ"]
      ]
    },
    {
      "id": "c42",
      "title": "一番星",
      "lines": [
        ["maribel", "smile", "一番星みーつけた、ってあるでしょ"],
        ["renko", "smile", "あれ、だいたい星じゃないのよ。金星とか木星とか、惑星のことが多い"],
        ["maribel", "jitome", "夢がないわね"],
        ["renko", "smile", "惑星は明るいから、夕方の空でも先に見えるの"],
        ["maribel", "eyes_closed", "じゃあ、子供たちは惑星を見つけて喜んでるのね"],
        ["renko", "smile", "いいじゃない。正確には「一番惑星みーつけた」"],
        ["maribel", "jitome", "言いにくい"],
        ["renko", "laugh", "歌にならないわね"],
        ["maribel", "smile", "歌えるように直すのが、理系の仕事じゃないの？"],
        ["renko", "jitome", "それは文系の仕事よ"]
      ]
    },
    {
      "id": "c43",
      "title": "流れ星の正体",
      "lines": [
        ["maribel", "smile", "流れ星って、何が光ってるの？"],
        ["renko", "smile", "宇宙の塵。ほとんどは砂粒くらいの大きさよ"],
        ["maribel", "surprise", "砂粒？"],
        ["renko", "smile", "それが秒速何十キロで大気にぶつかって、燃えて光るの"],
        ["maribel", "eyes_closed", "私たち、砂粒に願いごとをしてたのね"],
        ["renko", "laugh", "そういうこと"],
        ["maribel", "jitome", "知らないほうがよかったかも"],
        ["renko", "smile", "でも、砂粒一つであれだけ光るって、けっこうすごいことよ"],
        ["maribel", "smile", "……じゃあ、許してあげる"],
        ["renko", "smile", "流れ星も安心したでしょうね"]
      ]
    },
    {
      "id": "c44",
      "title": "夜はなぜ暗い",
      "lines": [
        ["renko", "smile", "メリー、夜はなんで暗いと思う？"],
        ["maribel", "smile", "太陽が沈むから"],
        ["renko", "smile", "でも、星は数えきれないほどあるのよ。どの方向にも星があるなら、夜空は全部光ってるはずじゃない？"],
        ["maribel", "surprise", "……たしかに"],
        ["renko", "smile", "昔の天文学者も悩んだの。答えは、宇宙に始まりがあって、遠くの光がまだ届いてないから"],
        ["maribel", "eyes_closed", "届いてない光が、まだ旅の途中なのね"],
        ["renko", "smile", "そう。夜が暗いのは、宇宙が若い証拠"],
        ["maribel", "smile", "じゃあ、夜更かしは若さの証拠ね"],
        ["renko", "jitome", "全然つながってないわよ"]
      ]
    },
    {
      "id": "c45",
      "title": "星座早見盤",
      "lines": [
        ["maribel", "smile", "はい、これ。蓮子にプレゼント"],
        ["renko", "surprise", "星座早見盤？ 私には要らないわよ"],
        ["maribel", "smile", "知ってる。私用よ。蓮子に回し方を教えてもらおうと思って"],
        ["renko", "jitome", "プレゼントって言わなかった？"],
        ["maribel", "laugh", "教える楽しみをプレゼント"],
        ["renko", "eyes_closed", "……日付と時刻の目盛りを合わせて、こう"],
        ["maribel", "smile", "速い"],
        ["renko", "smile", "じゃあ、今何時かわかる？"],
        ["maribel", "smile", "21時……くらい？"],
        ["renko", "smile", "21時13分。早見盤も、悪くないでしょ"]
      ]
    },
    {
      "id": "c46",
      "title": "お月見団子",
      "lines": [
        ["maribel", "laugh", "お月見の団子、買ってきたわ"],
        ["renko", "smile", "十五夜でもないのに？"],
        ["maribel", "smile", "練習よ"],
        ["renko", "jitome", "団子を食べる練習？"],
        ["maribel", "eyes_closed", "月を見ながら食べる練習"],
        ["renko", "smile", "月、出てないけど"],
        ["maribel", "smile", "だから練習なの"],
        ["renko", "laugh", "……一個ちょうだい"],
        ["maribel", "smile", "練習に参加するのね"],
        ["renko", "smile", "本番は、月で食べたいわね"],
        ["maribel", "jitome", "ツアー代、まだ貯まってないでしょ"]
      ]
    },
    {
      "id": "c47",
      "title": "月の土地",
      "lines": [
        ["maribel", "smile", "月の土地を売ってる会社があるんだって"],
        ["renko", "jitome", "誰のものでもないものを、売ってるのね"],
        ["maribel", "smile", "1エーカーいくら、って"],
        ["renko", "smile", "買っても行けないのよ。ツアー代は別"],
        ["maribel", "laugh", "土地だけあっても困るわね"],
        ["renko", "eyes_closed", "それに、勝手に売ったら怒る人がいるかもしれないわよ"],
        ["maribel", "surprise", "誰？"],
        ["renko", "smile", "月に住んでる人"],
        ["maribel", "jitome", "……蓮子も、そっち側の話をするようになったのね"],
        ["renko", "smile", "メリーの影響よ"]
      ]
    },
    {
      "id": "c48",
      "title": "宇宙食",
      "lines": [
        ["maribel", "laugh", "宇宙食のアイス、買ってみたわ。フリーズドライの"],
        ["renko", "smile", "溶けないアイスね"],
        ["maribel", "smile", "……サクサクしてる"],
        ["renko", "smile", "水分を抜いてあるから。宇宙で溶けて飛び散ったら大変でしょ"],
        ["maribel", "eyes_closed", "冷たくないアイスって、アイスなのかしら"],
        ["renko", "smile", "細かく分けていけば、同じものよ"],
        ["maribel", "jitome", "合成プリンのときも、同じこと言ってたわ"],
        ["renko", "laugh", "便利な言葉でしょ"],
        ["maribel", "smile", "地上で食べると、ただの甘いお菓子ね"],
        ["renko", "smile", "宇宙で食べたら、きっと特別な味がするのよ"]
      ]
    },
    {
      "id": "c49",
      "title": "天文台の見学",
      "lines": [
        ["maribel", "smile", "天文台の一般公開、行ってみる？"],
        ["renko", "smile", "いいわね。大きい望遠鏡で土星を見せてくれるのよ"],
        ["maribel", "smile", "蓮子が解説を聞く側に回るの、珍しいわね"],
        ["renko", "jitome", "聞く側よ。たぶん"],
        ["maribel", "eyes_closed", "職員さんを質問攻めにして、列を止めないでね"],
        ["renko", "panic", "……一回だけよ"],
        ["maribel", "jitome", "一回で済んだことある？"],
        ["renko", "smile", "前回は三回で済んだわ"],
        ["maribel", "laugh", "職員さん、覚えてるかも"],
        ["renko", "eyes_closed", "覚えてたら、いい質問だったってことよ"]
      ]
    },
    {
      "id": "c50",
      "title": "屋上の鍵",
      "lines": [
        ["renko", "smile", "理学部の屋上、星を見るにはいい場所なんだけど"],
        ["maribel", "smile", "けど？"],
        ["renko", "jitome", "鍵がかかってるのよ"],
        ["maribel", "eyes_closed", "扉の向こう、ちょっと境界が緩んでる気がするわ"],
        ["renko", "surprise", "本当？"],
        ["maribel", "smile", "冗談よ"],
        ["renko", "jitome", "メリーの冗談、冗談に聞こえないのよ"],
        ["maribel", "smile", "正面から、使用許可をもらえばいいじゃない"],
        ["renko", "smile", "目的の欄、何て書くの？"],
        ["maribel", "laugh", "「天体観測」。今度は、曇ってないときにね"]
      ]
    },
    {
      "id": "c51",
      "title": "寝転んで見る",
      "lines": [
        ["maribel", "jitome", "首が痛い"],
        ["renko", "smile", "上を見続けてるからよ。寝転んで見るのが一番なの"],
        ["maribel", "smile", "地面、冷たいわよ"],
        ["renko", "smile", "レジャーシート持ってきたわ。銀色の、断熱のやつ"],
        ["maribel", "surprise", "用意がいいのね"],
        ["renko", "smile", "首を痛めて星を見るのをやめる人、けっこういるのよ"],
        ["maribel", "eyes_closed", "そんな理由で……"],
        ["renko", "laugh", "やめる理由なんて、だいたいそんなものよ"],
        ["maribel", "smile", "……寝転ぶと、空が全部見えるわね"],
        ["renko", "smile", "でしょ。これが本物のプラネタリウム"]
      ]
    },
    {
      "id": "c52",
      "title": "方角",
      "lines": [
        ["maribel", "smile", "北って、どっち？"],
        ["renko", "smile", "北極星はあっち。……って、メリー、ずっと逆向きに歩いてたわよ"],
        ["maribel", "jitome", "地図アプリが、こっちだって"],
        ["renko", "smile", "スマホの方位、ずれてるのよ。近くに鉄があると狂うの"],
        ["maribel", "eyes_closed", "蓮子は、迷子にならないの？"],
        ["renko", "smile", "月を見れば、今いる場所がわかるもの"],
        ["maribel", "smile", "便利ね"],
        ["renko", "smile", "曇ってたら、メリーと同じだけど"],
        ["maribel", "laugh", "じゃあ、曇りの日は二人で迷子ね"],
        ["renko", "jitome", "そのときは地図アプリに頼るわ"]
      ]
    },
    {
      "id": "c53",
      "title": "雪の夜",
      "lines": [
        ["maribel", "smile", "雪の日って、観測はお休みよね"],
        ["renko", "smile", "空はね。でも雪の夜は、地面のほうが明るいのよ"],
        ["maribel", "eyes_closed", "それに、静か"],
        ["renko", "smile", "雪が音を吸うの。表面に細かい隙間がたくさんあるから"],
        ["maribel", "smile", "蓮子は、何でも理由を言わないと気が済まないのね"],
        ["renko", "jitome", "理由がわかると、もっと面白くなるでしょ"],
        ["maribel", "eyes_closed", "理由がわからないほうが、面白いこともあるわ"],
        ["renko", "smile", "たとえば？"],
        ["maribel", "smile", "雪の夜は、なんだか結界が薄い気がすること"],
        ["renko", "jitome", "……それは理由、聞かないでおくわ"]
      ]
    },
    {
      "id": "c54",
      "title": "天気図",
      "lines": [
        ["renko", "smile", "明日の天気図、見た？ 西高東低"],
        ["maribel", "smile", "どういう意味？"],
        ["renko", "smile", "冬型の気圧配置。日本海側は雪で、太平洋側は晴れ"],
        ["maribel", "surprise", "京都は？"],
        ["renko", "eyes_closed", "……微妙なところなのよ。京都は、北のほうだけ日本海側の天気だから"],
        ["maribel", "smile", "京都の中にも境界があるのね"],
        ["renko", "smile", "天気の境界。府の北と南で、全然違うの"],
        ["maribel", "eyes_closed", "見えるかも、その境界"],
        ["renko", "jitome", "天気の境界まで見えたら、気象庁がメリーを雇うわね"],
        ["maribel", "smile", "時給、いくらかしら"],
        ["renko", "laugh", "ツアー代の足しにはなりそうね"]
      ]
    },
    {
      "id": "c55",
      "title": "地球照",
      "lines": [
        ["maribel", "smile", "三日月の、欠けてる部分もうっすら見えるわね"],
        ["renko", "smile", "地球照っていうの。地球が反射した太陽の光が、月の暗いところを照らしてるのよ"],
        ["maribel", "surprise", "地球が、月を照らしてるの？"],
        ["renko", "smile", "月から見たら、地球は満月よりずっと明るく光ってるはずよ"],
        ["maribel", "eyes_closed", "月の人たちは、地球を見てお月見してるのかしら"],
        ["renko", "smile", "「地球見」ね"],
        ["maribel", "smile", "お団子、あるのかしら"],
        ["renko", "jitome", "兎が餅をついてるんでしょ"],
        ["maribel", "laugh", "そうだったわね"]
      ]
    },
    {
      "id": "c56",
      "title": "金星の一日",
      "lines": [
        ["renko", "smile", "金星って、一日が一年より長いのよ"],
        ["maribel", "surprise", "どういうこと？"],
        ["renko", "smile", "自転がものすごく遅いの。一回転するあいだに、太陽の周りを一周しちゃう"],
        ["maribel", "smile", "一日が一年より長い……夏休みみたいね"],
        ["renko", "jitome", "夏休みは一年より短いわよ"],
        ["maribel", "eyes_closed", "気持ちの話よ"],
        ["renko", "smile", "しかも自転が逆回り。太陽が西から昇るの"],
        ["maribel", "smile", "西から昇る国、行ってみたいわね"],
        ["renko", "smile", "地表は450℃以上あるわよ"],
        ["maribel", "jitome", "……やめとく"]
      ]
    },
    {
      "id": "c57",
      "title": "夏の流星群と蚊",
      "lines": [
        ["maribel", "smile", "ペルセウス座流星群って、夏休みの真ん中よね"],
        ["renko", "smile", "寝転んで見るには、いい季節ね"],
        ["maribel", "jitome", "蚊がいるけど"],
        ["renko", "eyes_closed", "……それが問題なのよ"],
        ["maribel", "smile", "流れ星を一つ見るあいだに、三か所刺されるわ"],
        ["renko", "smile", "虫よけは持っていくわ。天体観測の必須装備"],
        ["maribel", "laugh", "望遠鏡より大事？"],
        ["renko", "smile", "望遠鏡は部室のオブジェだから"],
        ["maribel", "jitome", "そうだったわね"]
      ]
    },
    {
      "id": "c58",
      "title": "織姫と彦星の距離",
      "lines": [
        ["maribel", "eyes_closed", "織姫と彦星って、年に一度しか会えないのよね"],
        ["renko", "smile", "ベガとアルタイルの間、15光年くらいあるのよ"],
        ["maribel", "surprise", "そんなに？"],
        ["renko", "smile", "光の速さで走っても、片道15年。年に一度会うのは無理ね"],
        ["maribel", "jitome", "なんでそういうこと言うの"],
        ["renko", "smile", "電話もだめ。「もしもし」が届くまで15年"],
        ["maribel", "smile", "返事が来るまで30年……"],
        ["renko", "laugh", "遅刻どころの話じゃないわね"],
        ["maribel", "jitome", "蓮子にだけは言われたくないと思うわ、彦星も"]
      ]
    },
    {
      "id": "c59",
      "title": "短冊",
      "lines": [
        ["maribel", "smile", "去年の七夕の短冊、蓮子は何て書いたんだっけ？"],
        ["renko", "smile", "「晴れますように」"],
        ["maribel", "surprise", "意外と普通ね"],
        ["renko", "jitome", "七夕は梅雨のど真ん中なのよ。毎年だいたい曇り"],
        ["maribel", "smile", "じゃあ、願いごととしては一番切実ね"],
        ["renko", "eyes_closed", "昔の暦なら8月だから、もっと晴れやすかったのにね"],
        ["maribel", "smile", "私は秘密"],
        ["renko", "jitome", "どうせ結界がどうこうでしょ"],
        ["maribel", "eyes_closed", "書いたことを言うと、叶わなくなるのよ"],
        ["renko", "smile", "それ、流れ星のルールじゃない？"],
        ["maribel", "laugh", "混ざってるかも"]
      ]
    },
    {
      "id": "c60",
      "title": "星を見る理由",
      "lines": [
        ["maribel", "smile", "蓮子は、なんで星を見るの？"],
        ["renko", "smile", "時刻がわかるから"],
        ["maribel", "jitome", "それは目の話でしょ"],
        ["renko", "eyes_closed", "……地上には、もうあんまり不思議が残ってないのよ。空には、まだある"],
        ["maribel", "smile", "私は、向こうからも見られてる気がするからかしら"],
        ["renko", "surprise", "星に？"],
        ["maribel", "eyes_closed", "星か、星の向こうの誰かに"],
        ["renko", "smile", "怖い話？"],
        ["maribel", "smile", "ちょっといい話よ"],
        ["renko", "laugh", "メリーの「いい話」は、だいたい怖いのよ"]
      ]
    }
  ]
};
