import http from 'node:http';
import {readFileSync} from 'node:fs';
import {randomBytes,createHash} from 'node:crypto';
const {GITHUB_CLIENT_ID:id,GITHUB_CLIENT_SECRET:secret,PORT='8789',APP_ORIGIN='http://127.0.0.1:8789'}=process.env;
const origin=new URL(APP_ORIGIN).origin;
const secure=origin.startsWith('https:');
if(!secure && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))throw Error('Use HTTPS');
const callback=origin+'/auth/callback', sessions=new Map(), flows=new Map();
const random=()=>randomBytes(32).toString('base64url');
const source=readFileSync(new URL('./workspace.html',import.meta.url),'utf8');
const prefix=secure?'__Host-dock-':'dock-';
const cookie=(k,v,ttl)=>`${prefix}${k}=${v}; Path=/; Max-Age=${ttl}; HttpOnly; SameSite=Lax${secure?'; Secure':''}`;
setInterval(()=>{for(const store of [flows,sessions])for(const [k,v] of store)if(v.until<=Date.now())store.delete(k)},60000).unref();
function page(u){
 const key='madedock.web.1.'+u.id;
 return source.replaceAll('madedock.web.1',key).replaceAll('MadeDockHandles','MadeDockHandles.'+u.id).replaceAll('dock.guide2','dock.guide2.'+u.id).replaceAll('Chenking',u.login).replace('<span class="avatar">C</span>',`<form style="display:contents" action="/logout" method="post" id="signout"><button title="@${u.login} · 退出登录">退出</button></form>`).replace('<form style="display:contents" action="/logout" method="post" id="signout">','<div id="signout">').replace('退出</button></form>','退出</button></div>').replace('</html>',`<script>
 const lock=()=>{document.documentElement.style.visibility='hidden';location.replace('/')};
 const bus=new BroadcastChannel('dock-session');bus.onmessage=lock;
 document.querySelector('#signout button').onclick=async()=>{try{const r=await fetch('/logout',{method:'POST'});if(!r.ok)throw Error();bus.postMessage('logout');lock()}catch{alert('退出失败，请检查网络并重试')}};
 async function checkLogin(){try{const r=await fetch('/session',{cache:'no-store'});if(!r.ok||await r.text()!=='${u.id}')lock();else document.documentElement.style.visibility=''}catch{lock()}}
 addEventListener('pagehide',()=>document.documentElement.style.visibility='hidden');addEventListener('pageshow',checkLogin);setInterval(checkLogin,60000);
 </script></html>`);
}
function login(message){return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>登录 · MadeDock</title><style>body{margin:0;background:radial-gradient(ellipse at 50% 0,#262954,transparent 65%),#101113;color:white;display:grid;place-items:center;min-height:100vh;font:16px/1.7 system-ui}main{max-width:380px;margin:20px;background:#17181ceb;border:1px solid #34343a;border-radius:20px;padding:36px}b{color:#bfc4ff}p,small{color:#abaeba}a{display:block;background:#eef0ff;color:#17181c;text-align:center;padding:12px;border-radius:10px;text-decoration:none;font-weight:bold;margin:26px 0}</style><main><b>MadeDock / 造物坞</b><h1>回到你的作品库</h1><p>用 GitHub 确认身份。无需授权访问私有仓库，作品仍保存在当前浏览器。</p>${message?'<p role="alert">'+message+'</p>':''}${id&&secret?'<a href="/auth/github">使用 GitHub 登录 →</a>':'管理员尚未配置 GitHub OAuth，请参阅 README。'}<small>登录后免费使用 · 不同步本地文件</small></main></html>`}
http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','private, no-store');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Content-Security-Policy',"frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self'");
 const send=(status,text,type='text/plain')=>{res.writeHead(status,{'Content-Type':type+'; charset=utf-8'});res.end(text)};
 const redirect=location=>{res.writeHead(303,{Location:location});res.end()};
 try{
 const url=new URL(req.url,origin),path=url.pathname,p=url.searchParams;
 const jar=Object.fromEntries((req.headers.cookie||'').split(/;\s*/).map(s=>s.split('=')));
 const sid=jar[prefix+'sid'],user=sessions.get(sid),signed=user&&user.until>Date.now();
 if(path==='/logout'&&req.method==='POST'){
 if(req.headers.origin!==origin)return send(403,'Forbidden');sessions.delete(sid);res.setHeader('Set-Cookie',cookie('sid','',0));return send(204,'')}
 if(req.method!=='GET')return send(405,'Method not allowed');
 if(path==='/session')return signed?send(200,String(user.id)):send(401,'');
 if(path==='/'||path==='/index.html')return send(200,signed?page(user):login(''),'text/html');
 if(path==='/auth/github'&&id&&secret){
 if(flows.size>=2000)return send(429,'Try again later');
 const state=random(),verifier=random();flows.set(state,{verifier,until:Date.now()+600000});res.setHeader('Set-Cookie',cookie('state',state,600));
 return redirect('https://github.com/login/oauth/authorize?'+new URLSearchParams({client_id:id,redirect_uri:callback,state,scope:'',code_challenge:createHash('sha256').update(verifier).digest('base64url'),code_challenge_method:'S256'}))}
 if(path==='/auth/callback'&&id&&secret){
 const state=p.get('state'),flow=flows.get(state),code=p.get('code');
 if(!flow||flow.until<=Date.now()||jar[prefix+'state']!==state||!code)return send(400,login('授权已取消或过期，请重新登录。'),'text/html');
 flows.delete(state);
 const token=await fetch('https://github.com/login/oauth/access_token',{method:'POST',headers:{Accept:'application/json'},body:new URLSearchParams({client_id:id,client_secret:secret,code,redirect_uri:callback,code_verifier:flow.verifier}),signal:AbortSignal.timeout(12000),redirect:'error'});
 const {access_token}=await token.json();if(!token.ok||!access_token)throw Error();
 const profile=await fetch('https://api.github.com/user',{headers:{Authorization:'Bearer '+access_token,'User-Agent':'MadeDock'},signal:AbortSignal.timeout(12000),redirect:'error'});const account=await profile.json();
 if(!profile.ok||!Number.isSafeInteger(account.id)||typeof account.login!=='string'||!/^[a-zA-Z0-9-]+$/.test(account.login))throw Error();
 sessions.delete(sid);const next=random();sessions.set(next,{id:account.id,login:account.login,until:Date.now()+28800000});res.setHeader('Set-Cookie',[cookie('sid',next,28800),cookie('state','',0)]);return redirect('/')}
 send(404,'Not found');
 }catch{send(502,login('未能确认 GitHub 身份，请重新尝试。'),'text/html')}
}).listen(Number(PORT),secure?'0.0.0.0':'127.0.0.1');
