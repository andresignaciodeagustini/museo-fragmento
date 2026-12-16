import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";
import cronologia from "../../data/cronologia.js";
import styles from "./Cronologia.module.css";

const LABELS = {
  es: { inicio: "Inicio", historia: "Historia" },
  en: { inicio: "Home", historia: "History" },
};

// Ancho de la fila de fotos: con pocas fotos (o muy verticales) la fila no
// ocupa todo el ancho, así no quedan fotos gigantes. La fila va centrada.
const PROPORCION_FILA = 3.2;
function anchoFila(imagenes) {
  const total = imagenes.reduce((acc, img) => acc + (img.proporcion ?? 1.3), 0);
  return Math.min(100, (total / PROPORCION_FILA) * 100);
}

export default function Cronologia() {
  const { lang } = useLanguage();
  const labels = LABELS[lang] ?? LABELS.es;
  const { titulo, secciones, cierre } = cronologia;

  return (
    <article className={styles.page}>
      <div className={styles.wrap}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/">{labels.inicio}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/historia" aria-current="page">
            {labels.historia}
          </Link>
        </nav>

        <h1 className={styles.title}>{titulo[lang]}</h1>

        <div className={styles.secciones}>
          {secciones.map((s, i) => (
            <section key={i} className={styles.seccion}>
              <h2 className={styles.h2}>{s.titulo[lang]}</h2>

              {/* Fotos en fila, todas a la misma altura; el ancho de cada una
                  sale de su proporción, así no se deforman ni dejan huecos */}
              <div
                className={styles.imagenes}
                style={{ width: `${anchoFila(s.imagenes)}%` }}
              >
                {s.imagenes.map((img, k) => (
                  <figure
                    key={k}
                    className={styles.figura}
                    style={{ flex: `${img.proporcion ?? 1.3} 1 0` }}
                  >
                    <img
                      src={img.src}
                      alt={img.alt?.[lang] ?? ""}
                      loading="lazy"
                      style={{
                        aspectRatio: img.proporcion ?? 1.3,
                        objectPosition: img.posicion,
                      }}
                    />
                    {img.pie && (
                      <figcaption className={styles.pie}>
                        {img.pie[lang]}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>

              <div className={styles.texto}>
                {s.texto[lang].map((parrafo, j) => (
                  <p key={j}>{parrafo}</p>
                ))}
              </div>
            </section>
          ))}

          <section className={styles.cierre}>
            <h2>{cierre.titulo[lang]}</h2>
            {cierre.texto[lang].map((parrafo, j) => (
              <p key={j}>{parrafo}</p>
            ))}
          </section>
        </div>
      </div>
    </article>
  );
}