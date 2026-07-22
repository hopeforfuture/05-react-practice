import React, { useState } from "react";
import GrocerySingleItem from "./GrocerySingleItem";

const GroceryList = ({ items, deleteItem, editItem }) => (
  <ul className="list-group mt-4">
    {items.map((item) => (
      <GrocerySingleItem
        key={item.id}
        item={item}
        deleteItem={deleteItem}
        editItem={editItem}
      />
    ))}
  </ul>
);

export default GroceryList;
