import React, { useState } from "react";

function App() {
  const [showPara, setShowPara] = useState(false);

  const handleClick = () => {
    setShowPara(true);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <button id="click" onClick={handleClick}>
        Click Me
      </button>

      {showPara && (
        <p id="para">
          Hello, I've learnt to use the full-stack evaluation tool. This makes me so happy.
        </p>
      )}
    </div>
  );
}

export default App;
