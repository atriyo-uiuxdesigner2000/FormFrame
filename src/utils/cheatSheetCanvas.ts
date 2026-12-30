import { BodyShapeProfile } from '../data/bodyShapes';
import { CalculationResult } from './calculator';

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + (line ? ' ' : '') + words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function measureWrappedHeight(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let lines = 1;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + (line ? ' ' : '') + words[i];
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      lines += 1;
      line = words[i];
    } else {
      line = testLine;
    }
  }
  return lines * lineHeight;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function downloadCheatSheetPng(
  profile: BodyShapeProfile,
  result: CalculationResult
): Promise<string | null> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise<void>((resolve) => setTimeout(resolve, 600)),
    ]);
  }

  const width = 1200;
  const colW = (width - 152 - 24) / 2;

  // Offscreen probe context to measure wrapped text heights accurately
  const probe = document.createElement('canvas').getContext('2d');
  if (!probe) return null;

  probe.font = '400 22px "Plus Jakarta Sans", system-ui, sans-serif';
  const taglineH = measureWrappedHeight(probe, profile.tagline, width - 152, 32);

  probe.font = '500 21px "Plus Jakarta Sans", system-ui, sans-serif';
  const goalTextH = measureWrappedHeight(probe, profile.coreStylingGoal, width - 212, 29);
  const goalCardH = Math.max(118, 66 + goalTextH + 22);

  const rowH = 248;

  probe.font = '400 15px "Plus Jakarta Sans", system-ui, sans-serif';
  let leftListH = 76;
  profile.quickShoppingChecklist.slice(0, 4).forEach((item) => {
    leftListH += measureWrappedHeight(probe, `✓  ${item}`, colW - 48, 22) + 12;
  });
  let rightListH = 76;
  profile.fitsToSkip.slice(0, 4).forEach((item) => {
    rightListH += measureWrappedHeight(probe, `→  ${item}`, colW - 48, 22) + 12;
  });
  const bottomBoxH = Math.max(300, Math.max(leftListH, rightListH) + 22);

  const height =
    208 +
    taglineH +
    14 +
    goalCardH +
    28 +
    92 +
    46 +
    30 +
    rowH * 2 +
    20 +
    44 +
    bottomBoxH +
    108;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Background Warm Ivory
  ctx.fillStyle = '#FAF9F6';
  ctx.fillRect(0, 0, width, height);

  // Outer Editorial Frame
  ctx.strokeStyle = '#E7E5E4';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, width - 72, height - 72);

  // Header Brand & Tag
  ctx.fillStyle = '#B45309';
  ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('FORMFRAME  ·  PERSONAL OUTFIT CHEAT SHEET', 76, 98);

  ctx.fillStyle = '#71717A';
  ctx.font = '500 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(
    `${profile.gender === 'women' ? "Women's" : "Men's"} Proportions · ${result.confidence}% Match`,
    width - 76,
    98
  );
  ctx.textAlign = 'left';

  // Divider
  ctx.strokeStyle = '#D6D3D1';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(76, 120);
  ctx.lineTo(width - 76, 120);
  ctx.stroke();

  // Shape Title
  ctx.fillStyle = '#18181B';
  ctx.font = '700 56px Georgia, "Playfair Display", serif';
  ctx.fillText(`${profile.name} Body Shape`, 76, 196);

  ctx.fillStyle = '#3F3F46';
  ctx.font = '400 22px "Plus Jakarta Sans", system-ui, sans-serif';
  let cursorY = wrapCanvasText(ctx, profile.tagline, 76, 238, width - 152, 32);

  // Core Styling Goal Card
  cursorY += 14;
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, 76, cursorY, width - 152, goalCardH, 12);
  ctx.fill();
  ctx.strokeStyle = '#E7E5E4';
  ctx.stroke();

  ctx.fillStyle = '#B45309';
  ctx.font = '700 15px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('CORE STYLING GOAL', 106, cursorY + 38);

  ctx.fillStyle = '#18181B';
  ctx.font = '500 21px "Plus Jakarta Sans", system-ui, sans-serif';
  wrapCanvasText(ctx, profile.coreStylingGoal, 106, cursorY + 72, width - 212, 29);

  cursorY += goalCardH + 28;

  // Metrics Bar
  const metrics = [
    { label: 'Waist-to-Hip Ratio', value: result.waistToHipRatio.toFixed(2) },
    { label: result.upperLabel, value: result.upperToLowerRatio.toFixed(2) },
    { label: 'Match Confidence', value: `${result.confidence}%` },
  ];
  const cardW = (width - 152 - 32) / 3;
  metrics.forEach((m, idx) => {
    const mx = 76 + idx * (cardW + 16);
    ctx.fillStyle = '#F4F1EA';
    drawRoundedRect(ctx, mx, cursorY, cardW, 92, 10);
    ctx.fill();
    ctx.fillStyle = '#52525B';
    ctx.font = '600 13px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(m.label.toUpperCase(), mx + 22, cursorY + 34);
    ctx.fillStyle = '#18181B';
    ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(m.value, mx + 22, cursorY + 70);
  });

  cursorY += 92 + 46;

  // 4 Wardrobe Categories in a 2x2 Grid
  ctx.fillStyle = '#18181B';
  ctx.font = '700 28px Georgia, "Playfair Display", serif';
  ctx.fillText('Wardrobe Blueprint', 76, cursorY);
  cursorY += 28;

  profile.categories.slice(0, 4).forEach((cat, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = 76 + col * (colW + 24);
    const by = cursorY + row * (rowH + 20);

    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, bx, by, colW, rowH, 12);
    ctx.fill();
    ctx.strokeStyle = '#E7E5E4';
    ctx.stroke();

    ctx.fillStyle = '#B45309';
    ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(cat.label, bx + 24, by + 38);

    let iy = by + 72;
    cat.picks.slice(0, 3).forEach((pick) => {
      ctx.fillStyle = '#18181B';
      ctx.font = '600 16px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(`• ${pick.name}`, bx + 24, iy);
      ctx.fillStyle = '#52525B';
      ctx.font = '400 14px "Plus Jakarta Sans", system-ui, sans-serif';
      const nextY = wrapCanvasText(
        ctx,
        pick.fitNote,
        bx + 38,
        iy + 21,
        colW - 64,
        19
      );
      iy = Math.max(iy + 48, nextY + 12);
    });
  });

  cursorY += rowH * 2 + 20 + 42;

  // Quick Shopping Checklist & Fits to Skip side by side
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, 76, cursorY, colW, bottomBoxH, 12);
  ctx.fill();
  ctx.strokeStyle = '#E7E5E4';
  ctx.stroke();

  ctx.fillStyle = '#18181B';
  ctx.font = '700 22px Georgia, "Playfair Display", serif';
  ctx.fillText('Quick Shopping Checklist', 100, cursorY + 42);

  let cy = cursorY + 78;
  ctx.font = '400 15px "Plus Jakarta Sans", system-ui, sans-serif';
  profile.quickShoppingChecklist.slice(0, 4).forEach((item) => {
    ctx.fillStyle = '#18181B';
    cy = wrapCanvasText(ctx, `✓  ${item}`, 100, cy, colW - 48, 22) + 12;
  });

  const rx = 76 + colW + 24;
  ctx.fillStyle = '#F4F1EA';
  drawRoundedRect(ctx, rx, cursorY, colW, bottomBoxH, 12);
  ctx.fill();
  ctx.strokeStyle = '#E7E5E4';
  ctx.stroke();

  ctx.fillStyle = '#18181B';
  ctx.font = '700 22px Georgia, "Playfair Display", serif';
  ctx.fillText('Fits to Skip (Smart Swaps)', rx + 24, cursorY + 42);

  let sy = cursorY + 78;
  ctx.font = '400 15px "Plus Jakarta Sans", system-ui, sans-serif';
  profile.fitsToSkip.slice(0, 4).forEach((item) => {
    ctx.fillStyle = '#3F3F46';
    sy = wrapCanvasText(ctx, `→  ${item}`, rx + 24, sy, colW - 48, 22) + 12;
  });

  // Footer note
  ctx.fillStyle = '#71717A';
  ctx.font = '500 14px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    'Generated privately on your device by FormFrame · Zero photo uploads',
    76,
    height - 58
  );

  const fileName = `formframe-${profile.gender}-${profile.id}-cheat-sheet.png`;

  return new Promise((resolve) => {
    const dataUrl = canvas.toDataURL('image/png');
    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) {
          triggerDownload(dataUrl, fileName);
          resolve(dataUrl);
          return;
        }
        const url = URL.createObjectURL(blob);
        triggerDownload(url, fileName);
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        resolve(dataUrl);
      }, 'image/png');
    } else {
      triggerDownload(dataUrl, fileName);
      resolve(dataUrl);
    }
  });
}

function triggerDownload(href: string, fileName: string) {
  const link = document.createElement('a');
  link.href = href;
  link.download = fileName;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
