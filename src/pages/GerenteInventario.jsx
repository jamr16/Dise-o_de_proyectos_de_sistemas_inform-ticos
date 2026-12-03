import Layout from "../components/Layout";
import "../styles/GerenteInventario.css";

import {
  FaBoxes,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaSearch,
  FaFilter,
  FaPlus,
  FaBell,
  FaEye,
  FaPen,
  FaBoxOpen,
  FaList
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

import {
  Doughnut,
  Bar
} from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

function GerenteInventario() {

  const inventarioResumen = {
    labels: [
      "En Stock",
      "Stock Bajo",
      "Sin Stock"
    ],
    datasets: [
      {
        data: [79, 15, 6],
        backgroundColor: [
          "#1565C0",
          "#FF9800",
          "#F44336"
        ],
        borderWidth: 0
      }
    ]
  };

  const movimientosInventario = {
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
        label: "Movimientos",

        data: [
          45,
          70,
          55,
          80,
          65,
          40,
          60
        ],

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

      <div className="inventory-manager-header">

        <div className="inventory-manager-icon">
          <FaBoxes />
        </div>

        <div>
          <h1 className="inventory-manager-title">
            Inventario
          </h1>

          <p className="inventory-manager-subtitle">
            Consulta y supervisa el inventario de la farmacia
          </p>
        </div>

      </div>

      <div className="inventory-manager-stats">

        <div className="inventory-stat total">
          <FaBoxOpen />
          <div>
            <h2>124</h2>
            <p>Total de Productos</p>
          </div>
        </div>

        <div className="inventory-stat stock">
          <FaCheckCircle />
          <div>
            <h2>98</h2>
            <p>En Stock</p>
          </div>
        </div>

        <div className="inventory-stat warning">
          <FaExclamationTriangle />
          <div>
            <h2>18</h2>
            <p>Stock Bajo</p>
          </div>
        </div>

        <div className="inventory-stat danger">
          <FaTimesCircle />
          <div>
            <h2>8</h2>
            <p>Sin Stock</p>
          </div>
        </div>

      </div>

      <div className="card shadow border-0 mb-4">

        <div className="card-body">

          <div className="row g-3">

            <div className="col-lg-4">

              <div className="input-group">

                <span className="input-group-text">
                  <FaSearch />
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Buscar producto..."
                />

              </div>

            </div>

            <div className="col-lg-2">
              <select className="form-select">
                <option>Todas las categorías</option>
              </select>
            </div>

            <div className="col-lg-2">
              <select className="form-select">
                <option>Todos los estados</option>
              </select>
            </div>

            <div className="col-lg-2">
              <button className="btn btn-primary w-100">
                <FaFilter className="me-2" />
                Filtrar
              </button>
            </div>

            <div className="col-lg-2">
              <button className="btn btn-success w-100">
                <FaPlus className="me-2" />
                Agregar
              </button>
            </div>

          </div>

        </div>

      </div>

            <div className="row g-4">

        <div className="col-lg-9">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              Inventario General
            </div>

            <div className="card-body">

              <table className="table table-hover">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Producto</th>
                    <th>Categoría</th>
                    <th>Stock</th>
                    <th>Estado</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>P001</td>
                    <td>Paracetamol 500 mg</td>
                    <td>Analgésicos</td>
                    <td>150</td>
                    <td>
                      <span className="badge bg-success">
                        En Stock
                      </span>
                    </td>
                    <td>$45.00</td>
                    <td>
                      <FaEye className="text-primary me-3" />
                      <FaPen className="text-primary" />
                    </td>
                  </tr>

                  <tr>
                    <td>P002</td>
                    <td>Amoxicilina 500 mg</td>
                    <td>Antibióticos</td>
                    <td>25</td>
                    <td>
                      <span className="badge bg-warning text-dark">
                        Stock Bajo
                      </span>
                    </td>
                    <td>$120.00</td>
                    <td>
                      <FaEye className="text-primary me-3" />
                      <FaPen className="text-primary" />
                    </td>
                  </tr>

                </tbody>

              </table>

            </div>

          </div>

        </div>

        <div className="col-lg-3">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaBell className="me-2" />
              Alertas
            </div>

            <div className="card-body">

              <div className="alert-item warning">
                <strong>Amoxicilina 500 mg</strong>
                <p>Stock bajo</p>
              </div>

              <div className="alert-item danger">
                <strong>Ibuprofeno 400 mg</strong>
                <p>Sin existencias</p>
              </div>

            </div>

          </div>

        </div>

      </div>

      <div className="row g-4 mt-1">

        <div className="col-lg-8">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaList className="me-2" />
              Movimientos de Inventario
            </div>

            <div className="card-body">

              <div
                style={{
                  height: "280px",
                  marginBottom: "25px"
                }}
              >
                <Bar
                  data={movimientosInventario}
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

        </div>

        <div className="col-lg-4">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              Resumen de Inventario
            </div>

            <div
              className="card-body"
              style={{ height: "320px" }}
            >

              <Doughnut
                data={inventarioResumen}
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

export default GerenteInventario;