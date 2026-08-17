import React, { useEffect, useState } from "react";
import { apiGeoData } from "../api";

const GeoMap = () => {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await apiGeoData();
      setLocations(data);
    }
    fetchData();
  }, []);

  return (
    <div>
      <h2>Location & Movement Timeline</h2>
      {/* Integrate with map library like Leaflet/Google Maps for real map */}
      <ul>
        {locations.map((loc, idx) => (
          <li key={idx}>{loc.timestamp} - {loc.address}</li>
        ))}
      </ul>
    </div>
  );
};

export default GeoMap;
