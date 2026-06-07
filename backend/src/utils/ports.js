const net=require('net');
function isFree(port, host='127.0.0.1'){ return new Promise(resolve=>{ const s=net.createServer(); s.once('error',()=>resolve(false)); s.once('listening',()=>s.close(()=>resolve(true))); s.listen(port,host); }); }
async function findFree(start=4100,end=4999){ for(let p=start;p<=end;p++){ if(await isFree(p)) return p; } throw new Error('No free port found'); }
module.exports={isFree,findFree};
