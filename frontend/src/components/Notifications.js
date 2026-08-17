import React, { useEffect, useState } from "react";
import { apiNotifications } from "../api";

const Notifications = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await apiNotifications();
      setAlerts(data);
    }
    fetchData();
  }, []);

  return (
    <div>
      <h2>Investigation Alerts</h2>
      <ul>
        {alerts.map((alert, idx) => (
          <li key={idx}>
            <div>{alert.message}</div>
            <div>Priority: {alert.priority} | Time: {alert.time}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Notifications;
