const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const source=fs.readFileSync('Firebase/ChitChat(Final Project)/js/firebase.js','utf8');
test('unconfigured example does not contact Firebase',()=>{
 const context={window:{},alert(){}};
 vm.runInNewContext(source,context);
 assert.equal(context.sendMessage(),false);
});
test('untrusted message text is never inserted as HTML',()=>{
 const text=[];const html=[];const payload='<img src=x onerror=alert(1)>';
 function item(){return {0:{scrollHeight:0},html(s){html.push(s);return this},find(){return {text(s){text.push(s)}}},append(){},scrollTop(){},prop(){return 0}}}
 const $=()=>item();$.each=(obj,fn)=>Object.entries(obj).forEach(([key,value])=>fn(key,value));
 const snapshot={val:()=>({user:payload,message:payload})};
 const firebase={initializeApp(){},analytics(){},database(){return {ref(){return {once(){return {then(cb){cb({val:()=>({one:snapshot.val()})})}}},on(event,cb){cb(snapshot)}}}}}};
 vm.runInNewContext(source,{window:{CHAT_FIREBASE_CONFIG:{}},firebase,$,alert(){}});
 assert.equal(text.length,2);
 assert.ok(text.every(s=>s.includes(payload)));
 assert.ok(html.every(s=>!s.includes(payload)));
});
