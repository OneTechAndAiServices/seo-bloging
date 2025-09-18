"use client";
import React, { useState } from "react";
import { Input, Drawer, Button, Menu } from "antd";
import Link from "next/link";
import {
  MenuOutlined,
  CloseOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import "./Navbar.css";

// Navigation items stored in array
const navItems = [
  { key: "home", label: "Home", href: "/" },
  { key: "news", label: "News", href: "/news" },
  { key: "tech", label: "Technology", href: "/technology" },
  { key: "business", label: "Business", href: "/business" },
  { key: "science", label: "Science", href: "/science" },
  { key: "blogs", label: "Blogs", href: "/blogs" },
  { key: "about", label: "About", href: "/about" },
  { key: "contact", label: "Contact", href: "/contact" },
];

// Ticker Component
const Ticker = () => (
  <div className="ticker">
    <span className="live-dot" /> LIVE
    <span className="ticker-text"> Breaking News: Stay tuned for updates! </span>
  </div>
);

function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // Handle navigation with loader
  const handleClick = (href) => {
    setLoading(true);
    setTimeout(() => {
      window.location.href = href;
      setLoading(false);
    }, 1000);
  };

  return (
    <>
      {/* Ticker */}
      

      {/* Navbar */}
      <div className="navbar">
        {/* Logo */}
        <div className="logo">
          <Link href="/">NewsPortal</Link>
        </div>

        {/* Desktop Menu */}
        <div className="menu-desktop">
          <Menu mode="horizontal" selectable={false}>
            {navItems.map((item) => (
              <Menu.Item
                key={item.key}
                onClick={() => handleClick(item.href)}
              >
                {item.label}
              </Menu.Item>
            ))}
          </Menu>
        </div>

        {/* Search + Drawer Button */}
        <div className="navbar-actions">
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search articles..."
            className="search-bar"
          />
          <Button
            className="menu-btn"
            icon={<MenuOutlined />}
            onClick={() => setDrawerOpen(true)}
          />
        </div>
      </div>

      {/* Drawer for mobile */}
      <Drawer
        title="Menu"
        placement="right"
        closable={true}
        closeIcon={<CloseOutlined />}
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
      >
        {navItems.map((item) => (
          <p
            key={item.key}
            className="drawer-link"
            onClick={() => {
              setDrawerOpen(false);
              handleClick(item.href);
            }}
          >
            {item.label}
          </p>
        ))}
      </Drawer>

      {/* Loader Overlay */}
      {loading && (
        <div className="loader-overlay">
          <div className="loader-spinner"></div>
        </div>
      )}
    </>
  );
}

export default Navbar;
