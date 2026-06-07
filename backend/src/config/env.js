const fs = require('fs');
const path = require('path');
const { DATA_DIR } = require('./paths');
function loadEnvFile(){
  const file = path.join(DATA_DIR, 'env');
  if (!fs.existsSync(file)) return {};
  const out = {};
  for (const line of fs.readFileSync(file,'utf8').split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) out[m[1]]=m[2];
  }
  return out;
}
const fileEnv = loadEnvFile();
module.exports = {
  port: Number(process.env.PORT || fileEnv.PORT || 3000),
  host: process.env.HOST || fileEnv.HOST || '127.0.0.1',
  nodeEnv: process.env.NODE_ENV || fileEnv.NODE_ENV || 'production',
  adminPath: process.env.ADMIN_PATH || fileEnv.ADMIN_PATH || '/adminpanel/',
  sessionSecret: process.env.SESSION_SECRET || fileEnv.SESSION_SECRET || 'change-me-now',
};
