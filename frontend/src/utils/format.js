export const bytes=n=>!n?'0 B':(n/1024/1024).toFixed(1)+' MB'; export const date=v=>v?new Date(v).toLocaleString():'-';
