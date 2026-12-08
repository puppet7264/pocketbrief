(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (typeof document !== 'undefined') api.mount(document);
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const MAX_LENGTH = 5000;
  const EXAMPLES = {
    trip: '周末去海边\n周六 09:30 出发\n带水、防晒霜和充电宝\n- 先买早餐\n1. 到站后联系小林\n[ ] 确认天气',
    meeting: '产品周会 · 12月9日\n确定下周发布新版首页\n- 小林负责视觉稿，周五前完成\n- 阿杰整理用户反馈\n[ ] 周四安排一次设计评审',
    study: '本周学习计划\n每天留 30 分钟给自己\n- 周一：复习英语单词\n- 周三：看完一章 JavaScript\n[ ] 周末做一个小作品'
  };
  function parseText(raw) {
    const text = String(raw || '').slice(0, MAX_LENGTH).replace(/\r\n?/g, '\n').trim();
    if (!text) return { title: '', blocks: [] };
    const lines = text.split('\n');
    const title = lines.shift().trim().slice(0, 120) || '我的小抄';
    const blocks = [];
    let list = null;
    const flush = () => { if (list) { blocks.push(list); list = null; } };
    for (const line of lines) {
      const s = line.trim();
      if (!s) { flush(); continue; }
      let m;
      if ((m = s.match(/^[-*]\s+(.+)$/))) {
        if (!list || list.type !== 'ul') { flush(); list = { type: 'ul', items: [] }; }
        list.items.push({ text: m[1], checked: null });
      } else if ((m = s.match(/^(\d+)[.)]\s+(.+)$/))) {
        if (!list || list.type !== 'ol') { flush(); list = { type: 'ol', items: [] }; }
        list.items.push({ text: m[2], number: Number(m[1]) });
      } else if ((m = s.match(/^\[([ xX])\]\s*(.+)$/))) {
        if (!list || list.type !== 'check') { flush(); list = { type: 'check', items: [] }; }
        list.items.push({ text: m[2], checked: m[1].toLowerCase() === 'x' });
      } else {
        flush(); blocks.push({ type: 'p', text: s });
      }
    }
    flush();
    return { title, blocks };
  }
  function element(doc, tag, className, text) {
    const node = doc.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function render(parsed, target, doc) {
    target.replaceChildren();
    for (const block of parsed.blocks) {
      if (block.type === 'p') target.appendChild(element(doc, 'p', '', block.text));
      else {
        const list = element(doc, block.type === 'ol' ? 'ol' : 'ul', block.type === 'check' ? 'check-list' : '');
        if (block.type === 'ol' && block.items.length && block.items[0].number > 1) list.start = block.items[0].number;
        for (const item of block.items) {
          const li = element(doc, 'li', block.type === 'check' ? 'checkline' : '');
          if (block.type === 'check') {
            li.appendChild(element(doc, 'span', 'check-box', item.checked ? '✓' : ''));
            li.appendChild(element(doc, 'span', item.checked ? 'done' : '', item.text));
          } else li.textContent = item.text;
          list.appendChild(li);
        }
        target.appendChild(list);
      }
    }
  }
  function encodeShare(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = '';
    bytes.forEach(b => { binary += String.fromCharCode(b); });
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }
  function decodeShare(value) {
    const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(base64 + '='.repeat((4 - base64.length % 4) % 4));
    const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  }
  function makeCardSvg(card, title, content, theme) {
    const palette = { mint: ['#e4f1e7','#29483b'], peach: ['#fae9dc','#614333'], lavender: ['#ebe8f7','#443d66'], night: ['#263c4d','#ecf1f4'] }[theme] || ['#e4f1e7','#29483b'];
    const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    const lines = content.split('\n').filter(Boolean).slice(0, 18);
    const textRows = lines.map((line, i) => `<text x="52" y="${183 + i * 29}" font-size="19" fill="${palette[1]}">${esc(line.slice(0, 50))}</text>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="650" viewBox="0 0 900 650"><rect width="900" height="650" fill="#f5f7f3"/><rect x="75" y="55" width="750" height="540" rx="28" fill="${palette[0]}"/><text x="120" y="117" font-size="18" font-family="sans-serif" fill="${palette[1]}" opacity=".7">✳　我的小抄</text><text x="120" y="162" font-size="34" font-weight="700" font-family="sans-serif" fill="${palette[1]}">${esc(title.slice(0, 40))}</text><g font-family="sans-serif">${textRows}</g><text x="120" y="555" font-size="14" font-family="sans-serif" fill="${palette[1]}" opacity=".65">整理一下，轻松一点。　 ·　 POCKETBRIEF</text></svg>`;
  }
  function mount(doc) {
    const byId = id => doc.getElementById(id);
    const source = byId('source');
    if (!source) return;
    const titleNode = byId('card-title'), contentNode = byId('card-content'), card = byId('card'), counter = byId('char-count'), status = byId('status'), theme = byId('theme');
    const say = msg => { status.textContent = msg; };
    const update = () => {
      const parsed = parseText(source.value);
      titleNode.textContent = parsed.title || '一张清爽的小卡片';
      render(parsed, contentNode, doc);
      if (!source.value.trim()) contentNode.appendChild(element(doc, 'p', 'empty-hint', '在左边写下内容，卡片会即时出现。'));
      counter.textContent = `${source.value.length} / ${MAX_LENGTH}`;
      say('');
    };
    source.addEventListener('input', update);
    theme.addEventListener('change', () => { card.className = `brief-card theme-${theme.value}`; });
    doc.querySelectorAll('[data-example]').forEach(button => button.addEventListener('click', () => { source.value = EXAMPLES[button.dataset.example]; update(); }));
    byId('copy-text').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(source.value); say('文字已复制。'); }
      catch { source.focus(); source.select(); say('请按 Ctrl+C 或 ⌘C 复制选中的文字。'); }
    });
    byId('copy-link').addEventListener('click', async () => {
      if (!source.value.trim()) { say('先写一点内容，再生成分享链接。'); return; }
      const url = `${location.href.split('#')[0]}#brief=${encodeShare(source.value)}`;
      try { await navigator.clipboard.writeText(url); say('分享链接已复制；收到链接的人可以看到卡片内容。'); }
      catch { say('浏览器未允许复制，请检查剪贴板权限。'); }
    });
    byId('download').addEventListener('click', () => {
      if (!source.value.trim()) { say('先写一点内容，再下载图片。'); return; }
      const svg = makeCardSvg(card, titleNode.textContent, source.value, theme.value);
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob), a = doc.createElement('a');
      a.href = url; a.download = '今日小抄.svg'; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000); say('图片已生成并下载为 SVG。');
    });
    const hash = location.hash.match(/^#brief=([A-Za-z0-9_-]+)$/);
    if (hash) { try { source.value = decodeShare(hash[1]).slice(0, MAX_LENGTH); } catch { say('分享链接内容无法读取。'); } }
    update();
  }
  return { MAX_LENGTH, EXAMPLES, parseText, render, encodeShare, decodeShare, makeCardSvg, mount };
});
