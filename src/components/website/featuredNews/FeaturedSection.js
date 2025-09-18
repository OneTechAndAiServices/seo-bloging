// src/app/page.js
import React from "react";
import { Row, Col } from "antd";

import "../../../app/globals.css";
import FeaturedNews from "./FeaturedNews";
import Advertisement from "./Advertisement";
import TrendingNow from "./TrendingNow";

export default function FeaturedSection() {
  return (
    <div className="page-container">
      <Row gutter={[24, 24]}>
        {/* Left column (main content) */}
        <Col xs={24} md={16}>
          <FeaturedNews />
        </Col>

        {/* Right column (ad + trending) */}
        <Col xs={24} md={8}>
          <Advertisement />
          <TrendingNow />
          
        </Col>
      </Row>
    </div>
  );
}
 