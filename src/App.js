import { useState } from 'react';
import './App.css';

function App() {
  const [counter, updateCounter] = useState(0);

  const handleIncrease = () => {
    updateCounter(counter + 1);
  };

  const handleReset = () => {
    updateCounter(0);
  };

  const handleDecrease = () => {
    if (counter > 0) {
    updateCounter(counter - 1);}
  };

  return (
    <div className="app-container">
      <div className="counter-box">
        <div className="counter-title">Counter</div>
        <div className="counter-buttons">
        <button className="button increase" onClick={handleIncrease}>+</button>
        <div className="counter-value">{counter}</div>
        <button 
            className="button decrease" 
            onClick={handleDecrease} 
            disabled={counter === 0}
          > -
          </button>
         </div>
          <button className="button reset" onClick={handleReset}>Reset</button>

       
      </div>
    </div>
  );
}

export default App;
