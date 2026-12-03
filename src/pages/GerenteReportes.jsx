import Layout from "../components/Layout";
import "../styles/GerenteReportes.css";

import {
  FaChartBar,
  FaDollarSign,
  FaUsers,
  FaArrowUp,
  FaBox,
  FaCalendarAlt,
  FaTags,
  FaSyncAlt,
  FaEye,
  FaFilePdf,
  FaFileExcel,
  FaPrint,
  FaChartPie
} from "react-icons/fa";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Title
} from "chart.js";

import {
  Bar,
  Doughnut
} from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Title
);

function GerenteReportes() {

  const ventasDia = {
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
        data: [
          4200,
          5100,
          6350,
          5800,
          6100,
          4900,
          5200
        ],

        backgroundColor: "#1976D2",

        borderRadius: 8
      }
    ]
  };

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
          "#1E88E5",
          "#26C6DA",
          "#81D4FA"
        ],

        borderWidth: 0
      }
    ]
  };

  return (
    <Layout>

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

      <div className="card shadow border-0 mb-4">

        <div className="card-body">

          <div className="row g-3">

            <div className="col-lg-3">
              <input
                type="date"
                className="form-control"
              />
            </div>

            <div className="col-lg-3">
              <input
                type="date"
                className="form-control"
              />
            </div>

            <div className="col-lg-2">
              <select className="form-select">
                <option>Ventas</option>
                <option>Inventario</option>
                <option>Clientes</option>
              </select>
            </div>

            <div className="col-lg-2">
              <select className="form-select">
                <option>Todas</option>
              </select>
            </div>

            <div className="col-lg-2">
              <button className="btn btn-primary w-100">
                <FaSyncAlt className="me-2" />
                Generar
              </button>
            </div>

          </div>

        </div>

      </div>

      <div className="report-stats">

        <div className="report-kpi ventas">
          <FaDollarSign />
          <div>
            <h2>$12,450.00</h2>
            <p>Ventas Totales</p>
            <span>▲ +8%</span>
          </div>
        </div>

        <div className="report-kpi productos">
          <FaBox />
          <div>
            <h2>245</h2>
            <p>Productos Vendidos</p>
            <span>▲ +12%</span>
          </div>
        </div>

        <div className="report-kpi clientes">
          <FaUsers />
          <div>
            <h2>182</h2>
            <p>Clientes Atendidos</p>
            <span>▲ +5%</span>
          </div>
        </div>

        <div className="report-kpi crecimiento">
          <FaArrowUp />
          <div>
            <h2>8.5%</h2>
            <p>Crecimiento</p>
            <span>vs mes anterior</span>
          </div>
        </div>

      </div>

            <div className="row g-4">

        <div className="col-lg-7">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaChartBar className="me-2" />
              Ventas por Día
            </div>

            <div
              className="card-body"
              style={{ height: "320px" }}
            >

              <Bar
                data={ventasDia}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false
                    }
                  }
                }}
              />

            </div>

          </div>

        </div>

        <div className="col-lg-5">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaChartPie className="me-2" />
              Ventas por Categoría
            </div>

            <div
              className="card-body"
              style={{ height: "320px" }}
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

      <div className="row g-4 mt-1">

        <div className="col-lg-8">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              Últimos Reportes
            </div>

            <div className="card-body">

              <table className="table table-hover">

                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Tipo</th>
                    <th>Rango</th>
                    <th>Usuario</th>
                    <th>Acción</th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>27/11/2026</td>
                    <td>Ventas</td>
                    <td>01/11/2026 - 27/11/2026</td>
                    <td>Gerente</td>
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
                    <td>Gerente</td>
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

        <div className="col-lg-4">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              Opciones de Exportación
            </div>

            <div className="card-body export-box">

              <button className="export-btn">
                <FaFilePdf />
                PDF
              </button>

              <button className="export-btn">
                <FaFileExcel />
                Excel
              </button>

              <button className="export-btn">
                <FaPrint />
                Imprimir
              </button>

            </div>

          </div>

        </div>

      </div>

    </Layout>
  );
}

export default GerenteReportes;