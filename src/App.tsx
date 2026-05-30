import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import { LanguageProvider } from "./hooks/useLanguage";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { GaleriaPage } from "./pages/GaleriaPage";
import { PastorPage } from "./pages/PastorPage";
import { DoctrinaPage } from "./pages/DoctrinaPage";
import { ServiciosPage } from "./pages/ServiciosPage";
import { BodasPage } from "./pages/BodasPage";
import { PredicacionesPage } from "./pages/PredicacionesPage";
import { DudasPage } from "./pages/DudasPage";
import { CanoresPage } from "./pages/CantoresPage";
import { EntrevistasPage } from "./pages/EntrevistasPage";
import { EscuelaDominicalPage } from "./pages/EscuelaDominicalPage";
import { FaHome } from "react-icons/fa";

function BotonVolver() {
  const location = useLocation();

  // No mostrar el botón en la página de inicio
  if (location.pathname === "/") return null;

  return (
    <div
      style={{
        padding: "10px 20px",
        marginTop: "80px",
      }}
    >
      <Link
        to="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "#2d89ef",
          color: "white",
          padding: "1px 10px",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold",
          fontSize: "0.95rem",
          boxShadow: "0 2px 8px rgba(45,137,239,0.3)",
          transition: "background 0.3s",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.backgroundColor = "#1b5fa7")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.backgroundColor = "#2d89ef")
        }
      >
        <FaHome size={14} />
        Inicio
      </Link>
    </div>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <BotonVolver />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <HomePage />
              </Layout>
            }
          />
          <Route
            path="/galeria"
            element={
              <Layout>
                <GaleriaPage />
              </Layout>
            }
          />
          <Route
            path="/pastor"
            element={
              <Layout>
                <PastorPage />
              </Layout>
            }
          />
          <Route
            path="/doctrina"
            element={
              <Layout>
                <DoctrinaPage />
              </Layout>
            }
          />
          <Route
            path="/servicios"
            element={
              <Layout>
                <ServiciosPage />
              </Layout>
            }
          />
          <Route
            path="/bodas"
            element={
              <Layout>
                <BodasPage />
              </Layout>
            }
          />
          <Route
            path="/predicaciones"
            element={
              <Layout>
                <PredicacionesPage />
              </Layout>
            }
          />
          <Route
            path="/dudas"
            element={
              <Layout>
                <DudasPage />
              </Layout>
            }
          />
          <Route
            path="/cantores"
            element={
              <Layout>
                <CanoresPage />
              </Layout>
            }
          />
          <Route
            path="/entrevistas"
            element={
              <Layout>
                <EntrevistasPage />
              </Layout>
            }
          />
          <Route
            path="/escuela-dominical"
            element={
              <Layout>
                <EscuelaDominicalPage />
              </Layout>
            }
          />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
