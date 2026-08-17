import React, { useEffect, useState } from "react";
import { apiMediaGallery } from "../api";

const MediaGallery = () => {
  const [media, setMedia] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await apiMediaGallery();
      setMedia(data);
    }
    fetchData();
  }, []);

  return (
    <div>
      <h2>Media Gallery</h2>
      <div className="media-grid">
        {media.map((item, idx) => (
          <div key={idx} className="media-item">
            <img src={item.url} alt={item.description} />
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaGallery;
