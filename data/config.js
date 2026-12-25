/**
 * ============================================================
 * YC Meditation Music · 晚安療癒抽卡設定檔 (Channel & Soundscape Config)
 * ============================================================
 * 統一對齊 @MeditationMusic_YC（YC Meditation Music）頻道定位：
 * 睡眠 / 失眠 / 深度放鬆 · 6 大自然助眠聲景
 *
 * 【最省事做法：貼「播放清單」網址（推薦！）】
 * 只要把你 YouTube 頻道的公開播放清單網址貼進各聲景的 `playlistUrl`：
 *   - https://www.youtube.com/playlist?list=PLxxxxxxxx
 *   - 或任何包含 list=PLxxxxxxxx 的網址 / 直接貼 PLxxxxxxxx
 * 系統就會自動透過 YouTube Player API 隨機抽取清單內任一支影片起播，
 * 並開啟隨機連播（Shuffle）！之後你在 YouTube 加新片進清單，網站完全免更新。
 *
 * 【優先順序】
 * 1. 該聲景的 `playlistUrl`（隨機抽清單內影片＋洗牌連播）
 * 2. 該聲景的 `youtubeUrls`（單片陣列隨機輪播）
 * 3. 全站保底 `fallbackPlaylistUrl`（例如貼你的 PL-06 6–8小時整夜清單）
 * 4. 全站保底 `fallbackYoutubeUrls`（預設先放 R73，確保 100% 流量留在自家頻道）
 */

window.YC_ORACLE_CONFIG = {
  // 1. 品牌與頻道資訊（與 YC Meditation Music 完全統一）
  brand: {
    name: {
      en: 'YC Sleep Sanctuary',
      zh: 'YC 晚安療癒抽卡'
    },
    subTitle: {
      en: 'NIGHTLY BEDTIME CARD · YC MEDITATION MUSIC',
      zh: '每晚睡前療癒指引 · YC MEDITATION MUSIC'
    },
    tagline: {
      en: 'Quiet your racing mind · Drift into deep, restorative sleep',
      zh: '放下深夜的思緒紛擾 · 帶著平靜進入深層睡眠'
    },
    channelName: {
      en: 'YC Meditation Music',
      zh: 'YC Meditation Music 心靈助眠音樂'
    },
    channelHandle: '@MeditationMusic_YC',
    channelId: 'UCv2Ch_Tk1Ae06EPIFXoPu6g',
    channelUrl: 'https://www.youtube.com/@MeditationMusic_YC',
    // 分享圖卡底部浮水印（1080×1920 IG Story / Threads）
    watermark: '@MeditationMusic_YC · YouTube'
  },

  // 2. 語言設定：頻道 89.8% 為海外國際受眾，預設英文優先；華語瀏覽器仍自動切換為繁體中文
  defaultLang: 'en',
  autoDetectLanguage: true,

  // 2.5 抽牌後是否自動播放對應助眠音樂（電腦版多數會直接出聲；部分手機瀏覽器如 iOS Safari 受系統政策限制仍需手動點播放）
  autoplayOnReveal: true,

  // 2.6 卡面視覺模式：true = 使用頻道寫實夜色實景圖（assets/cards/）；false = 使用極簡星月 SVG 線條圖騰
  useCardArtwork: true,

  // 3. 廣告位顯示控制（上線累積流量、通過 Google AdSense 後再開啟）
  ads: {
    showPlaceholder: false,
    enabled: false,
    clientId: 'ca-pub-XXXXXXXXXXXXXXXX',
    bottomSlotId: '0000000000'
  },

  // 4. 全站保底播放清單 / 影片（當某個聲景尚未填連結時自動啟用，100% 導回自家頻道）
  // 建議貼上你的 PL-06「All Night Sleep 6–8 Hours｜整夜不斷線」公開播放清單網址！
  fallbackPlaylistUrl: 'https://www.youtube.com/playlist?list=PLKNprVrWWv9E', // PL-06 整夜不斷線・深度睡眠專區
  fallbackYoutubeUrls: [
    'https://youtu.be/uim2jC57H5w' // R73: Rain on Teahouse Window & Soft Piano Sleep Music (90 Min)
  ],

  // 5. 頻道 6 大助眠聲景曲庫（1:1 對應你的播放清單 PL-01 ~ PL-07，也支援單片陣列）
  soundscapes: {
    rainPiano: {
      badge: {
        en: 'Rain & Soft Piano',
        zh: '雨夜與溫柔鋼琴'
      },
      title: {
        en: 'Rain Sounds for Deep Sleep · Cozy Night Playlist',
        zh: '雨夜助眠系列 · 窗外細雨與溫柔鋼琴'
      },
      subtitle: {
        en: 'Randomly paired from our Rain Sounds playlist to wash away daytime restlessness',
        zh: '從「雨夜助眠系列」隨機挑選，聽著窗外細雨慢慢把白天的紛擾交給黑夜'
      },
      // PL-01「Rain Sounds for Deep Sleep｜雨夜助眠系列」
      playlistUrl: 'https://www.youtube.com/playlist?list=PLW-RjVscYgB0',
      // 若尚未填 playlistUrl，會先隨機播放下方單片清單（已先填入 R73）
      youtubeUrls: [
        'https://youtu.be/uim2jC57H5w'
      ]
    },

    oceanWater: {
      badge: {
        en: 'Ocean Waves · 432Hz',
        zh: '月光海浪 · 432Hz'
      },
      title: {
        en: 'Ocean Waves & Deep Sea Sleep · Restorative Playlist',
        zh: '海浪與深海助眠系列 · 月光潮汐陪伴'
      },
      subtitle: {
        en: 'Randomly paired from our Ocean Waves playlist to slow your breathing into deep rest',
        zh: '從「海浪與深海助眠系列」隨機挑選，讓溫柔起伏的潮汐帶你安穩睡到天亮'
      },
      // PL-02「Ocean Waves & Deep Sea Sleep｜海浪與深海助眠系列」
      playlistUrl: 'https://www.youtube.com/playlist?list=PLNNCo3Oi3Cmo',
      youtubeUrls: []
    },

    forestNight: {
      badge: {
        en: 'Quiet Forest Night',
        zh: '幽靜森林夜色'
      },
      title: {
        en: 'Forest & Nature Sounds for Sleep · Quiet Night Playlist',
        zh: '森林與大自然療癒系列 · 深夜微風與蟲鳴'
      },
      subtitle: {
        en: 'Randomly paired from our Forest & Nature playlist to shelter a tired mind',
        zh: '從「森林與大自然療癒系列」隨機挑選，躲進安靜無人的森林夜色裡卸下疲憊'
      },
      // PL-04「Forest & Nature Sounds for Sleep｜森林與大自然療癒系列」
      playlistUrl: 'https://www.youtube.com/playlist?list=PLGNDx14FBIOk',
      youtubeUrls: []
    },

    cozyFireplace: {
      badge: {
        en: 'Cozy Fireplace · 528Hz',
        zh: '暖心壁爐 · 528Hz'
      },
      title: {
        en: 'Cozy Winter Night & Fireplace Sleep · Warm Sanctuary',
        zh: '冬夜暖室助眠系列 · 壁爐火光與溫暖和弦'
      },
      subtitle: {
        en: 'Warm crackling firelight and soft sleep music to wrap your night in comfort',
        zh: '在柔和爐火與溫暖和弦的包圍裡，安心卸下防備好好睡一覺'
      },
      // ↓ 待 PL-07「冬夜暖室助眠系列」公開後貼上清單網址；目前可先填單片（如 R70、R43）或自動用 PL-06 保底
      playlistUrl: '',
      youtubeUrls: []
    },

    singingBowls: {
      badge: {
        en: 'Singing Bowls & Zen',
        zh: '頌缽與靜心禪室'
      },
      title: {
        en: 'Singing Bowls, Zen & Stream Sleep · Mindful Stillness',
        zh: '頌缽禪修與溪流靜心系列 · 放空雜念深睡'
      },
      subtitle: {
        en: 'Randomly paired from our Singing Bowls & Zen playlist to quiet overthinking past midnight',
        zh: '從「頌缽禪修與溪流靜心系列」隨機挑選，以溫潤頌缽餘韻陪深夜徹底安靜下來'
      },
      // PL-05「Singing Bowls, Zen & Stream Sleep｜頌缽禪修與溪流靜心系列」
      playlistUrl: 'https://www.youtube.com/playlist?list=PLbqdFCMdqVmo',
      youtubeUrls: []
    },

    deepSpace: {
      badge: {
        en: 'Deep Space · All Night',
        zh: '星空與宇宙深睡'
      },
      title: {
        en: 'Night Sky & Cosmic Sleep Music · Weightless Drift',
        zh: '星空與宇宙深睡系列 · 整夜星海漂浮'
      },
      subtitle: {
        en: 'Randomly paired from our Night Sky & Cosmic playlist to carry you gently through the night',
        zh: '從「星空與宇宙深睡系列」隨機挑選，關掉大腦在靜謐星海間緩緩漂浮直到天明'
      },
      // PL-03「Night Sky & Cosmic Sleep Music｜星空與宇宙深睡系列」
      playlistUrl: 'https://www.youtube.com/playlist?list=PLKtxtlW1c0Uo',
      youtubeUrls: []
    }
  }
};
