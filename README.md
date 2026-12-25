# YC Sleep Sanctuary · 晚安療癒抽卡（YC Meditation Music）

專為 **YC Meditation Music（`@MeditationMusic_YC`）** 打造的**睡前助眠抽卡靜態網站**：收斂聚焦於**睡眠 / 失眠舒緩 / 過度思考釋放 / 深度放鬆**，並與頻道現有的 **6 大助眠聲景** 形成雙向導流閉環。

## 核心特色
- **0 伺服器 / 0 API Token 成本**：純前端靜態架構，無需 Node.js 或建置步驟，可直接免費部署至 Cloudflare Pages / Netlify。
- **與頻道完全統一**：
  - 品牌與視覺對齊 **YC Meditation Music**（深藍 `#0B1320`/`#1A2840` + 暖琥珀金 `#E5BA6B` + 柔暖白 `#F5F2EB`）。
  - 配合頻道 89.8% 海外受眾，預設英文優先（`defaultLang: 'en'`），華語瀏覽器仍自動切換為繁體中文，並可一鍵雙語切換。
- **36 張雙語晚安療癒卡 × 6 大真實助眠聲景（每組各 6 張，搭配 36 張頻道寫實夜色卡面）**：
  1. `rainPiano`（雨夜與溫柔鋼琴）
  2. `oceanWater`（月光海浪 · 432Hz）
  3. `forestNight`（幽靜森林夜色）
  4. `cozyFireplace`（暖心壁爐 · 528Hz）
  5. `singingBowls`（頌缽與靜心禪室）
  6. `deepSpace`（深空星海 · 整夜陪伴）
- **支援多影片輪播 ＋ 自家頻道保底機制**：每個聲景的 `youtubeUrls` 可放多支影片隨機輪播；未填入的聲景會自動回退播放 `fallbackYoutubeUrls` 裡你自己的頻道影片，確保 **100% 流量導回 `@MeditationMusic_YC`**。
- **IG 限動 / Threads 分享與回訪機制**：一鍵下載 `1080×1920` 帶實景卡面與 `@MeditationMusic_YC` 浮水印的晚安圖卡，並用 `localStorage` 記錄今晚牌卡、近 10 次防連撞抽牌與晚安圖鑑（`0/36`）。

---

## 1. 如何接上頻道播放清單自動隨機播放？（只需改 1 個檔案）

打開 `data/config.js`：
1. 在 `soundscapes` 的 6 個聲景裡，直接把你頻道對應公開播放清單的網址貼進 **`playlistUrl`**（1:1 對應你的 `PL-01`～`PL-07`，直接貼 `https://www.youtube.com/playlist?list=PL...` 即可）。
2. 系統會透過官方 YouTube IFrame Player API 自動隨機抽清單內任一支影片起播，並開啟隨機洗牌連播（Shuffle）！以後你在 YouTube 加新片進清單，**網站完全免更新**。
3. 也可把你的 `PL-06（6–8 小時整夜不斷線）` 貼進 `fallbackPlaylistUrl` 當全站保底清單（例如儲備中的 `PL-07` 還沒公開前，就會自動先隨機播 `PL-06`）。
4. ⚠️ 注意：播放清單隱私設定須為「公開」或「不公開（知道連結即可觀看）」，不可設「私人」。

## 2. 如何擴充更多晚安卡？

打開 `data/cards.js`，複製其中一張牌卡物件貼到陣列底部，修改 `id`、`roman` 與中英文文案（`name` / `archetype` / `whisper` / `release` / `rest` / `affirmation`），再指定 `symbolKey`（`js/symbols.js`）與 `soundscapeKey`（`data/config.js`）即可。

## 3. 如何免費上線（Cloudflare Pages / Netlify）？

1. 註冊免費的 [Cloudflare Pages](https://pages.cloudflare.com/) 或 [Netlify](https://www.netlify.com/)。
2. 直接把整個 `moonlight-oracle` 資料夾拖曳上傳（Direct Upload），30 秒取得 HTTPS 網址。
3. 把網址貼到 `@MeditationMusic_YC` 的影片資訊欄與置頂留言，開啟雙向導流閉環。

## 4. 如何啟用 Google AdSense？

網站上線並累積穩定瀏覽量後，在 `index.html` 的 `<head>` 貼上 AdSense 驗證碼、將 `#adSlotContainer` 替換為 `<ins class="adsbygoogle">`，並於 `data/config.js` 把 `ads.enabled` 改為 `true`。
