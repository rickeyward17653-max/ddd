export default function Card({title,children,action}){return <section className='card'>{title&&<div className='card-head'><h3>{title}</h3>{action}</div>}<div>{children}</div></section>}
