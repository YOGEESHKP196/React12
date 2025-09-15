import { useState } from "react";
function App(){
  
  let count3=0;
  const addCount3=()=>{
   count3++;
   console.log(count3);
   const ele = document.getElementById("countsNums");
   ele.innerHTML=count3;
  }
  
  const [count, setCount] = useState(0);
  const addCount=()=>{
    setCount(count+1);
  }
  
  return(
    <>
    <h1 id="countNums">{count}</h1>
    <button onClick={addCount}>Add</button>

       <h1 id="countsNums">{count3}</h1>
    <button onClick={addCount3}>Add</button>
    </>
  );
}
export default App;