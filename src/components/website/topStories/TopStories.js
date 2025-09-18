"use client";

import React, { useState } from "react";
import { Tabs, Row, Col, Card, Tag, Typography, Avatar } from "antd";
import {
  CalendarOutlined,
  ClockCircleOutlined,
  UserOutlined,
} from "@ant-design/icons";

const { Title, Paragraph } = Typography;

// Dummy data (later replace with API or Admin data)
const categories = [
  {
    key: "top",
    label: "Top Stories",
    count: 10,
    articles: [
      {
        id: 1,
        category: "Technology",
        time: "5 min",
        title: "Revolutionary AI Technology Transforms Modern News Reporting",
        desc: "Artificial Intelligence is reshaping how news is gathered, processed, and delivered to audiences worldwide, creating new opportunities for...",
        author: "Sarah Chen",
        date: "2025-09-08",
        image:
          "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=600",
      },
      {
        id: 2,
        category: "Business",
        time: "7 min",
        title: "Global Business Leaders Meet to Discuss Sustainable Growth",
        desc: "Top executives from Fortune 500 companies gathered to address climate change challenges and outline strategies for sustainable business...",
        author: "Michael Rodriguez",
        date: "2025-09-07",
        image:
          "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=600",
      },
      {
        id: 3,
        category: "Science",
        time: "6 min",
        title: "Breakthrough in Quantum Computing Research Opens New Possibilities",
        desc: "Scientists achieve quantum supremacy milestone, demonstrating computational capabilities that could revolutionize cryptography and...",
        author: "Dr. Elena Petrov",
        date: "2025-09-06",
        image:
          "https://images.unsplash.com/photo-1628595351029-c2bf84f0ae1b?q=80&w=600",
      },
      {
        id: 4,
        category: "Business",
        time: "4 min",
        title:
          "Startup Ecosystem Thrives with Record Venture Capital Investment",
        desc: "Venture capital funding reaches all-time highs as innovative startups attract investors with groundbreaking solutions in healthcare, fintech...",
        author: "James Wilson",
        date: "2025-09-05",
        image:
          "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=600",
      },
    ],
  },
  {
    key: "breaking",
    label: "Breaking",
    count: 3,
    articles: [],
  },
  {
    key: "world",
    label: "World",
    count: 1,
    articles: [],
  },
  {
    key: "business",
    label: "Business",
    count: 3,
    articles: [],
  },
  {
    key: "tech",
    label: "Technology",
    count: 2,
    articles: [],
  },
];

export default function TopStories() {
  const [activeTab, setActiveTab] = useState("top");

  return (
    <div style={{ padding: "20px" }}>
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        tabBarGutter={16}
        tabPosition="top"
        type="scrollable"
        items={categories.map((cat) => ({
          key: cat.key,
          label: (
            <span>
              {cat.label}{" "}
              <span style={{ color: "red" }}>{cat.count}</span>
            </span>
          ),
          children: (
            <Row gutter={[16, 16]}>
              {cat.articles.length > 0 ? (
                cat.articles.map((article) => (
                  <Col xs={24} md={12} key={article.id}>
                    <Card
                      hoverable
                      cover={
                        <img
                          alt={article.title}
                          src={article.image}
                          style={{ height: 180, objectFit: "cover" }}
                        />
                      }
                    >
                      <Tag color="red">{article.category}</Tag>{" "}
                      <Tag icon={<ClockCircleOutlined />}>{article.time}</Tag>
                      <Title level={5} style={{ marginTop: 8 }}>
                        {article.title}
                      </Title>
                      <Paragraph ellipsis={{ rows: 2 }}>
                        {article.desc}
                      </Paragraph>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginTop: 8,
                        }}
                      >
                        <span>
                          <Avatar size="small" icon={<UserOutlined />} />{" "}
                          {article.author}
                        </span>
                        <span>
                          <CalendarOutlined /> {article.date}
                        </span>
                      </div>
                    </Card>
                  </Col>
                ))
              ) : (
                <Col span={24}>
                  <p>No articles available in this category.</p>
                </Col>
              )}
            </Row>
          ),
        }))}
      />
    </div>
  );
}
