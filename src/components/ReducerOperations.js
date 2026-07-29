import { data } from "../data-reducer";
import { CLEAR_LIST, REMOVE_LIST, RESTORE_LIST } from "./Constants";

export const remove = (id, people) => {
  const newPeople = people.filter((p) => p.id !== id);
  return newPeople;
};

export const reducer = (state, payload) => {
  switch (payload.action) {
    case REMOVE_LIST:
      const newPeople = remove(payload.id, state.people);
      return {
        ...state,
        people: newPeople,
      };

    case RESTORE_LIST:
      return {
        ...state,
        people: data,
      };

    case CLEAR_LIST:
      return {
        ...state,
        people: [],
      };
  }
};
