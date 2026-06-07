export default function CopyButton({text}){return <button className='btn ghost' onClick={()=>navigator.clipboard.writeText(text||'')}>Copy</button>}
