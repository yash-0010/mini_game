import {useState} from "react";
import './Lottery.css';
import {genrateticket,sum} from "./helper";
export default function Lottery()
{

    let[ticket,setticket]=useState(genrateticket(3));
    let iswinning=sum(ticket)===15;
    let buyticket=()=>{
        setticket(genrateticket(3));
    }
    return(
        <div>
        <h1>Lottery Game</h1>
        <div className="ticket">
            <span>{ticket[0]}</span>
            <span>{ticket[1]}</span>
            <span>{ticket[2]}</span>
           
        </div>
        <br></br>
        <button onClick={buyticket}>Buy New Ticket</button>
    <h3>{iswinning && "Congratulations You Won"}</h3>
        </div>
    );
}