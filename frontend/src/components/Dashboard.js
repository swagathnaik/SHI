import React, { useState } from "react";
import SearchEvidence from "./SearchEvidence";
import ChatAnalysis from "./ChatAnalysis";
import CallAnalysis from "./CallAnalysis";
import MediaGallery from "./MediaGallery";
import GeoMap from "./GeoMap";
import EntityGraph from "./EntityGraph";
import Notifications from "./Notifications";
import ReportView from "./ReportView";
import './Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("search");

  return (
    <div className="dashboard">
      <nav>
        <button onClick={() => setActiveTab("search")}>Search</button>
        <button onClick={() => setActiveTab("chat")}>Chat</button>
        <button onClick={() => setActiveTab("calls")}>Calls</button>
        <button onClick={() => setActiveTab("media")}>Media</button>
        <button onClick={() => setActiveTab("map")}>Map</button>
        <button onClick={() => setActiveTab("graph")}>Suspect Graph</button>
        <button onClick={() => setActiveTab("reports")}>Reports</button>
        <button onClick={() => setActiveTab("notifications")}>Alerts</button>
      </nav>
      <div>
        {activeTab === "search" && <SearchEvidence />}
        {activeTab === "chat" && <ChatAnalysis />}
        {activeTab === "calls" && <CallAnalysis />}
        {activeTab === "media" && <MediaGallery />}
        {activeTab === "map" && <GeoMap />}
        {activeTab === "graph" && <EntityGraph />}
        {activeTab === "reports" && <ReportView />}
        {activeTab === "notifications" && <Notifications />}
      </div>
    </div>
  );
};

export default function Dashboard() {
  return <h2>Dashboard is showing</h2>;
}

