
export const initialState = {
  step : 1,
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};


export const reducer = (state, action) => {
     switch(action.type){
    case "UPDATE_FIELD" :
      return {...state, [action.field] : action.payload}
    case "NEXT_STEP" :
      return {...state, step : state.step + 1}
    case "PREV_NEXT" :
      return {...state, step : state.step - 1}
    case "REST_FORM" :
      return initialState
      default:
        return state;
     }

     
}