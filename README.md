# HARMONIA — 吹奏楽の和音ガイド

譜面にある音名から和音の候補、各音の役割、音程と響きの合わせ方を確認する静的Webアプリです。入力内容はブラウザー内で処理し、サーバーには送信しません。

## 機能

- ドイツ音名を中心に12音から構成音を選択
- 三和音、七の和音、付加音、サスペンデッド、パワーコードを判定
- 対称和音など根音の候補が複数ある時は曖昧さを表示
- 任意の調を指定して、音階内の位置と和声機能を参照
- 最低音を指定して、基本形・転回形・スラッシュベースを確認
- B♭管、F管、E♭管の記譜音名を表示
- 端末幅に合わせたタッチ操作、選択直後の結果表示、例題ボタン
- iOS/Androidのホーム画面追加ガイド、PWAマニフェスト、Service Worker
- オフライン時はアプリ画面を表示（初回のオンラインアクセス後）

## 起動・公開

`index.html` をローカルWebサーバーで開けます。PWAのインストールとService WorkerにはHTTPSのWeb公開が必要です。静的ファイルをサイトのドキュメントルートに配置すれば動作し、npmやバックエンドは不要です。

## 音楽理論上の範囲

- 選択するのは音高クラス（C、Cis、Dなど）です。オクターブ、同じ音の重複、実際の発音・音量は分析しません。
- 根音候補が複数ある和音は調を選ぶか根音を手動指定してください。最低音を指定すると転回形を表示します。
- 和音名は一般的な三和音・七の和音などの音程構成に基づきます。省略音、異名同音の綴り、非和声音が多い配置は自動で断定しません。
- セント値は平均律からの代表的な三和音調律例です（長三和音の3度 −14¢、短三和音の3度 +16¢、完全5度 +2¢など）。7度や付加音は和音機能・声部進行により変わるため固定値を出しません。
- 音量バランスは数値比ではなく、根音・3度・5度・テンションごとの聴き方の指針です。旋律、音域、編成、楽器固有の音程傾向を含む最終判断は合奏の耳で行ってください。
- B♭/F/E♭の移調は音名（音高クラス）を対象とし、オクターブ位置や譜表上の綴りまでは判定しません。

## 参考資料

- Open Music Theory, “Triads and seventh chords”: https://open-musictheory.github.io/docs/fundamentals/triads/
- Bandworld, “A Guide to Pitch and Intonation”: https://bandworld.org/pdfs/GuideToPitch_DirectorsManual.pdf
- Carnegie Mellon University, “Lecture Notes on Transposition and Reading an Orchestral Score”: https://www.andrew.cmu.edu/user/johnito/music_theory/transp/Transposition.pdf
