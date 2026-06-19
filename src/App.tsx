import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Equipamentos from "./pages/Equipamentos";
import Calibracoes from "./pages/Calibracoes";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/equipamentos"
          element={<Equipamentos />}
        />

        <Route
          path="/calibracoes"
          element={<Calibracoes />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;