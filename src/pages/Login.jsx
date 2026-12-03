import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login } from "../services/authService";

import "../styles/Login.css";

import logo from "../assets/logo.png";
import fondo from "../assets/farmacia.png";

import {
  FaUser,
  FaLock
} from "react-icons/fa";

function Login() {

  const navigate = useNavigate();

  const [usuario, setUsuario] =
    useState("");

  const [password, setPassword] =
    useState("");

  const iniciarSesion = async () => {

    try {

      const respuesta = await login(
        usuario,
        password
      );

      console.log(
        "RESPUESTA LOGIN:",
        respuesta
      );

      localStorage.setItem(
        "token",
        respuesta.token
      );

      if (respuesta.rol === 1) {

        localStorage.setItem(
          "rol",
          "administrador"
        );

        navigate(
          "/admin/inicio"
        );

      }

      else if (respuesta.rol === 2) {

        localStorage.setItem(
          "rol",
          "gerente"
        );

        navigate(
          "/gerente/inicio"
        );

      }

      else if (respuesta.rol === 3) {

        localStorage.setItem(
          "rol",
          "empleado"
        );

        navigate(
          "/empleado/inicio"
        );

      }

      else {

        alert(
          "Rol no reconocido"
        );

      }

    } catch (error) {

      console.error(
        "ERROR LOGIN:",
        error
      );

      console.error(
        "RESPUESTA BACKEND:",
        error.response?.data
      );

      alert(
        "Credenciales incorrectas"
      );

    }

  };

  return (

    <div
      className="login-container"
      style={{
        backgroundImage:
          `url(${fondo})`
      }}
    >

      <div className="login-overlay">

        <div className="login-card">

          <img
            src={logo}
            alt="FarmaStock"
            className="logo"
          />

          <div className="mb-3">

            <label className="form-label">

              <FaUser className="me-2" />

              Usuario

            </label>

            <input
              type="text"
              className="form-control custom-input"
              placeholder="Ingrese su usuario"
              value={usuario}
              onChange={(e) =>
                setUsuario(
                  e.target.value
                )
              }
            />

          </div>

          <div className="mb-4">

            <label className="form-label">

              <FaLock className="me-2" />

              Contraseña

            </label>

            <input
              type="password"
              className="form-control custom-input"
              placeholder="Ingrese su contraseña"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
            />

          </div>

          <button
            className="btn btn-login w-100"
            onClick={iniciarSesion}
          >
            Iniciar Sesión
          </button>

        </div>

      </div>

    </div>

  );

}

export default Login;