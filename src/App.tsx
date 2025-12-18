import React, { useEffect, useState } from "react";

const App = () => {
  interface todo {
    id: number;
    text: string;
  }

  useEffect(()=>{
    let getlocal=localStorage.getItem("set");
     if(getlocal){
      settodosArray(JSON.parse(getlocal))
     }
  },[])

  const [todosInput, settodosInput] = useState<string>("");
  const [todosArray, settodosArray] = useState<todo[]>([]);
  const[editable,seteditable]=useState<string>("");
  const[selected,setSelected]=useState<number|null>(null)

  const handleTodo = (data: string) => {
    const newTodo: todo = {
      id: Math.random(),
      text: data,
    };

    settodosArray((pre) => [...pre, newTodo]);
 localStorage.setItem("set",JSON.stringify(todosArray))
  };


  const handleDelete=(id:number)=>{
    const windows=window.open("Are you want to delete..?")
    if(windows){
    const newtodo=todosArray.filter((item)=>item.id!==id)
    settodosArray(newtodo)
     localStorage.setItem("set",JSON.stringify(newtodo))
    }

  }

  const handleUpdate=(id:number)=>{
    console.log("dgdgd",id)
     const updated=todosArray.map((item)=>item.id===id?{...todosArray,text:editable}:item)
     settodosArray(updated)
      setSelected(null);
    seteditable("");
     localStorage.setItem("set",JSON.stringify(updated))

  }

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="flex gap-5">
        <input
          type="text"
          id="search"
          placeholder="Enter your todo"
          onChange={(e) => settodosInput(e.target.value)}
          className="bg-gray-100 border-none px-2 py-2 w-[50vw] text-3xl mr-2 outline-none text-center  shadow-md rounded"
        />
        <button
          className="px-2 py-2 bg-green-800 font-bold text-white rounded-lg"
          onClick={() => handleTodo(todosInput)}
        >
          Add todo{" "}
        </button>
      </div>
      <div>
        {
          todosArray.map((item)=>{
            return(
             
              <div key={item.id} className="w-[58vw] shadow-md px-3 py-2 mb-2 mt-2 font-semibold flex gap-2 items-center justify-between bg-white rounded">
                <div className="flex items-center gap-4">
                <input type="checkbox" onClick={()=>handleDelete(item.id)} />

                {
                  selected===item.id?
                  (
                  <input type="text" value={editable}    className="capitalize border px-2 py-1" onChange={(e)=>seteditable(e.target.value)}/>
                  ):
                  (
                       <p className="capitalize">{item.text}</p>
           
                  )
                }
                  </div>
                {
                  selected===item.id?
                  (
                      <button className="text-green-500 py-2" onClick={()=>handleUpdate(item.id)}>Update</button>
                  ):(
                    <button className="text-green-500 py-2" onClick={()=>{setSelected(item.id)
                      seteditable(item.text)
                    }}>Edit</button>
                  )

                }
              
                </div>
             
            )
          })
        }
      </div>
    </div>
  );
};

export default App;
