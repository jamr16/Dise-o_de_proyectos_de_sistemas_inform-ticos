import Layout from "../components/Layout";
import "../styles/EmpleadoInicio.css";

import {
  FaShoppingCart,
  FaBox,
  FaExclamationTriangle,
  FaStar,
  FaSearch,
  FaBarcode,
  FaMinus,
  FaPlus,
  FaTrash,
  FaBell
} from "react-icons/fa";

function EmpleadoInicio() {
  return (
    <Layout>

      {/* ENCABEZADO */}

      <div className="employee-header">

        <div className="employee-icon">
          <FaShoppingCart />
        </div>

        <div>
          <h1 className="employee-title">
            Inicio
          </h1>

          <p className="employee-subtitle">
            Resumen de tus actividades del día
          </p>
        </div>

      </div>

      {/* KPI */}

      <div className="employee-stats">

        <div className="employee-kpi ventas">
          <FaShoppingCart />
          <div>
            <h2>12</h2>
            <p>Ventas de hoy</p>
          </div>
        </div>

        <div className="employee-kpi stock">
          <FaBox />
          <div>
            <h2>248</h2>
            <p>Productos en stock</p>
          </div>
        </div>

        <div className="employee-kpi alertas">
          <FaExclamationTriangle />
          <div>
            <h2>3</h2>
            <p>Productos con stock bajo</p>
          </div>
        </div>

        <div className="employee-kpi total">
          <FaStar />
          <div>
            <h2>$2,450</h2>
            <p>Ventas totales del día</p>
          </div>
        </div>

      </div>

      <div className="row g-4">

        {/* REGISTRAR VENTA */}

        <div className="col-lg-8">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              Registrar Venta
            </div>

            <div className="card-body">

              <div className="search-sale">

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

                <button className="btn btn-primary">
                  <FaBarcode className="me-2" />
                  Escanear
                </button>

              </div>

              <table className="table table-hover mt-3">

                <thead>

                  <tr>
                    <th>Producto</th>
                    <th>Precio</th>
                    <th>Cantidad</th>
                    <th>Subtotal</th>
                    <th></th>
                  </tr>

                </thead>

                <tbody>

                  <tr>
                    <td>Paracetamol 500 mg</td>
                    <td>$45.00</td>

                    <td>

                      <div className="quantity-box">

                        <button>
                          <FaMinus />
                        </button>

                        <span>1</span>

                        <button>
                          <FaPlus />
                        </button>

                      </div>

                    </td>

                    <td>$45.00</td>

                    <td>
                      <FaTrash className="text-danger" />
                    </td>

                  </tr>

                  <tr>
                    <td>Amoxicilina 500 mg</td>
                    <td>$120.00</td>

                    <td>

                      <div className="quantity-box">

                        <button>
                          <FaMinus />
                        </button>

                        <span>1</span>

                        <button>
                          <FaPlus />
                        </button>

                      </div>

                    </td>

                    <td>$120.00</td>

                    <td>
                      <FaTrash className="text-danger" />
                    </td>

                  </tr>

                </tbody>

              </table>

              <div className="sale-footer">

                <div className="sale-total">
                  Total: $165.00
                </div>

                <button className="btn btn-primary btn-lg">
                  <FaShoppingCart className="me-2" />
                  Finalizar Venta
                </button>

              </div>

            </div>

          </div>

          {/* PRODUCTOS FRECUENTES */}

          <div className="card shadow border-0 mt-4">

            <div className="card-header bg-primary text-white">
              Productos Frecuentes
            </div>

            <div className="card-body">

              <div className="frequent-products">

                <div className="product-card">
                  Paracetamol 500 mg
                </div>

                <div className="product-card">
                  Ibuprofeno 400 mg
                </div>

                <div className="product-card">
                  Amoxicilina 500 mg
                </div>

                <div className="product-card">
                  Omeprazol 20 mg
                </div>

                <div className="product-card">
                  Vitamina C
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* SIDEBAR */}

        <div className="col-lg-4">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaBell className="me-2" />
              Alertas Rápidas
            </div>

            <div className="card-body">

              <div className="quick-alert danger">
                <strong>Ibuprofeno 400 mg</strong>
                <p>Sin existencias</p>
              </div>

              <div className="quick-alert warning">
                <strong>Amoxicilina 500 mg</strong>
                <p>Solo quedan 25 unidades</p>
              </div>

              <div className="quick-alert info">
                <strong>Vitamina C</strong>
                <p>Caduca en 7 días</p>
              </div>

            </div>

          </div>

          <div className="card shadow border-0 mt-4">

            <div className="card-header bg-primary text-white">
              Últimas Ventas
            </div>

            <div className="card-body">

              <table className="table">

                <thead>

                  <tr>
                    <th>Folio</th>
                    <th>Total</th>
                  </tr>

                </thead>

                <tbody>

                  <tr>
                    <td>FV-1025</td>
                    <td>$165.00</td>
                  </tr>

                  <tr>
                    <td>FV-1024</td>
                    <td>$120.00</td>
                  </tr>

                  <tr>
                    <td>FV-1023</td>
                    <td>$230.00</td>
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

export default EmpleadoInicio;