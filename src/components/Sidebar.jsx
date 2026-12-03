import "../styles/Sidebar.css";
import logo from "../assets/logo_blanco.png";

import {
  NavLink,
  useNavigate
} from "react-router-dom";

import {
  FaHome,
  FaBoxes,
  FaShoppingCart,
  FaFileAlt,
  FaCog,
  FaBell,
  FaSignOutAlt
} from "react-icons/fa";

function Sidebar() {

  const navigate = useNavigate();

  const rol = localStorage.getItem("rol");

  const cerrarSesion = () => {

  localStorage.removeItem("token");
  localStorage.removeItem("rol");

  navigate("/");

};

  return (
    <div className="sidebar d-flex flex-column">

      {/* Logo */}

      <div className="text-center py-4">
        <img
          src={logo}
          alt="FarmaStock"
          className="sidebar-logo"
        />
      </div>

      {/* Menú */}

      <div className="flex-grow-1 px-3">

        {/* ADMINISTRADOR */}

        {rol === "administrador" && (

          <>
            <NavLink to="/admin/inicio" className="menu-link">
              <div className="menu-item">
                <FaHome className="menu-icon" />
                <span>Inicio</span>
              </div>
            </NavLink>

            <NavLink to="/admin/inventario" className="menu-link">
              <div className="menu-item">
                <FaBoxes className="menu-icon" />
                <span>Inventario</span>
              </div>
            </NavLink>

            <NavLink to="/admin/ventas" className="menu-link">
              <div className="menu-item">
                <FaShoppingCart className="menu-icon" />
                <span>Ventas</span>
              </div>
            </NavLink>

            <NavLink to="/admin/reportes" className="menu-link">
              <div className="menu-item">
                <FaFileAlt className="menu-icon" />
                <span>Reportes</span>
              </div>
            </NavLink>

            <NavLink to="/admin/configuracion" className="menu-link">
              <div className="menu-item">
                <FaCog className="menu-icon" />
                <span>Configuración</span>
              </div>
            </NavLink>
          </>
        )}

        {/* GERENTE */}

        {rol === "gerente" && (

          <>
            <NavLink to="/gerente/inicio" className="menu-link">
              <div className="menu-item">
                <FaHome className="menu-icon" />
                <span>Inicio</span>
              </div>
            </NavLink>

            <NavLink to="/gerente/inventario" className="menu-link">
              <div className="menu-item">
                <FaBoxes className="menu-icon" />
                <span>Inventario</span>
              </div>
            </NavLink>

            <NavLink to="/gerente/ventas" className="menu-link">
              <div className="menu-item">
                <FaShoppingCart className="menu-icon" />
                <span>Ventas</span>
              </div>
            </NavLink>

            <NavLink to="/gerente/reportes" className="menu-link">
              <div className="menu-item">
                <FaFileAlt className="menu-icon" />
                <span>Reportes</span>
              </div>
            </NavLink>

            <NavLink to="/gerente/alertas" className="menu-link">
              <div className="menu-item">
                <FaBell className="menu-icon" />
                <span>Alertas</span>
              </div>
            </NavLink>
          </>
        )}

        {/* EMPLEADO */}

        {rol === "empleado" && (

          <>
            <NavLink to="/empleado/inicio" className="menu-link">
              <div className="menu-item">
                <FaHome className="menu-icon" />
                <span>Inicio</span>
              </div>
            </NavLink>

            <NavLink to="/empleado/inventario" className="menu-link">
              <div className="menu-item">
                <FaBoxes className="menu-icon" />
                <span>Inventario</span>
              </div>
            </NavLink>

            <NavLink to="/empleado/ventas" className="menu-link">
              <div className="menu-item">
                <FaShoppingCart className="menu-icon" />
                <span>Ventas</span>
              </div>
            </NavLink>

            <NavLink to="/empleado/alertas" className="menu-link">
              <div className="menu-item">
                <FaBell className="menu-icon" />
                <span>Alertas</span>
              </div>
            </NavLink>
          </>
        )}

      </div>

      {/* Cerrar sesión */}

      <div className="p-4">

        <hr className="text-light" />

        <button
          className="btn btn-outline-light w-100 logout-btn"
          onClick={cerrarSesion}
        >
          <FaSignOutAlt />
          <span className="ms-2">
            Cerrar Sesión
          </span>
        </button>

      </div>

    </div>
  );
}

export default Sidebar;