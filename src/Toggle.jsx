import { useState } from "react";

function Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div>
        <p>{isOn ? "on" : "off"}</p>
      <button onClick={() => setIsOn(!isOn)}>
        {isOn ? "Turn off" : "Turn on"}
      </button>
    </div>
  );
}

export default Toggle;