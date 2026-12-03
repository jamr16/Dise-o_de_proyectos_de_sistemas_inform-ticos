import Layout from "../components/Layout";
import "../styles/GerenteAlertas.css";

import {
  FaBell,
  FaBox,
  FaCalendarAlt,
  FaTimesCircle,
  FaExclamationTriangle,
  FaEye,
  FaBoxes,
  FaChartBar,
  FaCog,
  FaLightbulb,
  FaClock
} from "react-icons/fa";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function GerenteAlertas() {

  const resumenAlertas = {
    labels: [
      "Sin Stock",
      "Stock Bajo",
      "Caducidad"
    ],

    datasets: [
      {
        data: [17, 50, 33],

        backgroundColor: [
          "#F44336",
          "#FF9800",
          "#7C4DFF"
        ],

        borderWidth: 0
      }
    ]
  };

  return (
    <Layout>

      {/* ENCABEZADO */}

      <div className="alert-header">

        <div className="alert-icon">
          <FaBell />
        </div>

        <div>
          <h1 className="alert-title">
            Alertas
          </h1>

          <p className="alert-subtitle">
            Mantente informado sobre el estado de tu farmacia
          </p>
        </div>

      </div>

      {/* KPI */}

      <div className="alert-stats">

        <div className="alert-kpi stockbajo">
          <FaBox />
          <div>
            <h2>3</h2>
            <p>Productos con stock bajo</p>
            <span>▼ -1 vs ayer</span>
          </div>
        </div>

        <div className="alert-kpi caducidad">
          <FaCalendarAlt />
          <div>
            <h2>2</h2>
            <p>Productos por caducar</p>
            <span>▲ +1 vs ayer</span>
          </div>
        </div>

        <div className="alert-kpi sinstock">
          <FaTimesCircle />
          <div>
            <h2>1</h2>
            <p>Producto sin stock</p>
            <span>▼ -1 vs ayer</span>
          </div>
        </div>

        <div className="alert-kpi total">
          <FaExclamationTriangle />
          <div>
            <h2>6</h2>
            <p>Total de alertas</p>
            <span>▼ -1 vs ayer</span>
          </div>
        </div>

      </div>

      {/* FILTROS */}

      <div className="alert-filters">

        <button className="filter-btn active">
          Todas (6)
        </button>

        <button className="filter-btn">
          Stock Bajo (3)
        </button>

        <button className="filter-btn">
          Caducidad (2)
        </button>

        <button className="filter-btn">
          Sin Stock (1)
        </button>

      </div>

      <div className="row g-4">

        {/* LISTA ALERTAS */}

        <div className="col-lg-8">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaBell className="me-2" />
              Lista de Alertas
            </div>

            <div className="card-body">

              <table className="table table-hover">

                <thead>
                  <tr>
                    <th>Tipo</th>
                    <th>Producto</th>
                    <th>Detalle</th>
                    <th>Fecha</th>
                    <th>Acción</th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>
                      <span className="badge bg-danger">
                        Sin Stock
                      </span>
                    </td>
                    <td>Ibuprofeno 400 mg</td>
                    <td>Sin existencias</td>
                    <td>-</td>
                    <td>
                      <button className="btn btn-primary btn-sm">
                        <FaEye />
                      </button>
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <span className="badge bg-warning text-dark">
                        Stock Bajo
                      </span>
                    </td>
                    <td>Amoxicilina 500 mg</td>
                    <td>Quedan 25 unidades</td>
                    <td>-</td>
                    <td>
                      <button className="btn btn-primary btn-sm">
                        <FaEye />
                      </button>
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <span className="badge bg-info">
                        Caducidad
                      </span>
                    </td>
                    <td>Paracetamol 500 mg</td>
                    <td>Caduca en 5 días</td>
                    <td>02/12/2026</td>
                    <td>
                      <button className="btn btn-primary btn-sm">
                        <FaEye />
                      </button>
                    </td>
                  </tr>

                </tbody>

              </table>

            </div>

          </div>

        </div>

        {/* RECORDATORIOS */}

        <div className="col-lg-4">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              Recordatorios
            </div>

            <div className="card-body">

              <div className="recordatorio">
                <FaCalendarAlt />
                <div>
                  <strong>
                    Realizar pedido de Paracetamol
                  </strong>
                  <p>Hoy 27/11/2026</p>
                </div>
              </div>

              <div className="recordatorio">
                <FaCalendarAlt />
                <div>
                  <strong>
                    Revisar stock antibióticos
                  </strong>
                  <p>Hoy 27/11/2026</p>
                </div>
              </div>

              <div className="recordatorio">
                <FaCalendarAlt />
                <div>
                  <strong>
                    Verificar próximos a caducar
                  </strong>
                  <p>Próximos 7 días</p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* PARTE INFERIOR */}

      <div className="row g-4 mt-1">

        <div className="col-lg-8">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              Resumen de Alertas
            </div>

            <div className="alert-summary">

              <div className="alert-chart">

                <Doughnut
                  data={resumenAlertas}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false
                  }}
                />

              </div>

              <div className="alert-tip">

                <FaLightbulb />

                <h5>Consejo</h5>

                <p>
                  Considera realizar un nuevo pedido
                  de los productos con stock bajo
                  para evitar desabasto.
                </p>

              </div>

            </div>

          </div>

        </div>

        <div className="col-lg-4">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">

              <FaClock className="me-2" />

              Productos Próximos a Caducar

            </div>

            <div className="card-body">

              <table className="table">

                <thead>

                  <tr>
                    <th>Producto</th>
                    <th>Días</th>
                  </tr>

                </thead>

                <tbody>

                  <tr>
                    <td>Paracetamol 500 mg</td>
                    <td>
                      <span className="badge bg-danger">
                        5 días
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td>Vitamina C</td>
                    <td>
                      <span className="badge bg-warning text-dark">
                        7 días
                      </span>
                    </td>
                  </tr>

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </Layout>
  );
}

export default GerenteAlertas;