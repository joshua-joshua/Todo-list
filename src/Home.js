import { useState , useEffect, useRef} from 'react'
// import { BrowserRouter } from 'react-router-dom'
// const root = ReactDom.createRoot(document.getElementById('root'))
// root.render(
//   <BrowserRouter>
//     <App/>
//   </BrowserRouter>
// )
let inc= 0;

function Section(props){
  let values = props.values;
  let divRef= props.divRef;
  let setInput = props.setInput;
  let inputChange = props.inputChange;
  let setvalue = props.setvalue;
  useEffect(()=>{
    let mainDivRef= divRef.current;
    mainDivRef.scrollTop = mainDivRef.scrollHeight;
  },[values])
  let sub=  values.map((e)=>{
    return (
      <div key={e.id} className='text' onClick={()=>{
        setInput(e.value);
      }}>
        
        <p>{e.value}</p> 
        <div className='buttons'>
        <button className='update' onClick={
          (event)=> update(e.id,setInput,values,inputChange,setvalue,event)
        }>update</button>
        <button className='delete' onClick={
          event=>{
            event.stopPropagation();
            setvalue(
            values.filter((element)=>{
              return element.id !== e.id ;
            })
          );
          }
        }>Delete</button>
        </div>
      </div>
    )
    });
    return (
      <>
         <div className="box" >
          {sub}
         </div>
      </>
      
    );
  }
    
function update(id,setInput,values,inputChange,setvalue,event) {
  event.stopPropagation();

   setvalue( values.map((e)=>{
      if (e.id === id) {
        return{
          ...e,
          value : inputChange
        }
      }
      return e;
    }));
    setInput('');
   
    
  
}

function InputSec(props){
   let setInput = props.setInput;
     let inputChange = props.inputChange;
  return(
    <div className='inputdiv'>
    <input className='input' value={inputChange} onChange={e=>{setInput(e.target.value);
    }
    } type="text" placeholder='Enter yor task' />
    <button className='send' 
    onClick={
      e=>{ add(props)
    }}>send</button>
    </div>
  )
}
function add(props) {
  let setvalue = props.setvalue;
  let values = props.values;
  let inputChange = props.inputChange;
  let setInput = props.setInput;
  setvalue([...values,{ value: inputChange, id: inc}]);
  setInput("");
  inc++;
}

function App() {
  let [values,setvalue] = useState([]);
  let [inputChange,setInput] = useState("");
  let divRef= useRef(null);

  return (
    <div className='container' ref={divRef}>
      <h1>Task Manager</h1>
      <Section inputChange={inputChange} setInput={setInput} setvalue={setvalue} values={values} divRef={divRef}/>
      <InputSec inputChange={inputChange} setInput={setInput} setvalue={setvalue} values={values}/>
      <footer>@copy; ddddd</footer>
      <h1>kfkf</h1>
    </div>
  )
}

export default App
