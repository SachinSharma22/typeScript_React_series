import { useReducer } from "react";

const CounterApp = () => {
  type State = {
    count: number;
  };
  type Action =
    | { type: "INCREMENT" }
    | { type: "DECREMENT" }
    | { type: "RESET" };

    const initialState : State = {count : 0};

  function reducer (state:State, action:Action) : State {
    switch (action.type){
        case  "INCREMENT" :
            return {count:state.count +1};
        case "DECREMENT" :
            return {count : state.count -1}
        case "RESET" :
            return {count : 0};
        default:
            return state;
    }
  }

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h1>Counter:{state.count}</h1>
      <button onClick={() => dispatch({type:"INCREMENT"})}>+</button>
      <button onClick={() => dispatch({type:"DECREMENT"})}>-</button>
      <button onClick={() => dispatch({type:"RESET"})}>RESET</button>
    </div>
  );
};

export default CounterApp;
