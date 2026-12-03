import Layout from "../components/Layout";
import "../styles/Dashboard.css";

import {
  FaChevronRight,
  FaBoxes,
  FaShoppingCart,
  FaChartBar,
  FaCog
} from "react-icons/fa";

function Dashboard() {
  return (
    <Layout>
      <div className="dashboard-container">

        {/* CABECERA */}
        <div className="hero-section">
          <div className="hero-text">
            <h1 className="hero-title">
              Bienvenido a FarmaStock
            </h1>

            <p className="hero-subtitle">
              Panel principal del sistema
            </p>
          </div>
        </div>

        {/* TARJETAS */}
        <div className="row g-4">

          {/* Inventario */}
          <div className="col-lg-6 col-md-12">
            <div className="dashboard-card">

              <div className="card-icon">
                <FaBoxes />
              </div>

              <div className="card-divider"></div>

              <div className="card-content">
                <h3>Inventario</h3>
                <p>Consulta y gestiona tu inventario</p>
              </div>

              <div className="card-arrow">
                <FaChevronRight />
              </div>

            </div>
          </div>

          {/* Ventas */}
          <div className="col-lg-6 col-md-12">
            <div className="dashboard-card">

              <div className="card-icon">
                <FaShoppingCart />
              </div>

              <div className="card-divider"></div>

              <div className="card-content">
                <h3>Ventas</h3>
                <p>Registra y controla tus ventas</p>
              </div>

              <div className="card-arrow">
                <FaChevronRight />
              </div>

            </div>
          </div>

          {/* Reportes */}
          <div className="col-lg-6 col-md-12">
            <div className="dashboard-card">

              <div className="card-icon">
                <FaChartBar />
              </div>

              <div className="card-divider"></div>

              <div className="card-content">
                <h3>Reportes</h3>
                <p>Visualiza reportes y estadísticas</p>
              </div>

              <div className="card-arrow">
                <FaChevronRight />
              </div>

            </div>
          </div>

          {/* Configuración */}
          <div className="col-lg-6 col-md-12">
            <div className="dashboard-card">

              <div className="card-icon">
                <FaCog />
              </div>

              <div className="card-divider"></div>

              <div className="card-content">
    <h3>Configuración</h3>
    <p>Personaliza tu sistema</p>
</div>

              

              <div className="card-arrow">
                <FaChevronRight />
              </div>

            </div>
          </div>

        </div>

      </div>
    </Layout>
  );
}

export default Dashboard;