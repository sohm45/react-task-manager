import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        +1
        </button>

        <button onClick={() => {
            if(count > 0){
                setCount (count -1);
            }
        }}>
            -1

        </button>
      <button onClick={() => setCount(0)}>
        reset
      </button>
      {/* Bonus: don't let count go below 0 */}
    </div>
  );
}

export default Counter;