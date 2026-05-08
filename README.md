# Arthur 運動 — AI 客服顧問

籃球與健身用品線上商店的 AI 客服 demo。Vite + React + TypeScript + Tailwind 前端,Express(TypeScript)後端代理 Anthropic Claude API(`claude-sonnet-4-5`),部署目標:Railway。

## 架構

```
Browser  ─►  Express (Node 20+)  ─►  Anthropic API
              │
              ├─ POST /api/chat       (handler in server/chat.ts)
              ├─ GET  /api/health
              └─ GET  /*              (serves Vite-built dist/)
```

- **Production(Railway)**:Express 同時負責 API 與靜態檔案,單一 Node 程序,單一 PORT(由 Railway 注入)。
- **Local dev**:Vite 5173 跟 Express 3001 同時跑(`concurrently`),Vite 把 `/api/*` proxy 到 3001,前端享有 HMR。

---

## 一、本機開發

### 先決條件

| 工具 | 版本 | 安裝 |
|---|---|---|
| Node.js | **>=20.6**(因為用 `--env-file` flag) | https://nodejs.org/ 或 `nvm install 22` |
| npm | 隨 Node | — |

### 步驟

```bash
cd ~/Downloads/Arthur-agent/sport-chatbot
npm install
# .env 已經有你的 ANTHROPIC_API_KEY,如果沒有,參考 .env.example 自己加一行
npm run dev
```

打開 http://localhost:5173/ 即可。終端機會印兩種顏色的 log:`vite`(藍)是前端,`api`(紫)是 Express。改 `server/*.ts` 會自動 reload(`tsx watch`),改前端有 HMR。

### 本機跑 production 模式(模擬 Railway)

```bash
npm run build            # 產生 dist/
node --env-file=.env --import tsx server/index.ts
# 打開 http://localhost:3001/
```

---

## 二、部署到 Railway

### Step 1 — 把專案推到 GitHub

> 這個專案目前不是 git repo。**只把 `sport-chatbot/` 這個子資料夾推上去**,不要把整個 `Arthur-agent/`(裡面還有舊的 Next.js 求職助手)推上去。

```bash
cd ~/Downloads/Arthur-agent/sport-chatbot

git init
git branch -M main
git add .
git status              # 確認 .env 沒出現在清單裡(已被 .gitignore 擋掉)
git commit -m "Initial commit: Arthur 運動 AI chatbot"
```

接著到 https://github.com/new 建一個新 repo(隨便取名,例如 `arthur-sport-chatbot`),**不要勾任何 README/.gitignore**(我們自己有了)。GitHub 會給你三行指令,長這樣:

```bash
git remote add origin https://github.com/<你的帳號>/<repo 名稱>.git
git branch -M main
git push -u origin main
```

照貼即可。如果 push 時要求密碼,改用 Personal Access Token(GitHub Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token,勾 `repo` 權限),token 當作密碼貼。

### Step 2 — 在 Railway 建立專案

1. 登入 https://railway.app
2. **New Project** → **Deploy from GitHub repo** → 授權 Railway 讀你的 GitHub(第一次需要)→ 選剛剛那個 repo
3. Railway 會自動偵測為 Node.js 專案(用 Nixpacks),不需要任何額外設定
   - 它會自動跑 `npm install` → `npm run build` → `npm start`
   - `package.json` 裡的 `engines.node = ">=20.6.0"` 會讓它選對版本
   - 我們在 Express 裡用 `process.env.PORT` 跟綁 `0.0.0.0`,Railway 注入的 PORT 會被正確使用

### Step 3 — 設定環境變數

進入剛建立的 service → 上方 **Variables** tab → **New Variable**:

| Name | Value |
|---|---|
| `ANTHROPIC_API_KEY` | 你的 Anthropic Key(`sk-ant-...`) |

加完按 **Add**。Railway 會自動觸發 redeploy(也可以手動到 Deployments 點 Redeploy)。

> ⚠️ 不要設 `PORT` 變數,Railway 會自己注入。手動覆寫會讓 health check 失敗。

### Step 4 — 公開 URL

進入 service → **Settings** tab → **Networking** 區塊 → **Generate Domain**。Railway 會給你一個 `*.up.railway.app` 的網址,直接打開就能用,也是你交作業要傳給對方的連結。

### Step 5 — 驗證

打開那個網址,應該看到聊天介面跟歡迎訊息。試問一句「我想買籃球鞋」,AI 應該會反問你「主要在哪裡打球?」之類的澄清問題(因為 system prompt 要求推薦前先確認場景/程度/預算/需求)。

也可以打 `https://你的網址/api/health`,應該回傳 `{"ok":true,"hasKey":true}`,代表 API key 正確注入。

---

## 三、檔案結構

```
sport-chatbot/
├── server/
│   ├── index.ts           # Express:/api + 靜態檔案 + SPA fallback
│   ├── chat.ts            # /api/chat handler (Anthropic SDK)
│   └── systemPrompt.ts
├── src/
│   ├── components/        # Header / MessageBubble / ChatInput / TypingIndicator / Logo
│   ├── lib/api.ts         # 前端 fetch wrapper for /api/chat
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── types.ts
├── public/basketball.svg  # favicon
├── dist/                  # build 產物(被 .gitignore 排除)
├── .env                   # 本機 key(被 .gitignore 排除)
├── .env.example
├── .gitignore
├── package.json           # engines.node + 三個 script: dev / build / start
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts         # 含 dev 時 /api → :3001 proxy
└── README.md
```

## 四、常見問題

**Q: Railway 部署完打開是白屏?**
看 Railway 的 Deploy Logs。最常見:
- `npm run build` 成功但 `dist/` 沒被 Express 找到 → 確認 `server/index.ts` 裡的 `DIST_DIR` 解析正確(本專案已處理)
- `ANTHROPIC_API_KEY is not set` → Variables 沒設或拼錯

**Q: /api/chat 回 401 / 403?**
你的 Anthropic Key 失效或額度不足。重新到 https://console.anthropic.com/ 產生新的,更新 Railway 的 Variables 後 redeploy。

**Q: 改 code 後怎麼重新部署?**
`git push` 到 main,Railway 會自動偵測並 redeploy。不需要手動操作。

**Q: 怎麼跟對方分享?**
直接傳 Step 4 的 `*.up.railway.app` URL。對方不需要安裝任何東西,瀏覽器打開即可測試。
