if(globalThis.location?.origin!=="https://guitar-auth-test.maxus00labs.pl"||globalThis.location?.pathname!=="/")throw new Error("Nieprawidłowy adres programu. Otwórz zatwierdzony adres HTTPS.");
import {accountsConfig} from './accounts-config.mjs?v=guitar-31.0.4-grouped-account-TEST';
import {mountHobbyAccounts} from './accounts-v2.mjs?v=guitar-31.0.4-grouped-account-TEST';
const root=document.getElementById('guitarSharedAccountRoot');
const callback=/[?&](?:code|error|error_code)=/.test(location.search);
const implicitToken=/(?:^#|&)(?:access_token|refresh_token|token_type)=/.test(location.hash);
if(callback)document.getElementById('guitarAccountMenu').open=true;
async function loadSDK(){
 if(!accountsConfig.enabled)return undefined;
 const src=new URL('./vendor/supabase-2.121.0.js?v=guitar-31.0.4-grouped-account-TEST',import.meta.url);
 if(src.origin!==location.origin)throw Error('Moduł logowania musi pochodzić z tej aplikacji.');
 const script=document.createElement('script');script.src=src.href;
 script.integrity='sha256-TsO36HseQcOxHmL/OloGa7jzXMGKnwbql+A+1YlSt4I=';
 await new Promise((resolve,reject)=>{script.onload=resolve;script.onerror=()=>reject(Error('Nie udało się przygotować modułu logowania.'));document.head.append(script);});
 if(typeof globalThis.supabase?.createClient!=='function')throw Error('Brak oficjalnego modułu logowania.');
 return globalThis.supabase.createClient;
}
try{
 const bridge=globalThis.GuitarAccountsBridge;if(!root||!bridge)throw Error('Nie przygotowano kartoteki.');
 const pendingKey='guitar-auth-stage:'+accountsConfig.projectRef+':guitar:oauth-pending';
 const t=Number(localStorage.getItem(pendingKey));const callbackAllowed=accountsConfig.enabled&&Number.isFinite(t)&&Date.now()-t>=0&&Date.now()-t<900000&&localStorage.getItem('hobby-v2-logout:'+accountsConfig.projectRef+':guitar')!=='1';
 if(implicitToken||callback&&(!callbackAllowed||!new URLSearchParams(location.search).has('code')||location.hash)){history.replaceState(null,'','/');throw Error('Niepotwierdzony lub nieukończony powrót logowania.');}
 const createClient=await loadSDK();
 root.replaceChildren();
 const controller=mountHobbyAccounts({mount:root,config:accountsConfig,app:'guitar',bridge,createClient});
 bridge.setController(controller);
}catch(_){if(root){const h=document.createElement('h2'),p=document.createElement('p');h.textContent='Moje konto';p.setAttribute('role','status');p.textContent='Gość — moduł kont chwilowo niedostępny lub niepotwierdzony powrót z logowania. Kartoteka i narzędzia działają lokalnie. Dane nie zostały przesłane.';root.replaceChildren(h,p);}}
