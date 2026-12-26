// ساخت data.json از data.js — فقط پس از تطبیق تغییرات با متن رسمی اجرا شود.
// node make_data.js "<یادداشت کوتاه تغییرات>" > data.json
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'data.js'), 'utf8');
const f = new Function(src + ';return {DATA_VERSION, LAST_CHECK, SOURCES, REQ_COLS, INSTR, GLOSSARY};');
const d = f();
const out = { schema: 1, version: d.DATA_VERSION, last_check: d.LAST_CHECK, note: process.argv[2] || '', sources: d.SOURCES, req_cols: d.REQ_COLS, instr: d.INSTR, glossary: d.GLOSSARY };
process.stdout.write(JSON.stringify(out));
