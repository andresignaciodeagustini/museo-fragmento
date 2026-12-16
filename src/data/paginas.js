// Contenido de las páginas institucionales, en español e inglés.
// Lo usa src/components/PaginaContenido/PaginaContenido.jsx.
//
// Para cargar una foto: completar "src" (por ejemplo "/assets/paginas/comision-1.jpg").
// Mientras "src" esté vacío se ve un recuadro gris de "Foto pendiente".
//
// Estructura de cada página:
//   hero        foto grande de arriba
//   migas       secciones intermedias del breadcrumb (Inicio / ... / título)
//   titulo, subtitulo
//   secciones   [{ titulo?, nota?, separar?, bloques: [...] }]
//   bloque      { texto: {es:[párrafos], en:[párrafos]}, imagen?, lado?: "izquierda",
//                 listas?, destacado? (párrafo final en negrita) }

const D = "/assets/paginas/";
const foto = (es, en, archivo = "") => ({
  src: archivo ? D + archivo : "",
  alt: { es, en },
});

const LA_CASA = { to: "/historia", label: { es: "La Casa", en: "The House" } };
const QUIENES = {
  to: "/asociacion",
  label: { es: "Quiénes somos", en: "About us" },
};

/* =====================================================================
   QUIÉNES SOMOS
   ===================================================================== */
const quienesSomos = {
  hero: {
    ...foto("Integrantes de AACASA en la Casa sobre el Arroyo", "AACASA members at the House over the Stream", "quienes-hero.jpg"),
    posicion: "center 12%", // encuadre arriba para que no se corten las cabezas
  },
  migas: [],
  titulo: { es: "Quiénes somos", en: "About us" },
  subtitulo: {
    es: "Asociación Amigos Casa sobre el Arroyo (AACASA)",
    en: "Friends of the House over the Stream Association (AACASA)",
  },
  secciones: [
    {
      bloques: [
        {
          texto: {
            es: [
              "La Asociación Amigos Casa sobre el Arroyo (AACASA) es una asociación civil sin fines de lucro, integrada por ciudadanos comprometidos con la preservación, valorización y difusión de uno de los conjuntos arquitectónicos y paisajísticos más significativos de la Argentina. Nos une la convicción de que la Casa sobre el Arroyo constituye un patrimonio excepcional, cuya importancia trasciende los límites de Mar del Plata y forma parte del legado cultural de la arquitectura moderna internacional.",
            ],
            en: [
              "The Friends of the House over the Stream Association (AACASA) is a non-profit civil association made up of citizens committed to the preservation, enhancement and promotion of one of the most significant architectural and landscape ensembles in Argentina. We are united by the conviction that the House over the Stream is an exceptional heritage site, whose importance goes beyond the limits of Mar del Plata and forms part of the cultural legacy of international modern architecture.",
            ],
          },
          imagen: { ...foto("Visita guiada en el parque de la Casa", "Guided tour in the park of the House", "quienes-visita-parque.jpg"), chica: true }, // foto de baja resolución: más chica y centrada
        },
      ],
    },
    {
      separar: true,
      bloques: [
        {
          texto: {
            es: [
              "Nuestra Asociación se constituyó en 2012, en coincidencia con la adquisición del inmueble por parte de la Municipalidad de General Pueyrredon y la creación del Museo Casa del Puente. Desde entonces, acompañamos el proceso de recuperación y puesta en valor de este conjunto, promoviendo una participación ciudadana activa en su protección. Entendemos que conservar el patrimonio no significa únicamente preservar un edificio, sino también reconocer su historia, comprender su significado y garantizar que sus valores puedan transmitirse a las futuras generaciones.",
            ],
            en: [
              "Our Association was founded in 2012, at the same time as the Municipality of General Pueyrredon acquired the property and the Casa del Puente Museum was created. Since then, we have supported the recovery and enhancement of this ensemble, encouraging active public participation in its protection. We believe that conserving heritage does not only mean preserving a building, but also recognizing its history, understanding its meaning and ensuring that its values can be passed on to future generations.",
            ],
          },
          imagen: { ...foto("Visitantes en el interior de la Casa", "Visitors inside the House", "quienes-galeria-visitantes.jpg"), chica: true }, // foto de baja resolución: más chica y centrada
        },
      ],
    },
    {
      separar: true,
      bloques: [
        {
          texto: {
            es: [
              "La Casa sobre el Arroyo, proyectada por Amancio Williams y Delfina Gálvez Bunge y construida entre 1943 y 1945, representa una síntesis extraordinaria entre arquitectura, innovación técnica y naturaleza. Su estructura de hormigón armado, su implantación sobre el arroyo Las Chacras y su integración con el parque conforman una unidad inseparable. Desde AACASA defendemos una mirada integral de este patrimonio, que contempla tanto sus valores arquitectónicos e históricos como su dimensión ambiental, cultural y social.",
            ],
            en: [
              "The House over the Stream, designed by Amancio Williams and Delfina Gálvez Bunge and built between 1943 and 1945, is an extraordinary synthesis of architecture, technical innovation and nature. Its reinforced concrete structure, its placement over the Las Chacras stream and its integration with the park form an inseparable whole. At AACASA we defend a comprehensive view of this heritage, one that embraces both its architectural and historical values and its environmental, cultural and social dimensions.",
            ],
          },
          imagen: foto("Encuentro de la Asociación en el parque", "Association gathering in the park", "quienes-encuentro-parque.jpg"),
        },
      ],
    },
    {
      separar: true,
      bloques: [
        {
          texto: {
            es: [
              "Somos un equipo multidisciplinario de personas que, desde el compromiso voluntario, aportamos conocimientos, experiencias y capacidades para fortalecer el vínculo entre la Casa y la comunidad. Acompañamos al Museo Casa sobre el Arroyo mediante iniciativas culturales y educativas, acciones de difusión, actividades de sensibilización patrimonial y proyectos que promueven nuevas formas de acercamiento al conjunto. También impulsamos la construcción de alianzas con instituciones, profesionales, empresas y organizaciones que comparten nuestro propósito de contribuir a su conservación y proyección.",
              "Creemos que el patrimonio adquiere su verdadero sentido cuando es conocido, comprendido y compartido. Por eso, nuestra tarea no se limita a acompañar la preservación material de la Casa: buscamos mantener viva su presencia en la memoria colectiva, estimular la investigación, favorecer el acceso al conocimiento y generar espacios de encuentro entre la arquitectura, la cultura, la educación y la ciudadanía. Aspiramos a que este lugar continúe siendo una fuente de inspiración, aprendizaje e identidad para Mar del Plata y para quienes lo descubren desde otras partes del mundo.",
            ],
            en: [
              "We are a multidisciplinary team of volunteers who contribute knowledge, experience and skills to strengthen the bond between the House and the community. We support the House over the Stream Museum through cultural and educational initiatives, outreach, heritage awareness activities and projects that promote new ways of engaging with the ensemble. We also build partnerships with institutions, professionals, companies and organizations that share our goal of contributing to its conservation and future.",
              "We believe heritage takes on its true meaning when it is known, understood and shared. That is why our work goes beyond supporting the physical preservation of the House: we seek to keep it alive in collective memory, encourage research, broaden access to knowledge and create meeting points between architecture, culture, education and citizens. We hope this place will continue to be a source of inspiration, learning and identity for Mar del Plata and for those who discover it from other parts of the world.",
            ],
          },
          destacado: {
            es: "Desde AACASA elegimos custodiar este legado con responsabilidad, respeto y compromiso colectivo. Porque la Casa sobre el Arroyo es parte de nuestra historia, pertenece a la comunidad y su futuro es una responsabilidad compartida.",
            en: "At AACASA we choose to safeguard this legacy with responsibility, respect and collective commitment. Because the House over the Stream is part of our history, it belongs to the community, and its future is a shared responsibility.",
          },
        },
      ],
    },
  ],
};

/* =====================================================================
   COMISIÓN DIRECTIVA
   ===================================================================== */
const comisionDirectiva = {
  hero: {
    ...foto("Maqueta del conjunto Casa sobre el Arroyo", "Model of the House over the Stream ensemble", "comision-hero.jpg"),
    completa: true, // la maqueta se ve entera, sin recortar
  },
  migas: [QUIENES],
  titulo: { es: "Comisión Directiva", en: "Board of Directors" },
  subtitulo: {
    es: "Organización y autoridades de AACASA",
    en: "AACASA's organization and officers",
  },
  secciones: [
    {
      bloques: [
        {
          texto: {
            es: [
              "La Asociación Amigos Casa sobre el Arroyo (AACASA) está organizada como una asociación civil sin fines de lucro, cuya actividad se sostiene mediante el compromiso voluntario de sus integrantes. Su Comisión Directiva reúne a personas de distintas trayectorias profesionales y culturales que comparten el propósito de acompañar la preservación, investigación, valorización y difusión de la Casa sobre el Arroyo y su entorno natural.",
              "La Comisión Directiva constituye el espacio de conducción institucional de la Asociación. Desde allí se coordinan iniciativas, se promueve la participación de los socios y se impulsan vínculos con organismos públicos, instituciones educativas, entidades culturales, profesionales y organizaciones de la sociedad civil. Esta tarea colectiva permite acompañar al Museo Casa sobre el Arroyo y desarrollar acciones destinadas a fortalecer su presencia en la vida cultural y comunitaria de Mar del Plata.",
            ],
            en: [
              "The Friends of the House over the Stream Association (AACASA) is organized as a non-profit civil association whose activity is sustained by the volunteer commitment of its members. Its Board of Directors brings together people with different professional and cultural backgrounds who share the goal of supporting the preservation, research, enhancement and promotion of the House over the Stream and its natural surroundings.",
              "The Board of Directors is the Association's governing body. From there, initiatives are coordinated, member participation is encouraged and ties are built with public agencies, educational institutions, cultural organizations, professionals and civil society groups. This collective work makes it possible to support the House over the Stream Museum and carry out actions that strengthen its presence in the cultural and community life of Mar del Plata.",
            ],
          },
          imagen: foto("Recorrido por el exterior de la Casa", "Tour of the exterior of the House", "comision-servicio.jpg"),
        },
        {
          texto: {
            es: [
              "La organización de AACASA se fundamenta en el trabajo colaborativo, la participación ciudadana y el compromiso con la conservación patrimonial. Sus integrantes aportan conocimientos, experiencias y tiempo para contribuir al desarrollo de proyectos culturales, educativos y de difusión, así como a la construcción de alianzas que favorezcan la continuidad y proyección de la Asociación.",
            ],
            en: [
              "AACASA's organization is founded on collaborative work, citizen participation and a commitment to heritage conservation. Its members contribute knowledge, experience and time to develop cultural, educational and outreach projects, and to build partnerships that support the Association's continuity and growth.",
            ],
          },
        },
      ],
    },
    {
      separar: true,
      titulo: { es: "Autoridades y miembros", en: "Officers and members" },
      nota: {
        es: "Composición institucional consignada en el brochure AACASA 2025.",
        en: "Composition as listed in the AACASA 2025 brochure.",
      },
      bloques: [
        {
          listas: [
            {
              titulo: { es: "Autoridades", en: "Officers" },
              items: [
                { rol: { es: "Presidenta", en: "President" }, nombre: "Ana María Biasone" },
                { rol: { es: "Vicepresidenta", en: "Vice President" }, nombre: "Graciela Di Iorio" },
                { rol: { es: "Secretaria", en: "Secretary" }, nombre: "Cecilia Pallante" },
                { rol: { es: "Tesorero", en: "Treasurer" }, nombre: "Norberto Crotti" },
              ],
            },
            {
              titulo: { es: "Integrantes de la Comisión Directiva", en: "Board members" },
              items: [
                { nombre: "Rafael Felipe Oteriño" },
                { nombre: "Oscar Cañadas" },
                { nombre: "Florencia Panasci" },
                { nombre: "Jorge López Domaica" },
                { nombre: "Patricia Aleman" },
                { nombre: "Greta Clinckspoor" },
                { nombre: "Bárbara Taverna" },
              ],
            },
            {
              titulo: { es: "Socios honorarios", en: "Honorary members" },
              items: [
                { nombre: "María Haydeé Pérez Maraviglia" },
                { nombre: "Carlos Alberto Mantecón Maciel" },
              ],
            },
          ],
          imagen: foto("Galería vidriada del interior de la Casa", "Glazed gallery inside the House", "comision-galeria.jpg"),
        },
      ],
    },
    {
      separar: true,
      titulo: { es: "Un compromiso compartido", en: "A shared commitment" },
      bloques: [
        {
          texto: {
            es: [
              "Más allá de las responsabilidades institucionales, la Comisión Directiva representa el espíritu colectivo que dio origen a AACASA: la voluntad de ciudadanos que reconocen en la Casa sobre el Arroyo un patrimonio irreemplazable y asumen el compromiso de contribuir a su protección.",
              "Su labor busca fortalecer una Asociación abierta a la participación, al intercambio de conocimientos y a la construcción de proyectos compartidos, convencida de que la preservación del patrimonio requiere continuidad, cooperación y compromiso entre generaciones.",
            ],
            en: [
              "Beyond its institutional responsibilities, the Board of Directors embodies the collective spirit that gave rise to AACASA: the will of citizens who see the House over the Stream as an irreplaceable heritage site and commit to helping protect it.",
              "Its work seeks to strengthen an Association open to participation, to the exchange of knowledge and to shared projects, in the conviction that preserving heritage requires continuity, cooperation and commitment across generations.",
            ],
          },
          destacado: {
            es: "AACASA trabaja para que la Casa sobre el Arroyo siga siendo un patrimonio vivo, reconocido, accesible y valorado por toda la comunidad.",
            en: "AACASA works so that the House over the Stream remains a living heritage site, recognized, accessible and valued by the whole community.",
          },
        },
      ],
    },
  ],
};

/* =====================================================================
   ¿QUÉ ES UN MUSEO DE SITIO?
   ===================================================================== */
const museoSitio = {
  hero: {
    ...foto("La Casa sobre el Arroyo y su bóveda sobre el arroyo", "The House over the Stream and its arch over the stream", "museo-hero-casa.jpg"),
    posicion: "center 45%", // casa completa: techo y arco
  },
  migas: [LA_CASA],
  titulo: { es: "¿Qué es un Museo de Sitio?", en: "What Is a Site Museum?" },
  subtitulo: {
    es: "Un patrimonio que se comprende desde su propio lugar",
    en: "Heritage understood from its own place",
  },
  secciones: [
    {
      bloques: [
        {
          texto: {
            es: [
              "Un Museo de Sitio es un espacio dedicado a la preservación, investigación, interpretación y difusión de un patrimonio cultural en el mismo lugar donde se originó o desarrolló su historia. A diferencia de los museos tradicionales, que suelen reunir colecciones y objetos procedentes de distintos lugares, un Museo de Sitio tiene como principal valor el vínculo entre el patrimonio y su entorno original. El edificio, el paisaje, los espacios, los objetos y las huellas del tiempo forman parte de una experiencia que permite comprender la historia desde el lugar donde ocurrió.",
              "Esta concepción del museo propone una relación directa entre el visitante y el patrimonio. No se trata solamente de observar una construcción o conocer acontecimientos históricos, sino de interpretar las relaciones que existen entre la arquitectura, las personas, la naturaleza y las transformaciones culturales de una sociedad. Cada elemento del conjunto contribuye a construir un relato que permite comprender su significado y reconocer los valores que justifican su conservación.",
            ],
            en: [
              "A site museum is a space devoted to the preservation, research, interpretation and promotion of cultural heritage in the very place where its history began or unfolded. Unlike traditional museums, which usually bring together collections and objects from different places, a site museum's main value lies in the bond between the heritage and its original setting. The building, the landscape, the spaces, the objects and the marks of time are all part of an experience that lets visitors understand history from the place where it happened.",
              "This idea of the museum proposes a direct relationship between visitors and heritage. It is not only about looking at a building or learning about historical events, but about interpreting the relationships between architecture, people, nature and the cultural transformations of a society. Each element of the ensemble helps build a narrative that reveals its meaning and the values that justify its conservation.",
            ],
          },
          imagen: foto("Galería vidriada del interior de la Casa", "Glazed gallery inside the House", "museo-galeria.jpg"),
        },
        {
          texto: {
            es: [
              "Los Museos de Sitio cumplen, además, una función fundamental en la transmisión de la memoria colectiva. A través de la investigación, la documentación, las actividades educativas y las experiencias de interpretación, permiten que el conocimiento especializado se transforme en una experiencia accesible para toda la comunidad. Su misión no consiste únicamente en conservar aquello que ha llegado hasta el presente, sino también en generar conciencia sobre la importancia de protegerlo para las generaciones futuras.",
            ],
            en: [
              "Site museums also play a key role in passing on collective memory. Through research, documentation, educational activities and interpretive experiences, they turn specialized knowledge into an experience accessible to the whole community. Their mission is not only to conserve what has survived to the present, but also to raise awareness of the importance of protecting it for future generations.",
            ],
          },
        },
      ],
    },
    {
      separar: true,
      titulo: {
        es: "La Casa sobre el Arroyo como Museo de Sitio",
        en: "The House over the Stream as a Site Museum",
      },
      bloques: [
        {
          lado: "izquierda",
          texto: {
            es: [
              "La Casa sobre el Arroyo, también conocida como Casa del Puente, constituye un ejemplo singular de esta concepción museológica. Ubicada en Mar del Plata, fue proyectada por los arquitectos Amancio Williams y Delfina Gálvez Bunge y construida entre 1943 y 1945 como vivienda-estudio para el compositor Alberto Williams y su esposa, Irma Paats. Considerada una de las obras más relevantes de la arquitectura moderna argentina, representa una propuesta innovadora que integra arquitectura, estructura, paisaje y naturaleza en una unidad excepcional.",
            ],
            en: [
              "The House over the Stream, also known as the Casa del Puente (Bridge House), is a unique example of this museum concept. Located in Mar del Plata, it was designed by architects Amancio Williams and Delfina Gálvez Bunge and built between 1943 and 1945 as a home and studio for the composer Alberto Williams and his wife, Irma Paats. Considered one of the most important works of modern Argentine architecture, it is an innovative proposal that brings architecture, structure, landscape and nature together in an exceptional whole.",
            ],
          },
          imagen: { ...foto("La Casa entre la vegetación del parque", "The House among the park's vegetation", "museo-casa-vegetacion.jpg"), posicion: "center 70%" },
        },
        {
          texto: {
            es: [
              "Su condición de Museo de Sitio permite comprender que el valor patrimonial no reside exclusivamente en la vivienda. La estructura de hormigón armado que atraviesa el arroyo Las Chacras, el parque arbolado, el pabellón de servicio, los recorridos, las visuales y la relación entre los espacios interiores y exteriores forman parte de un mismo proyecto arquitectónico y paisajístico. Cada uno de estos componentes contribuye a explicar la concepción original de sus autores y la manera en que imaginaron una nueva relación entre el ser humano, la arquitectura y el ambiente natural.",
            ],
            en: [
              "Its status as a site museum shows that its heritage value does not lie in the house alone. The reinforced concrete structure spanning the Las Chacras stream, the wooded park, the service pavilion, the paths, the views and the relationship between indoor and outdoor spaces are all part of a single architectural and landscape project. Each of these components helps explain its authors' original vision and the way they imagined a new relationship between people, architecture and the natural environment.",
            ],
          },
          imagen: { ...foto("Pabellón de servicio entre los árboles del parque", "Service pavilion among the park's trees", "museo-pabellon.jpg"), posicion: "center 80%" },
        },
        {
          texto: {
            es: [
              "La Casa fue concebida desde una profunda sensibilidad hacia el lugar. Su implantación buscó respetar la vegetación existente y establecer un diálogo con las características naturales del terreno. La célebre estructura curva que sostiene la vivienda permite atravesar el arroyo sin interrumpir la continuidad del paisaje, mientras que sus amplias superficies vidriadas incorporan visualmente el parque a los espacios interiores. Esta integración constituye uno de los principales valores de la obra y demuestra por qué su conservación requiere una mirada que abarque la totalidad del conjunto.",
            ],
            en: [
              "The House was conceived with deep sensitivity to its site. Its placement sought to respect the existing vegetation and to engage with the natural features of the terrain. The famous curved structure that supports the house spans the stream without interrupting the continuity of the landscape, while its large glazed surfaces visually bring the park into the interior. This integration is one of the work's greatest values and shows why its conservation requires a view that embraces the ensemble as a whole.",
            ],
          },
        },
      ],
    },
    {
      separar: true,
      titulo: {
        es: "Preservar el lugar, interpretar su historia",
        en: "Preserving the place, interpreting its history",
      },
      bloques: [
        {
          texto: {
            es: [
              "La transformación de la Casa sobre el Arroyo en un espacio museístico representa también el resultado de un prolongado proceso de reconocimiento, investigación y defensa patrimonial. Tras décadas de deterioro y distintas iniciativas destinadas a su protección, la adquisición por parte de la Municipalidad de General Pueyrredon en 2012 y el posterior proceso de restauración permitieron avanzar hacia su recuperación. El 2 de enero de 2024, el Museo Casa sobre el Arroyo volvió a abrir sus puertas al público, dando comienzo a una nueva etapa de encuentro entre este patrimonio y la comunidad.",
              "Como Museo de Sitio, la Casa ofrece la posibilidad de acercarse a diferentes dimensiones de su historia: la trayectoria de la familia Williams, el pensamiento arquitectónico de Amancio Williams y Delfina Gálvez Bunge, las innovaciones técnicas de su construcción, su relación con la música y el paisaje, y los procesos sociales e institucionales que hicieron posible su preservación. También invita a reflexionar sobre los desafíos que plantea la conservación de la arquitectura moderna y sobre la responsabilidad colectiva de proteger los bienes culturales.",
              "La investigación histórica y arquitectónica, la conservación de documentos y testimonios, las visitas interpretativas, las propuestas educativas y las herramientas digitales de acceso al conocimiento permiten ampliar las formas de experimentar este patrimonio. En este sentido, el museo no debe entenderse como un espacio detenido en el pasado, sino como una institución cultural activa, capaz de producir nuevos conocimientos, promover el diálogo entre disciplinas y construir vínculos con públicos diversos.",
            ],
            en: [
              "Turning the House over the Stream into a museum is also the result of a long process of recognition, research and heritage advocacy. After decades of deterioration and various efforts to protect it, its acquisition by the Municipality of General Pueyrredon in 2012 and the restoration that followed made its recovery possible. On January 2, 2024, the House over the Stream Museum reopened to the public, beginning a new stage of encounter between this heritage and the community.",
              "As a site museum, the House offers a way into the many dimensions of its history: the story of the Williams family, the architectural thinking of Amancio Williams and Delfina Gálvez Bunge, the technical innovations of its construction, its relationship with music and landscape, and the social and institutional processes that made its preservation possible. It also invites reflection on the challenges of conserving modern architecture and on our shared responsibility to protect cultural assets.",
              "Historical and architectural research, the conservation of documents and testimonies, interpretive tours, educational programs and digital tools for accessing knowledge all broaden the ways this heritage can be experienced. In this sense, the museum should not be seen as a place frozen in the past, but as an active cultural institution able to produce new knowledge, encourage dialogue between disciplines and build ties with diverse audiences.",
            ],
          },
        },
      ],
    },
  ],
};

/* =====================================================================
   INVESTIGACIONES E INTERVENCIONES
   ===================================================================== */
// "Herman Clinckspoor" -> "herman-clinckspoor"
const slug = (t) =>
  t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-");

const investigador = (nombre, lado, es, en, extra) => ({
  separar: true,
  titulo: { es: nombre, en: nombre },
  bloques: [
    {
      lado,
      texto: { es, en },
      imagen:
        lado === null
          ? undefined
          : { ...foto(nombre, nombre, slug(nombre) + ".jpg"), entera: true },
    },
    ...(extra ? [{ texto: extra }] : []),
  ],
});

const investigaciones = {
  hero: {
    ...foto(
      "Plano de implantación de la Casa con trazados geométricos",
      "Site plan of the House with geometric tracings",
      "investigaciones-banner.jpg" // versión apaisada del plano, ocupa todo el ancho
    ),
  },
  migas: [LA_CASA],
  titulo: { es: "Investigaciones e intervenciones", en: "Research and interventions" },
  secciones: [
    {
      bloques: [
        {
          texto: {
            es: [
        "La Casa sobre el Arroyo ha sido objeto de numerosos estudios sobre su arquitectura, su singular estructura de hormigón armado, su relación con el paisaje, su historia y los desafíos de su conservación. La documentación de archivo, la investigación académica y el trabajo de distintos especialistas ayudan a conocer mejor este conjunto patrimonial y a compartir su valor con las nuevas generaciones."
      ],
            en: [
        "The House over the Stream has been the subject of numerous studies on its architecture, its unique reinforced concrete structure, its relationship with the landscape, its history and the challenges of its conservation. Archival documentation, academic research and the work of different specialists help us better understand this heritage ensemble and share its value with new generations."
      ],
          },
        },
      ],
    },

    investigador(
      "Herman Clinckspoor",
      "derecha",
      [
        "La preservación de la Casa sobre el Arroyo es el resultado de decretos, adquisiciones y restauraciones, pero también del trabajo de personas que estudiaron, documentaron y defendieron el conjunto mucho antes de que su recuperación fuera una política pública. Entre ellas, la Asociación quiere destacar a Herman Clinckspoor, quien trabajó junto con Graciela Di Iorio y otros especialistas vinculados con la conservación patrimonial.",
        "Según la documentación reunida por quienes trabajaron con él, Clinckspoor dedicó décadas a estudiar la Casa: sus proporciones, geometrías, relaciones matemáticas, implantación, estructura, paisaje y lógica proyectual. Para comprender esas lógicas de diseño, investigó también los aspectos musicales de la obra de Alberto Williams, compositor y padre de Amancio Williams, como una posible clave para leer las intenciones y necesidades al servicio musical presentes en la Casa. Ese conocimiento ayudó a interpretar aspectos de la obra que no resultan evidentes a simple vista y sirvió de base para pensar su conservación. Además de defender el edificio, aportó herramientas para comprenderlo."
      ],
      [
        "The preservation of the House over the Stream is the result of decrees, acquisitions and restorations, but also of the work of people who studied, documented and defended the ensemble long before its recovery became public policy. Among them, the Association wishes to highlight Herman Clinckspoor, who worked together with Graciela Di Iorio and other specialists in heritage conservation.",
        "According to the documentation gathered by those who worked with him, Clinckspoor spent decades studying the House: its proportions, geometries, mathematical relationships, siting, structure, landscape and design logic. To understand that design logic, he also researched the musical aspects of the work of Alberto Williams, composer and father of Amancio Williams, as a possible key to reading the intentions and musical needs present in the House. That knowledge helped interpret aspects of the work that are not evident at first sight and served as a basis for thinking about its conservation. Beyond defending the building, he provided tools to understand it."
      ],
      { es: [
        "También se ocupó de la integridad territorial y ambiental del conjunto. La Casa forma una unidad con el parque, el cauce del arroyo, el pabellón de servicio y las visuales y recorridos que dan forma a su experiencia. Durante años trabajó para sostener esa unidad frente al deterioro y al riesgo de fragmentación del terreno, una tarea que tuvo también una dimensión cívica: cuidar que la obra se conservara como conjunto."
      ], en: [
        "He also worked for the territorial and environmental integrity of the ensemble. The House forms a whole with the park, the streambed, the service pavilion and the views and paths that shape the experience of it. For years he worked to keep that unity intact against deterioration and the risk of the land being subdivided, a task that also had a civic dimension: making sure the work was preserved as a whole."
      ] }
    ),
    investigador(
      "Graciela Di Iorio",
      "izquierda",
      [
        "La recuperación de la Casa sobre el Arroyo fue un proceso largo, que incluyó investigación, trabajo institucional y mucho esfuerzo sostenido, y que comenzó antes de la restauración. Graciela Di Iorio participó en ese camino desde la década de 1980, junto con Herman Clinckspoor y otros especialistas e instituciones, dedicando buena parte de su labor profesional al estudio, la documentación y la defensa del conjunto.",
        "Su trabajo reunió conocimientos, recuperó antecedentes históricos y fue construyendo una memoria documental sobre la obra de Amancio Williams y Delfina Gálvez y sobre la importancia de preservar su integridad arquitectónica, paisajística y cultural."
      ],
      [
        "The recovery of the House over the Stream was a long process, involving research, institutional work and much sustained effort, and it began before the restoration. Graciela Di Iorio took part in that path from the 1980s, together with Herman Clinckspoor and other specialists and institutions, devoting much of her professional work to studying, documenting and defending the ensemble.",
        "Her work brought knowledge together, recovered historical records and gradually built a documentary memory of the work of Amancio Williams and Delfina Gálvez and of the importance of preserving its architectural, landscape and cultural integrity."
      ],
      { es: [
        "Más adelante continuó esa labor desde la gestión pública. Fue designada directora de la Casa sobre el Arroyo durante la intendencia de Gustavo Pulti y, en ese rol, impulsó la recopilación, organización y digitalización de archivos, planos, investigaciones y documentación histórica. Gracias a su experiencia en el ámbito cultural y a la relación con investigadores, profesionales y organismos especializados, ese conocimiento acumulado pudo convertirse en una base documental y técnica para orientar futuras intervenciones. Asimismo llevó a cabo diversas acciones de recuperación ambiental en el parque y curso de agua.",
        "La restauración del conjunto fue el resultado de distintas etapas y gestiones. El trabajo de Di Iorio contribuyó a generar las condiciones de conocimiento y documentación para avanzar hacia una intervención integral, y tuvo continuidad en la etapa de gestión institucional que continuara Magalí Marazzo."
      ], en: [
        "She later continued that work in public office. She was appointed director of the House over the Stream during Mayor Gustavo Pulti's administration and, in that role, led the collection, organization and digitization of archives, plans, research and historical documentation. Thanks to her experience in the cultural field and her ties with researchers, professionals and specialized bodies, that accumulated knowledge could become a documentary and technical basis to guide future interventions. She also carried out several environmental recovery actions in the park and the watercourse.",
        "The restoration of the ensemble was the result of different stages and administrations. Di Iorio's work helped create the knowledge and documentation needed to move toward a comprehensive intervention, and it was continued in the stage of institutional management carried on by Magalí Marazzo."
      ] }
    ),
    investigador(
      "Magalí Marazzo",
      "derecha",
      [
        "La recuperación integral de la Casa sobre el Arroyo tuvo también una etapa de gestión institucional y coordinación del proceso de restauración. En ella participó Magalí Marazzo, como directora del Museo Casa sobre el Arroyo y responsable de su gestión en la Secretaría de Obras y Planeamiento Urbano de la Municipalidad de General Pueyrredon.",
        "Su tarea estuvo vinculada al seguimiento de la recuperación, a la articulación con los organismos públicos involucrados para el restauro y a la etapa final de las obras. En ese período se amplió el alcance de los trabajos previstos inicialmente, sumando intervenciones de seguridad perimetral, iluminación y recuperación del entorno, incluyendo el cauce del arroyo y el parque. Así, la intervención abarcó no sólo el edificio principal sino también su entorno inmediato."
      ],
      [
        "The comprehensive recovery of the House over the Stream also had a stage of institutional management and coordination of the restoration process. Magalí Marazzo took part in it as director of the House over the Stream Museum and head of its management at the Department of Public Works and Urban Planning of the Municipality of General Pueyrredon.",
        "Her work involved following up on the recovery, coordinating with the public bodies involved in the restoration and overseeing the final stage of the works. During that period the scope of the originally planned works was expanded to include perimeter security, lighting and the recovery of the surroundings, including the streambed and the park. The intervention thus covered not only the main building but also its immediate surroundings."
      ],
      { es: [
        "Esta etapa culminó con la restauración de la vivienda y del pabellón de servicio y con la reapertura del Museo el 20 de abril de 2023, con presencia de autoridades nacionales, provinciales y municipales.",
        "La restauración fue posible gracias a distintas etapas, responsabilidades y aportes: el conocimiento acumulado durante décadas y la capacidad de gestión para llevar adelante las obras necesarias."
      ], en: [
        "This stage culminated in the restoration of the house and the service pavilion and the reopening of the Museum on April 20, 2023, attended by national, provincial and municipal authorities.",
        "The restoration was made possible by different stages, responsibilities and contributions: knowledge accumulated over decades and the management capacity to carry out the necessary works."
      ] }
    ),
    investigador(
      "Marcelo Gardinetti",
      "izquierda",
      [
        "El arquitecto Marcelo Gardinetti publicó en 2026 el ensayo Casa sobre el Arroyo: tectónica del paisaje, experiencia y temporalidad. Su análisis vincula la estructura de hormigón, la experiencia espacial y la transformación del entorno natural. En particular, examina cómo el entubamiento del arroyo Las Chacras modificó la percepción del lugar y convirtió parte de su experiencia original en memoria. Esta lectura contemporánea invita a pensar la Casa como una relación entre técnica, paisaje y tiempo, además de como objeto arquitectónico."
      ],
      [
        "In 2026, architect Marcelo Gardinetti published the essay Casa sobre el Arroyo: tectónica del paisaje, experiencia y temporalidad (House over the Stream: landscape tectonics, experience and temporality). His analysis links the concrete structure, the spatial experience and the transformation of the natural surroundings. In particular, he examines how piping the Las Chacras stream changed the perception of the place and turned part of its original experience into memory. This contemporary reading invites us to think of the House as a relationship between technique, landscape and time, as well as an architectural object."
      ]
    ),
    investigador(
      "Daniel Merro Johnston",
      "derecha",
      [
        "El arquitecto Daniel Merro Johnston es autor de La Casa sobre el Arroyo: Amancio Williams en Argentina (2014), una investigación histórica y arquitectónica. A partir de documentos originales, correspondencia y testimonios, reconstruyó el contexto cultural y técnico del proyecto y de su construcción.",
        "Junto con Juan Ignacio Rey Rey, estudió también el comportamiento estructural de la vivienda y los problemas que llevaron a rehacer parte de la bóveda durante la obra. Su trabajo ofrece una mirada documentada sobre el proceso creativo y constructivo de uno de los ejemplos más reconocidos de la arquitectura moderna argentina."
      ],
      [
        "Architect Daniel Merro Johnston is the author of La Casa sobre el Arroyo: Amancio Williams en Argentina (2014), a historical and architectural study. Drawing on original documents, correspondence and testimonies, he reconstructed the cultural and technical context of the project and its construction.",
        "Together with Juan Ignacio Rey Rey, he also studied the structural behavior of the house and the problems that led to part of the vault being rebuilt during construction. His work offers a documented view of the creative and construction process of one of the best-known examples of Argentine modern architecture."
      ]
    ),
    investigador(
      "Pablo Mastropasqua",
      "izquierda",
      [
        "El arquitecto Pablo Mastropasqua abordó la situación patrimonial de la Casa y las perspectivas de su recuperación en el trabajo Casa sobre el Arroyo. Situación y perspectivas de su puesta en valor, que se inscribe en el debate sobre la conservación de la arquitectura moderna y el rol de las instituciones en su protección.",
        "A través de intervenciones públicas y aportes profesionales, planteó la conveniencia de una restauración integral, con criterios técnicos y una mirada a largo plazo para el conjunto."
      ],
      [
        "Architect Pablo Mastropasqua examined the heritage status of the House and the prospects for its recovery in Casa sobre el Arroyo. Situación y perspectivas de su puesta en valor (House over the Stream: current situation and prospects for its restoration), part of the debate on conserving modern architecture and the role of institutions in protecting it.",
        "Through public statements and professional contributions, he argued for a comprehensive restoration, with technical criteria and a long-term view of the ensemble."
      ]
    ),
    investigador(
      "Mario Boris Pangos",
      "derecha",
      [
        "El arquitecto paisajista Mario Boris Pangos investigó el conjunto desde la perspectiva del paisaje cultural. En Sitio, Casa sobre el Arroyo. Apuntes para la preservación del conjunto, propone considerar el parque, la topografía y la relación histórica entre arquitectura y naturaleza como dimensiones inseparables de su valor patrimonial.",
        "Su enfoque amplía la mirada más allá del edificio y plantea la necesidad de estudiar, proteger y gestionar el sitio en su totalidad, entendiendo el entorno como parte de la experiencia concebida por Amancio Williams y Delfina Gálvez."
      ],
      [
        "Landscape architect Mario Boris Pangos studied the ensemble from the perspective of cultural landscape. In Sitio, Casa sobre el Arroyo. Apuntes para la preservación del conjunto (Site, House over the Stream: notes for the preservation of the ensemble), he proposes treating the park, the topography and the historical relationship between architecture and nature as inseparable dimensions of its heritage value.",
        "His approach looks beyond the building and calls for studying, protecting and managing the site as a whole, understanding the surroundings as part of the experience conceived by Amancio Williams and Delfina Gálvez."
      ]
    ),
    investigador(
      "Juan Ignacio Rey Rey",
      null,
      [
        "Juan Ignacio Rey Rey es coautor, junto con Daniel Merro Johnston, de La estructura de la Casa sobre el Arroyo, investigación presentada en 2013. El estudio analiza el diseño resistente de la vivienda y revisa documentación del Archivo Williams para explicar las dificultades técnicas surgidas durante su ejecución, entre ellas las desviaciones geométricas que llevaron a demoler y reconstruir parte de la estructura."
      ],
      [
        "Juan Ignacio Rey Rey is co-author, with Daniel Merro Johnston, of La estructura de la Casa sobre el Arroyo (The structure of the House over the Stream), a study presented in 2013. It analyzes the structural design of the house and reviews documents from the Williams Archive to explain the technical difficulties that arose during construction, including the geometric deviations that led to part of the structure being demolished and rebuilt."
      ]
    ),
  ],
};

/* =====================================================================
   LOS HIJOS DE AMANCIO WILLIAMS Y DELFINA GÁLVEZ BUNGE
   (Personajes clave, última tarjeta)
   ===================================================================== */
const familiaWilliams = {
  // La foto de la familia es vertical: en la franja de arriba se cortaban las caras.
  // Arriba va la Casa y la foto de la familia se ve entera al lado del texto.
  hero: {
    ...foto("La Casa sobre el Arroyo", "The House over the Stream", "museo-hero-casa.jpg"),
    posicion: "center 45%",
  },
  migas: [LA_CASA],
  titulo: {
    es: "Los hijos de Amancio Williams y Delfina Gálvez Bunge",
    en: "The children of Amancio Williams and Delfina Gálvez Bunge",
  },
  subtitulo: { es: "La familia Williams", en: "The Williams family" },
  secciones: [
    {
      bloques: [
        {
          lado: "izquierda",
          imagen: {
            ...foto(
              "Amancio Williams, Delfina Gálvez Bunge y sus hijos",
              "Amancio Williams, Delfina Gálvez Bunge and their children",
              "hijos-williams.jpg"
            ),
            proporcion: 0.75, // su formato real: se ve completa, sin recortar ninguna cara
          },
          texto: {
            es: [
        "Amancio Williams y Delfina Gálvez Bunge tuvieron ocho hijos: Verónica, Florencia, Inés, Cristóbal, Gloria, Teresa, Pablo y Claudio. Criados en un entorno familiar atravesado por la arquitectura, la música y las letras, varios de ellos participaron activamente en la continuidad y difusión del legado de sus padres.",
        "Su compromiso fue especialmente significativo en la preservación de la Casa sobre el Arroyo. A través del resguardo y la puesta en valor del archivo profesional, la recuperación de documentación histórica y el acompañamiento de las iniciativas de restauración, contribuyeron a conservar la memoria y la integridad de esta obra emblemática.",
        "Entre sus aportes se destaca el trabajo de Claudio Williams en la organización y difusión del Archivo Amancio Williams, así como la colaboración de la familia mediante planos y documentos fundamentales para orientar la recuperación de la casa y su parque.",
        "Su participación permitió fortalecer la transmisión de un patrimonio arquitectónico y cultural que hoy vuelve a abrirse a la comunidad y al mundo."
      ],
            en: [
        "Amancio Williams and Delfina Gálvez Bunge had eight children: Verónica, Florencia, Inés, Cristóbal, Gloria, Teresa, Pablo and Claudio. Raised in a family shaped by architecture, music and literature, several of them took an active part in continuing and spreading their parents' legacy.",
        "Their commitment was especially significant in the preservation of the House over the Stream. By safeguarding and promoting the professional archive, recovering historical documentation and supporting the restoration initiatives, they helped preserve the memory and integrity of this emblematic work.",
        "Their contributions include Claudio Williams's work organizing and promoting the Amancio Williams Archive, as well as the family's collaboration through plans and documents that were essential to guide the recovery of the house and its park.",
        "Their involvement helped pass on an architectural and cultural heritage that is once again open to the community and the world."
      ],
          },
        },
      ],
    },
  ],
};

/* =====================================================================
   LA ASOCIACIÓN (página única: Quiénes somos + Comisión Directiva + Socios)
   Cada sección tiene un "id" para poder linkear directo: /asociacion#socios
   ===================================================================== */
const MAIL_ASOCIACION = "aacasa.mar.del.plata@gmail.com";

const socios = {
  separar: true,
  id: "socios",
  titulo: { es: "Socios", en: "Members" },
  bloques: [
    {
      texto: {
        // TODO: completar con las modalidades reales para asociarse cuando las envíe la Asociación.
        es: [
          "Sumarse a AACASA es una forma concreta de acompañar la preservación, el estudio y la difusión de la Casa sobre el Arroyo. La Asociación ofrece distintas modalidades para asociarse, pensadas para que cada persona pueda participar según sus posibilidades.",
          `Si te interesa ser socio o socia, escribinos a ${MAIL_ASOCIACION} y te contamos cómo hacerlo.`,
        ],
        en: [
          "Joining AACASA is a concrete way to support the preservation, study and promotion of the House over the Stream. The Association offers different membership options so that everyone can take part according to their possibilities.",
          `If you would like to become a member, write to us at ${MAIL_ASOCIACION} and we will tell you how.`,
        ],
      },
    },
  ],
};

const [quienesPrimera, ...quienesResto] = quienesSomos.secciones;
const [comisionPrimera, ...comisionResto] = comisionDirectiva.secciones;

const asociacion = {
  hero: quienesSomos.hero,
  migas: [],
  titulo: { es: "La Asociación", en: "The Association" },
  subtitulo: quienesSomos.subtitulo,
  secciones: [
    { ...quienesPrimera, id: "quienes-somos", titulo: { es: "Quiénes somos", en: "About us" } },
    ...quienesResto,
    {
      ...comisionPrimera,
      separar: true,
      id: "comision",
      titulo: { es: "Comisión Directiva", en: "Board of Directors" },
    },
    ...comisionResto,
    socios,
  ],
};

const paginas = {
  asociacion,
  familiaWilliams,
  quienesSomos,
  comisionDirectiva,
  museoSitio,
  investigaciones,
};

export default paginas;
