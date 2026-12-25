/**
 * YC Sleep Sanctuary · 主互動邏輯
 * Bilingual i18n (EN default / ZH), Starfield, Breathing Ritual, Deck,
 * YouTube Playlist Random Shuffle (IFrame Player API) + Multi-Video Rotation, Night Gallery
 */

(function () {
  const CONFIG = window.YC_ORACLE_CONFIG;
  const CARDS = window.YC_ORACLE_CARDS;
  const SYMBOLS = window.LUMINA_SYMBOLS;

  const STORAGE_KEYS = {
    lang: 'yc_sleep_oracle_lang',
    unlocked: 'yc_sleep_oracle_unlocked_ids',
    todayDraw: 'yc_sleep_oracle_today_draw',
    recentDraws: 'yc_sleep_oracle_recent_ids'
  };
  const RECENT_HISTORY_LIMIT = 10;

  const I18N = {
    en: {
      brandName: CONFIG.brand.name.en,
      brandSub: CONFIG.brand.subTitle.en,
      collectionLabel: 'Night Gallery',
      heroTitle: 'Quiet Your Mind, Drift Into Deep Sleep',
      heroSubtitle:
        'Leave today’s noise and overthinking at the door. Take one slow breath, draw a calming bedtime card, and let a matched YC Meditation Music soundscape carry you softly into sleep.',
      breathBtn: '10-Second Bedtime Breath',
      breathStopBtn: 'Pause Breathing Guide',
      breathCaption: 'Follow the moonlight orb and let your jaw and shoulders soften completely',
      breathInhale: 'Inhale softly… (4s)',
      breathHold: 'Rest in stillness… (2s)',
      breathExhale: 'Exhale slowly… (4s)',
      breathDone: 'Your body feels softer. Draw tonight’s card.',
      viewTodayBtn: 'View Tonight’s Card',
      deckHint: 'Take a slow breath and tap the card that calls to you tonight',
      quickDrawCta: 'Draw Tonight’s Sleep Card',
      loopMicrocopy: 'Paired with calming sleep playlists from YC Meditation Music · Save as an IG Story card',
      backToDeck: 'Back to Card Deck',
      downloadStory: 'Save IG Story Sleep Card',
      copyShare: 'Copy Share Caption',
      redrawBtn: 'Draw Another Card',
      whisperLabel: 'Tonight’s Bedtime Note',
      shiftLabel: 'Unwind Your Night · From Tension to Rest',
      releaseLabel: 'Let Go of Tonight’s Tension',
      restLabel: 'Rest Into Deep Calm',
      affirmationLabel: 'Bedtime Affirmation (Whisper Softly Three Times)',
      copyShort: 'Copy',
      musicLabel: 'Matched Sleep Soundscape · YC Meditation Music',
      openOnYoutube: 'Listen Fullscreen on YouTube',
      openPlaylistOnYoutube: 'Open Sleep Playlist on YouTube',
      subscribeChannel: 'Subscribe to YC Meditation Music',
      rescueKitLabel: 'FREE OFFLINE GIFT · AD-FREE SLEEP',
      rescueKitTitle: 'Hate YouTube Ads Waking You Up at 3 AM?',
      rescueKitDesc:
        'Get 3 ad-free 90-minute sleep tracks (MP3, -20 LUFS) + a 5-minute overthinking reset guide for airplane-mode listening.',
      rescueKitCta: 'Get Free 3-Track MP3 Kit →',
      adBadge: 'MINDFUL SPONSOR · AD SLOT',
      adPlaceholderText:
        'Reserved responsive Google AdSense slot (placed calmly below the sleep experience). Enable in data/config.js when ready.',
      footerTagline: 'Wishing you a calm mind and a deep, restful sleep tonight · 願你今晚放下紛擾，安穩好眠。',
      footerNote: 'Created by YC Meditation Music for calm relaxation and bedtime rest',
      collectionTitle: 'Nightly Sleep Gallery',
      collectionProgress: (n, total) => `${n} of ${total} bedtime cards collected — return nightly to build a peaceful sleep ritual`,
      lockedName: 'Unopened',
      playlistShuffleNote: 'Shuffle mode ready · Randomly picks a track from this sleep playlist and continues smoothly through the night.',
      fallbackMusicNote: 'Playing a featured YC Meditation Music sleep track while this soundscape playlist is being linked.',
      localFileNote: 'Note: Opening via local file:// restricts YouTube Player API embeds; click below or deploy online for full random playlist playback.',
      soundscapePairingSuffix: 'Sleep Soundscape',
      toastCopiedAffirmation: 'Bedtime affirmation copied. Sleep well tonight.',
      toastCopiedShare: 'Share caption copied for Threads / Instagram.',
      toastStorySaved: 'Saved 1080×1920 bedtime Story card.',
      toastStoryError: 'Could not generate image card. Please try again.',
      installAppBtn: 'Add to Home Screen (App Mode)',
      installGuideTitle: 'Add YC Sleep to Your Home Screen',
      installGuideSubtitle: 'Open fullscreen like an app every night — free, no app store needed.',
      installToastDone: 'YC Sleep has been added to your home screen!',
      installStepsIos: [
        'Tap the Share button at the bottom (or top) of Safari.',
        'Scroll down and tap “Add to Home Screen”.',
        'Tap “Add” — the YC Moon icon will appear on your home screen.'
      ],
      installStepsOther: [
        'Open your browser menu (⋮ in Chrome / Edge, or Share in Safari).',
        'Tap “Install app” or “Add to Home Screen”.',
        'Launch YC Sleep anytime fullscreen with one tap before bed.'
      ],
      datePrefix: 'Tonight · ',
      shareTemplate: (card, soundscape) =>
        `Tonight’s Bedtime Card: [${card.roman}. ${card.name.en}]\n` +
        `Letting go of: ${card.release.en}\n` +
        `Resting into: ${card.rest.en}\n\n` +
        `Bedtime Affirmation: “${card.affirmation.en}”\n` +
        `Listening to ${soundscape.badge.en} by ${CONFIG.brand.channelName.en} (${CONFIG.brand.channelHandle}) ✦ #SleepMusic #InsomniaRelief #BedtimeCalm`
    },
    zh: {
      brandName: CONFIG.brand.name.zh,
      brandSub: CONFIG.brand.subTitle.zh,
      collectionLabel: '晚安圖鑑',
      heroTitle: '放下思緒紛擾，安心沉入深睡',
      heroSubtitle:
        '把今天的奔波與腦海裡停不下來的念頭留在門外。閉上眼深呼吸一次，憑直覺抽一張晚安療癒卡，讓 YC Meditation Music 的自然助眠聲景陪你安穩入眠。',
      breathBtn: '睡前 10 秒放鬆深呼吸',
      breathStopBtn: '結束呼吸引導',
      breathCaption: '跟隨月光呼吸，把眉頭、牙關與肩頸的緊繃輕輕吐出去',
      breathInhale: '緩慢吸氣… (4s)',
      breathHold: '輕輕停住… (2s)',
      breathExhale: '溫柔吐氣… (4s)',
      breathDone: '呼吸慢下來了，抽一張今晚的卡片吧',
      viewTodayBtn: '查看今晚已抽牌卡',
      deckHint: '放慢呼吸，輕觸一張今晚最吸引你的晚安卡',
      quickDrawCta: '抽一張今夜晚安療癒卡',
      loopMicrocopy: '每張卡片均搭配 YC Meditation Music 助眠播放清單 · 支援一鍵儲存 IG 限動晚安卡',
      backToDeck: '返回晚安牌陣',
      downloadStory: '儲存 IG 限動晚安圖卡',
      copyShare: '複製分享文案',
      redrawBtn: '再抽一張指引',
      whisperLabel: '今夜晚安小語',
      shiftLabel: '睡前轉念 · 從緊繃走向安睡',
      releaseLabel: '放下此刻緊繃',
      restLabel: '進入深層安睡',
      affirmationLabel: '睡前默念肯定語（閉眼輕唸三遍）',
      copyShort: '複製',
      musicLabel: '今夜專屬助眠聲景 · YC Meditation Music',
      openOnYoutube: '在 YouTube 全螢幕聆聽',
      rescueKitLabel: '免費離線禮物 · 零廣告深眠',
      rescueKitTitle: '怕半夜被 YouTube 廣告吵醒嗎？',
      rescueKitDesc:
        '免費領取 3 首 90 分鐘無廣告深眠 MP3（-20 LUFS，支援飛航模式關螢幕播放）＋ 5 分鐘睡前關機卡。',
      rescueKitCta: '免費領取 3 首無廣告 MP3 →',
      openPlaylistOnYoutube: '在 YouTube 開啟完整助眠清單',
      subscribeChannel: '訂閱 YC Meditation Music',
      adBadge: '靜謐贊助位 · AD SLOT',
      adPlaceholderText:
        '此處預留 Google AdSense 響應式廣告位（不干擾助眠體驗）。需要時可於 data/config.js 開啟。',
      footerTagline: '願你今晚放下紛擾，安穩好眠 · Wishing you a calm mind and a deep, restful sleep tonight.',
      footerNote: '由 YC Meditation Music 製作，陪伴你溫柔放鬆與安心入眠',
      collectionTitle: '晚安療癒圖鑑',
      collectionProgress: (n, total) => `已點亮 ${n} / ${total} 張晚安卡，每晚回來建立屬於自己的睡前靜心儀式`,
      lockedName: '尚未翻開',
      playlistShuffleNote: '已啟用清單隨機播放 · 每次抽卡都會隨機挑選清單內影片，播完自動連播陪你入睡。',
      fallbackMusicNote: '此聲景目前先為你播放頻道精選助眠音樂（於 data/config.js 貼上對應播放清單網址後即自動隨機輪播）。',
      localFileNote: '提示：直接雙擊本機檔案開啟時，YouTube 播放器 API 會受瀏覽器限制；請點下方按鈕開啟，或部署上線後即可完整隨機播清單。',
      soundscapePairingSuffix: '助眠聲景',
      toastCopiedAffirmation: '已複製睡前肯定語，晚安好夢',
      toastCopiedShare: '已複製社群分享文案，可直接貼上 Threads / IG',
      toastStorySaved: '已儲存 1080×1920 高清晚安限動圖卡',
      toastStoryError: '圖卡產生時發生小狀況，請再試一次',
      installAppBtn: '加到手機桌面（像 App 一鍵開啟）',
      installGuideTitle: '將 YC 晚安抽卡加到手機桌面',
      installGuideSubtitle: '免費免下載商店，每晚從手機桌面全螢幕一鍵開啟抽卡。',
      installToastDone: '已將 YC Sleep 加到你的手機桌面囉！',
      installStepsIos: [
        '點擊 Safari 下方（或上方）的「分享」按鈕（方框加向上箭頭）。',
        '往下滑並點選「加入主畫面」。',
        '點右上角「新增」，YC 月亮圖示就會出現在手機桌面上！'
      ],
      installStepsOther: [
        '點擊瀏覽器右上角選單「⋮」（Chrome / Edge）或「分享」（Safari）。',
        '點選「安裝應用程式」或「加到主畫面」。',
        '完成後即可從桌面點 YC 月亮圖示，全螢幕直接抽今夜晚安卡！'
      ],
      datePrefix: '今夜時光 · ',
      shareTemplate: (card, soundscape) =>
        `今晚抽到的晚安療癒卡是【${card.roman}. ${card.name.zh}】\n` +
        `放下此刻緊繃：${card.release.zh}\n` +
        `進入深層安睡：${card.rest.zh}\n\n` +
        `睡前肯定語：「${card.affirmation.zh}」\n` +
        `今晚搭配 ${CONFIG.brand.channelName.en}（${CONFIG.brand.channelHandle}）的「${soundscape.badge.zh}」安心入眠 ✦ #助眠音樂 #失眠放鬆 #晚安語錄`
    }
  };

  let state = {
    lang: resolveInitialLang(),
    currentCard: null,
    currentMedia: null,
    lastPlaylistIndex: -1,
    ytPlayer: null,
    playerSessionId: 0,
    unlockedIds: loadUnlockedIds(),
    recentDrawIds: loadRecentDrawIds(),
    deferredInstallPrompt: null,
    breathingActive: false,
    breathingTimers: [],
    toastTimer: null
  };

  let ytApiPromise = null;

  // DOM References
  const els = {
    drawStage: document.getElementById('drawStage'),
    revealStage: document.getElementById('revealStage'),
    todayDateLabel: document.getElementById('todayDateLabel'),
    cardFan: document.getElementById('cardFan'),
    quickDrawBtn: document.getElementById('quickDrawBtn'),
    viewTodayCardBtn: document.getElementById('viewTodayCardBtn'),
    breathToggleBtn: document.getElementById('breathToggleBtn'),
    breathPanel: document.getElementById('breathPanel'),
    breathOrb: document.getElementById('breathOrb'),
    breathPrompt: document.getElementById('breathPrompt'),
    backToDeckBtn: document.getElementById('backToDeckBtn'),
    brandHomeBtn: document.getElementById('brandHomeBtn'),
    oracleCard3d: document.getElementById('oracleCard3d'),
    oracleCardFront: document.getElementById('oracleCardFront'),
    cardArtworkLayer: document.getElementById('cardArtworkLayer'),
    cardRoman: document.getElementById('cardRoman'),
    cardSoundscapeTag: document.getElementById('cardSoundscapeTag'),
    cardSymbolStage: document.getElementById('cardSymbolStage'),
    cardArchetype: document.getElementById('cardArchetype'),
    cardName: document.getElementById('cardName'),
    cardWhisper: document.getElementById('cardWhisper'),
    cardRelease: document.getElementById('cardRelease'),
    cardRest: document.getElementById('cardRest'),
    cardAffirmation: document.getElementById('cardAffirmation'),
    revealSoundscapePill: document.getElementById('revealSoundscapePill'),
    musicPanelHeading: document.getElementById('musicPanelHeading'),
    musicSubtitle: document.getElementById('musicSubtitle'),
    musicSoundscapeChip: document.getElementById('musicSoundscapeChip'),
    youtubePlayerMount: document.getElementById('youtubePlayerMount'),
    musicNote: document.getElementById('musicNote'),
    openYoutubeVideoLink: document.getElementById('openYoutubeVideoLink'),
    subscribeChannelLink: document.getElementById('subscribeChannelLink'),
    downloadStoryBtn: document.getElementById('downloadStoryBtn'),
    copyShareBtn: document.getElementById('copyShareBtn'),
    copyAffirmationBtn: document.getElementById('copyAffirmationBtn'),
    redrawBtn: document.getElementById('redrawBtn'),
    collectionBtn: document.getElementById('collectionBtn'),
    collectionCount: document.getElementById('collectionCount'),
    collectionModal: document.getElementById('collectionModal'),
    closeCollectionBtn: document.getElementById('closeCollectionBtn'),
    collectionGrid: document.getElementById('collectionGrid'),
    collectionProgressText: document.getElementById('collectionProgressText'),
    adSection: document.getElementById('adSection'),
    footerBrand: document.getElementById('footerBrand'),
    pwaInstallWrap: document.getElementById('pwaInstallWrap'),
    installAppBtn: document.getElementById('installAppBtn'),
    installGuideModal: document.getElementById('installGuideModal'),
    closeInstallGuideBtn: document.getElementById('closeInstallGuideBtn'),
    installStepsList: document.getElementById('installStepsList'),
    toast: document.getElementById('toast'),
    langButtons: document.querySelectorAll('.lang-btn')
  };

  function resolveInitialLang() {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    if (saved === 'en' || saved === 'zh') return saved;
    if (CONFIG.autoDetectLanguage && navigator.language) {
      return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
    }
    return CONFIG.defaultLang || 'en';
  }

  function loadUnlockedIds() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEYS.unlocked) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function loadRecentDrawIds() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEYS.recentDraws) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function recordRecentDraw(cardId) {
    state.recentDrawIds = [cardId, ...state.recentDrawIds.filter((id) => id !== cardId)].slice(
      0,
      RECENT_HISTORY_LIMIT
    );
    localStorage.setItem(STORAGE_KEYS.recentDraws, JSON.stringify(state.recentDrawIds));
  }

  function saveUnlockedId(cardId) {
    if (!state.unlockedIds.includes(cardId)) {
      state.unlockedIds.push(cardId);
      localStorage.setItem(STORAGE_KEYS.unlocked, JSON.stringify(state.unlockedIds));
    }
    updateCollectionBadge();
  }

  function getTodayKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getTodayDrawnCard() {
    try {
      const record = JSON.parse(localStorage.getItem(STORAGE_KEYS.todayDraw) || 'null');
      if (record && record.date === getTodayKey()) {
        return CARDS.find((c) => c.id === record.cardId) || null;
      }
    } catch {
      return null;
    }
    return null;
  }

  function saveTodayDrawnCard(cardId) {
    localStorage.setItem(
      STORAGE_KEYS.todayDraw,
      JSON.stringify({ date: getTodayKey(), cardId })
    );
    checkTodayButton();
  }

  // Parse YouTube Video ID from full URL, youtu.be link, embed URL, or raw 11-char ID
  function extractYoutubeId(input) {
    if (!input) return '';
    const trimmed = String(input).trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    const match = trimmed.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    return match ? match[1] : '';
  }

  // Parse YouTube Playlist ID from public playlist URL, Studio edit URL, watch URL with &list=, or raw ID
  function extractPlaylistId(input) {
    if (!input) return '';
    const trimmed = String(input).trim();
    if (/^(?:PL|UU|FL|RD|OLAK5uy_)[a-zA-Z0-9_-]{10,}$/.test(trimmed)) return trimmed;
    const listParam = trimmed.match(/[?&]list=([a-zA-Z0-9_-]{10,})/);
    if (listParam) return listParam[1];
    const studioPath = trimmed.match(/studio\.youtube\.com\/playlist\/([a-zA-Z0-9_-]{10,})/);
    return studioPath ? studioPath[1] : '';
  }

  function getSoundscape(card) {
    return (
      CONFIG.soundscapes[card.soundscapeKey] ||
      Object.values(CONFIG.soundscapes)[0]
    );
  }

  // Priority: 1) Soundscape playlist -> 2) Soundscape video pool -> 3) Global fallback playlist -> 4) Global fallback videos
  function resolveMediaForSoundscape(soundscape, excludeVideoId = '') {
    const ownPlaylistId = extractPlaylistId(soundscape.playlistUrl);
    if (ownPlaylistId) {
      return { type: 'playlist', playlistId: ownPlaylistId, videoId: '', isFallback: false };
    }

    const ownVideos = (soundscape.youtubeUrls || []).map(extractYoutubeId).filter(Boolean);
    if (ownVideos.length > 0) {
      const candidates =
        ownVideos.length > 1 && excludeVideoId
          ? ownVideos.filter((id) => id !== excludeVideoId)
          : ownVideos;
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      return { type: 'video', playlistId: '', videoId: chosen, isFallback: false };
    }

    const fallbackPlaylistId = extractPlaylistId(CONFIG.fallbackPlaylistUrl);
    if (fallbackPlaylistId) {
      return { type: 'playlist', playlistId: fallbackPlaylistId, videoId: '', isFallback: true };
    }

    const fallbackVideos = (CONFIG.fallbackYoutubeUrls || []).map(extractYoutubeId).filter(Boolean);
    if (fallbackVideos.length > 0) {
      const chosen = fallbackVideos[Math.floor(Math.random() * fallbackVideos.length)];
      return { type: 'video', playlistId: '', videoId: chosen, isFallback: true };
    }

    return { type: 'none', playlistId: '', videoId: '', isFallback: true };
  }

  // ==================== YOUTUBE IFRAME PLAYER API (RANDOM PLAYLIST SHUFFLE) ====================
  function loadYoutubeIframeApi() {
    if (window.YT && window.YT.Player) {
      return Promise.resolve(window.YT);
    }
    if (ytApiPromise) return ytApiPromise;

    ytApiPromise = new Promise((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        reject(new Error('YouTube IFrame API load timeout'));
      }, 4500);

      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        clearTimeout(timeoutId);
        if (typeof prevReady === 'function') prevReady();
        resolve(window.YT);
      };

      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        clearTimeout(timeoutId);
        reject(new Error('YouTube IFrame API failed to load'));
      };
      document.head.appendChild(script);
    }).catch((err) => {
      ytApiPromise = null;
      throw err;
    });

    return ytApiPromise;
  }

  function destroyYoutubePlayer() {
    state.playerSessionId += 1;
    if (state.ytPlayer) {
      try {
        if (typeof state.ytPlayer.stopVideo === 'function') state.ytPlayer.stopVideo();
        if (typeof state.ytPlayer.destroy === 'function') state.ytPlayer.destroy();
      } catch {
        // Ignore teardown errors
      }
      state.ytPlayer = null;
    }
    els.youtubePlayerMount.innerHTML = '';
  }

  function renderStaticIframe(media) {
    els.youtubePlayerMount.innerHTML = '';
    const autoParam = CONFIG.autoplayOnReveal ? '&autoplay=1' : '';
    let src = '';
    if (media.type === 'playlist' && media.playlistId) {
      src = `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(media.playlistId)}&rel=0&modestbranding=1${autoParam}`;
    } else if (media.type === 'video' && media.videoId) {
      src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(media.videoId)}?rel=0&modestbranding=1${autoParam}`;
    }
    if (!src) return;

    const iframe = document.createElement('iframe');
    iframe.title = 'YC Meditation Music Sleep Soundscape';
    iframe.src = src;
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    els.youtubePlayerMount.appendChild(iframe);
  }

  function mountMediaPlayer(media) {
    destroyYoutubePlayer();
    const sessionId = state.playerSessionId;
    const isFileProtocol = window.location.protocol === 'file:';
    const shouldAutoplay = CONFIG.autoplayOnReveal !== false;

    if (media.type !== 'playlist' || isFileProtocol) {
      renderStaticIframe(media);
      return;
    }

    // Playlist mode over HTTP/HTTPS: pick a random track, enable shuffle, and autoplay smoothly
    const innerDiv = document.createElement('div');
    innerDiv.id = `ytPlayerInner_${sessionId}`;
    els.youtubePlayerMount.appendChild(innerDiv);

    let hasRandomized = false;
    let shuffleReasserted = false;

    const syncCurrentVideoLink = (player) => {
      try {
        const vData = player.getVideoData && player.getVideoData();
        if (vData && vData.video_id) {
          media.videoId = vData.video_id;
          updateMusicLinksAndNotes();
        }
      } catch {
        // Ignore
      }
    };

    const applyRandomIndex = (player) => {
      if (hasRandomized || sessionId !== state.playerSessionId) return;
      const list = typeof player.getPlaylist === 'function' ? player.getPlaylist() : null;
      if (!Array.isArray(list) || list.length === 0) return;

      hasRandomized = true;
      let randIdx = Math.floor(Math.random() * list.length);
      if (list.length > 1 && randIdx === state.lastPlaylistIndex) {
        randIdx = (randIdx + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
      }
      state.lastPlaylistIndex = randIdx;

      try {
        player.setShuffle(true);
        player.setLoop(true);

        if (shouldAutoplay) {
          if (randIdx > 0) {
            player.loadPlaylist({
              listType: 'playlist',
              list: media.playlistId,
              index: randIdx
            });
          } else {
            player.playVideo();
          }
        } else if (randIdx > 0) {
          player.cuePlaylist({
            listType: 'playlist',
            list: media.playlistId,
            index: randIdx
          });
        }

        const pickedVid = list[randIdx];
        if (pickedVid) {
          media.videoId = pickedVid;
          updateMusicLinksAndNotes();
        }
      } catch {
        // Fallback silently; playlist still playable
      }
    };

    loadYoutubeIframeApi()
      .then((YT) => {
        if (sessionId !== state.playerSessionId) return;
        state.ytPlayer = new YT.Player(innerDiv.id, {
          width: '100%',
          height: '100%',
          playerVars: {
            listType: 'playlist',
            list: media.playlistId,
            rel: 0,
            modestbranding: 1,
            playsinline: 1
          },
          events: {
            onReady: (event) => {
              if (sessionId !== state.playerSessionId) return;
              applyRandomIndex(event.target);
            },
            onStateChange: (event) => {
              if (sessionId !== state.playerSessionId) return;
              // YT.PlayerState: PLAYING === 1, CUED === 5
              if (event.data === 5 && !hasRandomized) {
                applyRandomIndex(event.target);
                return;
              }
              if (event.data === 1 || event.data === 5) {
                if (!shuffleReasserted) {
                  shuffleReasserted = true;
                  try {
                    event.target.setShuffle(true);
                    event.target.setLoop(true);
                  } catch {
                    // Ignore
                  }
                }
                syncCurrentVideoLink(event.target);
              }
            }
          }
        });
      })
      .catch(() => {
        if (sessionId !== state.playerSessionId) return;
        renderStaticIframe(media);
      });
  }

  function updateMusicLinksAndNotes() {
    const media = state.currentMedia;
    if (!media) return;
    const dict = I18N[state.lang];
    const openBtnSpan = els.openYoutubeVideoLink.querySelector('span');

    if (media.type === 'playlist' && media.playlistId) {
      els.openYoutubeVideoLink.href = media.videoId
        ? `https://www.youtube.com/watch?v=${media.videoId}&list=${media.playlistId}`
        : `https://www.youtube.com/playlist?list=${media.playlistId}`;
      if (openBtnSpan) openBtnSpan.textContent = dict.openPlaylistOnYoutube;
    } else if (media.type === 'video' && media.videoId) {
      els.openYoutubeVideoLink.href = `https://www.youtube.com/watch?v=${media.videoId}`;
      if (openBtnSpan) openBtnSpan.textContent = dict.openOnYoutube;
    } else {
      els.openYoutubeVideoLink.href = CONFIG.brand.channelUrl;
      if (openBtnSpan) openBtnSpan.textContent = dict.openOnYoutube;
    }

    els.subscribeChannelLink.href = CONFIG.brand.channelUrl;

    const isFileProtocol = window.location.protocol === 'file:';
    if (isFileProtocol) {
      els.musicNote.textContent = dict.localFileNote;
    } else if (media.isFallback) {
      els.musicNote.textContent = dict.fallbackMusicNote;
    } else if (media.type === 'playlist') {
      els.musicNote.textContent = dict.playlistShuffleNote;
    } else {
      els.musicNote.textContent = '';
    }
  }

  // ==================== FAN DECK & CARD REVEAL ====================
  function renderFanDeck() {
    const fanSpecs = [
      { angle: -10, y: 14 },
      { angle: -5, y: 4 },
      { angle: 0, y: 0 },
      { angle: 5, y: 4 },
      { angle: 10, y: 14 }
    ];

    const backSigil = `
      <svg class="deck-card-sigil" viewBox="0 0 100 140" fill="none" aria-hidden="true">
        <circle cx="50" cy="70" r="32" stroke="currentColor" stroke-width="1" stroke-dasharray="2 4" opacity="0.65"/>
        <circle cx="50" cy="70" r="22" stroke="currentColor" stroke-width="1" opacity="0.85"/>
        <path d="M56 50A20 20 0 1 0 67 82A15.5 15.5 0 1 1 56 50Z" stroke="currentColor" stroke-width="1.3" fill="currentColor" fill-opacity="0.16"/>
        <path d="M50 22L52 28L58 30L52 32L50 38L48 32L42 30L48 28Z" fill="currentColor"/>
        <path d="M50 102L52 108L58 110L52 112L50 118L48 112L42 110L48 108Z" fill="currentColor" opacity="0.75"/>
      </svg>
    `;

    els.cardFan.innerHTML = '';
    fanSpecs.forEach((spec, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'deck-card';
      btn.setAttribute('role', 'listitem');
      btn.setAttribute(
        'aria-label',
        state.lang === 'zh' ? `抽取第 ${idx + 1} 張晚安卡` : `Draw sleep card ${idx + 1}`
      );
      btn.style.setProperty('--fan-angle', `${spec.angle}deg`);
      btn.style.setProperty('--fan-y', `${spec.y}px`);
      btn.innerHTML = backSigil;
      btn.addEventListener('click', () => handlePickCard(btn));
      els.cardFan.appendChild(btn);
    });
  }

  function pickRandomCard(excludeId = null) {
    const blocked = new Set(state.recentDrawIds);
    if (excludeId) blocked.add(excludeId);
    let pool = CARDS.filter((c) => !blocked.has(c.id));
    if (pool.length === 0) {
      pool = excludeId ? CARDS.filter((c) => c.id !== excludeId) : CARDS;
    }
    const index = Math.floor(Math.random() * pool.length);
    return pool[index];
  }

  function handlePickCard(cardEl) {
    stopBreathingRitual();
    if (cardEl) {
      cardEl.classList.add('is-picked');
    }
    const chosen = pickRandomCard(state.currentCard ? state.currentCard.id : null);
    setTimeout(() => {
      if (cardEl) cardEl.classList.remove('is-picked');
      revealCard(chosen, true);
    }, 280);
  }

  function revealCard(card, persistToday = false) {
    state.currentCard = card;
    const soundscape = getSoundscape(card);
    const prevVideoId = state.currentMedia ? state.currentMedia.videoId : '';
    state.currentMedia = resolveMediaForSoundscape(soundscape, prevVideoId);

    saveUnlockedId(card.id);
    recordRecentDraw(card.id);
    if (persistToday) {
      saveTodayDrawnCard(card.id);
    }

    renderCardDetails();
    mountMediaPlayer(state.currentMedia);

    els.drawStage.classList.add('is-hidden');
    els.revealStage.classList.remove('is-hidden');

    // Trigger 3D flip animation
    els.oracleCard3d.classList.remove('is-revealed');
    requestAnimationFrame(() => {
      setTimeout(() => {
        els.oracleCard3d.classList.add('is-revealed');
      }, 60);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderCardDetails() {
    const card = state.currentCard;
    if (!card) return;
    const lang = state.lang;
    const dict = I18N[lang];
    const soundscape = getSoundscape(card);

    els.cardRoman.textContent = card.roman;
    els.cardSoundscapeTag.textContent = soundscape.badge[lang];
    els.cardSymbolStage.innerHTML = SYMBOLS.getSvgMarkup(card.symbolKey, card.accentColor);

    const useArtwork = CONFIG.useCardArtwork !== false && Boolean(card.image);
    if (useArtwork) {
      els.oracleCardFront.classList.add('has-artwork');
      els.cardArtworkLayer.innerHTML =
        `<img class="card-artwork-img" src="${card.image}" alt="" loading="eager" />` +
        `<div class="card-artwork-scrim"></div>`;
    } else {
      els.oracleCardFront.classList.remove('has-artwork');
      els.cardArtworkLayer.innerHTML = '';
    }

    els.cardArchetype.textContent = card.archetype[lang];
    els.cardName.textContent = card.name[lang];

    els.cardWhisper.textContent = card.whisper[lang];
    els.cardRelease.textContent = card.release[lang];
    els.cardRest.textContent = card.rest[lang];
    els.cardAffirmation.textContent = card.affirmation[lang];
    els.revealSoundscapePill.textContent = `${soundscape.badge[lang]} · ${dict.soundscapePairingSuffix}`;

    els.musicPanelHeading.textContent = soundscape.title[lang];
    els.musicSubtitle.textContent = soundscape.subtitle[lang];
    els.musicSoundscapeChip.textContent = soundscape.badge[lang];

    updateMusicLinksAndNotes();
  }

  function returnToDeck() {
    els.revealStage.classList.add('is-hidden');
    els.drawStage.classList.remove('is-hidden');
    destroyYoutubePlayer();
    state.currentMedia = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== BREATHING RITUAL (10s) ====================
  function toggleBreathingRitual() {
    if (state.breathingActive) {
      stopBreathingRitual();
    } else {
      startBreathingRitual();
    }
  }

  function startBreathingRitual() {
    const dict = I18N[state.lang];
    state.breathingActive = true;
    els.breathPanel.classList.remove('is-hidden');
    els.breathToggleBtn.querySelector('span').textContent = dict.breathStopBtn;

    const runCycle = () => {
      if (!state.breathingActive) return;
      const d = I18N[state.lang];
      els.breathOrb.className = 'breath-ring breath-ring--inner is-inhale';
      els.breathPrompt.textContent = d.breathInhale;

      const t1 = setTimeout(() => {
        if (!state.breathingActive) return;
        els.breathOrb.className = 'breath-ring breath-ring--inner is-hold';
        els.breathPrompt.textContent = I18N[state.lang].breathHold;
      }, 4000);

      const t2 = setTimeout(() => {
        if (!state.breathingActive) return;
        els.breathOrb.className = 'breath-ring breath-ring--inner is-exhale';
        els.breathPrompt.textContent = I18N[state.lang].breathExhale;
      }, 6000);

      const t3 = setTimeout(() => {
        if (!state.breathingActive) return;
        els.breathPrompt.textContent = I18N[state.lang].breathDone;
        setTimeout(() => {
          if (state.breathingActive) runCycle();
        }, 1800);
      }, 10000);

      state.breathingTimers.push(t1, t2, t3);
    };

    runCycle();
  }

  function stopBreathingRitual() {
    state.breathingActive = false;
    state.breathingTimers.forEach((id) => clearTimeout(id));
    state.breathingTimers = [];
    els.breathPanel.classList.add('is-hidden');
    els.breathOrb.className = 'breath-ring breath-ring--inner';
    els.breathToggleBtn.querySelector('span').textContent = I18N[state.lang].breathBtn;
  }

  // ==================== BILINGUAL I18N ====================
  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem(STORAGE_KEYS.lang, lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (typeof dict[key] === 'string') {
        node.textContent = dict[key];
      }
    });

    if (state.breathingActive) {
      els.breathToggleBtn.querySelector('span').textContent = dict.breathStopBtn;
    }

    els.footerBrand.textContent = CONFIG.brand.name[lang];

    // Update date pill
    const now = new Date();
    const formattedDate =
      lang === 'zh'
        ? `${now.getFullYear()} 年 ${now.getMonth() + 1} 月 ${now.getDate()} 日`
        : now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    els.todayDateLabel.textContent = `${dict.datePrefix}${formattedDate}`;

    // Toggle active buttons
    els.langButtons.forEach((btn) => {
      const isCurrent = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });

    // Refresh dynamic regions without interrupting playback
    renderFanDeck();
    if (state.currentCard) {
      renderCardDetails();
    }
    if (!els.collectionModal.classList.contains('is-hidden')) {
      renderCollectionModal();
    }
    if (els.installGuideModal && !els.installGuideModal.classList.contains('is-hidden')) {
      renderInstallGuideSteps();
    }
  }

  // ==================== COLLECTION MODAL ====================
  function updateCollectionBadge() {
    els.collectionCount.textContent = `${state.unlockedIds.length}/${CARDS.length}`;
  }

  function renderCollectionModal() {
    const lang = state.lang;
    const dict = I18N[lang];
    els.collectionProgressText.textContent = dict.collectionProgress(
      state.unlockedIds.length,
      CARDS.length
    );

    els.collectionGrid.innerHTML = '';
    CARDS.forEach((card) => {
      const isUnlocked = state.unlockedIds.includes(card.id);
      const item = document.createElement('button');
      item.type = 'button';
      item.className = `collection-item ${isUnlocked ? 'is-unlocked' : 'is-locked'}`;
      item.disabled = !isUnlocked;

      const useArtwork = CONFIG.useCardArtwork !== false && Boolean(card.image);
      const thumbMarkup = isUnlocked
        ? useArtwork
          ? `<img src="${card.image}" alt="" loading="lazy" />`
          : SYMBOLS.getSvgMarkup(card.symbolKey, card.accentColor)
        : `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
             <circle cx="32" cy="32" r="24" stroke="#8B97BA" stroke-dasharray="3 4" stroke-width="1.2"/>
             <path d="M32 22L34 30L42 32L34 34L32 42L30 34L22 32L30 30Z" fill="#8B97BA" opacity="0.5"/>
           </svg>`;

      item.innerHTML = `
        <div class="collection-thumb">
          ${thumbMarkup}
        </div>
        <span class="collection-roman">${card.roman}</span>
        <span class="collection-name">${isUnlocked ? card.name[lang] : dict.lockedName}</span>
      `;

      if (isUnlocked) {
        item.addEventListener('click', () => {
          closeCollectionModal();
          revealCard(card, false);
        });
      }

      els.collectionGrid.appendChild(item);
    });
  }

  function openCollectionModal() {
    renderCollectionModal();
    els.collectionModal.classList.remove('is-hidden');
    els.closeCollectionBtn.focus();
  }

  function closeCollectionModal() {
    els.collectionModal.classList.add('is-hidden');
    els.collectionBtn.focus();
  }

  // ==================== UTILITIES ====================
  function checkTodayButton() {
    const todayCard = getTodayDrawnCard();
    els.viewTodayCardBtn.classList.toggle('is-hidden', !todayCard);
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('is-visible');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      els.toast.classList.remove('is-visible');
    }, 2800);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast(successMsg);
    }
  }

  // ==================== STARFIELD CANVAS ====================
  function initStarfield() {
    const canvas = document.getElementById('starfield');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars = [];
    let w = 0;
    let h = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(130, Math.floor((w * h) / 11000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.45 + 0.35,
        alpha: Math.random() * 0.65 + 0.2,
        speed: Math.random() * 0.008 + 0.003,
        phase: Math.random() * Math.PI * 2,
        tint: Math.random() > 0.76 ? '#E5BA6B' : '#DCE5FF'
      }));
      draw(0);
    }

    function draw(time) {
      ctx.clearRect(0, 0, w, h);
      stars.forEach((s) => {
        const twinkle = prefersReduced
          ? s.alpha
          : s.alpha * (0.55 + 0.45 * Math.sin(time * s.speed + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.tint;
        ctx.globalAlpha = twinkle;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (!prefersReduced) {
        requestAnimationFrame(draw);
      }
    }

    window.addEventListener('resize', resize);
    resize();
  }

  // ==================== AD SLOT VISIBILITY ====================
  function initAdSlot() {
    if (!CONFIG.ads.showPlaceholder && !CONFIG.ads.enabled) {
      els.adSection.classList.add('is-hidden');
    }
  }

  // ==================== PWA INSTALL & SERVICE WORKER ====================
  function isStandaloneMode() {
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  }

  function isIosDevice() {
    return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
  }

  function renderInstallGuideSteps() {
    if (!els.installStepsList) return;
    const dict = I18N[state.lang];
    const steps = isIosDevice() ? dict.installStepsIos : dict.installStepsOther;
    els.installStepsList.innerHTML = steps
      .map(
        (text, i) =>
          `<li><span class="install-step-num">${i + 1}</span><span>${text}</span></li>`
      )
      .join('');
  }

  function openInstallGuideModal() {
    renderInstallGuideSteps();
    els.installGuideModal.classList.remove('is-hidden');
    els.closeInstallGuideBtn.focus();
  }

  function closeInstallGuideModal() {
    els.installGuideModal.classList.add('is-hidden');
    if (els.installAppBtn) els.installAppBtn.focus();
  }

  function initPwaSupport() {
    if (isStandaloneMode() && els.pwaInstallWrap) {
      els.pwaInstallWrap.classList.add('is-hidden');
    }

    if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {
          // Silently ignore registration issues
        });
      });
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
    });

    window.addEventListener('appinstalled', () => {
      state.deferredInstallPrompt = null;
      if (els.pwaInstallWrap) els.pwaInstallWrap.classList.add('is-hidden');
      showToast(I18N[state.lang].installToastDone);
    });
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    els.langButtons.forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    els.quickDrawBtn.addEventListener('click', () => {
      const visibleCards = Array.from(els.cardFan.querySelectorAll('.deck-card')).filter(
        (el) => el.offsetParent !== null
      );
      const randomEl = visibleCards[Math.floor(Math.random() * visibleCards.length)];
      handlePickCard(randomEl);
    });

    els.viewTodayCardBtn.addEventListener('click', () => {
      const todayCard = getTodayDrawnCard();
      if (todayCard) revealCard(todayCard, false);
    });

    els.breathToggleBtn.addEventListener('click', toggleBreathingRitual);
    els.backToDeckBtn.addEventListener('click', returnToDeck);
    els.brandHomeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      returnToDeck();
    });

    els.redrawBtn.addEventListener('click', () => {
      const nextCard = pickRandomCard(state.currentCard ? state.currentCard.id : null);
      revealCard(nextCard, false);
    });

    els.copyAffirmationBtn.addEventListener('click', () => {
      if (!state.currentCard) return;
      copyText(state.currentCard.affirmation[state.lang], I18N[state.lang].toastCopiedAffirmation);
    });

    els.copyShareBtn.addEventListener('click', () => {
      if (!state.currentCard) return;
      const soundscape = getSoundscape(state.currentCard);
      const text = I18N[state.lang].shareTemplate(state.currentCard, soundscape);
      copyText(text, I18N[state.lang].toastCopiedShare);
    });

    els.downloadStoryBtn.addEventListener('click', async () => {
      if (!state.currentCard || !window.YC_STORY_CARD) return;
      const soundscape = getSoundscape(state.currentCard);
      try {
        await window.YC_STORY_CARD.download({
          card: state.currentCard,
          soundscape,
          lang: state.lang,
          brandName: CONFIG.brand.channelName.en,
          watermark: CONFIG.brand.watermark,
          useArtwork: CONFIG.useCardArtwork !== false
        });
        showToast(I18N[state.lang].toastStorySaved);
      } catch (err) {
        console.error(err);
        showToast(I18N[state.lang].toastStoryError);
      }
    });

    els.collectionBtn.addEventListener('click', openCollectionModal);
    els.closeCollectionBtn.addEventListener('click', closeCollectionModal);
    els.collectionModal.addEventListener('click', (e) => {
      if (e.target === els.collectionModal) closeCollectionModal();
    });

    if (els.installAppBtn) {
      els.installAppBtn.addEventListener('click', async () => {
        if (state.deferredInstallPrompt) {
          try {
            state.deferredInstallPrompt.prompt();
            await state.deferredInstallPrompt.userChoice;
          } catch {
            openInstallGuideModal();
          }
          state.deferredInstallPrompt = null;
        } else {
          openInstallGuideModal();
        }
      });
    }

    if (els.closeInstallGuideBtn) {
      els.closeInstallGuideBtn.addEventListener('click', closeInstallGuideModal);
    }

    if (els.installGuideModal) {
      els.installGuideModal.addEventListener('click', (e) => {
        if (e.target === els.installGuideModal) closeInstallGuideModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.collectionModal.classList.contains('is-hidden')) {
        closeCollectionModal();
      }
      if (
        e.key === 'Escape' &&
        els.installGuideModal &&
        !els.installGuideModal.classList.contains('is-hidden')
      ) {
        closeInstallGuideModal();
      }
    });
  }

  // Boot
  initStarfield();
  initAdSlot();
  initPwaSupport();
  updateCollectionBadge();
  checkTodayButton();
  applyLanguage(state.lang);
  bindEvents();
})();
