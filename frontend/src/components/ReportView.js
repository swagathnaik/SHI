import React, { useEffect, useState } from "react";
import { apiReports } from "../api";

const ReportView = () => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await apiReports();
      setReports(data);
    }
    fetchData();
  }, []);

  return (
    <div>
      <h2>Case Reports</h2>
      <ul>
        {reports.map((report, idx) => (
          <li key={idx}>
            <a href={report.url} target="_blank" rel="noopener noreferrer">
              {report.title}
            </a>
            <div>{report.summary}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ReportView;
