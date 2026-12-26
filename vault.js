/* Interview OS v2: browser-only authenticated encryption.
   A passphrase and derived keys never leave this browser or enter localStorage. */
(function(root){
'use strict';
const VERSION=2, ITERATIONS=600000, MAX_B64=14*1024*1024;
const enc=new TextEncoder(), dec=new TextDecoder('utf-8',{fatal:true});
const kinds=new Set(['interview-os-story-vault','interview-os-device-vault']);
function b64(bytes){const a=new Uint8Array(bytes);let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)}
function unb64(s){if(typeof s!=='string'||s.length>MAX_B64||! /^[A-Za-z0-9+/]*={0,2}$/.test(s))throw Error('Invalid encrypted file.');return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
function random(n){return crypto.getRandomValues(new Uint8Array(n))}
function check(e,expected){if(!e||!kinds.has(e.kind)||(expected&&e.kind!==expected)||e.version!==VERSION||e.kdf!=='PBKDF2-SHA256'||e.iterations!==ITERATIONS||e.cipher!=='AES-256-GCM'||typeof e.revision!=='string'||! /^[A-Za-z0-9+/]{22}==$/.test(e.revision)||unb64(e.salt).length!==16||unb64(e.iv).length!==12||unb64(e.ciphertext).length<16)throw Error('Invalid or unsupported encrypted file.');return e}
function aad(e){return enc.encode(JSON.stringify([e.kind,e.version,e.kdf,e.iterations,e.cipher,e.revision,e.salt]))}
async function derive(pass,salt){if(typeof pass!=='string'||pass.length<1||pass.length>1024)throw Error('Enter your vault passphrase.');const material=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:unb64(salt),iterations:ITERATIONS},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function seal(value,key,salt,kind,revision){const iv=random(12);const e={kind,version:VERSION,kdf:'PBKDF2-SHA256',iterations:ITERATIONS,cipher:'AES-256-GCM',revision:revision||b64(random(16)),salt,iv:b64(iv)};e.ciphertext=b64(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad(e),tagLength:128},key,enc.encode(JSON.stringify(value))));return e}
async function open(e,pass,expected){check(e,expected);const k=await derive(pass,e.salt);const plaintext=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(e.iv),additionalData:aad(e),tagLength:128},k,unb64(e.ciphertext));return {value:JSON.parse(dec.decode(plaintext)),key:k}}
async function create(value,pass,kind='interview-os-story-vault'){if(pass.length<16)throw Error('Use at least 16 characters and preferably five or more randomly chosen words.');const salt=b64(random(16)),k=await derive(pass,salt),envelope=await seal(value,k,salt,kind);return {envelope,key:k}}
root.InterviewVault=Object.freeze({check,create,open,seal});
})(globalThis);
