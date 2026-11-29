/* 呆呆柚 / 멍유자 — 无外部库 1080×1350 Canvas 结果卡生成与分享（课件 P31） */
(function (global) {
  'use strict';

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const chars = Array.from(String(text || ''));
    let line = '';
    const lines = [];
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (ch === '\n') {
        lines.push(line);
        line = '';
        continue;
      }
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line.length > 0) {
        lines.push(line);
        line = ch;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);

    const capped = lines.slice(0, maxLines || lines.length);
    if (maxLines && lines.length > maxLines) {
      const last = capped[maxLines - 1];
      capped[maxLines - 1] = last.slice(0, Math.max(0, last.length - 1)) + '…';
    }
    capped.forEach((ln, idx) => {
      ctx.fillText(ln, x, y + idx * lineHeight);
    });
    return capped.length;
  }

  function drawDecorations(ctx, W, H, theme) {
    // 柔和奶油底色与顶部柚子暖光
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    if (theme === 'night') {
      bg.addColorStop(0, '#FFF6D1');
      bg.addColorStop(0.55, '#FFFDF5');
      bg.addColorStop(1, '#F5F9EA');
    } else {
      bg.addColorStop(0, '#FFF1B8');
      bg.addColorStop(0.5, '#FFFDF5');
      bg.addColorStop(1, '#EEF7DF');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 柔和手绘波点背景
    ctx.fillStyle = 'rgba(246, 213, 78, 0.22)';
    const dots = [
      [110, 140, 68], [970, 180, 92], [140, 1180, 84],
      [960, 1140, 74], [910, 520, 42], [160, 620, 36]
    ];
    dots.forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // 绿色小叶子点缀
    ctx.fillStyle = 'rgba(118, 168, 50, 0.16)';
    [
      [210, 110, 32, -0.4],
      [880, 100, 28, 0.5],
      [120, 940, 26, 0.3],
      [950, 880, 30, -0.5]
    ].forEach(([x, y, s, rot]) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, s, s * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // 内框卡片
    ctx.save();
    ctx.shadowColor = 'rgba(62, 46, 34, 0.10)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 16;
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, 72, 72, W - 144, H - 144, 48);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = '#F2DE8A';
    ctx.lineWidth = 4;
    roundRect(ctx, 72, 72, W - 144, H - 144, 48);
    ctx.stroke();
  }

  async function renderGoodnightCard(opts) {
    const W = 1080;
    const H = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const fontFamily = '"Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans KR", "Apple SD Gothic Neo", -apple-system, sans-serif';

    drawDecorations(ctx, W, H, 'night');

    // 顶部徽章
    ctx.fillStyle = '#FFF3C4';
    roundRect(ctx, 320, 126, 440, 62, 31);
    ctx.fill();
    ctx.fillStyle = '#5B4326';
    ctx.font = `700 28px ${fontFamily}`;
    ctx.textAlign = 'center';
    ctx.fillText(opts.badge || '🌙 晚安柚子签', W / 2, 167);

    // 日期
    ctx.fillStyle = '#7A634D';
    ctx.font = `600 30px ${fontFamily}`;
    ctx.fillText(opts.dateStr || '', W / 2, 236);

    // 角色圆光背景
    ctx.fillStyle = '#FFF9E2';
    ctx.beginPath();
    ctx.arc(W / 2, 470, 200, 0, Math.PI * 2);
    ctx.fill();

    // 角色图像
    const charImg = await loadImage(opts.imageSrc);
    if (charImg) {
      const box = 380;
      const ratio = Math.min(box / charImg.width, box / charImg.height);
      const dw = charImg.width * ratio;
      const dh = charImg.height * ratio;
      ctx.drawImage(charImg, (W - dw) / 2, 470 - dh / 2, dw, dh);
    }

    // 心情印章徽章
    ctx.fillStyle = '#EAF5D6';
    roundRect(ctx, 355, 686, 370, 68, 34);
    ctx.fill();
    ctx.fillStyle = '#3F6516';
    ctx.font = `700 32px ${fontFamily}`;
    ctx.fillText(`${opts.moodEmoji || '🍋'}  ${opts.moodLabel || ''}`, W / 2, 731);

    // 用户今日一句话卡片
    ctx.fillStyle = '#FFFDF5';
    roundRect(ctx, 132, 790, W - 264, 186, 28);
    ctx.fill();
    ctx.strokeStyle = '#F3E3A5';
    ctx.lineWidth = 3;
    roundRect(ctx, 132, 790, W - 264, 186, 28);
    ctx.stroke();

    ctx.fillStyle = '#3E2E22';
    ctx.font = `600 34px ${fontFamily}`;
    ctx.textAlign = 'center';
    drawWrappedText(ctx, `“${opts.note || ''}”`, W / 2, 856, W - 340, 50, 3);

    // 呆呆柚的晚安寄语
    ctx.fillStyle = '#6A533E';
    ctx.font = `500 30px ${fontFamily}`;
    drawWrappedText(ctx, opts.quote || '', W / 2, 1046, W - 300, 46, 3);

    // 底部统计 + 应用名与角色名小字
    ctx.strokeStyle = '#F2E7C8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(160, 1170);
    ctx.lineTo(W - 160, 1170);
    ctx.stroke();

    ctx.fillStyle = '#8A735D';
    ctx.font = `600 26px ${fontFamily}`;
    ctx.fillText(opts.footerStats || '', W / 2, 1212);

    ctx.fillStyle = '#A68E74';
    ctx.font = `500 24px ${fontFamily}`;
    ctx.fillText(opts.footerBrand || '柚子晚安电台 · 呆呆柚', W / 2, 1252);

    return canvas;
  }

  async function renderGameCard(opts) {
    const W = 1080;
    const H = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const fontFamily = '"Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans KR", "Apple SD Gothic Neo", -apple-system, sans-serif';

    drawDecorations(ctx, W, H, 'game');

    // 顶部徽章
    ctx.fillStyle = '#EAF5D6';
    roundRect(ctx, 290, 126, 500, 64, 32);
    ctx.fill();
    ctx.fillStyle = '#3F6516';
    ctx.font = `700 28px ${fontFamily}`;
    ctx.textAlign = 'center';
    ctx.fillText(opts.badge || '🍬 元气投喂战绩卡', W / 2, 168);

    // 角色图像
    ctx.fillStyle = '#FFF9E2';
    ctx.beginPath();
    ctx.arc(W / 2, 420, 195, 0, Math.PI * 2);
    ctx.fill();

    const charImg = await loadImage(opts.imageSrc);
    if (charImg) {
      const box = 370;
      const ratio = Math.min(box / charImg.width, box / charImg.height);
      const dw = charImg.width * ratio;
      const dh = charImg.height * ratio;
      ctx.drawImage(charImg, (W - dw) / 2, 420 - dh / 2, dw, dh);
    }

    // 核心大数字
    ctx.fillStyle = '#3E2E22';
    ctx.font = `800 108px ${fontFamily}`;
    ctx.fillText(`${opts.score}`, W / 2, 725);

    ctx.fillStyle = '#6A533E';
    ctx.font = `700 34px ${fontFamily}`;
    ctx.fillText(opts.scoreSub || '30 秒内安抚的小镇朋友', W / 2, 778);

    // 三项数据卡
    const boxY = 824;
    const boxW = 266;
    const gap = 24;
    const startX = (W - (boxW * 3 + gap * 2)) / 2;
    const stats = opts.stats || [];
    stats.forEach((st, idx) => {
      const x = startX + idx * (boxW + gap);
      ctx.fillStyle = '#FFFDF5';
      roundRect(ctx, x, boxY, boxW, 134, 24);
      ctx.fill();
      ctx.strokeStyle = '#F2DE8A';
      ctx.lineWidth = 3;
      roundRect(ctx, x, boxY, boxW, 134, 24);
      ctx.stroke();

      ctx.fillStyle = '#3F6516';
      ctx.font = `800 42px ${fontFamily}`;
      ctx.fillText(String(st.value), x + boxW / 2, boxY + 66);

      ctx.fillStyle = '#7A634D';
      ctx.font = `600 24px ${fontFamily}`;
      ctx.fillText(String(st.label), x + boxW / 2, boxY + 108);
    });

    // 呆呆柚评价气泡
    ctx.fillStyle = '#FFF8DC';
    roundRect(ctx, 132, 996, W - 264, 152, 28);
    ctx.fill();
    ctx.fillStyle = '#4A3728';
    ctx.font = `600 30px ${fontFamily}`;
    drawWrappedText(ctx, opts.quote || '', W / 2, 1054, W - 320, 46, 3);

    // 底部小字（应用名 + 角色名）
    ctx.fillStyle = '#A68E74';
    ctx.font = `600 25px ${fontFamily}`;
    ctx.fillText(opts.footerBrand || '给疲惫朋友递柚子干 · 呆呆柚', W / 2, 1236);

    return canvas;
  }

  async function saveOrShareCanvas(canvas, filename, shareTitle) {
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) return false;

    // 手机端优先调用 Web Share（课件 P31）
    if (navigator.canShare && typeof File !== 'undefined') {
      try {
        const file = new File([blob], filename, { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: shareTitle || filename,
            files: [file]
          });
          return true;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return false;
      }
    }

    // 桌面端或不支持文件分享时直接 PNG 下载
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return true;
  }

  global.DAIDAIYOU_CARD = {
    renderGoodnightCard,
    renderGameCard,
    saveOrShareCanvas
  };
})(window);
