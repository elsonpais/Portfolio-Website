const fs = require('fs');
const html = fs.readFileSync(process.argv[2] || 'D:/Elson Pais/Projects/Indent/return/index.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
console.log('count', scripts.length);
scripts.forEach((s, i) => {
  try {
    new Function(s);
    console.log('parse ok', i, s.length);
  } catch (e) {
    console.error('parse fail', i);
    console.error(e.message);
    const m = /:(\d+):(\d+)/.exec(e.stack || '');
    if (e instanceof SyntaxError) {
      const lines = s.split(/\n/);
      const match = /<anonymous>:(\d+)/.exec(e.stack || '');
      const line = match ? Number(match[1]) : 0;
      if (line) {
        console.error(lines.slice(Math.max(0, line - 3), line + 2).map((l, idx) => `${line - 2 + idx}| ${l}`).join('\n'));
      }
    }
  }
});
