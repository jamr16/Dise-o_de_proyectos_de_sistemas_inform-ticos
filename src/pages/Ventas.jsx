import Layout from "../components/Layout";
import "../styles/Ventas.css";


import {
  FaShoppingCart,
  FaMoneyBillWave,
  FaReceipt,
  FaUsers,
  FaSearch,
  FaPlus,
  FaMinus,
  FaTrash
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

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ventasPorDia = {
  labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
  datasets: [
    {
      label: "Ventas",
      data: [4200, 5100, 6350, 5800, 6100, 4900, 5200],
      backgroundColor: "#1565c0"
    }
  ]
};

function Ventas() {
  return (
    <Layout>
      {/* ENCABEZADO */}
      <div className="ventas-header">
        <div className="ventas-icon">
          <FaShoppingCart />
        </div>

        <div>
          <h1 className="ventas-title">Ventas</h1>
          <p className="ventas-subtitle">
            Registra y controla tus ventas
          </p>
        </div>
      </div>

      {/* TARJETAS */}
      <div className="ventas-stats">
        <div className="venta-card">
          <FaMoneyBillWave className="venta-stat-icon" />
          <h2>$1,245.00</h2>
          <p>Ventas del día</p>
        </div>

        <div className="venta-card">
          <FaReceipt className="venta-stat-icon" />
          <h2>48</h2>
          <p>Total de ventas</p>
        </div>

        <div className="venta-card">
          <FaReceipt className="venta-stat-icon" />
          <h2>$5,230.50</h2>
          <p>Ventas del mes</p>
        </div>

        <div className="venta-card">
          <FaUsers className="venta-stat-icon" />
          <h2>12</h2>
          <p>Clientes hoy</p>
        </div>
      </div>

      {/* CONTENIDO */}
      <div className="row g-4">
        {/* PANEL IZQUIERDO */}
        <div className="col-xl-7">
          <div className="card shadow border-0 mb-4">
            <div className="card-body">
              <div className="d-flex gap-3 mb-4 flex-wrap">
                <div className="input-group flex-grow-1">
                  <span className="input-group-text">
                    <FaSearch />
                  </span>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Buscar producto..."
                  />
                </div>

                <select className="form-select categoria-select">
                  <option>Todas las categorías</option>
                  <option>Analgésicos</option>
                  <option>Antibióticos</option>
                  <option>Vitaminas</option>
                </select>
              </div>

              <table className="table table-hover align-middle">
                <thead className="table-primary">
                  <tr>
                    <th>ID</th>
                    <th>Producto</th>
                    <th>Precio</th>
                    <th>Stock</th>
                    <th>Agregar</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>P001</td>
                    <td>Paracetamol 500 mg</td>
                    <td>$45.00</td>
                    <td>150</td>
                    <td>
                      <button className="btn btn-primary rounded-circle">
                        <FaPlus />
                      </button>
                    </td>
                  </tr>

                  <tr>
                    <td>P002</td>
                    <td>Amoxicilina 500 mg</td>
                    <td>$120.00</td>
                    <td>25</td>
                    <td>
                      <button className="btn btn-primary rounded-circle">
                        <FaPlus />
                      </button>
                    </td>
                  </tr>

                  <tr>
                    <td>P003</td>
                    <td>Ibuprofeno 400 mg</td>
                    <td>$50.00</td>
                    <td className="text-danger fw-bold">0</td>
                    <td>
                      <button className="btn btn-primary rounded-circle">
                        <FaPlus />
                      </button>
                    </td>
                  </tr>

                  <tr>
                    <td>P004</td>
                    <td>Omeprazol 20 mg</td>
                    <td>$95.00</td>
                    <td>80</td>
                    <td>
                      <button className="btn btn-primary rounded-circle">
                        <FaPlus />
                      </button>
                    </td>
                  </tr>

                  <tr>
                    <td>P005</td>
                    <td>Vitamina C 500 mg</td>
                    <td>$75.00</td>
                    <td>60</td>
                    <td>
                      <button className="btn btn-primary rounded-circle">
                        <FaPlus />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* ÚLTIMAS VENTAS */}
          <div className="card shadow border-0">
            <div className="card-header bg-primary text-white">
              <strong>Últimas Ventas</strong>
            </div>

            <div className="card-body">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Folio</th>
                    <th>Fecha</th>
                    <th>Cliente</th>
                    <th>Total</th>
                    <th>Pago</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>FV-00124</td>
                    <td>27/11/2026</td>
                    <td>Cliente General</td>
                    <td>$230.00</td>
                    <td>
                      <span className="badge bg-primary">
                        Tarjeta
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td>FV-00123</td>
                    <td>27/11/2026</td>
                    <td>Juan Pérez</td>
                    <td>$180.00</td>
                    <td>
                      <span className="badge bg-success">
                        Efectivo
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* PANEL DERECHO */}
        <div className="col-xl-5">
          <div className="card shadow border-0 venta-card-right">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">Venta Actual</h4>
            </div>

            <div className="card-body">
              <div className="venta-item">
                <span>Paracetamol 500 mg</span>

                <div className="cantidad-box">
                  <button className="btn btn-light">
                    <FaMinus />
                  </button>

                  <span>1</span>

                  <button className="btn btn-light">
                    <FaPlus />
                  </button>
                </div>

                <span>$45.00</span>

                <FaTrash className="text-danger" />
              </div>

              <div className="venta-item">
                <span>Amoxicilina 500 mg</span>

                <div className="cantidad-box">
                  <button className="btn btn-light">
                    <FaMinus />
                  </button>

                  <span>1</span>

                  <button className="btn btn-light">
                    <FaPlus />
                  </button>
                </div>

                <span>$120.00</span>

                <FaTrash className="text-danger" />
              </div>

              <hr />

              <div className="text-center my-4">
                <h3>Total:</h3>

                <h1 className="text-primary fw-bold">
                  $165.00
                </h1>
              </div>

              <label className="form-label fw-bold">
                Método de pago
              </label>

              <select className="form-select mb-4">
                <option>Efectivo</option>
                <option>Tarjeta</option>
                <option>Transferencia</option>
              </select>

              <button className="btn btn-primary w-100 py-3">
                <FaShoppingCart className="me-2" />
                Procesar Venta
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Ventas;