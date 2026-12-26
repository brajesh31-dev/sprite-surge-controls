import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {ITEMS,TARGET} from '../catalog.js';
const manifest=JSON.parse(await readFile('package.json','utf8'));
assert.ok(TARGET>=30&&TARGET<=300&&ITEMS.length<=TARGET);
assert.deepEqual(ITEMS.map(i=>i.slug).sort(),(await readdir('controls')).map(x=>x.replace(/\.js$/,'')).sort());
assert.equal(Object.keys(manifest.exports).length,ITEMS.length);
assert.equal(manifest.dependencies,undefined);
for(const item of ITEMS){const f='controls/'+item.slug+'.js',s=await readFile(f,'utf8');assert.equal(manifest.exports['./'+item.slug],'./'+f);assert.ok(s.includes('customElements.define('));assert.ok(s.includes('<style>'));assert.ok(!/\bimport\b\s*(?:\(|[\w{*])/.test(s),'external module '+f);assert.ok(!/\b(?:https?:\/\/|url\(\s*['"]?\/)/.test(s),'external URL '+f);execFileSync(process.execPath,['--check',f])}
console.log(ITEMS.length+' self-contained modules, zero runtime imports or external assets.');

// The parser is pure; a minimal element shim lets Node test it without a DOM.
if(ITEMS.some(x=>x.slug==='sprite-csv-validation')){
 globalThis.HTMLElement=class{};globalThis.customElements={get:()=>false,define(){}};
 const {parseSpriteCSV:f}=await import('../controls/sprite-csv-validation.js');
 assert.deepEqual(f('a,b\r\n"hello, world","he said ""hi"""\r\n'),[['a','b'],['hello, world','he said "hi"']]);
 assert.deepEqual(f('a,b\n"x\ny",z'),[['a','b'],['x\ny','z']]);
 assert.throws(()=>f('a,b\n1'));assert.throws(()=>f('"a'));assert.throws(()=>f('"a"e,b'));
 assert.deepEqual(f('a,'),[['a','']]);assert.deepEqual(f(''),[]);
 delete globalThis.HTMLElement;delete globalThis.customElements;
 console.log('Strict CSV parser: seven edge cases passed.');
}
