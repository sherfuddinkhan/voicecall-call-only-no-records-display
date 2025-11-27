const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ------------------------------
//  Trigger Exotel Call
// ------------------------------
app.post("/api/make-call", async (req, res) => {
  const { username, password, fromNumber, toNumber, callerId } = req.body;

  if (!username || !password || !fromNumber || !toNumber || !callerId) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const formData = new URLSearchParams();
    formData.append("From", fromNumber);
    formData.append("To", toNumber);
    formData.append("callerId", callerId);
    formData.append("record", "true");

    const response = await axios.post(
      "https://api.exotel.com/v1/Accounts/calibrecueitsolutions1/Calls/connect",
      formData,
      {
        auth: { username, password },
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error("Backend error:", error.response?.data || error.message);
    res
      .status(error.response?.status || 500)
      .json(error.response?.data || { error: error.message });
  }
});

// ------------------------------
//  Fetch Call History
// ------------------------------
app.get("/api/call-history", async (req, res) => {
  const { username, password } = req.query;

  if (!username || !password) {
    return res
      .status(400)
      .json({ error: "Username and password required" });
  }

  try {
    const response = await axios.get(
      "https://api.exotel.com/v1/Accounts/calibrecueitsolutions1/Calls.json",
      {
        auth: { username, password },
      }
    );

    res.json(response.data.calls);
  } catch (error) {
    console.error("History error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

app.listen(5000, () =>
  console.log("Server running on port 5000")
);
