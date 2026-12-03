import Layout from "../components/Layout";
import "../styles/EmpleadoAlertas.css";

import {
  FaBell,
  FaBoxes,
  FaCalendarAlt,
  FaExclamationCircle,
  FaSyncAlt,
  FaExclamationTriangle,
  FaInfoCircle
} from "react-icons/fa";

function EmpleadoAlertas() {
  return (
    <Layout>

      {/* ENCABEZADO */}

      <div className="emp-alert-header">

        <div className="emp-alert-icon">
          <FaBell />
        </div>

        <div>
          <h1 className="emp-alert-title">
            Alertas
          </h1>

          <p className="emp-alert-subtitle">
            Consulta las alertas importantes del sistema
          </p>
        </div>

        <button className="btn btn-outline-primary refresh-btn">
          <FaSyncAlt className="me-2" />
          Actualizar
        </button>

      </div>

      {/* KPI */}

      <div className="emp-alert-stats">

        <div className="emp-alert-kpi stock">
          <FaBoxes />
          <div>
            <h2>3</h2>
            <p>Productos con stock bajo</p>
          </div>
        </div>

        <div className="emp-alert-kpi caducidad">
          <FaCalendarAlt />
          <div>
            <h2>2</h2>
            <p>Productos por caducar</p>
          </div>
        </div>

        <div className="emp-alert-kpi general">
          <FaExclamationCircle />
          <div>
            <h2>1</h2>
            <p>Alertas generales</p>
          </div>
        </div>

      </div>

      {/* FILTROS */}

      <div className="alert-tabs">

        <button className="alert-tab active">
          Todas (6)
        </button>

        <button className="alert-tab">
          Stock Bajo (3)
        </button>

        <button className="alert-tab">
          Por Caducar (2)
        </button>

        <button className="alert-tab">
          Generales (1)
        </button>

      </div>

      {/* TABLA */}

      <div className="card shadow border-0">

        <div className="card-body p-0">

          <table className="table table-hover mb-0">

            <thead>

              <tr>
                <th>Tipo</th>
                <th>Mensaje</th>
                <th>Producto</th>
                <th>Fecha</th>
                <th>Estado</th>
              </tr>

            </thead>

            <tbody>

              <tr>

                <td>
                  <FaExclamationTriangle className="danger-icon" />
                </td>

                <td>
                  Stock bajo en inventario (5 unidades)
                </td>

                <td>
                  Ibuprofeno 400 mg
                </td>

                <td>
                  27/11/2026
                </td>

                <td>
                  <span className="status pending">
                    Pendiente
                  </span>
                </td>

              </tr>

              <tr>

                <td>
                  <FaExclamationTriangle className="danger-icon" />
                </td>

                <td>
                  Caducidad próxima (menos de 30 días)
                </td>

                <td>
                  Omeprazol 20 mg
                </td>

                <td>
                  15/12/2026
                </td>

                <td>
                  <span className="status revision">
                    Por revisar
                  </span>
                </td>

              </tr>

              <tr>

                <td>
                  <FaExclamationTriangle className="danger-icon" />
                </td>

                <td>
                  Stock bajo en inventario (8 unidades)
                </td>

                <td>
                  Amoxicilina 500 mg
                </td>

                <td>
                  27/11/2026
                </td>

                <td>
                  <span className="status pending">
                    Pendiente
                  </span>
                </td>

              </tr>

              <tr>

                <td>
                  <FaInfoCircle className="info-icon" />
                </td>

                <td>
                  Actualización de precios completada
                </td>

                <td>-</td>

                <td>
                  26/11/2026
                </td>

                <td>
                  <span className="status info">
                    Informativo
                  </span>
                </td>

              </tr>

              <tr>

                <td>
                  <FaInfoCircle className="info-icon" />
                </td>

                <td>
                  Mantenimiento programado del sistema
                </td>

                <td>-</td>

                <td>
                  25/11/2026
                </td>

                <td>
                  <span className="status info">
                    Informativo
                  </span>
                </td>

              </tr>

              <tr>

                <td>
                  <FaExclamationTriangle className="danger-icon" />
                </td>

                <td>
                  Caducidad próxima (menos de 30 días)
                </td>

                <td>
                  Paracetamol 500 mg
                </td>

                <td>
                  10/12/2026
                </td>

                <td>
                  <span className="status revision">
                    Por revisar
                  </span>
                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </Layout>
  );
}

export default EmpleadoAlertas;