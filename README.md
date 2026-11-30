# 秘封倶楽部の星空ナビ

宇佐見蓮子とマエリベリー・ハーンが星空を案内する、東方Project二次創作のWebサイトです。

- **蓮子の星空予報**: 「明日の星空は……」— 雲量から星空指数（0〜100）を出して、時間別・1週間・全国で表示
- **メリーの星空案内**: 「蓮子、明日はこんな星が見れるはずよ！」— 月齢、惑星、見ごろの星座、流星群、時刻を動かせる星図

ビルド不要の静的サイト（HTML / CSS / JavaScript だけ）です。

公開ページ: https://nishikawa251.github.io/hifuu-starnavi/

## 動かし方

`index.html` をブラウザで開くだけで動きます。
位置情報（「現在地」ボタン）を使う場合は、ローカルサーバー経由で開いてください。

```powershell
cd hifuu-starnavi
python -m http.server 8000
```

→ http://localhost:8000 を開く

GitHub Pages で公開しています（main ブランチのルートをそのまま配信）。

## 立ち絵

4riON 様の「霊長新益京」立ち絵素材を使っています。

- 宇佐見蓮子: https://seiga.nicovideo.jp/seiga/im11866135 （tachie.net: https://tachie.net/w/rJSGcln5nN ）
- マエリベリー・ハーン: https://seiga.nicovideo.jp/seiga/im11881275 （tachie.net: https://tachie.net/w/PLQMMckVgd ）

素材に同梱の表情差分PNGを、胸から上（3:4）に切り抜いて 360×480px に縮小したものだけを `img/` に置いています。
利用規約で再配布が禁止されているので、元のPNGやPSDはこのフォルダ（公開するリポジトリ）に入れないでください。

| ファイル | 元の表情 | 使う場面 |
|---|---|---|
| `img/renko/eyes_closed.png` | 目閉じ | 「明日の星空は……」と考えているとき |
| `img/renko/laugh.png` | 笑顔 | 満天の星 |
| `img/renko/smile.png` | 微笑 | よく見える・半々 |
| `img/renko/jitome.png` | ジト目 | 曇り |
| `img/renko/cry.png` | 泣き | 雨 |
| `img/renko/panic.png` | あたふた | 天気データが取れないとき |
| `img/maribel/laugh.png` | 笑顔 | 星の案内 |
| `img/maribel/smile.png` | 微笑 | 通常 |
| `img/maribel/surprise.png` | 驚き | 流星群の極大の夜 |
| `img/maribel/eyes_closed.png` | 目閉じ | 曇りの夜のひとこと |

`img/face/` は「カフェテラスの雑談」（二人の掛け合い）で使う顔アイコンで（パソコンでは大きめに表示）、表情差分PNGの顔の部分を 160×160px に切り抜いたものです。

`img/splash/renko.png` と `img/splash/maribel.png` は、オープニング用に立ち絵（微笑）の形だけを一色で塗りつぶしたシルエットです。

表情の割り当ては `js/config.js` の `CHARACTER_IMAGES` で変えられます。
クレジットは `index.html` のフッター（`id="credit-art"`）にあり、作者の希望に合わせてニコニコ静画のページにリンクしています。

> このリポジトリの画像（`img/`）は、4riON 様の素材を切り抜き・加工したもの、またはそれを元にしたものです。このサイト以外での再利用・再配布はできません。

## 安全まわりの設定

- `index.html` の Content-Security-Policy で、読み込み先を「このサイト・Google Fonts・天体計算ライブラリ（jsDelivr）・Open-Meteo・気象庁」に限定
- 天体計算ライブラリは integrity（SRI）付きで読み込み、CDN 上で書き換えられていたら読み込まない。ライブラリの版を上げるときは integrity の値も更新すること
- 天気データは30分だけブラウザ（localStorage）に保存して再利用し、「全国」の12都市ぶんはタブを開いたときだけ取得（Open-Meteo の無料枠対策）
- 「現在地」の座標は小数2桁（約1km）に丸めてから天気サービスに送る。座標はブラウザに保存しない
- 外から取ってきた文字は表示前にエスケープし、数値は数値以外を捨てる
- 雑談エディタ（`tools/`）や素材の元データはリポジトリに入れない

## データの出どころ

| 内容 | 取得元 | メモ |
|---|---|---|
| 1時間ごとの雲量・降水・湿度・気温 | [Open-Meteo](https://open-meteo.com/)（気象庁の MSM / GSM モデル） | APIキー不要・CORS対応。非商用は無料、CC BY 4.0。時刻は UTC で受け取って、観察地のタイムゾーンに直している |
| 天気予報の文章・降水確率（日本語版のみ） | 気象庁 `https://www.jma.go.jp/bosai/forecast/data/forecast/{府県コード}.json` | 気象庁サイトが内部で使っているJSON。公式APIではないので、予告なく変わる可能性あり。表示時は「出典：気象庁ホームページ」 |
| 月・惑星・恒星の位置、日の出入り | [Astronomy Engine](https://github.com/cosinekitty/astronomy)（ブラウザ内で計算） | 外部APIなし |
| 星座線・流星群 | `js/skydata.js` に収録 | 流星群の極大日は年によって1日ほど前後します |

日本気象協会（tenki.jp）の「星空指数」は独自コンテンツなので使っていません。このサイトの星空指数は独自計算です。

- 下層雲・中層雲・上層雲を重ね合わせた「実効雲量」から指数を出す（薄い上層雲は少し軽く数える）
- 降水があれば指数を大きく下げる。湿度97%以上（霧・もや）でも少し下げる
- 夜の指数は、薄明が終わってから始まるまでの時間の平均

## 台詞のバージョン（見比べ用）

| URL | 台詞 |
|---|---|
| `https://nishikawa251.github.io/hifuu-starnavi/` | 原作寄り（今の版）。「カフェテラスの雑談」あり |
| `https://nishikawa251.github.io/hifuu-starnavi/?tone=classic` | 旧版（原作寄りに書き直す前）。雑談なし |

ページ上部の「台詞　原作寄り／旧版」ボタンでも切り替えられ、URL も切り替わります（日本語版のみ）。
旧版の台詞は `js/lang-ja.js` の `renkoScriptClassic` / `maryScriptClassic` にあります。書き直す前の状態は git タグ `tone-classic` でも残しています。

## カフェテラスの雑談

`js/chats.js`（`window.CLUB_CHATS_DATA`）に全60話が入っていて、1日に1話だけ表示されます。`startDate` の日が1話目で、日本時間の朝6時ごとに次の話へ進み、最後まで行ったら1話目に戻ります（並び順＝出る順）。

雑談は画面に入ったら始まり、台詞が1行ずつ下に足されていきます（タップで残りを一気に表示）。

### 雑談エディタ（ローカル専用）

`tools/chat-editor.html` で話の追加・編集・並べ替え・削除ができます。`tools/` は `.gitignore` に入れてあり、公開サイトには載りません。

1. ブラウザで開く（ダブルクリックでも、ローカルサーバーの `/tools/chat-editor.html` でもOK）
2. 編集する。内容はブラウザに自動で下書き保存され、右側でサイトと同じ見た目のプレビューと、これから出る話の予定が見られる
3. 「書き出す」で `chats.js` がダウンロードされる
4. GitHub の `js` フォルダに「Add file → Upload files」で `chats.js` をアップロードして Commit（同じ名前のファイルが置き換わる）。1〜2分で公開サイトに反映される

台詞に `{時}` `{分}` `{秒}` と書くと開いた瞬間の時刻に置き換わり、「夜と昼で会話を分ける」（`night` / `day`）にすると、日没後に開いた人とそれ以外で別の会話になります。

## 英語版（いったん非公開）

英語版はブランチ `english` に丸ごと置いてあり、いまは公開していません（main には入っていません）。
日本語版の更新がある程度たまったら、`english` に main の変更を取り込み、英語の台詞などを足してから main に入れて公開し直します。

取り込むときの手順（`english` で作業）:

```bash
git switch english
git merge main          # 英語版を外したコミットは「取り込み済み」にしてあるので、英語版のファイルは消えない
```

そのあと、日本語版で増えた台詞・文言・雑談を英語版にも足します。
※ 雑談のデータは 2026-11-30 に新しい形式（`window.CLUB_CHATS_DATA`、60話）に変わりました。英語版を戻すときは `chats-en.js` もこの形式にそろえる必要があります（`english` ブランチの `chats-en.js` は古い形式の14話のまま）。

| 日本語版 | 英語版（`english` ブランチ） |
|---|---|
| `js/lang-ja.js` | `js/lang-en.js` |
| `js/chats.js` | `js/chats-en.js`（同じ順番・同じ `startDate` にすると、同じ日に同じ話が出る） |
| `js/skydata.js` の名前 | `js/skydata-en.js` |
| `js/config.js` の `LOCATIONS` | `js/config.js` の `WORLD_LOCATIONS` |

`js/app.js` と `css/style.css` は両方で共通なので、画面の文言を足すときは `L.ui` 経由（ことばのファイル側）にしておくと、英語版に反映するのが楽です。

## イースターエッグ（ネタバレ）

<details>
<summary>開くとネタバレ</summary>

ページのいちばん下の地面（蓮台野）に墓石が3つあり、いちばん右の墓石はドラッグ（タップなら90度ずつ）で回せます。
一回転させると、丑三つ時（2:00〜2:30）なら冥界の入口が開いて、桜が舞い、二人が少し話します。
丑三つ時かどうかは「観察地の今の時刻」か「メリーの星図のスライダーの時刻」のどちらかで判定します。
丑三つ時以外に回すと、蓮子とメリーがヒントをくれます（3回目で「星図の時計を合わせてみたら？」）。
一度開くと、墓石の上に花びらが一枚残ります（ブラウザに記録）。

台詞は `js/lang-ja.js` の `grave`、動きは `js/app.js` の「蓮台野の墓石」のところです。
</details>

## ファイル構成

```
index.html         ページ本体
css/style.css      デザイン
js/config.js       立ち絵のファイル名・観察地（ここを書き換えればカスタマイズできる）
js/skydata.js      恒星・星座線・流星群のデータ
js/chats.js        カフェテラスの雑談（1日1話・全60話）
js/lang-ja.js      日本語版の文言と台詞（蓮子・メリーのセリフはここ）
js/app.js          データ取得、指数計算、天体計算、星図、演出（言語に関係ない部分）
img/               立ち絵を置く場所
tools/             雑談エディタ・OGP画像の元（ローカル専用・リポジトリには入れない）
```

## 注意

本サイトは東方Project（上海アリス幻樂団）の二次創作で、公式とは関係ありません。
[東方Projectの二次創作ガイドライン](https://touhou-project.news/guideline/) に沿って公開してください。
