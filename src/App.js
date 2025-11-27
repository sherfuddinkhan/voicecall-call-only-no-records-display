// App.jsx
import React, { useState } from "react";
import CallButton from "./components/CallButton";


function App() {
  const [auth, setAuth] = useState({ username: "", password: "" });
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <CallButton onCallComplete={() => setRefresh(!refresh)} setAuth={setAuth} /> 
    </div>
  );
}

export default App;
