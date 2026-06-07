function get(site){ return {site,gzip:true,brotli:false,staticCache:true,nodeMemoryLimit:'512m',dockerCpuLimit:'',nginxRateLimit:false}; }
function apply(site,p){ return {site,applied:true,settings:{...get(site),...p}}; }
module.exports={get,apply};
