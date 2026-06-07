export default function MetricChart({data=[]}){return <div className='chart'>{data.slice(0,30).reverse().map((d,i)=><span key={i} style={{height:Math.max(8,(d.cpuLoad||0)*12)}}/> )}</div>}
