import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import LanguageSwitch from "./LanguageSwitch.jsx";

// Flechita hacia abajo (ítems del menú con desplegable)
function Chevron() {
  return (
    <svg
      className="chevron"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <path
        d="M7 10l5 5 5-5"
        fill="none"
        stroke="#000"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Flechita hacia la derecha (cada ítem del panel desplegable)
function ArrowCircle() {
  return (
    <svg
      className="arrow-circle"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <path
        d="M10 7l5 5-5 5"
        fill="none"
        stroke="#000"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  // Desplegable abierto en escritorio (label del ítem, o null).
  // Se cierra con una pequeña demora al sacar el cursor, para poder bajar
  // hasta el panel sin que se esconda al cruzar la barra negra.
  const [abierto, setAbierto] = useState(null);
  const timerCierre = useRef(null);
  const CIERRE_MS = 350;

  const abrirMenu = (label) => {
    clearTimeout(timerCierre.current);
    setAbierto(label);
  };
  const cerrarConDemora = () => {
    clearTimeout(timerCierre.current);
    timerCierre.current = setTimeout(() => setAbierto(null), CIERRE_MS);
  };
  useEffect(() => () => clearTimeout(timerCierre.current), []);

  // Orden del menú: La Casa, La Asociación, Audioguías, Visita virtual y Contacto.
  // "La Asociación" y "Audioguías" son accesos directos, sin desplegable.
  const mainLinks = [
    {
      to: "/historia",
      label: t.nav.laCasa,
      children: [
        { to: "/historia/museo-de-sitio", label: t.nav.museoSitio },
        { to: "/historia/cronologia", label: t.nav.historiaCronologia },
        { to: "/historia", label: t.nav.personajes },
        { to: "/historia/investigaciones", label: t.nav.investigaciones },
        { to: "/historia/galeria", label: t.nav.galeria },
      ],
    },
    { to: "/asociacion", label: t.nav.asociacion, children: [] },
    { to: "/inmersiva/audioguias", label: t.nav.audioguias, children: [] },
    { to: "/visita-virtual", label: t.nav.visitaVirtual, children: [] },
    // Contacto no es una sección aparte: baja hasta el pie de la página,
    // donde están el mail, el teléfono, la dirección y las redes.
    { to: { hash: "#contacto" }, label: t.nav.contacto, children: [], alPie: true },
  ];

  const close = () => setOpen(false);

  // Baja suave hasta el pie (#contacto), aunque ya se haya hecho clic antes
  const irAlPie = () => {
    requestAnimationFrame(() =>
      document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })
    );
  };

  // Al hacer clic en un ítem del panel se le saca el foco para que el
  // panel se cierre (si no, :focus-within lo mantendría abierto).
  const blurOnClick = (e) => {
    e.currentTarget.blur();
    clearTimeout(timerCierre.current);
    setAbierto(null);
  };

  return (
    <header className="navbar">
      <Link
        to="/"
        className="navbar__logo"
        onClick={close}
        aria-label="Asociación Amigos Casa sobre el Arroyo"
      >
        <img src="/assets/logo3.png" alt="" />
      </Link>

      <div className="navbar__links navbar__links--desktop navbar__right">
        {/* Fila superior: idiomas */}
        <div className="navbar__top">
          <LanguageSwitch />
        </div>

        {/* Fila inferior: menú */}
        <nav className="navbar__main">
          {mainLinks.map((link) => (
            <div
              key={link.label}
              className={`navbar__item${
                link.children.length && abierto === link.label ? " is-open" : ""
              }`}
              onMouseEnter={() => (link.children.length ? abrirMenu(link.label) : setAbierto(null))}
              onMouseLeave={cerrarConDemora}
            >
              <Link
                to={link.to}
                className="navbar__link"
                onClick={(e) => {
                  blurOnClick(e);
                  if (link.alPie) irAlPie();
                }}
              >
                {link.label}
                {link.children.length > 0 && <Chevron />}
              </Link>

              {link.children.length > 0 && (
              <div className="navbar__dropdown">
                <div className="navbar__dropdown-grid">
                  {link.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.to}
                      className="navbar__dropdown-item"
                      onClick={blurOnClick}
                    >
                      <span>{child.label}</span>
                      <ArrowCircle />
                    </Link>
                  ))}
                </div>
              </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      <button
        className="navbar__burger"
        onClick={() => setOpen((v) => !v)}
        aria-label="Abrir menú"
        aria-expanded={open}
      >
        <span />
        <span />
        <span />
      </button>

      {open && (
        <nav className="navbar__links navbar__links--mobile">
          {mainLinks.map((link) => (
            <div key={link.label} className="navbar__mobile-group">
              <Link
                to={link.to}
                onClick={() => {
                  close();
                  if (link.alPie) irAlPie();
                }}
              >
                {link.label}
              </Link>
              {link.children.map((child) => (
                <Link
                  key={child.label}
                  to={child.to}
                  onClick={close}
                  className="navbar__sub"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <LanguageSwitch />
        </nav>
      )}
    </header>
  );
}