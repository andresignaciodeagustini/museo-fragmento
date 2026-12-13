// Contenido de la galería de fotos. El orden de la lista es el orden del carrusel y de la grilla.
//
// Las fotos se agrupan por "grupo" (ver "grupos" más abajo). El carrusel recorre todas en orden.
//
// Cada foto: { src, grupo, titulo, miniatura, ajuste, posicion }
//   titulo    = { es, en } texto grande que aparece sobre la imagen principal
//   miniatura = { es, en } texto corto debajo de la miniatura (opcional; si no está, se usa el título)
//   ajuste    = "contain" muestra la foto entera sobre fondo negro (útil para planos o fotos verticales)
//               si no se pone, la foto llena el recuadro (recorte "cover")
//   posicion  = encuadre del recorte en modo cover ("center 40%")
export const galeriaFotos = {
  titulo: {
    es: "Galería de fotos",
    en: "Photo gallery",
  },
  subtitulo: {
    es: "Explorá la casa, sus espacios y el paisaje que la rodea. Seleccioná una imagen para verla en grande.",
    en: "Explore the house, its spaces and the landscape around it. Select an image to view it larger.",
  },

  // Grupos de la grilla, en orden. Para sumar las fotos de Grete Stern, agregar un grupo
  // { id: "grete-stern", titulo: { es: "Fotos de Grete Stern", en: "Photographs by Grete Stern" } }
  // y poner grupo: "grete-stern" en cada foto.
  grupos: [
    { id: "inicio", titulo: { es: "La Casa en imágenes", en: "The House in pictures" } },
    // vertical: true → miniaturas verticales (4:5), como la mayoría de estas fotos, para que no se recorten
    { id: "actuales", vertical: true, titulo: { es: "Fotos actuales", en: "Current photos" } },
    { id: "historicas", vertical: true, titulo: { es: "Fotos históricas", en: "Historical photos" } },
  ],

  fotos: [
    {
      src: "/assets/Galeria/2.png",
      grupo: "inicio",
      titulo: {
        es: "El puente y el parque",
        en: "The bridge and the park",
      },
    },
    {
      src: "/assets/Galeria/0.jpg",
      grupo: "inicio",
      ajuste: "contain",
      titulo: {
        es: "Planta y corte del proyecto",
        en: "Plan and section of the project",
      },
    },
    {
      src: "/assets/Galeria/5.jpg",
      grupo: "inicio",
      titulo: {
        es: "Escalera y espacio interior",
        en: "Staircase and interior space",
      },
    },
    {
      src: "/assets/Galeria/6.jpg",
      grupo: "inicio",
      titulo: {
        es: "Pabellón de servicio",
        en: "Service pavilion",
      },
    },
    {
      src: "/assets/Galeria/1.jpg",
      grupo: "inicio",
      titulo: {
        es: "La Casa sobre el Arroyo y su parque",
        en: "The House Over the Stream and its park",
      },
      miniatura: {
        es: "La casa y el parque",
        en: "The house and the park",
      },
    },
    {
      src: "/assets/Galeria/8.jpg",
      grupo: "inicio",
      titulo: {
        es: "Vista exterior del conjunto",
        en: "Exterior view of the complex",
      },
    },
    {
      src: "/assets/Galeria/4.jpg",
      grupo: "inicio",
      titulo: {
        es: "El arco y la vivienda",
        en: "The arch and the dwelling",
      },
    },
    {
      src: "/assets/Galeria/13.JPG",
      grupo: "inicio",
      titulo: {
        es: "La casa al atardecer",
        en: "The house at dusk",
      },
    },
    {
      src: "/assets/Galeria/7.jpg",
      grupo: "inicio",
      posicion: "center 40%",
      titulo: {
        es: "Arquitectura sobre el arroyo",
        en: "Architecture over the stream",
      },
    },
    {
      src: "/assets/Galeria/3.jpg",
      grupo: "inicio",
      titulo: {
        es: "Escalera vista desde el exterior",
        en: "Staircase seen from outside",
      },
    },
    {
      src: "/assets/Galeria/10.JPG",
      grupo: "inicio",
      titulo: {
        es: "Espacio principal",
        en: "Main space",
      },
    },
    {
      src: "/assets/Galeria/11.JPG",
      grupo: "inicio",
      titulo: {
        es: "La chimenea",
        en: "The fireplace",
      },
    },
    {
      src: "/assets/Galeria/12.JPG",
      grupo: "inicio",
      titulo: {
        es: "El baño",
        en: "The bathroom",
      },
    },
    {
      src: "/assets/Galeria/9.JPG",
      grupo: "inicio",
      titulo: {
        es: "Piano Blüthner",
        en: "Blüthner piano",
      },
    },
    {
      src: "/assets/Galeria/nuevas/la-casa-desdel-el-arroyo.jpg",
      grupo: "actuales",
      titulo: { es: "La casa desde el arroyo", en: "The house from the stream" },
    },
    {
      src: "/assets/Galeria/nuevas/imagen-de-primavera.jpg",
      grupo: "actuales",
      titulo: { es: "Imagen de primavera", en: "Spring view" },
    },
    {
      src: "/assets/Galeria/nuevas/acceso.jpg",
      grupo: "actuales",
      titulo: { es: "Acceso", en: "Entrance" },
    },
    {
      src: "/assets/Galeria/nuevas/comedor.jpg",
      grupo: "actuales",
      titulo: { es: "Comedor", en: "Dining room" },
    },
    {
      src: "/assets/Galeria/nuevas/rincon-de-fuego.jpg",
      grupo: "actuales",
      titulo: { es: "Rincón de fuego", en: "Fireplace corner" },
    },
    {
      src: "/assets/Galeria/nuevas/zona-estar.jpg",
      grupo: "actuales",
      titulo: { es: "Zona de estar", en: "Living area" },
    },
    {
      src: "/assets/Galeria/nuevas/detalle-puerta-corrediza-comedor.jpg",
      grupo: "actuales",
      titulo: { es: "Detalle de la puerta corrediza del comedor", en: "Detail of the dining room sliding door" },
    },
    {
      src: "/assets/Galeria/nuevas/carpinterias.jpg",
      grupo: "actuales",
      titulo: { es: "Carpinterías", en: "Woodwork" },
    },
    {
      src: "/assets/Galeria/nuevas/cubierta.jpg",
      grupo: "actuales",
      titulo: { es: "Cubierta", en: "Roof" },
    },
    {
      src: "/assets/Galeria/nuevas/lucarnas-cubierta.jpg",
      grupo: "actuales",
      titulo: { es: "Lucarnas de la cubierta", en: "Roof skylights" },
    },
    {
      src: "/assets/Galeria/nuevas/cubierta-tanques-de-agua.jpg",
      grupo: "actuales",
      titulo: { es: "Cubierta y tanques de agua", en: "Roof and water tanks" },
    },
    {
      src: "/assets/Galeria/nuevas/tanque-de-agua.jpg",
      grupo: "actuales",
      titulo: { es: "Tanque de agua", en: "Water tank" },
    },
    {
      src: "/assets/Galeria/nuevas/elementos-de-ventilacion.jpg",
      grupo: "actuales",
      titulo: { es: "Elementos de ventilación", en: "Ventilation elements" },
    },
    {
      src: "/assets/Galeria/nuevas/patio-interno-pabellon-de-servicio.jpg",
      grupo: "actuales",
      titulo: { es: "Patio interno del pabellón de servicio", en: "Inner courtyard of the service pavilion" },
    },
    {
      src: "/assets/Galeria/nuevas/pruebas-de-color-pileta-pabellon.jpg",
      grupo: "actuales",
      titulo: { es: "Pruebas de color, pileta del pabellón", en: "Color tests, pavilion basin" },
    },
    {
      src: "/assets/Galeria/nuevas/proceso-de-restauracion.jpg",
      grupo: "actuales",
      titulo: { es: "Proceso de restauración", en: "Restoration process" },
    },
    {
      src: "/assets/Galeria/nuevas/obras-de-restauracion-de-facahadas.jpg",
      grupo: "actuales",
      titulo: { es: "Obras de restauración de fachadas", en: "Restoration work on the fa\u00e7ades" },
    },
    {
      src: "/assets/Galeria/nuevas/deterioros-por-incendio.jpg",
      grupo: "actuales",
      titulo: { es: "Deterioros por incendio", en: "Fire damage" },
    },
    {
      src: "/assets/Galeria/nuevas/vandalismos-reiterados.jpg",
      grupo: "actuales",
      titulo: { es: "Vandalismos reiterados", en: "Repeated vandalism" },
    },
    {
      src: "/assets/Galeria/nuevas/ave-del-parque.jpg",
      grupo: "actuales",
      titulo: { es: "Ave del parque", en: "A bird in the park" },
    },
    {
      src: "/assets/Galeria/nuevas/ave.jpg",
      grupo: "actuales",
      titulo: { es: "Ave", en: "Bird" },
    },
    {
      src: "/assets/Galeria/nuevas/fauna-del-parque.jpg",
      grupo: "actuales",
      titulo: { es: "Fauna del parque", en: "Park wildlife" },
    },
    {
      src: "/assets/Galeria/nuevas/esquema-original.jpg",
      grupo: "historicas",
      ajuste: "contain",
      titulo: { es: "Esquema original", en: "Original sketch" },
    },
    {
      src: "/assets/Galeria/nuevas/planta-de-la-casa.jpg",
      grupo: "historicas",
      ajuste: "contain",
      titulo: { es: "Planta de la Casa", en: "Floor plan of the House" },
    },
    {
      src: "/assets/Galeria/nuevas/proceso-creativo.jpg",
      grupo: "historicas",
      titulo: { es: "Proceso creativo", en: "Creative process" },
    },
    {
      src: "/assets/Galeria/nuevas/carta-a-alberto.jpg",
      grupo: "historicas",
      ajuste: "contain",
      titulo: { es: "Carta a Alberto", en: "Letter to Alberto" },
    },
    {
      src: "/assets/Galeria/nuevas/cartel-de-obra.jpg",
      grupo: "historicas",
      titulo: { es: "Cartel de obra", en: "Construction sign" },
    },
    {
      src: "/assets/Galeria/nuevas/preparacion-bases.jpg",
      grupo: "historicas",
      titulo: { es: "Preparación de bases", en: "Preparing the foundations" },
    },
    {
      src: "/assets/Galeria/nuevas/encofrados.jpg",
      grupo: "historicas",
      titulo: { es: "Encofrados", en: "Formwork" },
    },
    {
      src: "/assets/Galeria/nuevas/encofrado-del-arco.jpg",
      grupo: "historicas",
      titulo: { es: "Encofrado del arco", en: "Arch formwork" },
    },
    {
      src: "/assets/Galeria/nuevas/control-de-obra.jpg",
      grupo: "historicas",
      titulo: { es: "Control de obra", en: "Site supervision" },
    },
    {
      src: "/assets/Galeria/nuevas/escalera-de-acceso.jpg",
      grupo: "historicas",
      titulo: { es: "Escalera de acceso", en: "Entrance staircase" },
    },
    {
      src: "/assets/Galeria/nuevas/vista-desde-la-escalera.jpg",
      grupo: "historicas",
      titulo: { es: "Vista desde la escalera", en: "View from the staircase" },
    },
    {
      src: "/assets/Galeria/nuevas/circulacion-interna.jpg",
      grupo: "historicas",
      titulo: { es: "Circulación interna", en: "Interior circulation" },
    },
    {
      src: "/assets/Galeria/nuevas/zona-estar-con-equipamiento-original.jpg",
      grupo: "historicas",
      titulo: { es: "Zona de estar con equipamiento original", en: "Living area with original furniture" },
    },
    {
      src: "/assets/Galeria/nuevas/cocina-original.jpg",
      grupo: "historicas",
      titulo: { es: "Cocina original", en: "Original kitchen" },
    },
    {
      src: "/assets/Galeria/nuevas/equipamiento-de-dormitorio.jpg",
      grupo: "historicas",
      titulo: { es: "Equipamiento de dormitorio", en: "Bedroom furnishings" },
    },
    {
      src: "/assets/Galeria/nuevas/detalle-ventilacion-interna.jpg",
      grupo: "historicas",
      ajuste: "contain",
      titulo: { es: "Detalle de ventilación interna", en: "Interior ventilation detail" },
    },
    {
      src: "/assets/Galeria/nuevas/pabellon-de-servicio.jpg",
      grupo: "historicas",
      titulo: { es: "Pabellón de servicio", en: "Service pavilion" },
    },
    {
      src: "/assets/Galeria/nuevas/publicidad-de-emisora-lu9.jpg",
      grupo: "historicas",
      ajuste: "contain",
      titulo: { es: "Publicidad de la emisora LU9", en: "LU9 radio station advertisement" },
    },
    {
      src: "/assets/Galeria/nuevas/alberto-williams-e-irma-paats-de-williams.jpg",
      grupo: "historicas",
      titulo: { es: "Alberto Williams e Irma Paats de Williams", en: "Alberto Williams and Irma Paats de Williams" },
    },
    {
      src: "/assets/Galeria/nuevas/alberto-irma-y-amancio-en-la-rambla-de-mar-del-plata.jpg",
      grupo: "historicas",
      titulo: { es: "Alberto, Irma y Amancio en la Rambla de Mar del Plata", en: "Alberto, Irma and Amancio on the Mar del Plata Rambla" },
    },
    {
      src: "/assets/Galeria/nuevas/composiciones-de-alberto-williams.jpg",
      grupo: "historicas",
      ajuste: "contain",
      titulo: { es: "Composiciones de Alberto Williams", en: "Compositions by Alberto Williams" },
    },
    {
      src: "/assets/Galeria/nuevas/amancio-y-su-madre-irma-paats.jpg",
      grupo: "historicas",
      titulo: { es: "Amancio y su madre, Irma Paats", en: "Amancio and his mother, Irma Paats" },
    },
    {
      src: "/assets/Galeria/nuevas/amancio-williams.jpg",
      grupo: "historicas",
      titulo: { es: "Amancio Williams", en: "Amancio Williams" },
    },
    {
      src: "/assets/Galeria/nuevas/amancio.jpg",
      grupo: "historicas",
      titulo: { es: "Amancio", en: "Amancio" },
    },
    {
      src: "/assets/Galeria/nuevas/foto-de-estudio.jpg",
      grupo: "historicas",
      titulo: { es: "Foto de estudio", en: "Studio photo" },
    },
    {
      src: "/assets/Galeria/nuevas/amancio-delfina-e-hijos.jpg",
      grupo: "historicas",
      titulo: { es: "Amancio, Delfina e hijos", en: "Amancio, Delfina and their children" },
    },
  ],
};

export default galeriaFotos;