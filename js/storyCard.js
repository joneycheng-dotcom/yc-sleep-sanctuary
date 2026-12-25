/**
 * 1080×1920 IG 限動 / Threads 晚安分享圖卡產生器 (純前端 Canvas，零伺服器成本)
 * 品牌配色對齊 YC Meditation Music：Deep Blue (#0B1320 / #1A2840) + Warm Amber Gold (#E5BA6B) + Soft White (#F5F2EB)
 */

window.YC_STORY_CARD = {
  async download({ card, soundscape, lang, brandName, watermark, useArtwork = true }) {
    const W = 1080;
    const H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // 1. YC Brand Deep Blue Night Background Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#1A2840');
    bgGrad.addColorStop(0.45, '#0E182A');
    bgGrad.addColorStop(1, '#070D17');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle Warm Amber Moonlight Glow
    const topGlow = ctx.createRadialGradient(W / 2, 540, 40, W / 2, 540, 470);
    topGlow.addColorStop(0, 'rgba(229, 186, 107, 0.22)');
    topGlow.addColorStop(0.55, 'rgba(26, 40, 64, 0.16)');
    topGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = topGlow;
    ctx.fillRect(0, 0, W, H);

    // Deterministic Starfield
    let seed = parseInt(card.id, 10) * 97 + 13;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 110; i++) {
      const sx = rand() * W;
      const sy = rand() * H;
      const sr = rand() * 2.1 + 0.6;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fillStyle = rand() > 0.72 ? '#E5BA6B' : '#DCE5FF';
      ctx.globalAlpha = rand() * 0.52 + 0.18;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 2. Outer Warm Amber Frame
    this.drawRoundedRect(ctx, 64, 72, W - 128, H - 144, 42);
    ctx.strokeStyle = 'rgba(229, 186, 107, 0.36)';
    ctx.lineWidth = 2;
    ctx.stroke();

    this.drawRoundedRect(ctx, 84, 92, W - 168, H - 184, 30);
    ctx.strokeStyle = 'rgba(229, 186, 107, 0.16)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // 3. Top Header Meta
    ctx.textAlign = 'center';
    ctx.fillStyle = '#E5BA6B';
    ctx.font = '500 28px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
    ctx.fillText(
      lang === 'zh' ? '今夜睡前療癒指引 · 晚安好眠' : 'TONIGHT’S BEDTIME CALM CARD',
      W / 2,
      168
    );

    ctx.fillStyle = 'rgba(245, 242, 235, 0.78)';
    ctx.font = '500 26px "Cormorant Garamond", "Noto Serif TC", serif';
    ctx.fillText(`${card.roman}   ·   ${soundscape.badge[lang]}`, W / 2, 220);

    // 4. Card Artwork Portrait (falls back smoothly to SVG emblem if disabled or offline file://)
    let drewArtwork = false;
    if (useArtwork && card.image && window.location.protocol !== 'file:') {
      try {
        const artImg = await this.loadImage(card.image);
        const frameW = 836;
        const frameH = 416;
        const frameX = (W - frameW) / 2;
        const frameY = 256;

        ctx.save();
        this.drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 28);
        ctx.clip();

        // Cover-crop into horizontal-balanced cinematic window
        const imgRatio = artImg.width / artImg.height;
        const boxRatio = frameW / frameH;
        let drawW = frameW;
        let drawH = frameH;
        let offsetX = frameX;
        let offsetY = frameY;
        if (imgRatio > boxRatio) {
          drawW = frameH * imgRatio;
          offsetX = frameX - (drawW - frameW) / 2;
        } else {
          drawH = frameW / imgRatio;
          offsetY = frameY - (drawH - frameH) / 2;
        }
        ctx.drawImage(artImg, offsetX, offsetY, drawW, drawH);

        // Soft bottom vignette for seamless transition into title
        const scrim = ctx.createLinearGradient(0, frameY, 0, frameY + frameH);
        scrim.addColorStop(0, 'rgba(7, 13, 23, 0.12)');
        scrim.addColorStop(0.65, 'rgba(7, 13, 23, 0.08)');
        scrim.addColorStop(1, 'rgba(7, 13, 23, 0.56)');
        ctx.fillStyle = scrim;
        ctx.fillRect(frameX, frameY, frameW, frameH);
        ctx.restore();

        // Warm amber border around artwork window
        this.drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 28);
        ctx.strokeStyle = 'rgba(229, 186, 107, 0.45)';
        ctx.lineWidth = 2;
        ctx.stroke();

        drewArtwork = true;
      } catch {
        drewArtwork = false;
      }
    }

    if (!drewArtwork) {
      const svgMarkup = window.LUMINA_SYMBOLS.getSvgMarkup(card.symbolKey, card.accentColor);
      const svgImg = await this.loadSvgImage(svgMarkup);
      const emblemSize = 390;
      ctx.drawImage(svgImg, (W - emblemSize) / 2, 265, emblemSize, emblemSize);
    }

    // 5. Card Archetype & Title
    ctx.fillStyle = '#E5BA6B';
    ctx.font = '500 28px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
    ctx.fillText(card.archetype[lang].toUpperCase(), W / 2, 708);

    ctx.fillStyle = '#F5F2EB';
    ctx.font =
      lang === 'zh'
        ? '600 70px "Noto Serif TC", Georgia, serif'
        : '600 62px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(card.name[lang], W / 2, 796);

    // Divider line
    ctx.beginPath();
    ctx.moveTo(W / 2 - 120, 842);
    ctx.lineTo(W / 2 + 120, 842);
    ctx.strokeStyle = 'rgba(229, 186, 107, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 6. Tension -> Calm Unwind Boxes
    const boxX = 122;
    const boxW = W - 244;
    let cursorY = 895;

    // Release Box
    this.drawRoundedRect(ctx, boxX, cursorY, boxW, 192, 24);
    ctx.fillStyle = 'rgba(217, 162, 173, 0.11)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(217, 162, 173, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#F0C4CD';
    ctx.font = '600 25px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
    ctx.fillText(lang === 'zh' ? '放下此刻緊繃' : 'LET GO OF TONIGHT’S TENSION', boxX + 36, cursorY + 52);

    ctx.fillStyle = '#DCE2F2';
    ctx.font = '400 30px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
    this.drawWrappedText(ctx, card.release[lang], boxX + 36, cursorY + 104, boxW - 72, 44, lang, 2);

    cursorY += 224;

    // Rest Box
    this.drawRoundedRect(ctx, boxX, cursorY, boxW, 196, 24);
    ctx.fillStyle = 'rgba(124, 214, 196, 0.12)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(124, 214, 196, 0.34)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#9EEADD';
    ctx.font = '600 25px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
    ctx.fillText(lang === 'zh' ? '進入深層安睡' : 'REST INTO DEEP CALM', boxX + 36, cursorY + 52);

    ctx.fillStyle = '#F5F2EB';
    ctx.font = '400 30px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
    this.drawWrappedText(ctx, card.rest[lang], boxX + 36, cursorY + 104, boxW - 72, 44, lang, 2);

    cursorY += 248;

    // 7. Bedtime Affirmation Quote Block
    this.drawRoundedRect(ctx, boxX, cursorY, boxW, 250, 26);
    ctx.fillStyle = 'rgba(229, 186, 107, 0.09)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(229, 186, 107, 0.36)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#E5BA6B';
    ctx.font = '500 24px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
    ctx.fillText(
      lang === 'zh' ? '✦  睡前默念肯定語  ✦' : '✦  BEDTIME AFFIRMATION  ✦',
      W / 2,
      cursorY + 56
    );

    ctx.fillStyle = '#FFF5DC';
    ctx.font =
      lang === 'zh'
        ? '500 38px "Noto Serif TC", Georgia, serif'
        : 'italic 500 38px "Cormorant Garamond", Georgia, serif';
    this.drawCenteredWrappedText(
      ctx,
      lang === 'zh' ? `「${card.affirmation.zh}」` : `“${card.affirmation.en}”`,
      W / 2,
      cursorY + 124,
      boxW - 88,
      54,
      lang,
      3
    );

    // 8. Footer Watermark & Soundscape Pairing
    ctx.fillStyle = '#B8C2DE';
    ctx.font = '400 26px "Plus Jakarta Sans", "Noto Sans TC", sans-serif';
    ctx.fillText(
      lang === 'zh'
        ? `搭配「${soundscape.badge.zh}」助眠音樂安心入睡`
        : `Paired with ${soundscape.badge.en} Sleep Music`,
      W / 2,
      1686
    );

    ctx.fillStyle = '#E5BA6B';
    ctx.font = '500 28px "Cormorant Garamond", "Noto Serif TC", serif';
    ctx.fillText(`${brandName}  ·  ${watermark}`, W / 2, 1748);

    // Trigger PNG Download
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `yc-sleep-card-${card.id}-${lang}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },

  loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  },

  loadSvgImage(svgMarkup) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;
    });
  },

  drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  },

  wrapLines(ctx, text, maxWidth, lang) {
    const tokens = lang === 'zh' ? Array.from(text) : text.split(' ');
    const joiner = lang === 'zh' ? '' : ' ';
    const lines = [];
    let current = '';

    for (const token of tokens) {
      const test = current ? `${current}${joiner}${token}` : token;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = token;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  },

  drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, lang, maxLines = 3) {
    const lines = this.wrapLines(ctx, text, maxWidth, lang).slice(0, maxLines);
    lines.forEach((line, idx) => {
      ctx.fillText(line, x, y + idx * lineHeight);
    });
  },

  drawCenteredWrappedText(ctx, text, centerX, y, maxWidth, lineHeight, lang, maxLines = 3) {
    const lines = this.wrapLines(ctx, text, maxWidth, lang).slice(0, maxLines);
    lines.forEach((line, idx) => {
      ctx.fillText(line, centerX, y + idx * lineHeight);
    });
  }
};
