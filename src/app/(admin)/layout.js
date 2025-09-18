import Navbar from "@/components/admin/utils/Navbar";
import Sidebar from "@/components/admin/utils/Sidebar";

export default function AdminLayout({ children }) {
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* Sidebar fixed on the left */}
      <div
        style={{
          width: "210px",
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          background: "#111", // optional dark bg
          color: "#fff",
          overflowY: "auto",
        }}
      >
        <Sidebar />
      </div>

      {/* Main content with Navbar + children */}
      <div style={{ marginLeft: "215px", flex: 1, display: "flex", flexDirection: "column" }}>
        <Navbar />
        <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
