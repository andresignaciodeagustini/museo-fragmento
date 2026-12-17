import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import styles from "../components/PaginaContenido/PaginaContenido.module.css";
import v from "./VisitaVirtual.module.css";

// Página "Visita virtual": recorrido 3D (en otra pestaña) + audioguías de la web.

// Recorrido 3D de la Casa (se abre en una pestaña nueva)
const RECORRIDO_3D_URL =
  "https://pint.com.ar/blog/articulo/la-casa-que-nunca-toco-el-suelo-ahora-tampoco-tiene-fronteras";
const AUDIOGUIAS_PATH = "/inmersiva/audioguias";

const IMG = {
  recorrido: "/assets/visita/recorrido-3d.jpg",
  reproductores: "/assets/visita/audioguias-reproductores.jpg",
  mapa: "/assets/visita/mapa-puntos-escucha.jpg",
};

const T = {
  es: {
    inicio: "Inicio",
    titulo: "Visita virtual",
    subtitulo: "Recorrido 3D + audioguías informativas",
    intro: [
      "Descubrí la Casa sobre el Arroyo en una visita virtual: para escuchar y recorrer puede hacerse en dos pestañas, una en nuestra web para ver el mapa y escuchar los audios, y otra para navegar virtualmente la casa en combinación para una experiencia más completa.",
      "Te invitamos a recorrer la Casa sobre el Arroyo y su parque a través de una experiencia virtual que combina un recorrido 3D con nuestras audioguías.",
    ],
    altRecorrido: "Vista del recorrido virtual 3D por el interior de la Casa",
    comoTitulo: "¿Cómo realizar la visita?",
    paso1a: "Abrí el recorrido virtual 3D en una nueva pestaña del navegador haciendo clic ",
    aqui: "aquí",
    paso2a: "Volvé a esta página para consultar el mapa y acceder a los puntos de escucha de nuestras ",
    audioguias: "audioguías",
    altReproductores: "Reproductores de las audioguías, cada uno con su fotografía de referencia",
    paso3:
      "Elegí un punto de escucha en el mapa, reproducí el audio correspondiente y buscá ese mismo lugar en el recorrido virtual 3D. Cada audio incluye una fotografía de referencia que te ayudará a identificar lo que estás viendo.",
    altMapa: "Mapa con los puntos de escucha de la Casa y el parque",
    paso4:
      "Avanzá por la casa y el parque siguiendo los distintos puntos del mapa y escuchando cada audioguía mientras recorrés virtualmente esos espacios.",
    sugerencia:
      "Te sugerimos comenzar situándote en el parque y reproduciendo el sonido ambiente del video de nuestra página de inicio (Home), para descubrir los sonidos del entorno natural.",
    simultaneoTitulo: "Una experiencia para disfrutar en simultáneo",
    simultaneo:
      "La propuesta es recorrer los espacios virtualmente mientras escuchás sus historias, sonidos y detalles. Para aprovechar mejor la experiencia, recomendamos realizar la visita desde una computadora, manteniendo abiertas ambas pestañas del navegador.",
    cierre: "¡Buen recorrido!",
    boton3d: "Abrir recorrido 3D",
    botonAudio: "Ir a las audioguías",
  },
  en: {
    inicio: "Home",
    titulo: "Virtual tour",
    subtitulo: "3D tour + informative audio guides",
    intro: [
      "Discover the House over the Stream on a virtual visit: to listen and explore, use two browser tabs, one on our website to see the map and play the audio guides, and another to move through the house virtually, combining both for a fuller experience.",
      "We invite you to explore the House over the Stream and its park through a virtual experience that combines a 3D tour with our audio guides.",
    ],
    altRecorrido: "View of the 3D virtual tour inside the House",
    comoTitulo: "How to take the tour",
    paso1a: "Open the 3D virtual tour in a new browser tab by clicking ",
    aqui: "here",
    paso2a: "Come back to this page to check the map and access the listening points of our ",
    audioguias: "audio guides",
    altReproductores: "Audio guide players, each with its reference photograph",
    paso3:
      "Choose a listening point on the map, play its audio and look for the same place in the 3D virtual tour. Each audio includes a reference photograph to help you identify what you are seeing.",
    altMapa: "Map with the listening points in the House and the park",
    paso4:
      "Move through the house and the park following the points on the map, listening to each audio guide as you explore those spaces virtually.",
    sugerencia:
      "We suggest starting in the park and playing the ambient sound from the video on our home page, to discover the sounds of the natural surroundings.",
    simultaneoTitulo: "An experience to enjoy simultaneously",
    simultaneo:
      "The idea is to explore the spaces virtually while you listen to their stories, sounds and details. To make the most of it, we recommend taking the tour on a computer, keeping both browser tabs open.",
    cierre: "Enjoy the tour!",
    boton3d: "Open 3D tour",
    botonAudio: "Go to the audio guides",
  },
};

function Externo({ children }) {
  return (
    <a href={RECORRIDO_3D_URL} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function VisitaVirtual() {
  const { lang } = useLanguage();
  const t = T[lang];

  return (
    <article className={styles.page}>
      <img className={styles.hero} src={IMG.recorrido} alt={t.altRecorrido} />

      <div className={styles.wrap}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/">{t.inicio}</Link>
          <span aria-hidden="true">/</span>
          <span className={styles.current} aria-current="page">
            {t.titulo}
          </span>
        </nav>

        <header className={styles.header}>
          <h1 className={styles.titulo}>{t.titulo}</h1>
          <p className={styles.subtitulo}>{t.subtitulo}</p>
        </header>

        <section className={styles.seccion}>
          <div className={styles.texto}>
            {t.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {/* Accesos directos a las dos pestañas de la visita */}
          <div className={v.botones}>
            <a className={v.boton} href={RECORRIDO_3D_URL} target="_blank" rel="noopener noreferrer">
              {t.boton3d} <span aria-hidden="true">↗</span>
            </a>
            <Link className={`${v.boton} ${v.botonSecundario}`} to={AUDIOGUIAS_PATH}>
              {t.botonAudio} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className={`${styles.seccion} ${styles.separada}`}>
          <h2 className={styles.h2}>{t.comoTitulo}</h2>

          <ol className={v.pasos}>
            <li>
              <p>
                {t.paso1a}
                <Externo>{t.aqui}</Externo>.
              </p>
            </li>

            <li>
              <p>
                {t.paso2a}
                <Link to={AUDIOGUIAS_PATH}>{t.audioguias}</Link>.
              </p>
              <img className={v.imagen} src={IMG.reproductores} alt={t.altReproductores} loading="lazy" />
            </li>

            <li>
              <p>{t.paso3}</p>
              <img className={v.imagen} src={IMG.mapa} alt={t.altMapa} loading="lazy" />
            </li>

            <li>
              <p>{t.paso4}</p>
            </li>
          </ol>

          <p className={v.sugerencia}>{t.sugerencia}</p>
        </section>

        <section className={`${styles.seccion} ${styles.separada}`}>
          <h2 className={styles.h2}>{t.simultaneoTitulo}</h2>
          <div className={styles.texto}>
            <p>{t.simultaneo}</p>
            <p className={v.cierre}>{t.cierre}</p>
          </div>
        </section>
      </div>
    </article>
  );
}
