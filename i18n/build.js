// genera js-en/ da js/: sostituisce solo letterali interi o segmenti delimitati da tag, virgolette o bordi
const a=require('acorn'),w=require('acorn-walk'),fs=require('fs'),path=require('path');process.chdir(path.join(__dirname,'..'));
const D=new Map();for(const f of ['en1','en2','en3','en4','en5'])for(const l of fs.readFileSync('i18n/'+f+'.txt','utf8').split('\n')){const i=l.indexOf(' => ');if(i>0)D.set(l.slice(0,i).trim(),l.slice(i+4).trim())}
const used=new Set(),left=new Map(),amb=new Map();
const LOW=new Set((process.env.X||'').split(','));
// chiavi di logica: parole che nel codice sono identificatori
const KEYS=new Set(['base','bowl']);
const TKEYS=new Set([...fs.readFileSync('js/tech.js','utf8').matchAll(/^ (\w+):\{/gm)].map(m=>m[1]));
const one=(s,f,ctx)=>{const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/),t=m[2];if(t&&D.has(t)){used.add(t);return m[1]+D.get(t)+m[3]}
  if(t&&/[A-Za-zÀ-ÿ]{2}/.test(t))(left.get(f)||left.set(f,new Set()).get(f)).add(ctx+'|'+t);return s};
function tr(s,f,k){ // k: 's' stringa, 't' pezzo di template
  if(/gl_|vec[234]|<svg|^M\d/.test(s))return s;
  if(!/[<>"]/.test(s))return one(s,f,k);
  let o='',i=0,inTag=0;const re=/<[^<>]*>|[^<>]+|[<>]/g;let m;const lt=s.indexOf('<'),gt=s.indexOf('>');inTag=gt>=0&&(lt<0||gt<lt)&&/["=\s]|^>/.test(s.slice(0,gt+1))?1:0;
  if(gt<0&&lt<0)inTag=/"/.test(s)?1:0;
  const attr=x=>x.replace(/((?:title|aria-label|alt)=")([^"]*)/g,(q,p,v)=>p+(v.trim()?one(v,f,'attr'):v)).replace(/^([^"=<>]+)(")/,(q,v,e)=>/[A-Za-zÀ-ÿ]{2}/.test(v)&&!/^\s*[a-z-]+=?$/.test(v)?one(v,f,'coda')+e:q);
  while((m=re.exec(s))){const x=m[0];if(x[0]==='<'&&x.length>1)o+=attr(x);else if(x==='<'){inTag=1;o+=x}else if(x==='>'){inTag=0;o+=x}else o+=inTag?attr(x):one(x,f,'html')}
  return o}
fs.rmSync('js-en',{recursive:true,force:true});fs.mkdirSync('js-en');
for(const f of fs.readdirSync('js')){let src=fs.readFileSync('js/'+f,'utf8');const t=a.parse(src,{ecmaVersion:2023}),E=[];const skip=[];
  for(const n of t.body)if(n.type==='VariableDeclaration'&&n.declarations.some(d=>/^(GOALS_V1|GOALS_V2|GID|KEYS)$/.test(d.id.name)))skip.push([n.start,n.end]);
  w.ancestor(t,{Literal(x,_,an){if(typeof x.value!=='string'||skip.some(([p,q])=>x.start>=p&&x.end<=q))return;const pa=an[an.length-2];if(pa.type==='Property'&&pa.key===x&&!pa.computed||(pa.type==='BinaryExpression'&&/^[=!]==?$/.test(pa.operator))||(pa.type==='MemberExpression'))return;if(f==='tech.js'&&/^[a-z]+$/.test(x.value)&&TKEYS.has(x.value))return;const y=tr(x.value,f,'s');if(y!==x.value)E.push([x.start,x.end,JSON.stringify(y)])},
   TemplateElement(x){const v=x.value.raw,y=tr(v,f,'t');if(y!==v)E.push([x.start,x.end,y])}});
  E.sort((p,q)=>q[0]-p[0]);for(const[p,q,y]of E)src=src.slice(0,p)+y+src.slice(q);
  src=src.replace(/\.replace\('\.',','\)/g,'').replace("toLocaleString('it'","toLocaleString('en-GB'");
  if(f==='ui.js')src=src.replace(/(court of talents"),\s*"Knowledge"/,'$1,"Science"');
  a.parse(src,{ecmaVersion:2023});fs.writeFileSync('js-en/'+f,src)}
{let h=fs.readFileSync('index.html','utf8');h=h.replace(/\/\*page\*\/[\s\S]*?\/\*fine\*\//,()=>'/*page*/'+JSON.stringify(JSON.parse(fs.readFileSync('i18n/page.json','utf8')))+'/*fine*/');fs.writeFileSync('index.html',h)}
if(process.argv[2]==='-v'){for(const[f,s]of left)console.log('##'+f+' '+[...s].filter(x=>!/^s\|[a-z0-9_:.#%-]+$/i.test(x)||/^s\|[A-ZÀ-Ý]/.test(x)).join(' ¦ '));console.log('INUTILI',[...D.keys()].filter(k=>!used.has(k)).join(' ¦ '))}
module.exports={D};
