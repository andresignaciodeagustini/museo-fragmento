import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import VisitaVirtual from "./pages/VisitaVirtual.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import PaginaProvisoria from "./components/PaginaProvisoria.jsx";
import Home from "./pages/Home.jsx";
import Galeria from "./pages/Galeria.jsx";
import Visita from "./pages/Visita.jsx";
import Entradas from "./pages/Entradas.jsx";
import Historia from "./pages/Historia.jsx";
import Cronologia from "./pages/Cronologia/Cronologia.jsx";
import GaleriaFotos from "./pages/GaleriaFotos/GaleriaFotos.jsx";
import Persona from "./pages/Persona/Persona.jsx";
import PaginaContenido from "./components/PaginaContenido/PaginaContenido.jsx";
import paginas from "./data/paginas.js";

// Páginas nuevas todavía sin contenido: [ruta, clave en t.nav]
const provisorias = [
  ["/asociacion/padrinazgos", "padrinazgos"],
  ["/centro/laboratorio", "laboratorio"],
  ["/centro/talleres", "talleres"],
  ["/centro/visitas", "visitas"],
  ["/inmersiva/gemelo-digital", "gemelo"],
  ["/inmersiva/accesibilidad", "accesibilidad"],
  ["/agenda/eventos", "eventos"],
  ["/agenda/noticias", "noticias"],
];

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Audioguías: nueva ruta. /galeria redirige para que el QR impreso siga andando. */}
          <Route path="/inmersiva/audioguias" element={<Galeria />} />
          <Route path="/visita-virtual" element={<VisitaVirtual />} />
          <Route path="/galeria" element={<Navigate to="/inmersiva/audioguias" replace />} />

          <Route path="/visita" element={<Visita />} />
          <Route path="/entradas" element={<Entradas />} />
          <Route path="/donar" element={<PaginaContenido pagina={paginas.donar} />} />
          {/* La Asociación: una sola página con Quiénes somos, Comisión Directiva y Socios */}
          <Route path="/asociacion" element={<PaginaContenido pagina={paginas.asociacion} />} />
          <Route path="/quienes-somos" element={<Navigate to="/asociacion" replace />} />
          <Route path="/asociacion/comision-directiva" element={<Navigate to="/asociacion#comision" replace />} />
          <Route path="/asociacion/socios" element={<Navigate to="/asociacion#socios" replace />} />
          <Route path="/historia" element={<Historia />} />
          <Route path="/historia/cronologia" element={<Cronologia />} />
          <Route path="/historia/galeria" element={<GaleriaFotos />} />

          {/* Páginas institucionales (contenido en src/data/paginas.js) */}
          <Route path="/historia/museo-de-sitio" element={<PaginaContenido pagina={paginas.museoSitio} />} />
          <Route path="/historia/investigaciones" element={<PaginaContenido pagina={paginas.investigaciones} />} />
          <Route path="/historia/familia-williams" element={<PaginaContenido pagina={paginas.familiaWilliams} />} />

          {/* Secciones padre: redirigen a su primera subpágina */}
          <Route path="/centro" element={<Navigate to="/centro/laboratorio" replace />} />
          <Route path="/inmersiva" element={<Navigate to="/inmersiva/audioguias" replace />} />
          <Route path="/agenda" element={<Navigate to="/agenda/eventos" replace />} />
          {/* Contacto vive en el pie de página */}
          <Route path="/contacto/*" element={<Navigate to="/#contacto" replace />} />

          {/* Páginas provisorias */}
          {provisorias.map(([path, key]) => (
            <Route key={path} path={path} element={<PaginaProvisoria titleKey={key} />} />
          ))}

          {/* Va al final: las rutas fijas de /historia/... tienen prioridad */}
          {/* Herman Clinckspoor ahora está en Investigaciones e intervenciones */}
          <Route path="/historia/herman-clinckspoor" element={<Navigate to="/historia/investigaciones" replace />} />
          <Route path="/historia/:slug" element={<Persona />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}