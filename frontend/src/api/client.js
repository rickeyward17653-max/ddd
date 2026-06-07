export async function api(path, options={}){
  const res = await fetch('/api'+path, {headers:{'Content-Type':'application/json', ...(options.headers||{})}, credentials:'include', ...options, body: options.body && typeof options.body!=='string'? JSON.stringify(options.body): options.body});
  const type=res.headers.get('content-type')||''; const data=type.includes('json')? await res.json(): await res.text(); if(!res.ok) throw new Error(data.message||data||'API error'); return data;
}
export const get=(p)=>api(p); export const post=(p,b={})=>api(p,{method:'POST',body:b}); export const del=(p,b={})=>api(p,{method:'DELETE',body:b});
