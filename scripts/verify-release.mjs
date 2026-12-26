import { access, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const root = new URL('../dist/', import.meta.url);
const required = ['index.html', 'assets'];
const failures = [];

for (const entry of required) {
  try { await access(new URL(entry, root)); }
  catch { failures.push(`Thiếu artifact bắt buộc: dist/${entry}`); }
}

let html = '';
try { html = await readFile(new URL('index.html', root), 'utf8'); }
catch { failures.push('Không đọc được dist/index.html'); }

if (html) {
  if (!/<html[^>]*lang=["']vi["']/i.test(html)) failures.push('HTML phải khai báo lang="vi".');
  if (!/<meta[^>]*name=["']viewport["']/i.test(html)) failures.push('Thiếu viewport meta cho thiết bị di động.');
  if (!/<title>[^<]+<\/title>/i.test(html)) failures.push('Thiếu title có nội dung.');
  if (!/assets\/[^"']+\.js/i.test(html)) failures.push('Không tìm thấy JavaScript bundle trong HTML.');
  if (!/assets\/[^"']+\.css/i.test(html)) failures.push('Không tìm thấy CSS bundle trong HTML.');
}

try {
  const assetNames = await readdir(new URL('assets/', root));
  if (!assetNames.some((name) => name.endsWith('.js'))) failures.push('Thư mục assets thiếu JavaScript.');
  if (!assetNames.some((name) => name.endsWith('.css'))) failures.push('Thư mục assets thiếu CSS.');
  if (assetNames.some((name) => name.endsWith('.map'))) failures.push('Release artifact không được chứa source map.');
} catch {
  failures.push('Không thể liệt kê dist/assets.');
}

if (failures.length) {
  console.error('Release artifact verification: FAIL');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log('Release artifact verification: PASS');
  console.log('- Vietnamese document metadata present');
  console.log('- Mobile viewport present');
  console.log('- Production JS and CSS bundles present');
  console.log('- No source maps included in release assets');
}
