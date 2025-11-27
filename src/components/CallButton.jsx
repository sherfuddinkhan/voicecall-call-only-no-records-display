import React, { useState } from "react";
import axios from "axios";

const CallButton = ({ onCallComplete }) => {
  const [username, setUsername] = useState("70b08512432b74fa258c22310162620241099e06464b411b");
  const [password, setPassword] = useState("91f79bf330474e84e191b5155ae124105e3613de003bbb4a");
  const [fromNumber, setFromNumber] = useState("9618240757");
  const [toNumber, setToNumber] = useState("9160422485");
  const [callerId, setCallerId] = useState("04041893126");
  const [responseMsg, setResponseMsg] = useState("");

  const handleCall = async () => {
    if (!username || !password || !fromNumber || !toNumber || !callerId) {
      alert("All fields are required!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/make-call", {
        username,
        password,
        fromNumber,
        toNumber,
        callerId,
      });

      setResponseMsg(JSON.stringify(res.data, null, 2));
      onCallComplete();
    } catch (err) {
      console.error(err);
      setResponseMsg(
        "Error: " +
          (err.response?.status || "") +
          " " +
          (err.response?.statusText || "") +
          " " +
          (err.response?.data?.error || "")
      );
    }
  };

  const fieldStyle = {
    display: "flex",
    alignItems: "center",
    marginBottom: "10px"
  };

  const labelStyle = {
    width: "120px",
    fontWeight: "bold"
  };

  const inputStyle = {
    flex: 1,
    padding: "8px"
  };

  return (
    <div style={{ maxWidth: "450px", margin: "20px auto" }}>
      <h2>Trigger Exotel Call</h2>

      <div style={fieldStyle}>
        <label style={labelStyle}>Exotel SID:</label>
        <input
          style={inputStyle}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Account SID"
        />
      </div>

      <div style={fieldStyle}>
        <label style={labelStyle}>API Token:</label>
        <input
          type="password"
          style={inputStyle}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Auth Token"
        />
      </div>

      <div style={fieldStyle}>
        <label style={labelStyle}>From Number:</label>
        <input
          style={inputStyle}
          value={fromNumber}
          onChange={(e) => setFromNumber(e.target.value)}
          placeholder="Caller Number"
        />
      </div>

      <div style={fieldStyle}>
        <label style={labelStyle}>To Number:</label>
        <input
          style={inputStyle}
          value={toNumber}
          onChange={(e) => setToNumber(e.target.value)}
          placeholder="Receiver Number"
        />
      </div>

      <div style={fieldStyle}>
        <label style={labelStyle}>Caller ID:</label>
        <input
          style={inputStyle}
          value={callerId}
          onChange={(e) => setCallerId(e.target.value)}
          placeholder="Exophone"
        />
      </div>

      <button
        onClick={handleCall}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "green",
          color: "white",
          border: "none",
          marginTop: "10px",
        }}
      >
        Make Call
      </button>

      <pre
        style={{
          background: "#f2f2f2",
          padding: "10px",
          marginTop: "15px",
          height: "200px",
          overflow: "auto",
        }}
      >
        {responseMsg}
      </pre>
    </div>
  );
};

export default CallButton;
