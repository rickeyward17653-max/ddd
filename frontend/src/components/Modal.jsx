export default function Modal({open,children,onClose}){return open?<div className='modal'><div className='modal-card'><button onClick={onClose}>×</button>{children}</div></div>:null}
