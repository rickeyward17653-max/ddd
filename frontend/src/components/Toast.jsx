export default function Toast({toasts=[]}){return <div className='toasts'>{toasts.map(t=><div className={'toast '+t.type} key={t.id}>{t.message}</div>)}</div>}
