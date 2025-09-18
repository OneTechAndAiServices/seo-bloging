// src/components/website/news/FeaturedNews.js
"use client";
import React from "react";
import { Card, Tag, Typography, Row, Col } from "antd";
import "./News.css";

const { Title, Paragraph, Text } = Typography;

const data = [
  {
    id: 1,
    category: "Technology",
    time: "5 min",
    title: "Revolutionary AI Technology Transforms Modern News Reporting",
    description:
      "Artificial Intelligence is reshaping how news is gathered, processed, and delivered to audiences worldwide.",
    author: "Sarah Chen",
    date: "2025-09-08",
    image:
      "https://images.unsplash.com/photo-1526378722705-22f0f9f6b9f3?auto=format&fit=crop&w=1400&q=60",
    featured: true,
  },
  {
    id: 2,
    category: "Science",
    time: "6 min",
    title: "Breakthrough in Quantum Computing Research Opens New Possibilities",
    image:
      "https://images.unsplash.com/photo-1581092334427-8f7f5ef3b8a9?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 3,
    category: "World",
    time: "8 min",
    title: "International Summit Addresses Global Climate Action",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 4,
    category: "Health",
    time: "8 min",
    title: "Healthcare Innovation: New Cancer Treatment Shows Promise",
    image:
      "https://images.unsplash.com/photo-1580281657521-7a1a58d3d80b?auto=format&fit=crop&w=800&q=60",
  },
];

export default function FeaturedNews() {
  const main = data.find((n) => n.featured) || data[0];
  const others = data.filter((n) => n.id !== main.id);

  return (
    <div>
      <Card className="main-featured" cover={<img alt={main.title} src={main.image} />}>
        <div className="featured-badges">
          <Tag color="red">FEATURED</Tag>
          <Tag color="blue">{main.category}</Tag>
          <Text type="secondary" className="time-tag">{main.time}</Text>
        </div>

        <Title level={2} className="featured-title">{main.title}</Title>
        <Paragraph className="featured-desc">{main.description}</Paragraph>

        <div className="featured-meta">
          <Text type="secondary">{main.author}</Text>
          <Text type="secondary"> • {main.date}</Text>
        </div>
      </Card>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        {others.map((o) => (
          <Col xs={24} sm={12} md={8} key={o.id}>
            <Card hoverable cover={<img alt={o.title} src={o.image} />} className="small-card">
              <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                <Tag color="geekblue">{o.category || "News"}</Tag>
                <Text type="secondary">{o.time}</Text>
              </div>
              <Title level={5}>{o.title}</Title>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
