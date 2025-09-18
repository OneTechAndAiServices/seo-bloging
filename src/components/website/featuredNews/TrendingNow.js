// src/components/website/news/TrendingNow.js
"use client";
import React from "react";
import { List, Tag } from "antd";
import "./News.css";

const trending = [
  { id: 1, title: "Revolutionary AI Technology Transforms Modern News Reporting", category: "Technology", time: "5 min" },
  { id: 2, title: "Global Business Leaders Meet to Discuss Sustainable Growth", category: "Business", time: "7 min" },
  { id: 3, title: "Breakthrough in Quantum Computing Research Opens New Possibilities", category: "Science", time: "6 min" },
  { id: 4, title: "Startup Ecosystem Thrives with Record Venture Capital Investment", category: "Business", time: "4 min" },
  { id: 5, title: "International Summit Addresses Global Climate Action", category: "World", time: "8 min" },
];

export default function TrendingNow() {
  return (
    <div className="trending-wrapper">
      <h3 className="trending-heading">Trending Now</h3>
      <List
        dataSource={trending}
        renderItem={(item, idx) => (
          <List.Item className="trend-item">
            <div className="trend-rank">{idx + 1}</div>
            <div className="trend-body">
              <p className="trend-title">{item.title}</p>
              <div className="trend-meta">
                <Tag color="blue">{item.category}</Tag>
                <span className="trend-time">{item.time}</span>
              </div>
            </div>
          </List.Item>
        )}
      />
    </div>
  );
}
