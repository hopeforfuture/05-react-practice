import React, { useReducer } from "react";
import { data } from "../data-reducer";
import { reducer } from "./ReducerOperations";
import { CLEAR_LIST, REMOVE_LIST, RESTORE_LIST } from "./Constants";

const defaultState = {
  people: data,
  isLoading: false,
};

const Reducer = () => {
  const [state, dispatch] = useReducer(reducer, defaultState);

  const removeUser = (id) => {
    dispatch({ action: REMOVE_LIST, id });
  };

  const restoreUser = () => {
    dispatch({ action: RESTORE_LIST });
  };

  const clearUser = () => {
    dispatch({ action: CLEAR_LIST });
  };

  return (
    <div
      style={{ width: "50%", border: "1px solid black", margin: "10px auto" }}
    >
      {state.people.length > 0 ? (
        state.people.map((person) => (
          <div key={person.id}>
            <h3>{person.name}</h3>
            <button onClick={() => removeUser(person.id)}>Remove</button>
            <hr />
          </div>
        ))
      ) : (
        <button onClick={() => restoreUser()}>Restore</button>
      )}
      {state.people.length > 0 ? (
        <button onClick={() => clearUser()}>Clear List</button>
      ) : (
        ""
      )}
    </div>
  );
};

export default Reducer;
