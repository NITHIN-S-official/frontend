import { useEffect, useState } from "react";

// useEffect(()=>{
// })
// // on every render useEffect called
// useEffect(() =>{
// },[])
// // ----------->useEffect calls 
// //              only on component starting (refresh)(mounting)
// useEffect(()=>{
// },[count])
// // ----->useEffect calls only when component






function UseEff() {
const [count , setcount]=useState(0);
const [name, setname] = useState("hi")
   useEffect(()=>{
  console.log("useeff");
   },[count])

    console.log("outside ");
  return (
    <div>
        <button onClick={()=>{setcount(count+1)}}>click</button>
         <button onClick={()=>{setname(count+1)}}>click</button>
    </div>
  )
}

export default UseEff