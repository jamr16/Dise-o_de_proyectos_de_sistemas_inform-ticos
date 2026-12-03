import Layout from "../components/Layout";
import "../styles/GerenteVentas.css";

import {
  FaShoppingCart,
  FaDollarSign,
  FaUsers,
  FaReceipt,
  FaChartBar,
  FaTrophy,
  FaFileInvoiceDollar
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

function GerenteVentas() {

  const ventasDia = {
    labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    datasets: [
      {
        data: [
          9500,
          10200,
          12450,
          11800,
          10750,
          11600,
          12450
        ],
        backgroundColor: "#1976D2",
        borderRadius: 8
      }
    ]
  };

  const metodosPago = {
    labels: [
      "Efectivo",
      "Tarjeta",
      "Otros"
    ],

    datasets: [
      {
        data: [55, 35, 10],

        backgroundColor: [
          "#0D47A1",
          "#1E88E5",
          "#4FC3F7"
        ],

        borderWidth: 0
      }
    ]
  };

    return (
    <Layout>

      <div className="ventas-manager-header">

        <div className="ventas-manager-icon">
          <FaShoppingCart />
        </div>

        <div>
          <h1 className="ventas-manager-title">
            Ventas
          </h1>

          <p className="ventas-manager-subtitle">
            Supervisa el rendimiento de tus ventas
          </p>
        </div>

      </div>

      <div className="ventas-manager-stats">

        <div className="ventas-kpi ventas-dia">
          <FaShoppingCart />
          <div>
            <h2>$12,450.00</h2>
            <p>Ventas del día</p>
            <span>▲ +8%</span>
          </div>
        </div>

        <div className="ventas-kpi ventas-mes">
          <FaChartBar />
          <div>
            <h2>$165,230.00</h2>
            <p>Ventas del mes</p>
            <span>▲ +12%</span>
          </div>
        </div>

        <div className="ventas-kpi clientes">
          <FaUsers />
          <div>
            <h2>245</h2>
            <p>Clientes atendidos</p>
            <span>▲ +5%</span>
          </div>
        </div>

        <div className="ventas-kpi tickets">
          <FaReceipt />
          <div>
            <h2>182</h2>
            <p>Tickets generados</p>
            <span>▲ +6%</span>
          </div>
        </div>

      </div>

      <div className="row g-4">

        <div className="col-lg-7">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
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
              <FaTrophy className="me-2" />
              Productos Más Vendidos
            </div>

            <div className="card-body">

              <div className="top-product">
                <span>🥇 Paracetamol 500 mg</span>
                <strong>45 ventas</strong>
              </div>

              <div className="top-product">
                <span>🥈 Amoxicilina 500 mg</span>
                <strong>32 ventas</strong>
              </div>

              <div className="top-product">
                <span>🥉 Ibuprofeno 400 mg</span>
                <strong>28 ventas</strong>
              </div>

            </div>

          </div>

        </div>

      </div>

      <div className="row g-4 mt-1">

        <div className="col-lg-7">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaFileInvoiceDollar className="me-2" />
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
                    <th>Método</th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>FV-1025</td>
                    <td>27/11/2026</td>
                    <td>Cliente General</td>
                    <td>$230.00</td>
                    <td>Efectivo</td>
                  </tr>

                  <tr>
                    <td>FV-1024</td>
                    <td>27/11/2026</td>
                    <td>Cliente General</td>
                    <td>$150.00</td>
                    <td>Tarjeta</td>
                  </tr>

                </tbody>

              </table>

            </div>

          </div>

        </div>

        <div className="col-lg-5">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              Métodos de Pago
            </div>

            <div
              className="card-body"
              style={{ height: "320px" }}
            >

              <Doughnut
                data={metodosPago}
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

    </Layout>
  );
}

export default GerenteVentas;