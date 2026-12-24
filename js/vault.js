/* encryption of the notes */
"use strict";
var glassNote=function(){},glassPop=null,glassHook=[],between=function(v,a,b){return Math.max(a,Math.min(b,v))};
/* ---------- note vault ----------
   Notes are written to this browser only as ciphertext. Each save makes a fresh secret with ML-KEM-1024 (FIPS 203, post-quantum)
   and encrypts with AES-256-GCM. The ML-KEM private key is itself wrapped by an AES-256 key the browser refuses to export. */
var Vault=(function(){
  var K=null,te=new TextEncoder(),td=new TextDecoder(),sub=window.crypto&&crypto.subtle,can=!!(sub&&window.indexedDB);
  var b64=function(u){var s="";for(var i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(0,u.subarray(i,i+8192));return btoa(s)},un=function(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0)})};
  var rnd=function(n){return crypto.getRandomValues(new Uint8Array(n))},req=function(r){return new Promise(function(ok,no){r.onsuccess=function(){ok(r.result)};r.onerror=function(){no(r.error)}})};
  function db(){var r=indexedDB.open("fgcli",1);r.onupgradeneeded=function(){r.result.createObjectStore("k")};return req(r)}
  async function init(){
    if(!can)throw new Error("no crypto");
    await need("js/crypto.js?v=ab1851b5");
    var d=await db(),get=function(){return req(d.transaction("k").objectStore("k").get("v1"))},rec=await get();
    if(!rec){
      var kek=await sub.generateKey({name:"AES-GCM",length:256},false,["encrypt","decrypt"]),p=PQ.keygen(),iv=rnd(12);
      var made={kek:kek,pub:p.publicKey,iv:iv,sk:await sub.encrypt({name:"AES-GCM",iv:iv},kek,p.secretKey)};p.secretKey.fill(0);
      /* add, not put: if another tab got here first its key wins */
      try{await req(d.transaction("k","readwrite").objectStore("k").add(made,"v1"))}catch(e){}
      rec=await get();
    }
    K={pub:rec.pub,sk:new Uint8Array(await sub.decrypt({name:"AES-GCM",iv:rec.iv},rec.kek,rec.sk))};d.close();
  }
  async function aes(ss,salt,use){var h=await sub.importKey("raw",ss,"HKDF",false,["deriveKey"]);return sub.deriveKey({name:"HKDF",hash:"SHA-256",salt:salt,info:te.encode("fgcli notes v1")},h,{name:"AES-GCM",length:256},false,[use])}
  return{init:init,
    seal:async function(o){var e=PQ.enc(K.pub),iv=rnd(12),k=await aes(e.sharedSecret,iv,"encrypt");return{v:1,k:b64(e.cipherText),i:b64(iv),d:b64(new Uint8Array(await sub.encrypt({name:"AES-GCM",iv:iv},k,te.encode(JSON.stringify(o)))))}},
    open:async function(x){var iv=un(x.i),k=await aes(PQ.dec(un(x.k),K.sk),iv,"decrypt");return JSON.parse(td.decode(await sub.decrypt({name:"AES-GCM",iv:iv},k,un(x.d))))}};
})();
