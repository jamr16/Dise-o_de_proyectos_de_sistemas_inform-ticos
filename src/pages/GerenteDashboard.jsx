import Layout from "../components/Layout";
import "../styles/GerenteDashboard.css";
import { Bar } from "react-chartjs-2";

import {
  FaChartBar,
  FaShoppingCart,
  FaBoxes,
  FaUsers,
  FaExclamationTriangle,
  FaBell,
  FaClipboardList,
  FaBoxOpen
} from "react-icons/fa";

import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function GerenteDashboard() {
    const ventasSemana = {
  labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
  datasets: [
    {
      label: "Ventas",
      data: [4200, 5100, 6350, 5800, 6100, 4900, 5200],
      backgroundColor: [
        "#0D47A1",
        "#1565C0",
        "#1976D2",
        "#1E88E5",
        "#2196F3",
        "#42A5F5",
        "#64B5F6"
      ],
      borderRadius: 8
    }
  ]
};

  return (
    <Layout>

      {/* ENCABEZADO */}

      <div className="manager-header">

        <div className="manager-icon">
          <FaChartBar />
        </div>

        <div>
          <h1 className="manager-title">
            Panel de Control
          </h1>

          <p className="manager-subtitle">
            Supervisa el desempeño de tu farmacia
          </p>
        </div>

      </div>

      {/* TARJETAS */}

      <div className="manager-stats">

        <div className="manager-card ventas">
          <FaShoppingCart />
          <div>
            <h2>$12,450.00</h2>
            <p>Ventas del día</p>
            <span>▲ +8%</span>
          </div>
        </div>

        <div className="manager-card inventario">
          <FaBoxOpen />
          <div>
            <h2>245</h2>
            <p>Productos en stock</p>
            <span>▲ +2%</span>
          </div>
        </div>

        <div className="manager-card clientes">
          <FaUsers />
          <div>
            <h2>182</h2>
            <p>Clientes atendidos</p>
            <span>▲ +5%</span>
          </div>
        </div>

        <div className="manager-card alertas">
          <FaExclamationTriangle />
          <div>
            <h2>5</h2>
            <p>Productos con stock bajo</p>
          </div>
        </div>

      </div>

      {/* PANEL CENTRAL */}

      <div className="row g-4">

        {/* VENTAS SEMANA */}

        <div className="col-lg-7">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaChartBar className="me-2" />
              Ventas de la Semana
            </div>

            <div className="card-body">

              <div
  className="card-body"
  style={{ height: "320px" }}
>
  <Bar
    data={ventasSemana}
    options={{
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            color: "#0D47A1"
          }
        },
        x: {
          ticks: {
            color: "#0D47A1"
          }
        }
      }
    }}
  />
</div>

            </div>

          </div>

        </div>

        {/* ALERTAS */}

        <div className="col-lg-5">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaBell className="me-2" />
              Alertas Importantes
            </div>

            <div className="card-body">

              <div className="alert-item danger">
                <strong>Ibuprofeno 400 mg</strong>
                <p>Stock en 0 unidades</p>
              </div>

              <div className="alert-item warning">
                <strong>Amoxicilina 500 mg</strong>
                <p>Solo quedan 25 unidades</p>
              </div>

              <div className="alert-item info">
                <strong>Paracetamol 500 mg</strong>
                <p>Caduca en 15 días</p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* PARTE INFERIOR */}

      <div className="row g-4 mt-1">

        {/* ÚLTIMAS VENTAS */}

        <div className="col-lg-7">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaClipboardList className="me-2" />
              Últimas Ventas
            </div>

            <div className="card-body">

              <table className="table table-hover">

                <thead>
                  <tr>
                    <th>Folio</th>
                    <th>Fecha</th>
                    <th>Cliente</th>
                    <th>Total</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>FV-1025</td>
                    <td>27/11/2026</td>
                    <td>Cliente General</td>
                    <td>$230.00</td>
                  </tr>

                  <tr>
                    <td>FV-1024</td>
                    <td>27/11/2026</td>
                    <td>Cliente General</td>
                    <td>$150.00</td>
                  </tr>

                  <tr>
                    <td>FV-1023</td>
                    <td>27/11/2026</td>
                    <td>Cliente General</td>
                    <td>$320.00</td>
                  </tr>

                </tbody>

              </table>

            </div>

          </div>

        </div>

        {/* ACCIONES RÁPIDAS */}

        <div className="col-lg-5">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              Acciones Rápidas
            </div>

            <div className="card-body">

              <div className="quick-actions">

                <button className="quick-btn">
                  <FaBoxes />
                  <span>Consultar Inventario</span>
                </button>

                <button className="quick-btn">
                  <FaShoppingCart />
                  <span>Registrar Venta</span>
                </button>

                <button className="quick-btn">
                  <FaChartBar />
                  <span>Ver Reportes</span>
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </Layout>
  );
}

export default GerenteDashboard;