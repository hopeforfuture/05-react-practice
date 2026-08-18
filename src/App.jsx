import React from "react";
import { useState, Suspense } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
//import "./style-grocery-item.css";
import "./style-navbar.css";
//import ParentTwo from "./components/ParentTwo";
import ParentThree from "./components/ParentThree";
import CounterComponet from "./components/CounterComponet";
//import Starter from "./components/Parent";
//import Starter from "./components/SlowComponent";
//import Starter from "./components/Post";
//import Starter from "./components/Grocery";
//import Starter from "./components/NavbarIntro";
//import Starter from "./components/Reducer";
//import Starter from "./components/UserList";
//import Starter from "./components/PostFetchComponent";
//import Starter from "./components/UserRegistrationForm";
//import Starter from "./components/Timer";
import Starter from "./components/ShowHide";

//const Starter = React.lazy(() => import("./components/SlowComponent"));

function App() {
  return (
    <>
      <Starter />
    </>
  );
}

export default App;
