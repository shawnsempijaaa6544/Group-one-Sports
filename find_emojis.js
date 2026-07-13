const fs = require('fs');
const path = require('path');
const dir = 'c:/Users/Administrator/Desktop/Group One Sports';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const emojis = new Set();
for (const f of files) {
  const content = fs.readFileSync(path.join(dir, f), 'utf-8');
  // Match surrogate pairs and emoji-like characters
  const matches = content.match(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}]/gu);
  if (matches) {
    matches.forEach(m => emojis.add(m));
  }
}

const out = [];
for (const e of emojis) {
  out.push(e + " : " + e.codePointAt(0).toString(16));
}
fs.writeFileSync(path.join(dir, 'emojis_list.txt'), out.join('\n'), 'utf-8');
