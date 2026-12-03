import Sidebar from "./Sidebar";
import Header from "./Header";

import fondo from "../assets/farmacia.png";

function Layout({ children }) {
  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      <Sidebar />

      <div
        className="flex-grow-1"
        style={{
          backgroundImage: `url(${fondo})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh",
          width: "100%"
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(2px)",
            minHeight: "100vh"
          }}
        >
          <Header />

          <div
  style={{
    width: "100%",
    padding: "20px",
    boxSizing: "border-box"
  }}
>
  {children}
</div>

        </div>
      </div>
    </div>
  );
}

export default Layout;