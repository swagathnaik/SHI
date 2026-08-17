import React, { useEffect, useState } from "react";
import { apiCallAnalysis } from "../api";

const CallAnalysis = () => {
  const [calls, setCalls] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await apiCallAnalysis();
      setCalls(data);
    }
    fetchData();
  }, []);

  return (
    <div>
      <h2>Call Analysis</h2>
      <ul>
        {calls.map((call, idx) => (
          <li key={idx}>
            <div>Caller: {call.caller} → {call.receiver}</div>
            <div>Number: {call.number} | Time: {call.time}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CallAnalysis;
