import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const E=e=>({e}),tn=v=>typeof v=='number',ts=v=>typeof v=='string',tb=v=>typeof v=='boolean',
[V,N,M,R,D]='#VALUE! #N/A #NUM! #REF! #DIV/0!'.split(' ').map(E),th=e=>{throw e},L=x=>x.length,
sl=(x,a,b)=>x.slice(a,b),iF=Number.isFinite,fn=x=>iF(x)?x==0?0:x:th(M),{min,max,pow,trunc,sign,floor}=Math,
nu=v=>{if(v?.e)th(v);if(v==null)return 0;if(tn(v))return v;if(tb(v))return v?1:0;v=v.trim();
if(!/^[+-]?(\d+(\.\d+)?|\.\d+)(e[+-]?\d+)?%?$/i.test(v))th(V);
return fn(parseFloat(v)/(v.at(-1)=='%'?100:1))},
tx=v=>{if(v?.e)th(v);return v==null?'':tb(v)?v?'TRUE':'FALSE':tn(v)?String(+fn(v).toPrecision(15)):v},
bo=v=>{if(v?.e)th(v);if(v==null)return!1;if(tb(v))return v;if(tn(v))return v!=0;
const m=/^(true|false)$/i.exec(v);if(m)return L(m[1])==4;th(V)},it=v=>trunc(nu(v)),
cv=(a,b)=>{if(a==null&&b==null)return 0;if(a==null)a=tn(b)?0:ts(b)?'':!1;
if(b==null)b=tn(a)?0:ts(a)?'':!1;const r=v=>tn(v)?0:ts(v)?1:2;
if(r(a)!=r(b))return r(a)<r(b)?-1:1;
if(ts(a)){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
P=s=>{let i=0;const ws=()=>{while(s[i]==' ')i++},
pr={'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},
rr=/^\$?([A-Za-z])\$?(\d+)/,g=m=>[m[1].toUpperCase().charCodeAt(0)-65,+m[2]],
ex=(mn=1)=>{let l=po();for(;;){ws();const m=/^(<>|<=|>=|.)/.exec(sl(s,i)),p=m&&pr[m[0][0]];
if(!p||p<mn)return l;i+=L(m[0]);l=['o',m[0],l,ex(p+1)]}},
po=()=>{let x=at();for(;;){ws();if(s[i]!='%')return x;i++;x=['%',x]}},
at=()=>{ws();const c=s[i];if(c=='-'||c=='+'){i++;return[c,at()]}
if(c=='('){i++;const x=ex();ws();i++;return x}
if(c=='"'){const m=/^"((?:[^"]|"")*)"/.exec(sl(s,i));i+=L(m[0]);return['s',m[1].replace(/""/g,'"')]}
let m=rr.exec(sl(s,i));
if(m&&!/[A-Za-z0-9_.(]/.test(s[i+L(m[0])]||'')){i+=L(m[0]);const[c1,r1]=g(m);ws();
if(s[i]==':'){i++;ws();const m2=rr.exec(sl(s,i));
if(m2){i+=L(m2[0]);const[c2,r2]=g(m2);return['g',c1,r1,c2,r2]}}return['r',c1,r1]}
m=/^[A-Za-z][A-Za-z0-9_.]*/.exec(sl(s,i));
if(m){i+=L(m[0]);const w=m[0].toUpperCase();ws();
if(s[i]=='('){i++;const ag=[];ws();
if(s[i]!=')'){ag.push(ex());while(ws(),s[i]==','){i++;ag.push(ex())}}
ws();i++;return['f',w,ag]}
return w=='TRUE'||w=='FALSE'?['b',w=='TRUE']:['e','#NAME?']}
m=/^\d+(?:\.\d+)?/.exec(sl(s,i));
if(m){i+=L(m[0]);return['n',+m[0]]}i++;return['e','#NAME?']};
return ex()},ir=n=>n[0]=='r'||n[0]=='g',
rc=n=>n[0]=='r'?[n[1],n[2],n[1],n[2]]:[min(n[1],n[3]),min(n[2],n[4]),max(n[1],n[3]),max(n[2],n[4])],
re=(n,g)=>{const[c1,r1,c2,r2]=rc(n);for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)g(c,r)},
S=t=>{const cs=new Map(),fs=[],
cl=(n,s)=>{if(!n?.forEach)return;
if(n[0]=='r'){const z=cs.get(n[1]+','+n[2]);if(z?.a)s.add(z);return}
if(n[0]=='g'){re(n,(c,r)=>{const z=cs.get(c+','+r);if(z?.a)s.add(z)});return}
n.forEach(x=>cl(x,s))},
get=(c,r)=>{const z=cs.get(c+','+r);if(!z)return;if(!z.a)return z.v;
if(!('m'in z))try{z.m=ev(z.a)}catch(e){if(!e?.e)th(e);z.m=e}return z.m},
rv=n=>{const o=[];re(n,(c,r)=>o.push(get(c,r)));return o},
lk=(u,li,ty)=>{let fd=-1;for(let i=0;i<L(li);i++){const v=li[i];
if(v==null||v?.e||typeof v!=typeof u)continue;const c=cv(v,u);
if(!ty){if(!c)return i}else if(ty>0?c>0:c<0)break;else fd=i}return fd},
each=(ag,g)=>{for(const a of ag)if(ir(a))for(const v of rv(a))g(v,1);
else{let v;try{v=ev(a)}catch(e){v=e}g(v,0)}},ie=x=>it(ev(x)),
ev=n=>{const t=n[0];if('nsb'.includes(t))return n[1];if(t=='e')th(E(n[1]));
if(t=='r')return get(n[1],n[2]);if(t=='g')th(V);if(t=='+')return ev(n[1]);
if(t=='-'||t=='%'){const x=nu(ev(n[1]));return fn(t=='-'?-x:x/100)}
if(t=='f')return call(n[1],n[2]);const o=n[1];
if('=<>'.includes(o[0])){const a=ev(n[2]);if(a?.e)th(a);
const b=ev(n[3]);if(b?.e)th(b);const c=cv(a,b);
return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
if(o=='&')return tx(ev(n[2]))+tx(ev(n[3]));
const a=nu(ev(n[2])),b=nu(ev(n[3]));
return fn(o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?b==0?th(D):a/b
:a==0&&b==0?th(M):a==0&&b<0?th(D):pow(a,b))},
call=(n,ag)=>{const A=L(ag),[a,b,c,d]=ag,ar=(lo,hi=1e9)=>{if(A<lo||A>hi)th(V)},
lv=x=>{const v=ev(x);if(v?.e)th(v);if(v==null)th(N);return v};
if(n=='IF')return ar(2,3),bo(ev(a))?ev(b):A==3?ev(c):!1;
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(n)){ar(1);const xs=[];
each(ag,(v,r)=>{if(r){if(v?.e)th(v);if(tn(v))xs.push(v)}else xs.push(nu(v))});
if(n=='MIN'||n=='MAX')return L(xs)?fn(n=='MIN'?min(...xs):max(...xs)):0;
let s=0;for(const x of xs)s+=x;
if(n=='SUM')return fn(s);if(!L(xs))th(D);return fn(s/L(xs))}
if(n=='COUNT'){ar(1);let k=0;
each(ag,(v,r)=>{if(r){if(tn(v))k++}else if(tn(v)||tb(v))k++;
else if(ts(v))try{nu(v);k++}catch{}});return k}
if(n=='CONCAT'){ar(1);let s='';each(ag,v=>{s+=tx(v)});return s}
if(/^(LEFT|RIGHT)$/.test(n)){ar(1,2);const s=tx(ev(a)),k=A==2?ie(b):1;
if(k<0)th(V);return n=='LEFT'?sl(s,0,k):sl(s,max(0,L(s)-k))}
if(n=='LEN')return ar(1,1),L(tx(ev(a)));
if(n=='DATE'){ar(3,3);const y=ie(a),m=ie(b),dd=ie(c),se=Date.UTC(y,m-1,dd)/864e5+25569;
if(y<1900||y>9999||!(se>=61&&se<=2958465))th(M);return se}
if(/^(YEAR|MONTH|DAY)$/.test(n)){ar(1,1);const se=floor(nu(ev(a))),dt=new Date((se-25569)*864e5);
if(se<61||se>2958465)th(M);
return n=='YEAR'?dt.getUTCFullYear():n=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
if(n=='VLOOKUP'){ar(3,4);const u=lv(a);if(!ir(b))th(V);
const o=ie(c),ap=A==4?bo(ev(d)):!0,[c1,r1,c2,r2]=rc(b);
if(o<1)th(V);if(o>c2-c1+1)th(R);
const ix=lk(u,rv(['g',c1,r1,c1,r2]),ap?1:0);
if(ix<0)th(N);return get(c1+o-1,r1+ix)}
if(n=='INDEX'){ar(2,3);if(!ir(a))th(V);
const[c1,r1,c2,r2]=rc(a),h=r2-r1+1,w=c2-c1+1,x=ie(b);let r,o;
A==3?(r=x,o=ie(c)):h==1&&w>1?(r=1,o=x):(r=x,o=1);
if(r<1||o<1)th(V);if(r>h||o>w)th(R);return get(c1+o-1,r1+r-1)}
if(n=='MATCH'){ar(2,3);const u=lv(a);if(!ir(b))th(V);
const ty=A==3?sign(ie(c)):1,[c1,r1,c2,r2]=rc(b);
if(r2>r1&&c2>c1)th(N);const ix=lk(u,rv(b),ty);
if(ix<0)th(N);return ix+1}
th(E('#NAME?'))},
fmt=v=>v==null?'0':v?.e?v.e:ts(v)?JSON.stringify(v)
:tb(v)?v?'TRUE':'FALSE':iF(v)?String(v==0?0:v):M.e;
for(const ln of t.split('\n')){if(!ln)continue;
const tab=ln.indexOf('\t'),f=sl(ln,0,tab),c=sl(ln,tab+1),u=f.charCodeAt(0)-65,w=+sl(f,1),k=u+','+w;
if(c[0]=='='){const z={a:P(sl(c,1)),f,c:u,r:w};cs.set(k,z);fs.push(z)}
else cs.set(k,{v:c[0]=="'"?sl(c,1):c=='TRUE'||c=='FALSE'?c=='TRUE':/^-?\d+(\.\d+)?$/.test(c)?+c:c})}
for(const f of fs){f.e=new Set();cl(f.a,f.e)}
for(const f of fs){const sn=new Set(),st=[...f.e];let cy=!1;
while(L(st)&&!cy){const z=st.pop();
if(z==f)cy=!0;else if(!sn.has(z)){sn.add(z);st.push(...z.e)}}
if(cy)f.m=E('#CIRC!')}
return fs.map(f=>f.f+'\t'+fmt(get(f.c,f.r))+'\n').join('')};
const Q=process.env,I=Q.MAKEFUN_INPUT_DIR??'/input',O=Q.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of rd(I)){mk(O+'/'+id,{recursive:!0});
wf(O+'/'+id+'/values.txt',S(rf(I+'/'+id+'/workbook.txt','utf8')))}
