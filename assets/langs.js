(function(){var L=["tr", "en", "es", "pt", "de", "fr", "ru", "it", "id", "pl", "zh", "hi", "ja", "ar", "fa"],N={"tr": "Türkçe", "en": "English", "es": "Español", "pt": "Português", "de": "Deutsch", "fr": "Français", "ru": "Русский", "it": "Italiano", "id": "Bahasa Indonesia", "pl": "Polski", "zh": "中文", "hi": "हिन्दी", "ja": "日本語", "ar": "العربية", "fa": "فارسی"},p=location.pathname,m=p.match(/^\/(en|es|pt|de|fr|ru|it|id|pl|zh|hi|ja|ar|fa)\/(game|category)\/([^\/]+)\//),t=p.match(/^\/(oyun|kategori)\/([^\/]+)\//);
var kind=null,s=null;if(m){kind=m[2];s=m[3]}else if(t){kind=t[1]=='oyun'?'game':'category';s=t[2]}
var d=document.getElementById('langs');if(!d)return;var h='';L.forEach(function(l){var u;
if(l=='tr'){u=kind?('/'+(kind=='game'?'oyun':'kategori')+'/'+s+'/'):'/'}else{u='/'+l+'/'+(kind?kind+'/'+s+'/':'')}
h+='<a href="'+u+'">'+N[l]+'</a>'});d.innerHTML=h})();
(function(){/* PWA: servis calisani + "Uygulamayi yukle" dugmesi */
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})})}
var tr=!/^\/(en|es|pt|de|fr|ru|it|id|pl|zh|hi|ja|ar|fa)\//.test(location.pathname);
var T=tr?{b:'📲 Uygulamayı yükle',i:'Uygulama olarak yüklemek için: Paylaş ⬆️ → "Ana Ekrana Ekle"',x:'Kapat'}:{b:'📲 Install app',i:'To install: tap Share ⬆️ → "Add to Home Screen"',x:'Close'};
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var standalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone;if(standalone||get('ho_pwa_kapat'))return;
function bar(html,onClick){var d=document.createElement('div');d.id='ho-pwa';d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:64px;z-index:9999;background:#1b1d3d;color:#e8e9f3;border:1px solid #41f0ff;border-radius:14px;padding:10px 12px;font:600 14px system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.5);display:flex;gap:10px;align-items:center;max-width:92vw';
d.innerHTML=html+'<button style="background:none;border:0;color:#8a8db0;font-size:18px;cursor:pointer" aria-label="'+T.x+'">✕</button>';
d.lastChild.onclick=function(){set('ho_pwa_kapat','1');d.remove()};if(onClick)d.firstChild.onclick=onClick;document.body.appendChild(d);return d}
var ev=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e;if(document.getElementById('ho-pwa'))return;
var d=bar('<button style="background:#41f0ff;color:#0b0c1d;border:0;border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer">'+T.b+'</button>',function(){ev.prompt();ev.userChoice.then(function(){d.remove()})})});
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!/crios|fxios/i.test(navigator.userAgent);
if(ios){setTimeout(function(){if(!document.getElementById('ho-pwa'))bar('<span>'+T.i+'</span>')},6000)}
})();
