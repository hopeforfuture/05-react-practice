import React, { useState } from "react";

const GroceryForm = ({ addItem }) => {
  const [itemName, setItemName] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    addItem(itemName);
    setItemName("");
  };
  return (
    <form onSubmit={handleSubmit}>
      <div className="input-group mb-4">
        <input
          type="text"
          value={itemName}
          className="form-control"
          placeholder="Enter grocery item"
          onChange={(e) => setItemName(e.target.value)}
        />
        <button
          className="btn btn-info text-white"
          style={{ marginLeft: "5px" }}
        >
          Add Item
        </button>
      </div>
    </form>
  );
};

export default GroceryForm;
