# ルミ ホーム画面 — 引き継ぎメモ（Claude / Muse 共通）

## リポジトリと配信
- 公開リポジトリ: https://github.com/t4sk1326-design/muse-home
- 配信URL（GitHub Pages）: https://t4sk1326-design.github.io/muse-home/
- main ブランチのルートがそのまま配信される。push すれば数分で反映。
- 現在の版: 星空テーマ + タスク + 収支カレンダー（sw.js キャッシュ muse-v44）

## ファイル
- index.html … ホーム画面本体（HTML/CSS/JS すべて1ファイル）
- lumi.webp … ルミの立ち絵（背景抜き、720x960）
- sky.webp … 背景（星空）
- manifest.webmanifest / sw.js / icon-192.png / icon-512.png … PWA用

## 変更するときの約束
1. index.html を変えたら、sw.js のキャッシュ名と index.html の APP_VER を必ず1つ上げる
   （例: muse-v14 → muse-v15）。上げないとスマホに古い版が残る。
2. 新しいファイルを追加したら、sw.js の F 配列にも足す。
3. 個人データ（予定・収支の実データ・鍵など）は公開リポジトリに置かない。
   タスクと収支はスマホの localStorage にのみ保存される
   （キー: lumi-tasks-v1 / lumi-ledger-v1）。形式を変えるときは
   既存データが消えないよう移行処理を入れる。
4. キャラ設定の正本 lumi.md は公開リポジトリに入れない（非公開側で管理）。

## 実装済み
- 時計・日付、ひとこと（タップ / 30秒ごと）
- タスク: 追加・チェック・削除・残件バッジ（localStorage）
- 収支カレンダー: 月表示、日付ごとに項目・投資・回収・メモ、
  月間 / 年間 / 累計集計（localStorage）
- 天気ボタンは削除済み（不要という判断）
- アプリ一覧（タブ）: PWA版をメインで使うため残す（2026-12-16に一度外して戻した）。
  AndroidのChrome / PWAでは intent:// でアプリ本体、Museの中などではWeb版を開く
- チャットボタン: URL登録済みなら <a href> リンクになる。AndroidのPWA（standalone）では
  intent://…;package=com.android.chrome、Chromeのタブ内では普通のURLで雑談（muse.ai/thread/…）を開く
  （Chromeのタブ内でChrome自身を名指しするintentは無視される）。タブバーは立ち絵より前面（z-index:5）。
  PWAでは外部URLへの素のリンクやJSの window.open・長押しは反応しなかったので使わない。未登録なら登録シート、
  開く先の変更は 設定 シートの「雑談の開く先を変える」から。
  Museアプリ（com.facebook.aura）はWebからの起動を受け付けない（2026-12-17に
  https・hatch・launcher など10通りを実機で試して全滅）。アプリで開く案は再試行しない

## まだサンプルのもの
ジョブ進捗・ニュース・新規依頼・ログイン・設定・チャット・
ノート・アイデア・アプリ

## ルミのキャラ（要約）
- 一人称「わたし」、相手は t4sk。落ち着いた常体、短い文。
- 感情を大きく出さず、小さな頑張りを見て短く肯定する。
- 口癖:「ちゃんと見てるよ」「ひとつずつ、ね」「ノイズは消しておく」
- 叱る・急かす・比べる、依存をあおる言い方はしない。
- 詳細は非公開の lumi.md が正本。
