// AI Coding Quota installer/updater v1.2 — run in app only
const repo='t1ina2003/261128_AI_Coding_Quota';
const base='https://raw.githubusercontent.com/'+repo+'/main/';
const fm=FileManager.iCloud();
const target=fm.joinPath(fm.documentsDirectory(),'AI-Coding-Quota.js');
const backup=target+'.bak';
async function ask(title,message,actions){let a=new Alert();a.title=title;a.message=message;actions.forEach(x=>a.addAction(x));a.addCancelAction('取消');return await a.presentAlert()}
async function read(url){let r=new Request(url);r.timeoutInterval=20;r.onRedirect=()=>null;let s=await r.loadString();if(r.response.statusCode!==200)throw Error('HTTP '+r.response.statusCode);return s}
async function main(){if(config.runsInWidget)return;let action=await ask('AI Coding Quota 安裝器','只從指定 GitHub 專案下載。更新前請確認原始碼及提交紀錄。',['檢查／安裝更新','回復上一版']);if(action<0)return;
if(action===1){if(!fm.fileExists(backup))throw Error('沒有備份');if(await ask('回復上一版','將覆蓋目前程式，不改動 Keychain。',['回復'])!==0)return;await fm.downloadFileFromiCloud(backup);fm.writeString(target,fm.readString(backup));await ask('已回復','請重新執行 AI-Coding-Quota。',['確定']);return;}
let m=JSON.parse(await read(base+'version.json'));if(typeof m.version!=='string'||!/^\d+\.\d+\.\d+$/.test(m.version))throw Error('版本格式錯誤');let code=await read(base+'AI-Coding-Quota.js');if(!code.startsWith('// AI Coding Quota v'+m.version.split('.').slice(0,2).join('.')+' experimental')||code.length<1000)throw Error('下載內容格式不符');let old=null;if(fm.fileExists(target)){await fm.downloadFileFromiCloud(target);old=fm.readString(target);}if(old===code){await ask('已是目前版本',m.version,['確定']);return;}
if(await ask('安裝 '+m.version,'來源：'+repo+'\n請先檢查 GitHub 原始碼。此程式可以讀取本機登入憑證。',['確認安裝'])!==0)return;if(old!==null)fm.writeString(backup,old);try{fm.writeString(target,code);if(fm.readString(target)!==code)throw Error('寫入驗證失敗')}catch(e){if(old!==null)fm.writeString(target,old);else if(fm.fileExists(target))fm.remove(target);throw e}await ask('安裝完成','請執行 AI-Coding-Quota；保留原有登入資料。',['確定']);}
try{await main()}catch(e){await ask('操作失敗',String(e.message||'未知錯誤'),['確定'])}Script.complete();