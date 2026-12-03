import Layout from "../components/Layout";
import "../styles/EmpleadoVentas.css";

import {
  FaShoppingCart,
  FaDollarSign,
  FaReceipt,
  FaChartLine,
  FaSearch,
  FaCalendarAlt,
  FaFilter,
  FaPrint,
  FaCheckCircle
} from "react-icons/fa";

function EmpleadoVentas() {
  return (
    <Layout>

      {/* ENCABEZADO */}

      <div className="emp-sales-header">

        <div className="emp-sales-icon">
          <FaShoppingCart />
        </div>

        <div>
          <h1 className="emp-sales-title">
            Ventas
          </h1>

          <p className="emp-sales-subtitle">
            Consulta el historial y genera un ticket de venta
          </p>
        </div>

      </div>

      {/* KPIs */}

      <div className="emp-sales-stats">

        <div className="emp-sales-kpi total">
          <FaShoppingCart />
          <div>
            <h2>$12,480.00</h2>
            <p>Total de ventas</p>
          </div>
        </div>

        <div className="emp-sales-kpi dia">
          <FaDollarSign />
          <div>
            <h2>$1,250.00</h2>
            <p>Ventas del día</p>
          </div>
        </div>

        <div className="emp-sales-kpi promedio">
          <FaReceipt />
          <div>
            <h2>$415.98</h2>
            <p>Ticket promedio</p>
          </div>
        </div>

        <div className="emp-sales-kpi tickets">
          <FaChartLine />
          <div>
            <h2>30</h2>
            <p>Total de tickets</p>
          </div>
        </div>

      </div>

      {/* FILTROS */}

      <div className="sales-filters">

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Buscar venta por folio, fecha o producto..."
          />

        </div>

        <select className="form-select">
          <option>Rango de fechas</option>
        </select>

        <button className="btn btn-primary">

          <FaFilter className="me-2" />

          Filtrar

        </button>

      </div>

      <div className="row g-4">

        {/* TABLA */}

        <div className="col-lg-9">

          <div className="card shadow border-0">

            <div className="card-body p-0">

              <table className="table table-hover mb-0">

                <thead>
                  <tr>
                    <th>Folio</th>
                    <th>Fecha y Hora</th>
                    <th>Productos</th>
                    <th>Total</th>
                    <th>Forma de Pago</th>
                    <th>Estado</th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>FV-000030</td>
                    <td>27/11/2026 10:15 a.m.</td>
                    <td>3</td>
                    <td>$298.00</td>
                    <td>Tarjeta</td>
                    <td>
                      <span className="sales-status">
                        <FaCheckCircle />
                        Completada
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td>FV-000029</td>
                    <td>26/11/2026 06:42 p.m.</td>
                    <td>1</td>
                    <td>$120.00</td>
                    <td>Efectivo</td>
                    <td>
                      <span className="sales-status">
                        <FaCheckCircle />
                        Completada
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td>FV-000028</td>
                    <td>26/11/2026 03:20 p.m.</td>
                    <td>2</td>
                    <td>$430.00</td>
                    <td>Tarjeta</td>
                    <td>
                      <span className="sales-status">
                        <FaCheckCircle />
                        Completada
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td>FV-000027</td>
                    <td>25/11/2026 01:10 p.m.</td>
                    <td>4</td>
                    <td>$540.00</td>
                    <td>Efectivo</td>
                    <td>
                      <span className="sales-status">
                        <FaCheckCircle />
                        Completada
                      </span>
                    </td>
                  </tr>

                </tbody>

              </table>

            </div>

          </div>

        </div>

        {/* TICKET */}

        <div className="col-lg-3">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              Generar Ticket
            </div>

            <div className="card-body ticket-box">

              <FaPrint />

              <p>
                Selecciona una venta de la lista para ver su detalle
                o generar un ticket.
              </p>

              <button
                className="btn btn-primary w-100"
                disabled
              >
                Imprimir Ticket
              </button>

            </div>

          </div>

        </div>

      </div>

    </Layout>
  );
}

export default EmpleadoVentas;