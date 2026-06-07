const fs = require('fs'); const path = require('path');
const { LOGS_DIR } = require('../config/paths');
function ensure(){ fs.mkdirSync(LOGS_DIR,{recursive:true}); }
function line(level,msg,meta={}){ ensure(); const row={ts:new Date().toISOString(),level,msg,meta}; fs.appendFileSync(path.join(LOGS_DIR,'panel.log'),JSON.stringify(row)+'\n'); return row; }
module.exports={ info:(m,x)=>line('info',m,x), warn:(m,x)=>line('warn',m,x), error:(m,x)=>line('error',m,x) };
