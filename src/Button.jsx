export default function Button({fn,className}){
return(
<button   className={className} onClick={fn}>Go</button>
)
}