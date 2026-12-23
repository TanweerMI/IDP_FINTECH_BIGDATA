import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import "./index.css";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";

function PagePlaceholder() {
  const location = useLocation();

  const pageNames = {
    "/company-analysis": "Company Analysis",
    "/market-overview": "Market Overview",
    "/risk-analysis": "Risk Analysis",
    "/supply-chain": "Supply Chain",
    "/alerts": "Alerts",
    "/about": "About"
  };

  return (
    <div className="page-content">
      <h1>{pageNames[location.pathname] || "Page"}</h1>
      <p>This section is currently being developed.</p>
    </div>
  );
}

function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-section">
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="*" element={<PagePlaceholder />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;