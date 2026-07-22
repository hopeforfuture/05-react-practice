import React from 'react';
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [userObj, setUserObj] = useState({
    name:'',
    email: '',
    phoneno: '',
  });
  const [flag, setFlag] = useState(false);
  
  const submitForm = (e) => {
    e.preventDefault();
    setFlag(true);
  }
  
  const updateInput = (e) => {
    setUserObj((prev) => ({
      ...prev,
      [e.target.name] : e.target.value
    }));
  }
  
  const styles = {
    main: {
      padding: '20px',
    },
    title: {
      color: '#5C6AC4'
    },
  };

  return (
    <div style={styles.main}>
      <h1 style={styles.title}>Hello, World!</h1>
      <div>
        <form>
          Name: <input type="text" value={userObj.name} name="name" onChange={updateInput}  /><br/>
          Email: <input type="email" value={userObj.email} name="email" onChange={updateInput} /><br/>
          Phone: <input type="text" value={userObj.phoneno} name="phoneno" onChange={updateInput}  /><br/>
          <button type="button" onClick={submitForm}>Submit</button>
        </form>
        
        {
          flag && (
          <div>
            <p>Name: {userObj.name}</p>
            <p>Email: {userObj.email}</p>
            <p>Phone: {userObj.phoneno}</p>
          </div>) 
        }
        
      </div>
    </div>
  )
}

export default App;