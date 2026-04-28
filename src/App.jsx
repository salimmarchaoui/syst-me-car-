import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Cars from "./pages/Cars";
import Bookings from "./pages/Bookings";
import Contracts from "./pages/Contracts";
import Settings from "./pages/Settings";
import CarDetails from "./pages/CarDetails";

import Cursor from "./components/Cursor";

function App() {
  return (
    <BrowserRouter>

      <Cursor />

      <Routes>

        {/* Layout routes */}
        <Route
          path="/"
          element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          }
        />

        <Route
          path="/clients"
          element={
            <MainLayout>
              <Clients />
            </MainLayout>
          }
        />

        <Route
          path="/cars"
          element={
            <MainLayout>
              <Cars />
            </MainLayout>
          }
        />

        <Route
          path="/bookings"
          element={
            <MainLayout>
              <Bookings />
            </MainLayout>
          }
        />

        <Route
          path="/contracts"
          element={
            <MainLayout>
              <Contracts />
            </MainLayout>
          }
        />

        <Route
          path="/settings"
          element={
            <MainLayout>
              <Settings />
            </MainLayout>
          }
        />

       <Route path="/cars/:id" element={<CarDetails />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;