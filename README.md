# Ch7 MongoDB 課堂練習（Atlas 版）

搭配講義 **07-2-MongoDB_NodeJS**。全部練習在 **GitHub Codespaces** 中執行，並連到雲端的 **MongoDB Atlas**，不需要在自己的電腦上安裝任何東西。

| # | 檔案 | 主題 | 建議時間 |
|---|------|------|---------|
| 1 | `src/01_connect.js` | 連線到 Atlas、ping | 10 分 |
| 2 | `src/02_insert.js` | Create：`insertOne` / `insertMany` | 10 分 |
| 3 | `src/03_find.js` | Read：`find`、條件、`sort`、`limit`、projection | 15 分 |
| 4 | `src/04_update.js` | Update：`updateOne` / `updateMany`、`$set` / `$inc` | 10 分 |
| 5 | `src/05_delete.js` | Delete：`deleteOne` / `deleteMany` | 5 分 |
| 6 | `todo-app/` | 綜合練習：前端 + Express + Atlas 的 Todo App | 30–40 分 |

每個檔案都可以直接執行看結果，`6` 是綜合練習，參考答案放在 `solutions/`。

---

## 課前準備（每位同學）

1. **GitHub 帳號**：用來開 Codespaces，不需要在自己的電腦上安裝 Node.js 或 MongoDB。
2. **Atlas 帳號與免費 cluster**：照講義的 Atlas 頁面，建立一個 Free（M0）cluster。
3. **Database user**：在 Security → Database Access 建立。這組帳號密碼是要寫進連線字串的，**不是** Atlas 的登入帳號。
4. **Network Access：加入 `0.0.0.0/0`（Allow access from anywhere）**
   Codespaces 每次啟動時的 IP 都不一樣，沒辦法只加自己的 IP。因為有這個設定，資料庫只靠 Database user 的密碼保護，所以密碼不要太簡單，也不要把連線字串貼到公開的地方。

## 在 Codespaces 開啟

1. 在這個 repo 的 GitHub 頁面按 **Code → Codespaces → Create codespace**。
2. 第一次啟動要等 1–2 分鐘。`.devcontainer` 會自動：
   - 使用 Node.js 22
   - 執行 `npm install`
   - 安裝 MongoDB for VS Code 擴充套件（可以在左側欄直接瀏覽 Atlas 的資料）

## 設定連線字串（二選一）

**方法 A：`.env` 檔（最簡單）**

```bash
cp .env.example .env
```

打開 `.env`，貼上自己的 Atlas 連線字串，並把 `<username>`、`<password>` 換掉。

> ⚠️ `.env` 已經列在 `.gitignore`，不會被 commit，**不要**手動把它加進 git。

**方法 B：Codespaces Secret（比較安全，重開 codespace 也不用重設）**

1. GitHub 右上角頭像 → **Settings → Codespaces → Secrets → New secret**
2. Name 填 `MONGODB_URI`，Value 貼上連線字串，Repository access 選這個 repo
3. 重新啟動 codespace，就不需要 `.env` 了（`db.js` 會直接讀取環境變數）

設定好之後，在終端機執行：

```bash
npm run ex1
```

看到 `Connected to MongoDB!` 就成功了。

## 執行方式

```bash
npm run ex1    # 連線
npm run ex2    # 新增資料（每次執行都會先清空 students，可以重複跑）
npm run ex3    # 查詢
npm run ex4    # 更新
npm run ex5    # 刪除
npm run app    # Todo App
```

做練習 3–5 前先跑一次 `npm run ex2`，資料就會恢復成初始的 6 筆。

參考答案的執行方式：`node solutions/03_find.js`（04、05 同理）。

**查看資料庫內容**：用 Atlas 網頁的 Browse Collections，或 Codespaces 左側的 MongoDB 圖示（用同一組連線字串連線）。

## 練習 6：Todo App（前端 + 後端 + 資料庫）

```
瀏覽器 index.html ──fetch──▶ Express server.js ──driver──▶ MongoDB Atlas
   (public/)                 (/api/todos)                (mydb.todos)
```

| 方法 | 路徑 | 動作 | 對應的 MongoDB 操作 |
|------|------|------|-------------------|
| GET | `/api/todos` | 列出全部 | `find().sort()` |
| POST | `/api/todos` | 新增 | `insertOne()` |
| PATCH | `/api/todos/:id` | 勾選完成 / 取消 | `updateOne()` + `$set` |
| DELETE | `/api/todos/:id` | 刪除 | `deleteOne()` |

- `todo-app/public/index.html`：前端已經寫好，不需要修改。
- `todo-app/server.js`：路由框架已經寫好，**請完成 4 個 TODO**，把假資料換成真正的 MongoDB 操作。
- 完成後執行 `npm run app`，終端機會印出 `Server running at https://…-3000.app.github.dev`，**點這個網址**開啟（在本機執行則會印出 `http://localhost:3000`）。也可以按 Codespaces 右下角的 **Open in Browser**，或到下方 **PORTS** 分頁點 3000 那列的地球圖示。
- **不要**用 VS Code 的 Live Preview / Live Server 開 `index.html`：網頁和 API 必須都由 `server.js` 提供，否則新增、刪除都會失敗。
- 在網頁上新增、勾選、刪除，再到 Atlas → Browse Collections 確認資料真的有變化。
- 參考答案：`node solutions/todo-server.js`

重點提示：網址上的 `:id` 是**字串**，但 MongoDB 的 `_id` 是 **ObjectId**，要先轉型：`new ObjectId(req.params.id)`。

**額外練習題**：
1. 在畫面上顯示「還剩幾項未完成」。
2. 新增一個「清除已完成」按鈕，後端用 `deleteMany({ done: true })`。

## 常見錯誤

| 錯誤訊息 | 原因 / 解法 |
|---------|-----------|
| `MONGODB_URI is not defined` | 還沒建立 `.env`（或設定 Codespaces Secret 後還沒重新啟動），或 `.env` 不在專案的最上層 |
| `bad auth : authentication failed` | 帳號或密碼錯誤：要用 Database user，不是 Atlas 登入帳號 |
| 連線卡住，最後出現 `Server selection timed out` | Atlas Network Access 沒有加入 `0.0.0.0/0` |
| 密碼裡有 `@`、`:`、`/`、`#` 時連線失敗 | 這些字元要做 URL encode，例如 `@` → `%40` |
| `Cannot use import statement outside a module` | `package.json` 少了 `"type": "module"` |
| `Port 3000 is already used by another program` | 3000 port 被別的程式佔用（上一個沒關的 server、Live Preview 等）。先停掉它，或改用 `PORT=3001 npm run app` |
| 打開網址看到整個專案的資料夾清單 | 開到的不是 `server.js`，而是佔用同一個 port 的其他程式（例如 Live Preview）。到 PORTS 分頁看 3000 那列的 Running Process 是哪個程式 |
| 網頁上方出現 `Cannot reach the Todo server` | 這個網頁不是由 `server.js` 提供的，請改用 `npm run app` 印出的網址開啟 |
| 程式顯示成功、網頁重新整理也正確，但 Atlas 網頁上的資料沒變 | Atlas 的 collection 分頁會顯示舊資料：把上方的 collection 分頁關掉，再從左側重新點開該 collection（Compass、VS Code 擴充套件同理，要重新開啟） |
| 瀏覽器打開 3000 port 顯示 404 / 502 | server 沒有在跑，或跑的是別的檔案；確認終端機有出現 `Server running` |

## 資料夾結構

```
Ch7_MongoDB/
├─ .devcontainer/
│  └─ devcontainer.json  # Codespaces 環境設定（Node 22、自動 npm install）
├─ .env.example        # 複製並改名為 .env 後填入連線字串
├─ .gitignore
├─ package.json
├─ src/
│  ├─ db.js            # 共用連線（所有練習都從這裡 import）
│  ├─ 01_connect.js
│  ├─ 02_insert.js
│  ├─ 03_find.js
│  ├─ 04_update.js
│  └─ 05_delete.js
├─ todo-app/
│  ├─ server.js        # 練習 6：完成 4 個 TODO
│  └─ public/
│     └─ index.html    # 前端（已完成）
└─ solutions/          # 參考答案
```
