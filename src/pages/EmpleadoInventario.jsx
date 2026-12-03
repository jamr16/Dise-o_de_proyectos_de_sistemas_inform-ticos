import Layout from "../components/Layout";
import "../styles/EmpleadoInventario.css";

import {
  FaBoxOpen,
  FaCheckCircle,
  FaExclamationTriangle,
  FaCalendarAlt,
  FaSearch,
  FaThLarge,
  FaCheck
} from "react-icons/fa";

import paracetamol from "../assets/medicamentos/paracetamol.png";
import ibuprofeno from "../assets/medicamentos/ibuprofeno.png";
import amoxicilina from "../assets/medicamentos/amoxicilina.png";
import omeprazol from "../assets/medicamentos/omeprazol.png";
import vitaminaC from "../assets/medicamentos/vitaminac.png";

function EmpleadoInventario() {
  return (
    <Layout>

      <div className="empinv-header">

        <div className="empinv-icon">
          <FaBoxOpen />
        </div>

        <div>
          <h1 className="empinv-title">
            Inventario
          </h1>

          <p className="empinv-subtitle">
            Consulta el catálogo y las existencias de los productos
          </p>
        </div>

      </div>

      {/* KPIs */}

      <div className="empinv-stats">

        <div className="empinv-kpi total">
          <FaBoxOpen />
          <div>
            <h2>120</h2>
            <p>Total de productos</p>
          </div>
        </div>

        <div className="empinv-kpi stock">
          <FaCheckCircle />
          <div>
            <h2>98</h2>
            <p>Disponibles</p>
          </div>
        </div>

        <div className="empinv-kpi warning">
          <FaExclamationTriangle />
          <div>
            <h2>14</h2>
            <p>Stock bajo</p>
          </div>
        </div>

        <div className="empinv-kpi caducidad">
          <FaCalendarAlt />
          <div>
            <h2>8</h2>
            <p>Próximos a caducar</p>
          </div>
        </div>

      </div>

      {/* FILTROS */}

      <div className="empinv-filters">

        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Buscar medicamento..."
          />
        </div>

        <select className="form-select">
          <option>Todas las categorías</option>
        </select>

        <select className="form-select">
          <option>Todos los estados</option>
        </select>

      </div>

      {/* TABLA */}

      <div className="card shadow border-0">

        <div className="card-body p-0">

          <table className="table table-hover mb-0">

            <thead>

              <tr>
                <th>Imagen</th>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Stock Actual</th>
                <th>Stock Mínimo</th>
                <th>Caducidad</th>
                <th>Estado</th>
              </tr>

            </thead>

            <tbody>

              <tr>

                <td>
                  <img
                    src={paracetamol}
                    alt=""
                    className="medicine-thumb"
                  />
                </td>

                <td>Paracetamol 500 mg</td>
                <td>Analgésicos</td>
                <td>250</td>
                <td>50</td>
                <td>12/2027</td>

                <td>
                  <span className="badge stock-ok">
                    <FaCheck />
                    En stock
                  </span>
                </td>

              </tr>

              <tr>

                <td>
                  <img
                    src={ibuprofeno}
                    alt=""
                    className="medicine-thumb"
                  />
                </td>

                <td>Ibuprofeno 400 mg</td>
                <td>Analgésicos</td>
                <td>35</td>
                <td>30</td>
                <td>08/2027</td>

                <td>
                  <span className="badge stock-warning">
                    <FaExclamationTriangle />
                    Stock bajo
                  </span>
                </td>

              </tr>

              <tr>

                <td>
                  <img
                    src={amoxicilina}
                    alt=""
                    className="medicine-thumb"
                  />
                </td>

                <td>Amoxicilina 500 mg</td>
                <td>Antibióticos</td>
                <td>120</td>
                <td>50</td>
                <td>01/2028</td>

                <td>
                  <span className="badge stock-ok">
                    <FaCheck />
                    En stock
                  </span>
                </td>

              </tr>

              <tr>

                <td>
                  <img
                    src={omeprazol}
                    alt=""
                    className="medicine-thumb"
                  />
                </td>

                <td>Omeprazol 20 mg</td>
                <td>Gastrointestinales</td>
                <td>60</td>
                <td>30</td>
                <td>06/2027</td>

                <td>
                  <span className="badge stock-ok">
                    <FaCheck />
                    En stock
                  </span>
                </td>

              </tr>

              <tr>

                <td>
                  <img
                    src={vitaminaC}
                    alt=""
                    className="medicine-thumb"
                  />
                </td>

                <td>Vitamina C 500 mg</td>
                <td>Vitaminas</td>
                <td>80</td>
                <td>40</td>
                <td>05/2027</td>

                <td>
                  <span className="badge stock-ok">
                    <FaCheck />
                    En stock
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

export default EmpleadoInventario;