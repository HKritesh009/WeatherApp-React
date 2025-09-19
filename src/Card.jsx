import './Card.css';
export default function Card({cityname,state,country,temprature,condi}){
return(
<>
<div className="cardbox"> 
    <p>City : {cityname}</p>
    <p>State : {state} <br /> Country : {country}</p>   
    <p className="temp">Temperature : {temprature}°C</p>
    <p>Condition : {condi}</p> 
</div>
</>
)
}