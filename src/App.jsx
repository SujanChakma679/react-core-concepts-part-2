
import './App.css'
import Counter from './Counter';
import Batsman from './Batsman';
import Baller from './Baller';

function App() {
  
  function handleClick(){
    alert('I am clicked')
  }

  const handleClick2 = () =>{
    alert('clicked 22')
  }

  const handleAdd5 = (num) =>{
    const newNum = num + 5;
    alert(`new number is ${newNum}`);
  }

  return (
    <>
      <h3>Vite + React</h3>

      <Baller></Baller>

      <Batsman></Batsman>

      <Counter></Counter>

     


      <button onClick={handleClick2}>Click me22</button>
      <button onClick={handleClick}>Click me</button>
      <button onClick={()=> alert('clicked 33')}>Click me33</button>
      
      <button onClick={()=> handleAdd5(12)}>Click Add 5</button>
    </>
  )
}

export default App
