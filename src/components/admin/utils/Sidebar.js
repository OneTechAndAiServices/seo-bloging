"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Spin } from "antd";
import {
  MenuOutlined,
  CloseOutlined,
  LogoutOutlined,
  DashboardOutlined,
  FileTextOutlined,
  UserOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef(null);

  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <DashboardOutlined /> },
    { name: "Featured Blogs", path: "/admin/featured-blogs", icon: <FileTextOutlined /> },
    { name: "Users", path: "/admin/users", icon: <UserOutlined /> },
    { name: "Settings", path: "/admin/settings", icon: <SettingOutlined /> },
  ];

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const hideLoaderSoon = (ms = 900) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setLoading(false), ms);
  };

  const handleNavigation = (path) => {
    setLoading(true);
    // close mobile sidebar so user sees the page
    setIsOpen(false);
    router.push(path);
    // best-effort hide loader shortly after navigation
    hideLoaderSoon(900);
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.clear();
      sessionStorage.clear();
    }
    setLoading(true);
    setIsOpen(false);
    router.push("/login");
    hideLoaderSoon(900);
  };

  return (
    <>
      {/* Toggle button (mobile) */}
      <button
        className={styles.toggleBtn}
        onClick={() => setIsOpen((s) => !s)}
        aria-label="Toggle sidebar"
      >
        {isOpen ? <CloseOutlined /> : <MenuOutlined />}
      </button>

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <div>
          <div className={styles.brand}>
            <div className={styles.logo}>SB</div>
            <div className={styles.title}>SEO Blogging</div>
          </div>

          <nav>
            <ul className={styles.menu}>
              {menuItems.map((item) => (
                <li
                  key={item.path}
                  className={`${styles.menuItem} ${pathname === item.path ? styles.active : ""}`}
                  onClick={() => handleNavigation(item.path)}
                  role="button"
                >
                  <span className={styles.icon}>{item.icon}</span>
                  <span className={styles.label}>{item.name}</span>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles.bottom}>
          <button className={styles.logout} onClick={handleLogout}>
            <LogoutOutlined />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* backdrop when sidebar open on mobile */}
      {isOpen && <div className={styles.backdrop} onClick={() => setIsOpen(false)} />}

      {/* fullscreen loader */}
      {loading && (
        <div className={styles.loaderOverlay}>
          <Spin size="large" />
        </div>
      )}
    </>
  );
}
