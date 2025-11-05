import React from 'react';
import { useState } from 'react';
function App() {
  const [counter, setCounter] = useState(0);
  const changecount = () => {
    setCounter(counter + 1);
  };
  const decreseCount = () => {
    setCounter(counter - 1);
  };
  return (
    <div>
      <h1>Count App</h1>
      <button onClick={changecount}>{counter}</button>
      <br />
      <br />
      <button onClick={decreseCount}>{counter}</button>
    </div>
  );
}
export default App;
