const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../app.js');

test('首行作为标题，解析普通段落', () => {
  assert.deepEqual(app.parseText('标题\n说明文字'), { title: '标题', blocks: [{ type: 'p', text: '说明文字' }] });
});
test('项目符号连续聚合成列表', () => {
  assert.deepEqual(app.parseText('计划\n- 甲\n* 乙'), { title: '计划', blocks: [{ type: 'ul', items: [{ text: '甲', checked: null }, { text: '乙', checked: null }] }] });
});
test('编号和勾选任务按类型解析', () => {
  assert.deepEqual(app.parseText('计划\n3. 三\n4) 四\n[x] 完成\n[ ] 待办'), { title: '计划', blocks: [{ type: 'ol', items: [{ text: '三', number: 3 }, { text: '四', number: 4 }] }, { type: 'check', items: [{ text: '完成', checked: true }, { text: '待办', checked: false }] }] });
});
test('空行分隔列表块且 CRLF 可读', () => {
  assert.deepEqual(app.parseText('标题\r\n- 一\r\n\r\n- 二'), { title: '标题', blocks: [{ type: 'ul', items: [{ text: '一', checked: null }] }, { type: 'ul', items: [{ text: '二', checked: null }] }] });
});
test('空白输入和长度限制', () => {
  assert.deepEqual(app.parseText('  \n '), { title: '', blocks: [] });
  assert.equal(app.parseText('题\n' + '字'.repeat(6000)).blocks[0].text.length, app.MAX_LENGTH - 2);
});
test('分享编码保留中文、emoji 和换行', () => {
  const original = '深圳计划\n喝茶 ☕️\n𠮷';
  assert.equal(app.decodeShare(app.encodeShare(original)), original);
});
test('渲染使用 textContent，恶意标签不会成为 HTML', () => {
  const writes = [];
  const fakeDoc = { createElement(tag) { return { tag, children: [], set textContent(v) { this.text = v; writes.push(v); }, appendChild(x) { this.children.push(x); } }; } };
  const target = { children: [], replaceChildren() { this.children = []; }, appendChild(x) { this.children.push(x); } };
  app.render(app.parseText('标题\n<img src=x onerror=alert(1)>'), target, fakeDoc);
  assert.equal(target.children[0].text, '<img src=x onerror=alert(1)>');
  assert.ok(writes.includes('<img src=x onerror=alert(1)>'));
});
test('SVG 导出转义用户输入', () => {
  const svg = app.makeCardSvg({}, '<script>alert(1)</script>', '>&"', 'mint');
  assert.ok(!svg.includes('<script>'));
  assert.ok(svg.includes('&lt;script&gt;'));
});
