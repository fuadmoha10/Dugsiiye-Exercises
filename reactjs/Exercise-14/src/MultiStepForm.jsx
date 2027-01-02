import { useReducer } from "react"
import { initialState, reducer } from "./formReducer"

const MultiStepForm = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleForm = (e) => {



    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      payload: e.target.value
    })
  }

  const submitForm = () => {
    alert("Form Sumbited Successfully..!")
    dispatch({ type: "REST_FORM" })
  }

  const handleNext = () => {
    if (!state.firstName || !state.lastName) return;
    dispatch({ type: "NEXT_STEP" })
  }
  return (
    <div>
      {state.step === 1 && (
        <div>
          <h1>Multi-Step Registration</h1>
          <h2>step {state.step}: Profile</h2>
          <label>First Name:</label>
          <input
            type="text" name="firstName"
            placeholder="Enter your firstName." value={state.firstName}
            onChange={handleForm} /> <br />
          <label>Last Name:</label>
          <input
            type="text" name="lastName"
            placeholder="Enter your lastName." value={state.lastName}
            onChange={handleForm} /> <br />
          <button onClick={handleNext}>Next</button>
        </div>
      )}

      {state.step === 2 && (
        <div>
          <h1>Multi-Step Registration</h1>
          <h2>step {state.step}: Contact</h2>
          <label>Email:</label>
          <input
            type="email" name="email"
            placeholder="Enter your email." value={state.email}
            onChange={handleForm} />
          <label>Phone:</label>
          <input
            type="tel" name="phone"
            placeholder="Enter your phone." value={state.phone}
            onChange={handleForm} />
          <button onClick={() => dispatch({ type: "PREV_NEXT" })}>Back</button>
          <button onClick={() => dispatch({ type: "NEXT_STEP" })}>Next</button>
        </div>
      )}

      {state.step === 3 && (
        <div>
          <h1>Multi-Step Registration</h1>
          <h2>step {state.step}: Review</h2>

          <p><strong>First Name:</strong> {state.firstName}</p>
          <p><strong>Last Name:</strong> {state.lastName}</p>
          <p><strong>Email:</strong> {state.email}</p>
          <p><strong>Phone:</strong> {state.phone}</p>
          <button onClick={() => dispatch({ type: "PREV_NEXT" })}>Back</button>
          <button onClick={submitForm}>Confirm</button>
        </div>
      )}



    </div>
  )
}

export default MultiStepForm