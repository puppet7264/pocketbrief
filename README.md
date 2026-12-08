<div align="center">

# 今日小抄 · PocketBrief

### 把零散文字，变成清楚、漂亮、可分享的小卡片。

**免费 · 开源 · 免注册 · 浏览器本地处理**

[简体中文](#简体中文) · [English](#english) · [日本語](#日本語) · [繁體中文](#繁體中文)

</div>

---

## 简体中文

### 这是什么？

**今日小抄（PocketBrief）** 是一款轻巧、免费的浏览器小工具，帮助你把散落在聊天、备忘录和文档里的文字，快速整理成易读、易分享的卡片。无需注册账号、不必安装依赖，也不用把原文交给云端服务：打开网页，粘贴内容，边编辑边预览，满意后复制文字、分享链接或下载卡片图像。

无论是一份周末出行清单、一段会议结论、一张复习计划，还是临时冒出的灵感，都可以用它做成简洁的小抄，方便自己回看，也方便发给朋友、同事或社群。

### 适合哪些场景？

- **日常安排：** 行程、购物清单、聚会准备、家庭待办。
- **工作协作：** 会议要点、行动项、交接摘要、项目提醒。
- **学习记录：** 复习计划、知识重点、阅读摘记、课程安排。
- **社群分享：** 活动通知、简短指南、步骤说明、常见问题。
- **个人表达：** 灵感、备忘、短清单，以及任何想整理后转发的文字。

### 功能介绍

- **粘贴即整理：** 第一行作为标题；正文可识别普通段落、项目符号、编号列表和勾选清单。
- **即时预览：** 编辑时同步更新卡片，不需要切换页面或等待生成。
- **四种配色：** 薄荷绿、蜜桃橘、雾紫与夜幕蓝，可按内容或分享场景挑选。
- **快速试用：** 内置出行、会议和学习示例，打开就能体验。
- **多种带走方式：** 复制原文、复制可恢复内容的分享链接，或把卡片下载为 SVG 图片。
- **轻量易部署：** 使用原生 HTML、CSS 和 JavaScript，没有构建流程、第三方 JavaScript 依赖或后端服务。
- **隐私优先：** 内容整理和 SVG 生成在浏览器本地完成；项目不包含遥测代码，也不需要上传原文。

### 快速开始

1. 下载或克隆本项目。
2. 用浏览器打开 `index.html`。
3. 在左侧粘贴或输入文字，第一行会成为标题。
4. 选择喜欢的卡片主题，然后复制文字、复制分享链接或下载 SVG。

如果浏览器限制直接从本地文件下载，可在项目目录运行一个简单的静态服务器：

```bash
python3 -m http.server 8000
```

随后在浏览器访问 <http://localhost:8000>。应用本身不需要安装包、账号或 API Key。

### 输入格式示例

```text
周末去海边
周六 09:30 出发
带水、防晒霜和充电宝
- 先买早餐
1. 到站后联系小林
[ ] 确认天气
[x] 查好路线
```

支持 `-` 或 `*` 项目符号、`1.` 或 `1)` 编号，以及 `[ ]` / `[x]` 待办标记。空行可以分隔内容块。输入上限为 5,000 个字符。

### 分享与隐私

普通编辑过程只在当前浏览器中处理，应用没有服务器端存储或同步。点击“复制分享链接”时，文字会编码到 URL 的 `#` 片段中；链接本身会包含卡片内容，所以任何收到链接的人都可能读取内容。请勿把密码、验证码、访问令牌、个人身份资料或其他敏感信息放进分享卡片。若你不想公开内容，请只复制文字或下载 SVG，不要转发分享链接。

### 开发与测试

项目不需要构建工具。使用 Node.js 自带的测试运行器执行测试：

```bash
node --test tests/*.test.js
```

主要文件：

- `index.html` — 页面与语义化控件
- `styles.css` — 卡片、配色及移动端布局
- `app.js` — 文字解析、即时渲染、分享链接与 SVG 导出
- `tests/parser.test.js` — 解析、字符限制、分享编码及输入转义测试

### 设计目标

PocketBrief 希望让“整理好再分享”变成一件轻松的小事：不用学习复杂排版、不用创建账号、不用安装大型应用，几秒钟就能把原始文字变成方便阅读的卡片。项目目前是一个简单、可自行部署的开源起点；它不承诺自动生成内容，也不替代完整的笔记或项目管理工具。

### 路线图

- 更多卡片布局、尺寸和配色
- 更丰富的语言界面
- 进一步完善键盘操作、无障碍与屏幕阅读器体验

### 许可

本项目采用 [MIT License](LICENSE)。欢迎使用、修改、分享，也欢迎通过 Issue 或 Pull Request 提交建议。

---

## English

### What is PocketBrief?

**PocketBrief** is a small, free browser tool that turns rough notes into clear, shareable cards. Paste a travel plan, meeting notes, a study checklist, or a quick reminder; the page formats it into a readable card while you type. There is no sign-up, installation, API key, or server-side processing required.

It is designed for the everyday moments when plain text is too messy to forward but a full document feels like overkill. Make a compact card for yourself, send a tidy summary to a teammate, or share a lightweight checklist with a group.

### Who is it for?

- Anyone who wants to tidy up and share short pieces of text.
- Students organizing study plans and revision notes.
- Teams sharing meeting takeaways and action items.
- Friends and communities coordinating trips, events, and checklists.
- People who prefer simple tools that work directly in a browser.

### Features

- **Instant formatting:** The first line becomes the title; the remaining text supports paragraphs, bullets, numbered lists, and checkboxes.
- **Live preview:** See the card update as you edit—no generation queue or page switch.
- **Four color themes:** Mint, Peach, Lavender, and Night.
- **Built-in examples:** Try travel, meeting, and study templates with one click.
- **Easy sharing:** Copy the original text, copy a restorable share link, or download the card as an SVG image.
- **Small and dependency-free:** Plain HTML, CSS, and JavaScript; no build step, third-party JavaScript package, or backend service.
- **Local-first by design:** Text formatting and SVG generation run in your browser. The project includes no telemetry code.

### Get started

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Paste or type your text. The first line is used as the title.
4. Choose a theme and copy the text, copy a share link, or download the SVG card.

If your browser restricts downloads from local files, start a static server from the project directory:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. No package installation, account, or API key is needed.

### Example input

```text
Weekend by the sea
Leave at 9:30 on Saturday
Bring water, sunscreen, and a power bank
- Pick up breakfast first
1. Message Lin when we arrive
[ ] Check the weather
[x] Save the route
```

Use `-` or `*` for bullets, `1.` or `1)` for numbered items, and `[ ]` / `[x]` for checkboxes. Blank lines separate blocks. Input is limited to 5,000 characters.

### Privacy and share links

Your text is processed in the current browser; the app has no server-side storage or sync. A share link encodes the card text in the URL fragment (`#`), so the link contains the content and anyone who receives it may be able to read it. Do not put passwords, verification codes, access tokens, personal identifiers, or other sensitive information in a share link. If the content should stay private, download the SVG or copy the text without sharing the link.

### Development and tests

There is no build step. Run the tests with Node.js:

```bash
node --test tests/*.test.js
```

Key files: `index.html` (page), `styles.css` (layout and themes), `app.js` (parser, rendering, sharing, and SVG export), and `tests/parser.test.js` (parser and safety tests).

### Project goals

PocketBrief aims to make “tidy it up, then share it” a lightweight habit: no complex formatting, account creation, or heavyweight app required. It is a small, self-hostable open-source starting point—not an AI writing service or a replacement for a full notes or project-management system.

### Roadmap

- More card layouts, sizes, and themes
- Additional interface languages
- Further keyboard-navigation and screen-reader improvements

### License

Released under the [MIT License](LICENSE). Contributions and suggestions via Issues and Pull Requests are welcome.

---

## 日本語

### PocketBriefとは？

**PocketBrief（今日小抄）** は、メモや予定などのテキストを、見やすく共有しやすいカードに整える無料のブラウザツールです。旅行の予定、会議の要点、学習計画、チェックリストなどを貼り付けると、入力しながらカードを確認できます。アカウント登録、インストール、APIキー、サーバーへのテキスト送信は必要ありません。

そのままでは少し読みにくい文章を、友人やチーム、コミュニティに送りやすい形にまとめたいときに便利です。自分用の小さなメモとしても、短い案内カードとしても使えます。

### こんな方・場面に

- 短い文章を整理して共有したい方
- 学生の学習計画や復習メモ
- チームの会議メモやアクション項目
- 旅行、イベント、買い物などのチェックリスト
- ブラウザですぐ使えるシンプルなツールを探している方

### 主な機能

- **入力と同時に整形：** 1行目をタイトルにし、本文は段落、箇条書き、番号付きリスト、チェックリストとして表示します。
- **リアルタイムプレビュー：** 編集内容がすぐカードに反映されます。
- **4種類のテーマ：** ミント、ピーチ、ラベンダー、ナイト。
- **サンプル付き：** 旅行、会議、学習の例をワンクリックで試せます。
- **共有しやすい出力：** テキストのコピー、復元可能な共有リンクのコピー、SVG画像のダウンロードに対応します。
- **軽量で依存なし：** HTML、CSS、JavaScriptで動作し、ビルド手順やバックエンドは不要です。
- **ローカル優先：** テキストの整形とSVG生成はブラウザ内で行います。テレメトリーコードは含まれていません。

### 使い方

1. リポジトリをダウンロードまたはクローンします。
2. `index.html` をブラウザで開きます。
3. テキストを入力します。1行目がタイトルになります。
4. テーマを選び、テキスト・共有リンクのコピー、またはSVGのダウンロードを行います。

ローカルファイルからのダウンロードがブラウザで制限される場合は、プロジェクトのフォルダーで静的サーバーを起動してください。

```bash
python3 -m http.server 8000
```

その後、<http://localhost:8000> を開きます。パッケージのインストールやアカウント登録は不要です。

### 入力例

```text
週末の海辺旅行
土曜日 9:30 出発
水、日焼け止め、モバイルバッテリーを持参
- 先に朝食を買う
1. 到着したらリンさんに連絡
[ ] 天気を確認
[x] ルートを保存
```

`-` / `*` は箇条書き、`1.` / `1)` は番号付きリスト、`[ ]` / `[x]` はチェック項目です。空行でブロックを分けられます。入力上限は5,000文字です。

### プライバシーと共有リンク

テキストは現在のブラウザ内で処理され、サーバーへの保存や同期はありません。共有リンクを作成すると、カードの文章がURLのフラグメント（`#`以降）に含まれます。リンクを受け取った人は内容を読めるため、パスワード、認証コード、アクセストークン、個人情報などを含めないでください。内容を共有したくない場合は、SVGをダウンロードするか、共有リンクではなくテキストだけをコピーしてください。

### 開発とテスト

ビルド手順はありません。Node.jsでテストを実行できます。

```bash
node --test tests/*.test.js
```

主なファイル：`index.html`（画面）、`styles.css`（レイアウトとテーマ）、`app.js`（解析・表示・共有・SVG出力）、`tests/parser.test.js`（解析と安全性のテスト）。

### プロジェクトの目標

PocketBriefは、文章を「少し整えてから共有する」作業を気軽にすることを目指しています。複雑な編集機能やアカウント登録を避け、すぐ使える小さなオープンソースツールとして作られています。AIによる文章生成サービスや、フル機能のノート・プロジェクト管理ツールではありません。

### 今後の予定

- カードのレイアウト、サイズ、テーマの追加
- 対応言語の拡充
- キーボード操作とスクリーンリーダー対応の改善

### ライセンス

[MIT License](LICENSE)で公開しています。IssueやPull Requestでの提案を歓迎します。

---

## 繁體中文

### PocketBrief 是什麼？

**今日小抄（PocketBrief）** 是一款免費、輕巧的瀏覽器工具，能把零散筆記整理成清楚、方便分享的小卡片。貼上旅遊安排、會議摘要、讀書計畫或待辦清單，卡片就會隨著輸入即時更新。無須註冊帳號、安裝套件、設定 API 金鑰，也不必把原文交給伺服器處理。

當純文字不容易閱讀、但又不需要製作完整文件時，可以用 PocketBrief 快速整理成適合自己回看、轉傳給同事朋友，或分享給社群的簡潔卡片。

### 適合的使用情境

- 整理日常行程、購物清單、聚會準備與家庭待辦
- 分享會議重點、行動項目、交接摘要與專案提醒
- 規劃複習進度、課程安排、閱讀筆記與學習重點
- 製作活動通知、簡短指南、步驟說明與常見問題
- 把任何想整理後再轉發的短文字變得更容易閱讀

### 功能特色

- **貼上就能整理：** 第一行作為標題；內文支援一般段落、項目符號、編號清單與勾選事項。
- **即時預覽：** 編輯時同步更新，不必切換頁面或等待產生。
- **四種卡片主題：** 薄荷綠、蜜桃橘、霧紫與夜幕藍。
- **內建範例：** 一鍵載入出遊、會議與讀書範例，方便立即試用。
- **多種分享方式：** 複製原文、複製可還原內容的分享連結，或下載 SVG 卡片圖片。
- **輕量、無建置流程：** 使用原生 HTML、CSS、JavaScript，沒有第三方 JavaScript 套件或後端服務。
- **以本機處理為優先：** 文字整理與 SVG 產生都在瀏覽器內完成；專案不含遙測程式碼。

### 快速開始

1. 下載或複製本專案。
2. 使用瀏覽器開啟 `index.html`。
3. 在編輯區輸入或貼上文字，第一行會成為標題。
4. 選擇卡片主題，再複製文字、複製分享連結或下載 SVG。

若瀏覽器限制從本機檔案下載，可在專案資料夾啟動簡易靜態伺服器：

```bash
python3 -m http.server 8000
```

接著前往 <http://localhost:8000>。不需要安裝套件、註冊帳號或設定 API 金鑰。

### 輸入格式範例

```text
週末去海邊
星期六 09:30 出發
帶水、防曬乳和行動電源
- 先買早餐
1. 到站後聯絡小林
[ ] 確認天氣
[x] 儲存路線
```

使用 `-` 或 `*` 建立項目符號，使用 `1.` 或 `1)` 建立編號清單，使用 `[ ]` / `[x]` 建立待辦事項。空白行可分隔段落或清單區塊。輸入上限為 5,000 個字元。

### 分享與隱私

文字只在目前的瀏覽器中處理，應用程式沒有伺服器端儲存或同步功能。建立分享連結時，卡片文字會編碼在網址的 `#` 片段中；收到連結的人可能讀取其中內容。請勿放入密碼、驗證碼、存取權杖、個人識別資料或其他敏感資訊。若不希望分享內容，請下載 SVG 或只複製文字，不要轉傳分享連結。

### 開發與測試

本專案不需要建置步驟，可使用 Node.js 執行測試：

```bash
node --test tests/*.test.js
```

主要檔案：`index.html`（頁面）、`styles.css`（版面與主題）、`app.js`（文字解析、即時呈現、分享與 SVG 匯出）、`tests/parser.test.js`（解析與安全性測試）。

### 專案目標

PocketBrief 希望讓「整理好再分享」變成簡單的小習慣：不用學複雜排版、不用建立帳號，也不用安裝大型應用程式，幾秒鐘就能把原始文字變成容易閱讀的小卡片。這是一個輕巧、可自行部署的開源工具起點；它不會自動撰寫內容，也不是完整的筆記或專案管理系統。

### 未來規劃

- 增加卡片版型、尺寸與主題
- 擴充介面語言
- 持續改善鍵盤操作、無障礙與螢幕閱讀器支援

### 授權

本專案採用 [MIT License](LICENSE)。歡迎使用、修改與分享，也歡迎透過 Issue 或 Pull Request 提交建議。
