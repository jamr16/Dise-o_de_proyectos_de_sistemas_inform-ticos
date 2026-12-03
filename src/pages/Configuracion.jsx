import Layout from "../components/Layout";
import "../styles/Configuracion.css";
import logo from "../assets/logo_blanco.png";

import {
  FaCog,
  FaCamera,
  FaUserPlus,
  FaSave,
  FaDatabase,
  FaDownload,
  FaPen,
  FaTrash,
  FaBell,
  FaMoon
} from "react-icons/fa";

function Configuracion() {
  return (
    <Layout>

      {/* ENCABEZADO */}

      <div className="config-header">

        <div className="config-icon">
          <FaCog />
        </div>

        <div>
          <h1 className="config-title">
            Configuración
          </h1>

          <p className="config-subtitle">
            Personaliza y administra las opciones del sistema
          </p>
        </div>

      </div>

      <div className="row g-4">

        {/* CONFIG GENERAL */}

        <div className="col-lg-7">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaCog className="me-2" />
              Configuración General
            </div>

            <div className="card-body">

              <div className="row">

                <div className="col-md-4 text-center">

                  <img
  src={logo}
  alt="FarmaStock"
  className="config-logo"
/>

                  <button className="btn btn-primary mt-3 w-100">
                    <FaCamera className="me-2" />
                    Cambiar Logo
                  </button>

                </div>

                <div className="col-md-8">

                  <label className="form-label">
                    Nombre del sistema
                  </label>

                  <input
                    type="text"
                    className="form-control mb-3"
                    defaultValue="FarmaStock"
                  />

                  <label className="form-label">
                    Eslogan
                  </label>

                  <input
                    type="text"
                    className="form-control mb-3"
                    defaultValue="Tu farmacia, siempre en control."
                  />

                  <label className="form-label">
                    Moneda
                  </label>

                  <select className="form-select mb-3">
                    <option>MXN - Peso Mexicano</option>
                    <option>USD - Dólar</option>
                  </select>

                  <label className="form-label">
                    Zona horaria
                  </label>

                  <select className="form-select mb-3">
                    <option>
                      (UTC-06:00) Ciudad de México
                    </option>
                  </select>

                  <div className="text-end">

                    <button className="btn btn-primary">
                      <FaSave className="me-2" />
                      Guardar Cambios
                    </button>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* USUARIOS */}

        <div className="col-lg-5">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              Usuarios y Permisos
            </div>

            <div className="card-body">

              <table className="table align-middle">

                <thead>

                  <tr>
                    <th>Usuario</th>
                    <th>Rol</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>

                </thead>

                <tbody>

                  <tr>
                    <td>admin</td>
                    <td>Administrador</td>
                    <td>
                      <span className="badge bg-success">
                        Activo
                      </span>
                    </td>
                    <td>
                      <FaPen className="text-primary me-2" />
                      <FaTrash className="text-danger" />
                    </td>
                  </tr>

                  <tr>
                    <td>cajero1</td>
                    <td>Cajero</td>
                    <td>
                      <span className="badge bg-success">
                        Activo
                      </span>
                    </td>
                    <td>
                      <FaPen className="text-primary me-2" />
                      <FaTrash className="text-danger" />
                    </td>
                  </tr>

                </tbody>

              </table>

              <button className="btn btn-primary w-100">

                <FaUserPlus className="me-2" />

                Agregar Usuario

              </button>

            </div>

          </div>

        </div>

      </div>

      {/* SEGUNDA FILA */}

      <div className="row g-4 mt-1">

        {/* RESPALDOS */}

        <div className="col-lg-7">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaDatabase className="me-2" />
              Respaldo de Datos
            </div>

            <div className="card-body">

              <p>
                Realiza una copia de seguridad para evitar la pérdida de información.
              </p>

              <div className="backup-box">
                <strong>Último respaldo:</strong>
                <br />
                27/11/2026 - 10:30 a.m.
              </div>

              <button className="btn btn-primary mt-3">

                <FaDownload className="me-2" />

                Realizar Respaldo

              </button>

            </div>

          </div>

        </div>

        {/* OPCIONES */}

        <div className="col-lg-5">

          <div className="card shadow border-0">

            <div className="card-header bg-primary text-white">
              <FaCog className="me-2" />
              Opciones del Sistema
            </div>

            <div className="card-body">

              <div className="option-row">
                <FaBell />
                <span>Notificaciones de stock bajo</span>
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    defaultChecked
                  />
                </div>
              </div>

              <div className="option-row">
                <FaDatabase />
                <span>Generar reportes automáticos</span>
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    defaultChecked
                  />
                </div>
              </div>

              <div className="option-row">
                <FaMoon />
                <span>Modo oscuro</span>
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                  />
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </Layout>
  );
}

export default Configuracion;