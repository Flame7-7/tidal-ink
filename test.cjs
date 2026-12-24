const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html','utf8');
const fields = {};
for (const [,id,attrs] of html.matchAll(/id="(\w+)"([^>]*)>/g)) {
  const value = attrs.match(/value="(.*?)"/)?.[1];
  fields[id] = {value,defaultValue:value,selectedIndex:0};
}
let exported;
const document = {
  getElementById:id=>fields[id],
  createElement:()=>({click(){exported=this.href}})
};
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0], {
  document,Blob,URL:{createObjectURL:blob=>blob},setTimeout(){}
});
const preview = () => fields.art.innerHTML;
const initial = preview();
for (const [id,key,value] of [
  ['phrase','value','海 🌊 <script>'],
  ['lines','value','95'],
  ['swell','value','0'],
  ['palette','selectedIndex',3]
]) {
  fields[id][key]=value;
  fields[id].oninput();
  assert.notEqual(preview(),initial);
  assert.doesNotMatch(preview(),/NaN|undefined|Infinity|<script>/);
  fields.reset.onclick();
  assert.equal(preview(),initial);
}
fields.shuffle.onclick();
assert.notEqual(preview(),initial);
fields.save.onclick();
assert.equal(exported.type,'image/svg+xml');
exported.text().then(text=>{
  assert.equal(text,preview());
  if(process.argv.includes('--preview')) fs.writeFileSync('preview.svg',initial);
  else assert.equal(initial,fs.readFileSync('preview.svg','utf8'));
  console.log('Controls, reset, reproducibility and SVG export passed.');
});
