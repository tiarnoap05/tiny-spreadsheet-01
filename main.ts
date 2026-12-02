import{mkdirSync as k,readdirSync as d,readFileSync as r,writeFileSync as w}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:U='/output'}=process.env;
const F=c=>({e:c}),G=v=>v&&v.e,TH=v=>{throw v},FI=x=>isFinite(x)?x:TH(F(K)),fl=Math.floor,tr=Math.trunc,NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const V='#VALUE!',D='#DIV/0!',Y='#REF!',A='#N/A',K='#NUM!',H='#NAME?',C='#CIRC!';
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;G(v)&&TH(v);if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);m||TH(F(V));return m[2]?m[1]/100:+m[1]};
const T=v=>typeof v=='string'?v:v===null?'':G(v)?TH(v):typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:G(v)?TH(v):v===null?false:typeof v=='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:TH(F(V));
const R=v=>'nsb'.indexOf((typeof v)[0]);
const O=(a,b)=>{G(a)&&TH(a);G(b)&&TH(b);if(a===null|b===null)return 0;const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|([A-Z][1-9]\d{0,2}(?::[A-Z][1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){s=s.trim().replaceAll('$','');let i=0,c;const ad=()=>{if(i>=s.length)return c=null;TK.lastIndex=i;const m=TK.exec(s);if(!m)TH(0);i=TK.lastIndex;let g=0;while(m[++g]===undefined);c=[g>2?g-2:0,g===1?+m[1]:g===2?m[2].slice(1,-1).replaceAll('""','"'):g===4?m[4].toUpperCase():m[g]]};ad();const op=v=>c&&c[0]===3&&c[1]===v;const bn=(nx,ops)=>()=>{let a=nx();while(c&&c[0]===3&&ops.includes(c[1])){const o=c[1];ad();a=['b',o,a,nx()]}return a};const pr=()=>{const q=c;ad();!q&&TH(0);if(q[0]===0)return['l',q[1]];if(q[0]===1){const v=q[1].split(':'),h=z=>[z.charCodeAt()-64,+z.slice(1)],a=h(v[0]);if(v.length===1)return['r',a[0],a[1]];const b=h(v[1]);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}if(q[0]===2){if(op('(')){ad();const a=[];if(!op(')')){a.push(cm());while(op(',')){ad();a.push(cm())}}op(')')||TH(0);ad();return['f',q[1],a]}const b=q[1]==='TRUE';if(b||q[1]==='FALSE')return['l',b];return['x',q[1]]}if(q[1]!=='(')TH(0);const e=cm();op(')')||TH(0);ad();return e};const un=()=>op('-')||op('+')?['u',c[1],(ad(),un())]:pr();const pc=()=>{let a=un();while(op('%')){ad();a=['p',a]}return a};const pw=bn(pc,'^'),pd=bn(pw,'*/'),sm=bn(pd,'+-'),cc=bn(sm,'&'),cm=bn(cc,['=','<>','<','>','<=','>=']);const r=cm();c&&TH(0);return r}
let M,S=new Set();
function WB(text){M=[];const ord=[];for(const line of text.trim().split('\n')){const[l,s]=line.split('\t'),x={c:l.charCodeAt()-64,r:+l.slice(1),ref:l};if(s[0]==='='){x.a=P(s.slice(1));ord.push(x)}else x.v=s[0]==="'"?s.slice(1):({'TRUE':true,'FALSE':false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s));M[x.r*32+x.c]=x}return ord}
function get(c,r){const x=M[r*32+c];return x?x.v??(S.has(x)?F(C):(S.add(x),x.v=ev(x.a)??0,S.delete(x),x.v)):null}
const ev=n=>{try{const k=n[0];if(k==='l')return n[1];if(k==='r')return get(n[1],n[2]);if(k==='g')TH(F(V));if(k==='x')TH(F(H));if(k==='u')return n[1]==='+'?ev(n[2]):-N(ev(n[2]))||0;if(k==='p')return N(ev(n[1]))/100;if(k==='f')return(FN[n[1]]||(()=>{throw F(H)}))(n[2]);return BN(n[1],ev(n[2]),ev(n[3]))}catch(e){return e}};
function BN(op,a,b){if(op==='&')return T(a)+T(b);if('<=>'.includes(op[0])){const o=O(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}const x=N(a),y=N(b);if(op==='/')return y?FI(x/y):TH(F(D));if(op==='^')return FI(x===0?(y?y<0?TH(F(D)):0:TH(F(K))):x**y);return FI(op==='+'?x+y:op==='-'?x-y:x*y)}
const RC=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const CO=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o};
const NM=a=>{const o=[];for(const x of a){const q=RC(x);if(q)for(const v of CO(q)){G(v)&&TH(v);typeof v=='number'&&o.push(v)}else o.push(N(ev(x)))}return o};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null|G(x)|R(x)!==R(v))continue;const o=O(x,v);if(t===0){if(o===0)return k}else if(t*o<=0)f=k;else break}return f};
const AC=(a,l,h)=>{if(a.length<l||a.length>h)TH(F(V))};
const VR=a=>{const v=ev(a[0]);G(v)&&TH(v);if(v===null)TH(F(A));const q=RC(a[1]);q||TH(F(V));return[v,q]};
const FN={__proto__:null,
SUM:a=>FI(NM(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=NM(a);x.length||TH(F(D));return FI(x.reduce((s,v)=>s+v,0)/x.length)},
MIN:a=>{const x=NM(a);return x.length?Math.min(...x):0},
MAX:a=>{const x=NM(a);return x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=RC(x);if(q)for(const v of CO(q))n+=typeof v=='number';else{const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NR.test(v)}}return n},
IF:a=>{AC(a,2,3);return B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{AC(a,3,4);const[v,q]=VR(a);const col=tr(N(ev(a[2])));const ap=a[3]?B(ev(a[3])):true;if(col<1)TH(F(V));if(col>q[3]-q[1]+1)TH(F(Y));const k=LK(v,CO(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)TH(F(A));return get(q[1]+col-1,q[2]+k)},
INDEX:a=>{AC(a,2,3);const q=RC(a[0]);q||TH(F(V));let row=tr(N(ev(a[1]))),col=a[2]?tr(N(ev(a[2]))):1;if(!a[2]&&q[2]===q[4]&&q[3]>q[1])col=row,row=1;if(row<1|col<1)TH(F(V));if(row>q[4]-q[2]+1|col>q[3]-q[1]+1)TH(F(Y));return get(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{AC(a,2,3);const[v,q]=VR(a);let t=a[2]?Math.sign(tr(N(ev(a[2])))):1;if(q[2]!==q[4]&q[1]!==q[3])TH(F(A));const k=LK(v,CO(q),t);if(k<0)TH(F(A));return k+1},
CONCAT:a=>{let s='';for(const x of a){const q=RC(x);for(const v of q?CO(q):[ev(x)])s+=T(v)}return s},
LEFT:a=>SD(a,1),
RIGHT:a=>SD(a,0),
LEN:a=>{AC(a,1,1);return T(ev(a[0])).length},
DATE:a=>{AC(a,3,3);const[y,m,d]=a.map(x=>tr(N(ev(x))));const s=fl(Date.UTC(y,m-1,d)/864e5)+25569;if(y<1900|y>9999|s<61|s>2958465)TH(F(K));return s},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2),
};
function SD(a,l){AC(a,1,2);const t=T(ev(a[0]));const n=a[1]?tr(N(ev(a[1]))):1;if(n<0)TH(F(V));return l?t.slice(0,n):n?t.slice(-n):''}
function PT(a,k){AC(a,1,1);const n=fl(N(ev(a[0])));if(n<61||n>2958465)TH(F(K));const e=new Date((n-25569)*864e5);return[e.getUTCFullYear(),e.getUTCMonth()+1,e.getUTCDate()][k]}
const FV=v=>G(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v+'';
for(const id of d(I)){const ord=WB(r(I+'/'+id+'/workbook.txt','utf8'));k(U+'/'+id,{recursive:true});w(U+'/'+id+'/values.txt',ord.map(x=>x.ref+'\t'+FV(get(x.c,x.r))+'\n').join(''))}
