"use client";
import React, { useEffect, useRef } from "react";
import "./Ticker.css";
import { Tag } from "antd";

// Headlines stored in array
const headlines = [
  "Breaking: Stock markets see major recovery today!",
  "Sports: Local team secures a dramatic last-minute win!",
  "Weather Alert: Heavy rains expected tomorrow.",
  "Tech: New smartphone release breaks sales records!",
  "Business: Oil prices surge as global demand rises.",
  "Science: NASA announces new space exploration mission.",
];

function Ticker() {
  const tickerRef = useRef(null);

  useEffect(() => {
    const ticker = tickerRef.current;
    let animation;

    if (ticker) {
      const scroll = () => {
        ticker.scrollLeft += 1;
        if (ticker.scrollLeft >= ticker.scrollWidth / 2) {
          ticker.scrollLeft = 0;
        }
        animation = requestAnimationFrame(scroll);
      };
      animation = requestAnimationFrame(scroll);
    }

    return () => cancelAnimationFrame(animation);
  }, []);

  return (
    <div className="ticker-container">
      <Tag color="red" className="live-tag">
        LIVE
      </Tag>
      <div className="ticker" ref={tickerRef}>
        <div className="ticker-content">
          {headlines.concat(headlines).map((headline, index) => (
            <span key={index} className="ticker-item">
              {headline}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Ticker;
