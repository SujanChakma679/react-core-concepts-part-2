import { useState } from "react"

export default function Batsman () {

    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);
    const [four, setFour] = useState(0);

    const handleSigle = () =>{
        // console.log('single) button clicked')
        const newRun = runs + 1;
        setRuns(newRun);
    }
    const handleFour = () =>{
        // console.log('single button clicked')
        const newRun = runs + 4;
        setRuns(newRun);
        const updatedFour = four + 1;
        setFour(updatedFour);
    }
    const handleSix = () =>{
        // console.log('single button clicked')
        const newRun = runs + 6;
        const updatedSixes = sixes + 1;
        setSixes(updatedSixes);
        setRuns(newRun);
    }

    const batsmanStyle = {
        border: '2px solid orange',
        marginBottom: '25px'
    }


    return(
        <div style={batsmanStyle}>
            <h3>Player: Indian Bantsman</h3>
            <p>Six: {sixes} </p>
            <p>Four: {four}</p>
            {
                runs > 50 && <p>Your score is 50!</p>
            }
            <h2>Score: {runs}</h2>
            <button onClick={() => handleSigle()}>singles</button>
            <button onClick={() => handleFour()}>Four</button>
            <button onClick={() => handleSix()}>Six</button>
        </div>
    )
}