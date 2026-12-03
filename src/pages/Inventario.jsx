import Layout from "../components/Layout";
import "../styles/Inventario.css";

import {
  FaBoxes,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle
} from "react-icons/fa";

function Inventario() {

  const inventario = [
    {
      producto: "Paracetamol 500 mg",
      sucursal: "Centro",
      cantidad: 120,
      stockMinimo: 30,
      estado: "Disponible"
    },
    {
      producto: "Ibuprofeno 400 mg",
      sucursal: "Norte",
      cantidad: 45,
      stockMinimo: 50,
      estado: "Stock Bajo"
    },
    {
      producto: "Amoxicilina 500 mg",
      sucursal: "Centro",
      cantidad: 200,
      stockMinimo: 50,
      estado: "Disponible"
    },
    {
      producto: "Loratadina 10 mg",
      sucursal: "Sur",
      cantidad: 25,
      stockMinimo: 30,
      estado: "Agotado"
    }
  ];

  return (
    <Layout>

      {/* ENCABEZADO */}
      <div className="inventory-header">

        <div className="inventory-icon">
          <FaBoxes />
        </div>

        <div>
          <h1 className="inventory-title">
            Inventario
          </h1>

          <p className="inventory-subtitle">
            Consulta y administra los productos de tu farmacia
          </p>
        </div>

      </div>

      {/* TARJETAS ESTADÍSTICAS */}

      <div className="stats-grid">

        <div className="stat-card total">
          <FaBoxes className="stat-icon" />
          <h2>124</h2>
          <p>Total de Productos</p>
        </div>

        <div className="stat-card stock">
          <FaCheckCircle className="stat-icon" />
          <h2>98</h2>
          <p>En Stock</p>
        </div>

        <div className="stat-card warning">
          <FaExclamationTriangle className="stat-icon" />
          <h2>18</h2>
          <p>Stock Bajo</p>
        </div>

        <div className="stat-card danger">
          <FaTimesCircle className="stat-icon" />
          <h2>8</h2>
          <p>Sin Stock</p>
        </div>

      </div>

      {/* FILTROS */}

      <div className="filters-row">

        <input
          type="text"
          className="form-control"
          placeholder="Buscar producto..."
        />

        <select className="form-select">
          <option>Todas las categorías</option>
        </select>

        <select className="form-select">
          <option>Todos los estados</option>
        </select>

        <button className="btn btn-dark">
          Filtrar
        </button>

        <button className="btn btn-primary">
          + Agregar Producto
        </button>

      </div>

      {/* TABLA */}

      <div className="card shadow border-0 inventory-table">

        <div className="card-body">

          <table className="table table-hover align-middle">

            <thead className="table-primary">
              <tr>
                <th>Producto</th>
                <th>Sucursal</th>
                <th>Cantidad</th>
                <th>Stock Mínimo</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody>

              {inventario.map((item, index) => (
                <tr key={index}>

                  <td>{item.producto}</td>
                  <td>{item.sucursal}</td>
                  <td>{item.cantidad}</td>
                  <td>{item.stockMinimo}</td>

                  <td>

                    {item.estado === "Disponible" && (
                      <span className="badge bg-success fs-6">
                        Disponible
                      </span>
                    )}

                    {item.estado === "Stock Bajo" && (
                      <span className="badge bg-warning text-dark fs-6">
                        Stock Bajo
                      </span>
                    )}

                    {item.estado === "Agotado" && (
                      <span className="badge bg-danger fs-6">
                        Agotado
                      </span>
                    )}

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* BOTONES */}

      <div className="row mt-4">

        <div className="col-md-3">
          <button className="btn btn-primary w-100 py-3 shadow">
            Entrada
          </button>
        </div>

        <div className="col-md-3">
          <button className="btn btn-success w-100 py-3 shadow">
            Venta
          </button>
        </div>

        <div className="col-md-3">
          <button className="btn btn-warning w-100 py-3 shadow">
            Merma
          </button>
        </div>

        <div className="col-md-3">
          <button className="btn btn-info text-white w-100 py-3 shadow">
            Ajuste
          </button>
        </div>

      </div>

    </Layout>
  );
}

export default Inventario;