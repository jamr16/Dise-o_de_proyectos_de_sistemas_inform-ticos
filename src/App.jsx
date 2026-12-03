import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";

/* LOGIN */
import Login from "./pages/Login";

/* EMPLEADO */
import EmpleadoInicio from "./pages/EmpleadoInicio";
import EmpleadoInventario from "./pages/EmpleadoInventario";
import EmpleadoVentas from "./pages/EmpleadoVentas";
import EmpleadoAlertas from "./pages/EmpleadoAlertas";

/* GERENTE */
import GerenteDashboard from "./pages/GerenteDashboard";
import GerenteInventario from "./pages/GerenteInventario";
import GerenteVentas from "./pages/GerenteVentas";
import GerenteReportes from "./pages/GerenteReportes";
import GerenteAlertas from "./pages/GerenteAlertas";

/* ADMINISTRADOR */
import Dashboard from "./pages/Dashboard";
import Inventario from "./pages/Inventario";
import Ventas from "./pages/Ventas";
import Reportes from "./pages/Reportes";
import Configuracion from "./pages/Configuracion";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* LOGIN */}

        <Route
          path="/"
          element={<Login />}
        />

        {/* EMPLEADO */}

        <Route
          path="/empleado/inicio"
          element={
            <ProtectedRoute roles={["empleado"]}>
              <EmpleadoInicio />
            </ProtectedRoute>
          }
        />

        <Route
          path="/empleado/inventario"
          element={
            <ProtectedRoute roles={["empleado"]}>
              <EmpleadoInventario />
            </ProtectedRoute>
          }
        />

        <Route
          path="/empleado/ventas"
          element={
            <ProtectedRoute roles={["empleado"]}>
              <EmpleadoVentas />
            </ProtectedRoute>
          }
        />

        <Route
          path="/empleado/alertas"
          element={
            <ProtectedRoute roles={["empleado"]}>
              <EmpleadoAlertas />
            </ProtectedRoute>
          }
        />

        {/* GERENTE */}

        <Route
          path="/gerente/inicio"
          element={
            <ProtectedRoute roles={["gerente"]}>
              <GerenteDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/gerente/inventario"
          element={
            <ProtectedRoute roles={["gerente"]}>
              <GerenteInventario />
            </ProtectedRoute>
          }
        />

        <Route
          path="/gerente/ventas"
          element={
            <ProtectedRoute roles={["gerente"]}>
              <GerenteVentas />
            </ProtectedRoute>
          }
        />

        <Route
          path="/gerente/reportes"
          element={
            <ProtectedRoute roles={["gerente"]}>
              <GerenteReportes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/gerente/alertas"
          element={
            <ProtectedRoute roles={["gerente"]}>
              <GerenteAlertas />
            </ProtectedRoute>
          }
        />

        {/* ADMINISTRADOR */}

        <Route
          path="/admin/inicio"
          element={
            <ProtectedRoute roles={["administrador"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/inventario"
          element={
            <ProtectedRoute roles={["administrador"]}>
              <Inventario />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/ventas"
          element={
            <ProtectedRoute roles={["administrador"]}>
              <Ventas />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/reportes"
          element={
            <ProtectedRoute roles={["administrador"]}>
              <Reportes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/configuracion"
          element={
            <ProtectedRoute roles={["administrador"]}>
              <Configuracion />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;