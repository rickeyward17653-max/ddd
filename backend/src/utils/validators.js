function siteName(v){ return /^[a-z0-9][a-z0-9-]{1,62}$/.test(String(v||'')); }
function githubUrl(v){ return /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+(\.git)?$/.test(String(v||'')); }
function domain(v){ return !v || /^(?!-)[A-Za-z0-9-]{1,63}(?<!-)\.[A-Za-z0-9.-]+$/.test(String(v||'')); }
function branch(v){ return /^[A-Za-z0-9._\/-]{1,120}$/.test(String(v||'')); }
function runtime(v){ return ['auto','static','node','node-build','nextjs','laravel','custom'].includes(String(v||'auto')); }
function cron(v){ return String(v||'').trim().split(/\s+/).length===5; }
module.exports={siteName,githubUrl,domain,branch,runtime,cron};
