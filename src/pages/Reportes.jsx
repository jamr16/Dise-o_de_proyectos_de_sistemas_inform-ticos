import Layout from "../components/Layout";
import "../styles/Reportes.css";

import {
  FaChartBar,
  FaDollarSign,
  FaUsers,
  FaArrowUp,
  FaCalendarAlt,
  FaFileAlt,
  FaTags,
  FaSyncAlt,
  FaEye
} from "react-icons/fa";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from "chart.js";

import { Doughnut, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

function Reportes() {

  const ventasCategoria = {
    labels: [
      "Medicamentos",
      "Vitaminas",
      "Cuidado Personal",
      "Otros"
    ],
    datasets: [
      {
        data: [45, 30, 15, 10],
        backgroundColor: [
          "#0D47A1",
          "#1976D2",
          "#26C6DA",
          "#81D4FA"
        ],
        borderWidth: 1
      }
    ]
  };

  const ventasPorDia = {
    labels: [
      "Lun",
      "Mar",
      "Mié",
      "Jue",
      "Vie",
      "Sáb",
      "Dom"
    ],
    datasets: [
      {
        label: "Ventas",
        data: [4200, 5100, 6350, 5800, 6100, 4900, 5200],
        backgroundColor: "#1565c0"
      }
    ]
  };

  return (
    <Layout>

      {/* ENCABEZADO */}

      <div className="report-header">

        <div className="report-icon">
          <FaChartBar />
        </div>

        <div>
          <h1 className="report-title">
            Reportes
          </h1>

          <p className="report-subtitle">
            Consulta y analiza la información de tu farmacia
          </p>
        </div>

      </div>

      {/* TARJETAS */}

      <div className="report-stats">

        <div className="report-card ventas">
          <FaDollarSign />
          <div>
            <h2>$12,450.00</h2>
            <p>Ventas Totales</p>
            <span>Este mes</span>
          </div>
        </div>

        <div className="report-card productos">
          <FaTags />
          <div>
            <h2>245</h2>
            <p>Productos Vendidos</p>
            <span>Este mes</span>
          </div>
        </div>

        <div className="report-card clientes">
          <FaUsers />
          <div>
            <h2>182</h2>
            <p>Clientes Atendidos</p>
            <span>Este mes</span>
          </div>
        </div>

        <div className="report-card crecimiento">
          <FaArrowUp />
          <div>
            <h2>8.5%</h2>
            <p>Crecimiento</p>
            <span>vs. mes anterior</span>
          </div>
        </div>

      </div>

      {/* FILTROS */}

      <div className="card shadow border-0 mb-4">

        <div className="card-body">

          <div className="row g-3 align-items-center">

            <div className="col-lg-3">
              <label className="form-label">
                <FaCalendarAlt className="me-2" />
                Fecha Inicio
              </label>

              <input
                type="date"
                className="form-control"
              />
            </div>

            <div className="col-lg-3">
              <label className="form-label">
                <FaCalendarAlt className="me-2" />
                Fecha Fin
              </label>

              <input
                type="date"
                className="form-control"
              />
            </div>

            <div className="col-lg-2">
              <label className="form-label">
                Tipo Reporte
              </label>

              <select className="form-select">
                <option>Ventas</option>
                <option>Inventario</option>
                <option>Clientes</option>
              </select>
            </div>

            <div className="col-lg-2">
              <label className="form-label">
                Categoría
              </label>

              <select className="form-select">
                <option>Todas</option>
              </select>
            </div>

            <div className="col-lg-2">
              <button className="btn btn-primary w-100 report-btn">
                <FaSyncAlt className="me-2" />
                Generar
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* GRÁFICAS */}

      <div className="row g-4">

        <div className="col-lg-7">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaChartBar className="me-2" />
              Ventas por Día
            </div>

            <div
              className="card-body"
              style={{ height: "350px" }}
            >
              <Bar
                data={ventasPorDia}
                options={{
                  responsive: true,
                  maintainAspectRatio: false
                }}
              />
            </div>

          </div>

        </div>

        <div className="col-lg-5">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaChartBar className="me-2" />
              Ventas por Categoría
            </div>

            <div
              className="card-body"
              style={{ height: "350px" }}
            >
              <Doughnut
                data={ventasCategoria}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: "right"
                    }
                  }
                }}
              />
            </div>

          </div>

        </div>

      </div>

      {/* TABLA */}

      <div className="card shadow border-0 mt-4">

        <div className="card-header bg-primary text-white">
          <FaFileAlt className="me-2" />
          Últimos Reportes
        </div>

        <div className="card-body">

          <table className="table table-hover align-middle">

            <thead className="table-light">

              <tr>
                <th>Fecha</th>
                <th>Tipo</th>
                <th>Rango</th>
                <th>Total</th>
                <th>Acciones</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>27/11/2026</td>
                <td>Ventas</td>
                <td>01/11/2026 - 27/11/2026</td>
                <td>$12,450.00</td>
                <td>
                  <button className="btn btn-primary btn-sm">
                    <FaEye />
                  </button>
                </td>
              </tr>

              <tr>
                <td>26/11/2026</td>
                <td>Inventario</td>
                <td>01/11/2026 - 26/11/2026</td>
                <td>-</td>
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

    </Layout>
  );
}

export default Reportes;
