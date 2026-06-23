import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Historico from "./pages/Historico";
import Dashboard from "./pages/Dashboard";
import Equipamentos from "./pages/Equipamentos";
import Calibracoes from "./pages/Calibracoes";
import AgendaCamaras from "./pages/AgendaCamaras";
import Ensaios from "./pages/Ensaios";
import Solicitacoes from "./pages/Solicitacoes";
import Login from "./pages/Login";
import Usuarios from "./pages/Usuarios";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/solicitacoes"
          element={
            <ProtectedRoute>
              <Solicitacoes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/equipamentos"
          element={
            <ProtectedRoute
              perfilPermitido={["admin"]}
            >
              <Equipamentos />
            </ProtectedRoute>
          }
        />

        <Route
          path="/calibracoes"
          element={
            <ProtectedRoute
              perfilPermitido={["admin"]}
            >
              <Calibracoes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/agenda-camaras"
          element={
            <ProtectedRoute
              perfilPermitido={["admin"]}
            >
              <AgendaCamaras />
            </ProtectedRoute>
          }
        />

              <Route
  path="/ensaios"
  element={
    <ProtectedRoute
      perfilPermitido={["admin"]}
    >
      <Ensaios />
    </ProtectedRoute>
  }
/>

<Route
  path="/usuarios"
  element={
    <ProtectedRoute
      perfilPermitido={["admin"]}
    >
      <Usuarios />
    </ProtectedRoute>
  }
/>

<Route
  path="/historico"
  element={
    <ProtectedRoute
      perfilPermitido={["admin"]}
    >
      <Historico />
    </ProtectedRoute>
  }
/>

</Routes>
 </BrowserRouter>
  );
}

export default App;