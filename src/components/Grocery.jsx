import React, { useState } from "react";
import GroceryForm from "./GroceryForm";
import { nanoid } from "nanoid";
import GroceryList from "./GroceryList";
import { ToastContainer, toast } from "react-toastify";

const setLocalStorage = (items) => {
  localStorage.setItem("list", JSON.stringify(items));
};

const getLocalStorage = () => {
  let list = [];
  if (localStorage.getItem("list")) {
    list = JSON.parse(localStorage.getItem("list"));
  }
  return list;
};

const Grocery = () => {
  const [items, setItems] = useState(getLocalStorage());

  const addItem = (name) => {
    if (!name) {
      toast.error("Please provide a valid value");
      return;
    }
    const itemObj = {
      name: name,
      id: nanoid(),
      isCompleted: false,
    };
    const newItems = [...items, itemObj];
    setItems(newItems);
    setLocalStorage(newItems);
    toast.success("Item added to the list successfully.");
  };

  const deleteItem = (id) => {
    const newItems = items.filter((item) => item.id !== id);
    setItems(newItems);
    setLocalStorage(newItems);
    toast.error("Item deleted successfully.");
  };

  const editItem = (itemId) => {
    const newItems = items.map((item) => {
      if (item.id === itemId) {
        const newItem = { ...item, isCompleted: !item.isCompleted };
        return newItem;
      }
      return item;
    });

    setItems(newItems);
    setLocalStorage(newItems);
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div className="card shadow-sm" style={{ width: "500px" }}>
        <div className="card-body p-4">
          <h2 className="text-center fw-bold mb-4">Grocery Bud</h2>

          <ToastContainer position="top-center" />

          <GroceryForm addItem={addItem} />

          <GroceryList
            items={items}
            deleteItem={deleteItem}
            editItem={editItem}
          />
        </div>
      </div>
    </div>
  );
};

export default Grocery;
