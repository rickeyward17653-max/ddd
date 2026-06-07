import {useEffect} from 'react'; export function usePolling(fn,ms=3000,deps=[]){useEffect(()=>{fn();const i=setInterval(fn,ms);return()=>clearInterval(i)},deps)}
