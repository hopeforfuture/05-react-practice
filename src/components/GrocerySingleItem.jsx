import React, { useState } from "react";

const GrocerySingleItem = ({ item, deleteItem, editItem }) => {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <input
        type="checkbox"
        checked={item.isCompleted}
        onChange={() => editItem(item.id)}
      />
      <span
        className="fs-5"
        style={{ textDecoration: item.isCompleted && "line-through" }}
      >
        {item.name}
      </span>

      <button
        className="btn btn-outline-danger btn-sm"
        onClick={() => deleteItem(item.id)}
      >
        Delete
      </button>
    </li>
  );
};

export default GrocerySingleItem;
