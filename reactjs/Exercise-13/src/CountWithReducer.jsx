import { useReducer } from "react";

const initialState = {countA : 0, countB : 0};

function reducer(state, action) {
    
    switch(action.type){
     case "incrementA" :
        return {...state, countA : state.countA + 1};
        case "decrementA" : 
        return {...state, countA : state.countA > 0 ? state.countA - 1 : 0};

     case "incrementB" :
        return {...state, countB : state.countB + 1};
        case "decrementB" : 
        return {...state, countB : state.countB > 0 ? state.countB - 1 : 0};
        case "Reset" : 
        return initialState;

        default :
        return state;

    }
}

const CountWithReducer = () => {
 const [state, dispatch] = useReducer(reducer,initialState)
  return (
    <>
    <h2>Double Counter</h2>
    <h2>Counter A: {state.countA}</h2>
    <button onClick={()=>dispatch({type: "incrementA"})}>+A</button>
    <button onClick={()=>dispatch({type: "decrementA"})} disabled={state.countA === 0}>-A</button>
    <h2>Counter B: {state.countB}</h2>
    <button onClick={()=>dispatch({type: "incrementB"})}>+A</button>
    <button onClick={()=>dispatch({type: "decrementB"})} disabled={state.countB === 0}>-A</button>

    <button disabled={state.countA === 0 && state.countB === 0} onClick={()=>dispatch({type: "Reset"})}>Reset</button>

    </>
  )
}

export default CountWithReducer