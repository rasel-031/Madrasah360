import {initializeApp} from "firebase/app";
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,signOut} from "firebase/auth";
import {getFirestore,collection,doc,setDoc,deleteDoc,onSnapshot} from "firebase/firestore";
import {firebaseConfig} from "./config.js";

/* Firebase bridge: app-এর db/downloads কল Firestore ও ব্রাউজার ডাউনলোডে যায় */
(function(){var res;var ready=new Promise(function(r){res=r});window.__fbRes=res;
var t=new Promise(function(r){setTimeout(function(){r(null)},15000)});
window.claude={use:function(k){return Promise.race([ready,t]).then(function(f){return f?(f[k]||null):null})}}})();

(async()=>{
/* Firebase Console → Authentication → Users-এ যে ইমেইল/পাসওয়ার্ড অ্যাকাউন্ট যোগ করবেন, সেই-ই অ্যাডমিন (কোড বদলাতে হবে না) */
const FBMSG={
  'auth/operation-not-allowed':'Firebase Authentication-এ Email/Password অথবা Anonymous সাইন-ইন চালু নেই (Authentication → Sign-in method)',
  'auth/admin-restricted-operation':'Authentication → Sign-in method-এ Anonymous চালু করুন',
  'auth/invalid-credential':'ইমেইল/পাসওয়ার্ড ভুল, অথবা এই ইউজার Firebase Authentication → Users-এ নেই',
  'auth/invalid-login-credentials':'ইমেইল/পাসওয়ার্ড ভুল, অথবা এই ইউজার Firebase Authentication → Users-এ নেই',
  'auth/wrong-password':'পাসওয়ার্ড ভুল','auth/user-not-found':'এই ইমেইলে Firebase Authentication → Users-এ কোনো ইউজার নেই',
  'auth/invalid-api-key':'src/firebase/config.js-এর apiKey ভুল','auth/network-request-failed':'ইন্টারনেট সংযোগ নেই বা ব্লক হচ্ছে',
  'auth/unauthorized-domain':'Authentication → Settings → Authorized domains-এ এই ডোমেইন যোগ করুন',
  'auth/too-many-requests':'অনেকবার ভুল চেষ্টা; একটু পরে আবার দিন',
  'permission-denied':'Firestore রুলস অনুমতি দিচ্ছে না: অ্যাডমিন লগইন হয়নি, অথবা firestore.rules ডিপ্লয় হয়নি (firebase deploy)',
  'unavailable':'Firestore-এর সাথে যোগাযোগ হচ্ছে না: Firestore Database তৈরি হয়েছে কিনা দেখুন'
};
window.fbMsg=e=>{const c=(e&&e.code)||'';const k=c.replace(/^firestore\//,'');return (FBMSG[c]||FBMSG[k]||(e&&e.message)||String(e))+(c?' ['+c+']':'')};
const warned={};
const fbWarn=(key,msg)=>{console.error('[Firebase]',msg);if(warned[key])return;warned[key]=1;try{if(typeof toast==='function')toast('⚠️ '+msg);else alert(msg)}catch(_){}};
try{
  const app=initializeApp(firebaseConfig),auth=getAuth(app),fs=getFirestore(app);
  const isAdm=x=>!!x&&!x.isAnonymous&&!!x.email;
  let u=await new Promise(r=>{const un=onAuthStateChanged(auth,x=>{un();r(x)})});
  let wantA=false;try{wantA=sessionStorage.getItem('rm_ok')==='a'}catch(e){}
  if(wantA&&!isAdm(u)){try{sessionStorage.removeItem('rm_ok');sessionStorage.removeItem('rm_ae')}catch(e){}location.reload()}
  else{
    if(!wantA&&u){await signOut(auth);u=null}
    window.fbAuth={
      adminLogin:async(em,pw)=>{const c=await signInWithEmailAndPassword(auth,em,pw);const m=(c.user.email||'').toLowerCase();return m},
      logout:async()=>{try{await signOut(auth)}catch(e){}}
    };
    const clean=v=>JSON.parse(JSON.stringify(v));
    const db={
      collection:n=>({onSnapshot:(ok,err)=>onSnapshot(collection(fs,n),s=>ok({docs:s.docs.map(d=>({id:d.id,data:()=>d.data()}))}),e=>{fbWarn('read-'+((e&&e.code)||'x'),fbMsg(e)+' — '+n);if(err)err(e)})}),
      doc:p=>{const r=doc(fs,p);
        const guard=pr=>{let done=false;const t=setTimeout(()=>{if(!done)fbWarn('pending','সার্ভারে সেভ হচ্ছে না (৮ সেকেন্ড পার)। '+fbMsg({code:'unavailable'}))},8000);
          return pr.then(v=>{done=true;clearTimeout(t);return v},e=>{done=true;clearTimeout(t);fbWarn('write-'+((e&&e.code)||'x'),fbMsg(e));throw e})};
        return{set:v=>guard(setDoc(r,clean(v))),delete:()=>guard(deleteDoc(r))}}
    };
    const downloads={save:async({filename,data})=>{
      const blob=data instanceof Blob?data:new Blob([data],{type:'application/pdf'});
      const url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download=filename;document.body.appendChild(a);a.click();
      setTimeout(()=>{a.remove();URL.revokeObjectURL(url)},4000)}};
    window.__fbRes({db,downloads});
  }
}catch(e){console.error('Firebase init failed',e);window.__fbErr=fbMsg(e);window.__fbRes(null);setTimeout(()=>{try{const a=document.getElementById('lerr');if(a)a.textContent='Firebase চালু হয়নি: '+window.__fbErr}catch(_){}} ,600)}
})();
