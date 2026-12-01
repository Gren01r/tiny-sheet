import fs from "node:fs";
const IN=process.env.MAKEFUN_INPUT_DIR,OUT=process.env.MAKEFUN_OUTPUT_DIR,M=Math;
const E=c=>({e:c}),isE=v=>v!==null&&typeof v=="object",TH=v=>{if(isE(v))throw v;return v};
const VE=E("#VALUE!"),NA=E("#N/A"),NM=E("#NAME?"),RE=E("#REF!"),DV=E("#DIV/0!"),NU=E("#NUM!"),CI=E("#CIRC!");
function RI(a,b){let c1=a.charCodeAt(0)-65,r1=+a.slice(1),c2=b.charCodeAt(0)-65,r2=+b.slice(1);if(c1>c2)[c1,c2]=[c2,c1];if(r1>r2)[r1,r2]=[r2,r1];const l=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)l.push(String.fromCharCode(65+c)+r);return{l,w:c2-c1+1,h:r2-r1+1}}
const AC=a=>a.k=="r"?{l:[a.r],w:1,h:1}:a.k=="g"?RI(a.a,a.b):null;
const TK=s=>s.match(/"([^"]|"")*"|\d+(\.\d+)?|\$?[A-Za-z][\w$]*|<=|>=|<>|\S/g);
function parse(s){const t=TK(s);let p=0;const PC={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function EX(mn){let l=PS();while(t[p]in PC&&PC[t[p]]>=mn){const o=t[p++];l={k:"x",o,l,r:EX(PC[o]+1)}}return l}
function PS(){let l=UN();while(t[p]=="%"){p++;l={k:"x",o:"/",l,r:{k:"v",v:100}}}return l}
function UN(){if(t[p]=="-"){p++;return{k:"x",o:"-",l:{k:"v",v:0},r:UN()}}if(t[p]=="+"){p++;return UN()}return PR()}
function RN(w){const m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);return m?m[1].toUpperCase()+(+m[2]):null}
function PR(){const w=t[p++];if(!w)return{k:"v",v:NM};if(w[0]=='"')return{k:"v",v:w.slice(1,-1).replace(/""/g,'"')};if(/\d/.test(w[0]))return{k:"v",v:+w};if(w=="("){const x=EX(0);p++;return{k:"q",x}}if(t[p]=="("){p++;const a=[];if(t[p]!=")"){a.push(EX(0));while(t[p]==","){p++;a.push(EX(0))}}p++;return{k:"c",f:w.toUpperCase(),a}}if(w=="TRUE")return{k:"v",v:true};if(w=="FALSE")return{k:"v",v:false};const r=RN(w);if(r!==null){if(t[p]==":"){p++;return{k:"g",a:r,b:RN(t[p++])}}return{k:"r",r}}return{k:"v",v:NM}}
return EX(0)}
function RO(n,o){if(n.k=="r")o.add(n.r);else if(n.k=="g")for(const r of RI(n.a,n.b).l)o.add(r);else if(n.k=="x"){RO(n.l,o);RO(n.r,o)}else if(n.k=="q")RO(n.x,o);else if(n.k=="c")for(const a of n.a)RO(a,o)}
function N(v){if(isE(v))return v;if(typeof v=="number")return v;if(typeof v=="boolean")return v?1:0;if(v===null)return 0;const s=v.trim(),m=/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?(%?)$/.exec(s);if(!m)return VE;let n=parseFloat(s);if(m[4])n/=100;return isFinite(n)?n:NU}
function T(v){if(isE(v))return v;if(v===null)return"";if(typeof v=="boolean")return v?"TRUE":"FALSE";if(typeof v=="number")return String(Number(v.toPrecision(15)));return v}
function B(v){if(isE(v))return v;if(typeof v=="boolean")return v;if(typeof v=="number")return v!==0;if(v===null)return false;const u=v.toUpperCase();return u=="TRUE"?true:u=="FALSE"?false:VE}
const RK=v=>typeof v=="number"?0:typeof v=="string"?1:2;
const NZ=(v,o)=>v===null?(typeof o=="number"?0:typeof o=="string"?"":false):v;
function CC(a,b){a=NZ(a,b);b=NZ(b,a);const x=RK(a)-RK(b);if(x)return x<0?-1:1;if(typeof a=="number")return a<b?-1:a>b?1:0;if(typeof a=="string"){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a===b?0:a?1:-1}
function LK(l,val,ty){let f=-1;for(let i=0;i<l.length;i++){const c=l[i];if(c===null||isE(c)||RK(c)!==RK(val))continue;const m=CC(c,val);if(ty==0){if(!m)return i}else if(ty==1){if(m>0)break;f=i}else{if(m<0)break;f=i}}return f}
let G;
function CV(r){const c=G.C[r];if(!c)return null;if(!c.f)return c.v;if(G.Y.has(r))return CI;if(r in G.M)return G.M[r];let v;try{v=EV(G.A[r])}catch(e){v=e}G.M[r]=v;return v}
function EV(n){switch(n.k){case"v":return n.v;case"q":return EV(n.x);case"r":return CV(n.r);case"g":return VE;case"x":return EB(n);case"c":return EC(n)}return VE}
function EB(n){const l=TH(EV(n.l)),r=TH(EV(n.r)),o=n.o;if(o=="&")return T(l)+T(r);if(!"+-*/^".includes(o)){const c=CC(l,r);return o=="="?c===0:o=="<>"?c!==0:o=="<"?c<0:o==">"?c>0:o=="<="?c<=0:c>=0}const a=TH(N(l)),b=TH(N(r));let v;if(o=="/"){if(b===0)return DV;v=a/b}else if(o=="^"){if(a===0&&b===0)return NU;if(a===0&&b<0)return DV;v=M.pow(a,b);if(v!==v)return NU}else v=o=="+"?a+b:o=="-"?a-b:a*b;return isFinite(v)?v:NU}
function IA(a){return M.trunc(TH(N(EV(a))))}
function IT(a,fc,fv){const c=AC(a);if(c)for(const r of c.l)fc(CV(r));else fv(EV(a))}
function EC(n){const f=n.f,A=n.a,AR=(lo,hi)=>A.length<lo||A.length>hi,RA=a=>{const r=AC(a);if(!r)throw VE;return r};
if(f=="SUM"||f=="AVERAGE"||f=="MIN"||f=="MAX"){if(!A.length)return VE;const nums=[];for(const a of A)IT(a,v=>{if(isE(v))throw v;if(typeof v=="number")nums.push(v)},v=>nums.push(TH(N(v))));if(f=="MIN"||f=="MAX")return nums.length?M[f=="MIN"?"min":"max"](...nums):0;let s=0;for(const x of nums)if(!isFinite(s+=x))return NU;if(f=="SUM")return s;return nums.length?s/nums.length:DV}
if(f=="COUNT"){if(!A.length)return VE;let cnt=0;for(const a of A)try{IT(a,v=>{if(typeof v=="number")cnt++},v=>{if(v!==null&&!isE(v)&&(typeof v=="boolean"||!isE(N(v))))cnt++})}catch(e){}return cnt}
if(f=="IF"){if(AR(2,3))return VE;const b=TH(B(EV(A[0])));return b?EV(A[1]):A.length==3?EV(A[2]):false}
if(f=="VLOOKUP"){if(AR(3,4))return VE;const val=TH(EV(A[0]));if(val===null)return NA;const tbl=RA(A[1]),col=IA(A[2]);let approx=true;if(A.length==4)approx=TH(B(EV(A[3])));if(col<1)return VE;if(col>tbl.w)return RE;const idx=LK(tbl.l.filter((_,i)=>i%tbl.w==0).map(r=>CV(r)),val,approx?1:0);return idx<0?NA:CV(tbl.l[idx*tbl.w+col-1])}
if(f=="INDEX"){if(AR(2,3))return VE;const rg=RA(A[0]);let row=IA(A[1]),col=1;if(A.length==3)col=IA(A[2]);else if(rg.h==1&&rg.w>1){col=row;row=1}if(row<1||col<1)return VE;if(row>rg.h||col>rg.w)return RE;return CV(rg.l[(row-1)*rg.w+col-1])}
if(f=="MATCH"){if(AR(2,3))return VE;const val=TH(EV(A[0]));if(val===null)return NA;const rg=RA(A[1]);let type=1;if(A.length==3)type=M.sign(IA(A[2]));if(rg.h>1&&rg.w>1)return NA;const idx=LK(rg.l.map(r=>CV(r)),val,type);return idx<0?NA:idx+1}
if(f=="CONCAT"){if(!A.length)return VE;let out="";for(const a of A)IT(a,v=>{if(isE(v))throw v;out+=T(v)},v=>out+=T(TH(v)));return out}
if(f=="LEFT"||f=="RIGHT"){if(AR(1,2))return VE;const t=T(TH(EV(A[0])));let cnt=1;if(A.length==2)cnt=IA(A[1]);if(cnt<0)return VE;return f=="LEFT"?t.slice(0,cnt):cnt>=t.length?t:t.slice(t.length-cnt)}
if(f=="LEN"){if(A.length!==1)return VE;return T(TH(EV(A[0]))).length}
if(f=="DATE"){if(A.length!==3)return VE;const y=IA(A[0]),m=IA(A[1]),d=IA(A[2]);if(y<1900||y>9999)return NU;const serial=Date.UTC(y,m-1,d)/864e5+25569;return serial<61||serial>2958465?NU:serial}
if(f=="YEAR"||f=="MONTH"||f=="DAY"){if(A.length!==1)return VE;const s=M.floor(TH(N(EV(A[0]))));if(s<61||s>2958465)return NU;const dt=new Date((s-25569)*864e5);return f=="YEAR"?dt.getUTCFullYear():f=="MONTH"?dt.getUTCMonth()+1:dt.getUTCDate()}
return NM}
const ids=fs.readdirSync(IN).sort();
fs.mkdirSync(OUT,{recursive:true});
for(const id of ids){
const C={};for(const line of fs.readFileSync(IN+"/"+id+"/workbook.txt","utf8").split("\n")){if(!line)continue;const t=line.indexOf("\t"),c=line.slice(t+1);C[line.slice(0,t)]=c.startsWith("=")?{f:c.slice(1)}:c.startsWith("'")?{v:c.slice(1)}:c=="TRUE"?{v:true}:c=="FALSE"?{v:false}:/^-?\d+(\.\d+)?$/.test(c)?{v:+c}:{v:c}}
G={C,A:{},M:{},Y:new Set()};
const forms=Object.keys(C).filter(r=>C[r].f),edges={};
for(const r of forms){const ast=parse(C[r].f);G.A[r]=ast;const deps=new Set();RO(ast,deps);edges[r]=[...deps].filter(d=>forms.includes(d))}
for(const r of forms){const seen=new Set(),stack=[...edges[r]];while(stack.length){const x=stack.pop();if(x===r){G.Y.add(r);break}if(seen.has(x))continue;seen.add(x);for(const y of edges[x])stack.push(y)}}
let out="";for(const r of forms){const v=CV(r);out+=r+"\t"+(v===null?"0":typeof v=="number"?String(v):typeof v=="boolean"?(v?"TRUE":"FALSE"):typeof v=="string"?JSON.stringify(v):v.e)+"\n"}
fs.mkdirSync(OUT+"/"+id,{recursive:true});fs.writeFileSync(OUT+"/"+id+"/values.txt",out)}
