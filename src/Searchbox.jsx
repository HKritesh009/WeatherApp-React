import { useState } from "react";
import Button from "./Button";
import './searchbox.css';
export default function Searchbox({takeinput}) {
    let [content, setcontent] = useState("");
    let inputChange = (event) => {
        let input = event.target.value;
        setcontent(input);
    }
    let passinp =()=>{
       takeinput(content);
       setcontent("");
    }
    return (
        <>
        <div className="box">
            <input  type="text" placeholder="Search for CITY" value={content} onChange={inputChange} />
            <Button className="button" fn={passinp}/>
        </div>
        </>
  )
}