import React, { useState } from "react";


const App = () => {

  const [notes,setNotes] = useState('')
  const [text,setText] = useState("")
  const [task, setTask] = useState([])

const formHandling = (e)=>{
  e.preventDefault()

  const copyTast =[...task];
  copyTast.push({notes,text})
  setTask(copyTast)

 console.log(task)
  setNotes('')
  setText('')
 
}

const deletenote  =(index)=>{
  const copyTask=[...task];
  copyTask.splice(index,1)
  setTask(copyTask)
}










  return (
    <div className="h-screen lg:flex  bg-black text-white">
       {/* //Form */}

      <form onSubmit={(e)=>{
        formHandling(e)
      }} className="flex items-start gap-4 lg:w-1/2 p-10 flex-col   ">

        {/* //Headding-h1 */}
        <h1 className="text-4xl font-bold">Add Notes</h1>

     {/* // First Input */}
         <input type="text" placeholder="Enter Notes Heading"
         className="px-2 py-2 w-full font-medium border-2 outline-none rounded" 
         value={notes} onChange={(e)=>{
          setNotes(e.target.value)
         }} />

         {/* //  Detailed input-Second Input */}
        <textarea type="text" 
        placeholder="Write Details"
       className="px-2 py-2 h-32 border-2 font-medium w-full flex-start flex-row  outline-none rounded"  
       value={text} onChange={(e)=>{
          setText(e.target.value)
        }}
       />
 
 
 
 {/* // Button Add Notes button */}

       <button 
       className="bg-white text-black font-medium px-5 active:scale-95 py-2 w-full outline-none rounded">Add Notes</button>
     
       
      </form>
      <div className=" gap-3  lg:border-l-2 p-10    lg:w-1/2">
      <h1 className="text-4xl font-bold">Recent Notes</h1>
       <div className="flex items-start justify-start flex-wrap  gap-5 mt-5 overflow-auto h-[90%]">
        {task.map(function(elem,index){
            return <div key={index} className="  flex justify-between flex-col items-start relative h-53 w-40 bg-cover pt-6 pb-4 px-4 rounded-xl text-black bg-[url('https://images.unsplash.com/photo-1470790376778-a9fbc86d70e2?q=80&w=704&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] p-4 bg-white">
              
            <h3 className="leading-tight font-bold text-lg">{elem.notes}</h3>
            <h5 className="leading-tight text-xs  font-semibold text-gray-900 ">{elem.text}</h5>
            {/* //button of Delete note */}
              <button onClick={()=>{
                
                deletenote(index)
              }} className="w-full cursor-pointer active:scale-95 bg-red-600 py-1 text-xs rounded font-bold text-white ">delete note</button>
             </div>
        })}
     
   
       </div>
      </div>
    </div>
  );
};

export default App;
