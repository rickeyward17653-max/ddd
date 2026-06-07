export default function StatusBadge({status}){return <span className={'badge '+(status||'unknown')}>{status||'unknown'}</span>}
