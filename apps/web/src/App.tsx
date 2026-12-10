import { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import Dashboard from "./pages/dashboard/Dashboard";
import Inventory from "./pages/inventory/Inventory";
import Warehouses from "./pages/warehouses/Warehouses";
import Procurement from "./pages/procurement/Procurement";

const pageDetails: Record<string, { title: string; subtitle: string }> = {
  Overview: {
    title: "Dashboard",
    subtitle: "Your business at a glance",
  },
  Inventory: {
    title: "Inventory",
    subtitle: "Manage your products and stock",
  },
  Warehouses: {
    title: "Warehouses",
    subtitle: "Manage warehouse locations",
  },
  Procurement: {
    title: "Procurement",
    subtitle: "Manage purchasing and suppliers",
  },
  "Sales & Orders": {
    title: "Sales & Orders",
    subtitle: "Manage customer orders and sales",
  },
  Customers: {
    title: "Customers",
    subtitle: "Manage your customer relationships",
  },
  Suppliers: {
    title: "Suppliers",
    subtitle: "Manage your supplier network",
  },
  Finance: {
    title: "Finance",
    subtitle: "Monitor your business finances",
  },
  Reports: {
    title: "Reports",
    subtitle: "Business insights and analytics",
  },
  Tasks: {
    title: "Tasks",
    subtitle: "Track your team's work",
  },
  Settings: {
    title: "Settings",
    subtitle: "Configure your workspace",
  },
};

function App() {
  const [activeItem, setActiveItem] = useState("Overview");
  const currentPage = pageDetails[activeItem];

  const renderPage = () => {
    switch (activeItem) {
      case "Inventory":
        return <Inventory />;

      case "Warehouses":
        return <Warehouses />;

      case "Procurement":
        return <Procurement />;

      case "Overview":
        return <Dashboard />;

      default:
        return (
          <section className="placeholder-page">
            <h2>{currentPage.title}</h2>
            <p>This module is planned for a future development phase.</p>
          </section>
        );
    }
  };

  return (
    <div className="app-layout">
      <Sidebar
        activeItem={activeItem}
        onNavigate={setActiveItem}
      />

      <main className="main-layout">
        <Header
          title={currentPage.title}
          subtitle={currentPage.subtitle}
        />

        {renderPage()}
      </main>
    </div>
  );
}

export default App;
