import { useState } from "react"

export default function Baller(){

    const[ball, setBall] = useState(0);
    const[wide, setWide] = useState(0)
    const[noball, setNoball] = useState(0)
    const[over, setOver] = useState(0)

    const handleBall = () =>{
        const newBall = ball + 1;
        setBall(newBall)
        if(newBall % 6 ===0){
            const newOver = over + 1;
            setOver(newOver)
        }
            
    }

    const handleWide = () =>{
        alert('good line')
        const updatedWide = wide + 1;
        setWide(updatedWide)
        
    }

    const handleNoball = () =>{
        alert('Good line ball')
          const updatedNoball = noball + 1;
        setNoball(updatedNoball)
    }

    const ballerStyle ={
        border: '2px solid yellow',
        marginBottom: '25px'
    }
    return(
        <div style={ballerStyle}>
            <h3>Over: {over}</h3>
            
            <h2>Ball Count: {ball}</h2>
            <h2>Wide: {wide}</h2>
            <h2>No Ball: {noball}</h2>

            {
               ball > 0 && ball % 6 === 0 && <p>Over!</p>
            }
            <button onClick={handleBall}>ball</button>
            <button onClick={handleWide}>wide</button>
            <button onClick={handleNoball}>No ball</button>
        </div>
    )
}