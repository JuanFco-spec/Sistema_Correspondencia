import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ display: "flex", flexDirection: "column", flex: 1, overflowX: "hidden" }}>
        <div className="container" style={{ maxWidth: 1050, margin: "26px auto", padding: "0 16px", flex: 1 }}>
          {children}
        </div>
        <Footer />
      </div>
    </div>
  );
}
