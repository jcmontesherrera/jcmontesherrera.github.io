(function () {
  const root = document.documentElement;
  const button = document.querySelector("[data-lang-toggle]");
  const originals = new WeakMap();
  const es = {
    "Skip to content": "Saltar al contenido",
    "Home": "Inicio",
    "Writings": "Escritos",
    "Photographs": "Fotografías",
    "Shop": "Tienda",
    "Science": "Ciencia",
    "Palettes": "Paletas",
    "Source": "Fuente",
    "Email": "Correo",
    "I map living surfaces with cameras, spectra, and field notes.": "Cartografío superficies vivas con cámaras, espectros y notas de campo.",
    "Marine biologist and remote sensing scientist. Hobart.": "Biólogo marino y científico de teledetección. Hobart.",
    "Work": "Trabajo",
    "I plan UAV campaigns with RGB, multispectral, and LiDAR sensors across Australian field sites. Underwater, I work with photogrammetry and hyperspectral imaging of seafloor communities, including Antarctic reefs and coralline algae.": "Planeo campañas UAV con sensores RGB, multiespectrales y LiDAR en sitios de campo en Australia. Bajo el agua trabajo con fotogrametría e imagen hiperespectral de comunidades del fondo marino, incluidos arrecifes antárticos y algas coralinas.",
    "The public pieces sit in four places: writings, photographs, prints, and science records.": "Las piezas públicas están en cuatro lugares: escritos, fotografías, impresiones y registros científicos.",
    "Field methods, metadata, and ecology. The essays live on Medium.": "Métodos de campo, metadatos y ecología. Los ensayos están en Medium.",
    "312,177 files, three firmware versions, and band metadata that no longer matched the light. November 2025.": "312,177 archivos, tres versiones de firmware y metadatos de banda que ya no coincidían con la luz. Noviembre 2025.",
    "Inventory, rename, geotag. October 2025.": "Inventario, renombrar, geoetiquetar. Octubre 2025.",
    "Validation, scale, and the smallest aircraft that can do the job. February 2025.": "Validación, escala y la aeronave más pequeña que puede hacer el trabajo. Febrero 2025.",
    "All writings": "Todos los escritos",
    "Field work, organisms, country, and crafted satellite images. The official gallery stays on Flickr, Instagram, and the shop, so each master file lives in one place.": "Trabajo de campo, organismos, país e imágenes satelitales elaboradas. La galería oficial permanece en Flickr, Instagram y la tienda, para que cada archivo maestro viva en un solo lugar.",
    "Open photographs": "Abrir fotografías",
    "Prints and digital products are sold through Shopify. Checkout stays there.": "Las impresiones y los productos digitales se venden en Shopify. El pago se queda ahí.",
    "Open the shop": "Abrir la tienda",
    "Papers, protocols, code, and data. Open where the project allows.": "Artículos, protocolos, código y datos. Abiertos cuando el proyecto lo permite.",
    "Cimoli et al. 2026. HIcyBot for nearshore Antarctic sea ice and benthos. ": "Cimoli et al. 2026. HIcyBot para hielo marino costero y bentos antárticos. ",
    "Montes-Herrera et al. 2024. Pigments in ": "Montes-Herrera et al. 2024. Pigmentos en ",
    " with hyperspectral imaging. ": " con imagen hiperespectral. ",
    "DroneScape RGB and 10-band multispectral collection. ": "Colección DroneScape RGB y multiespectral de 10 bandas. ",
    "All science records": "Todos los registros científicos",
    "Field": "Campo",
    "University of Tasmania. Multi-sensor UAV work across more than 1,000 field sites nationally, with products aligned to TERN specifications and GDA2020 positional accuracy. Earlier work is Antarctic seafloor mapping with IMAS.": "Universidad de Tasmania. Trabajo UAV multisensor en más de 1,000 sitios de campo a escala nacional, con productos alineados a especificaciones TERN y exactitud posicional GDA2020. El trabajo anterior es cartografía del fondo marino antártico con IMAS.",
    "Contact": "Contacto",
    "Published essays live on Medium. This page is the index.": "Los ensayos publicados están en Medium. Esta página es el índice.",
    "All stories on Medium": "Todas las historias en Medium",
    "Field work, organisms, country, and crafted satellite images. The official gallery lives outside this site.": "Trabajo de campo, organismos, país e imágenes satelitales elaboradas. La galería oficial vive fuera de este sitio.",
    " Official archive and albums. Work in progress.": " Archivo oficial y álbumes. En proceso.",
    " Public face and recent work.": " Cara pública y trabajo reciente.",
    " Prints and digital products on Shopify.": " Impresiones y productos digitales en Shopify.",
    "Shopify keeps the catalog, payment, tax, and shipping. A buyer who starts here finishes checkout on Shopify.": "Shopify guarda el catálogo, el pago, el impuesto y el envío. Quien empieza aquí termina el pago en Shopify.",
    "Prints and digital products belong on Shopify. The official pictures stay with the gallery.": "Las impresiones y los productos digitales pertenecen a Shopify. Las fotografías oficiales se quedan con la galería.",
    "Bahía Magdalena, Gulf of California": "Bahía Magdalena, Golfo de California",
    "See ": "Ver ",
    " for the gallery.": " para la galería.",
    "Open methods and open data where the project allows. Each item points to the record.": "Métodos abiertos y datos abiertos cuando el proyecto lo permite. Cada ítem apunta al registro.",
    "Papers": "Artículos",
    "Montes-Herrera et al. 2023. Antarctic polychaete reefs with SfM photogrammetry. ": "Montes-Herrera et al. 2023. Arrecifes de poliquetos antárticos con fotogrametría SfM. ",
    "Montes-Herrera et al. 2021. Underwater hyperspectral imaging: a review. ": "Montes-Herrera et al. 2021. Imagen hiperespectral submarina: una revisión. ",
    "Protocols": "Protocolos",
    "DroneScape penta-return LiDAR collection. ": "Colección DroneScape LiDAR de cinco retornos. ",
    "Code and data": "Código y datos",
    ". Ellis Fjord reef complexity. Orthomosaics on ": ". Complejidad del arrecife de Ellis Fjord. Ortomosaicos en ",
    " and ": " y ",
    "Google Scholar": "Google Académico",
    "Thesis: ": "Tesis: ",
    "Proximal remote sensing of seafloor communities": "Teledetección proximal de comunidades del fondo marino",
    "Remote sensing, ecological applications, and geospatial data science.": "Teledetección, aplicaciones ecológicas y ciencia de datos geoespaciales.",
    "Summary": "Resumen",
    "Remote sensing specialist applying UAV and geospatial data science to ecosystem monitoring at the University of Tasmania. B.Sc. Marine Biology; Ph.D. in quantitative remote sensing of seafloor ecosystems, including underwater photogrammetry, hyperspectral imaging, and ROV-based mapping.": "Especialista en teledetección que aplica UAV y ciencia de datos geoespaciales al monitoreo de ecosistemas en la Universidad de Tasmania. B.Sc. en Biología Marina; Ph.D. en teledetección cuantitativa de ecosistemas del fondo marino, incluida fotogrametría submarina, imagen hiperespectral y cartografía con ROV.",
    "I plan and execute multi-sensor UAV campaigns (RGB, multispectral, LiDAR) across 1,000+ field sites nationally, develop Python geoprocessing pipelines for orthomosaics, reflectance maps, and point cloud products, and deliver standardised, cloud-optimized geospatial datasets aligned with TERN specifications and GDA2020 positional accuracy.": "Planeo y ejecuto campañas UAV multisensor (RGB, multiespectral, LiDAR) en más de 1,000 sitios de campo a escala nacional, desarrollo flujos de geoprocesamiento en Python para ortomosaicos, mapas de reflectancia y nubes de puntos, y entrego datos geoespaciales estandarizados y optimizados para la nube, alineados con especificaciones TERN y exactitud posicional GDA2020.",
    "Employment": "Empleo",
    "Postdoctoral Research Associate": "Investigador postdoctoral asociado",
    ", 2024 to present": ", 2024 al presente",
    "Geography, Planning and Spatial Sciences, University of Tasmania, Australia": "Geografía, Planeación y Ciencias Espaciales, Universidad de Tasmania, Australia",
    "Multi-sensor UAV campaigns (RGB, multispectral, LiDAR) across remote field sites nationally": "Campañas UAV multisensor (RGB, multiespectral, LiDAR) en sitios de campo remotos a escala nacional",
    "Design Python-based geoprocessing pipelines for batch imagery processing and lidar point cloud generation": "Diseño de flujos de geoprocesamiento en Python para procesar imagen por lotes y generar nubes de puntos lidar",
    "Education": "Educación",
    "Ph.D. in Biological Sciences": "Ph.D. en Ciencias Biológicas",
    ", September 2019 to December 2023": ", septiembre 2019 a diciembre 2023",
    "Institute for Marine and Antarctic Studies, University of Tasmania, Australia": "Instituto de Estudios Marinos y Antárticos, Universidad de Tasmania, Australia",
    "Thesis: Proximal remote sensing of seafloor communities with underwater imaging techniques. ": "Tesis: Teledetección proximal de comunidades del fondo marino con técnicas de imagen submarina. ",
    "B.Sc. in Marine Biology": "B.Sc. en Biología Marina",
    ", 2011 to 2015": ", 2011 a 2015",
    "Universidad Autónoma de Baja California Sur, La Paz, B.C.S., Mexico": "Universidad Autónoma de Baja California Sur, La Paz, B.C.S., México",
    "Publications": "Publicaciones",
    "Page not found": "Página no encontrada",
    "That address is not on this site. ": "Esa dirección no está en este sitio. ",
    "Go home": "Ir al inicio",
    "Pelagic is the night default, taken from marlin and mackerel skin. Pilbara is the day palette, taken from rock and vegetation.": "Pelagic es el valor nocturno por defecto, tomado de la piel de marlín y macarela. Pilbara es la paleta de día, tomada de roca y vegetación.",
    "Silver belly, pale flank, cyan skin, mackerel green-blue, stripe, and night water.": "Vientre plateado, flanco pálido, piel cian, verde-azul de macarela, franja y agua nocturna.",
    "Silver": "Plata",
    "Flank": "Flanco",
    "Cyan": "Cian",
    "Mackerel": "Macarela",
    "Stripe": "Franja",
    "Night": "Noche",
    "Dust, spinifex, wattle, grass, and ironstone reds from rock, dry grass, gorge walls, and red soil.": "Polvo, spinifex, wattle, pasto y rojos de ironstone de roca, pasto seco, paredes de garganta y suelo rojo.",
    "Dust": "Polvo",
    "Lizard rock": "Roca lagarto",
    "Rust": "Óxido",
    "Iron": "Hierro",
    "Soil": "Suelo",
    "Gorge": "Garganta",
    "Deep rust": "Óxido profundo",
    "Grass": "Pasto",
    "Shadow": "Sombra"
  };
  const titles = {
    "Juan C. Montes-Herrera": "Juan C. Montes-Herrera",
    "Writings — JCMontesHerrera": "Escritos — JCMontesHerrera",
    "Photographs — JCMontesHerrera": "Fotografías — JCMontesHerrera",
    "Shop — JCMontesHerrera": "Tienda — JCMontesHerrera",
    "Science — JCMontesHerrera": "Ciencia — JCMontesHerrera",
    "CV — JCMontesHerrera": "CV — JCMontesHerrera",
    "Page not found — JCMontesHerrera": "Página no encontrada — JCMontesHerrera",
    "Palettes — JCMontesHerrera": "Paletas — JCMontesHerrera"
  };
  const descriptions = {
    "Field remote sensing, writings, photographs, and open science from Hobart.": "Teledetección de campo, escritos, fotografías y ciencia abierta desde Hobart.",
    "Essays on drone mapping, metadata, and field remote sensing.": "Ensayos sobre cartografía con drones, metadatos y teledetección de campo.",
    "Official photography gallery, Instagram, and prints.": "Galería oficial de fotografía, Instagram e impresiones.",
    "Photography prints and digital products sold through Shopify.": "Impresiones fotográficas y productos digitales vendidos en Shopify.",
    "Papers, protocols, code, and open data.": "Artículos, protocolos, código y datos abiertos.",
    "Curriculum vitae of Juan Carlos Montes-Herrera.": "Curriculum vitae de Juan Carlos Montes-Herrera.",
    "Pelagic night and Pilbara day colour palettes sampled from photographs.": "Paletas Pelagic de noche y Pilbara de día, muestreadas de fotografías."
  };

  function lang() {
    try {
      return localStorage.getItem("lang") === "es" ? "es" : "en";
    } catch (e) {
      return "en";
    }
  }

  function translateNode(node, spanish) {
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    const source = originals.get(node);
    if (!spanish) {
      node.nodeValue = source;
      return;
    }
    if (es[source]) {
      node.nodeValue = es[source];
      return;
    }
    const trimmed = source.trim();
    node.nodeValue = es[trimmed] ? source.replace(trimmed, es[trimmed]) : source;
  }

  function apply(next) {
    const spanish = next === "es";
    root.lang = spanish ? "es" : "en";
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      if (node.nodeValue && node.nodeValue.trim()) translateNode(node, spanish);
      node = walker.nextNode();
    }
    const title = document.querySelector("title");
    if (title) {
      if (!title.dataset.en) title.dataset.en = title.textContent;
      title.textContent = spanish && titles[title.dataset.en] ? titles[title.dataset.en] : title.dataset.en;
    }
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      if (!desc.dataset.en) desc.dataset.en = desc.getAttribute("content") || "";
      desc.setAttribute("content", spanish && descriptions[desc.dataset.en] ? descriptions[desc.dataset.en] : desc.dataset.en);
    }
    const nav = document.querySelector(".nav");
    if (nav) nav.setAttribute("aria-label", spanish ? "Sitio" : "Site");
    if (button) {
      const label = button.querySelector("[data-lang-label]");
      if (label) label.textContent = spanish ? "EN" : "ES";
      button.setAttribute("aria-label", spanish ? "Switch to English" : "Cambiar a español");
    }
    const palette = document.querySelector("[data-palette-toggle]");
    if (palette) {
      const pilbara = root.classList.contains("pilbara");
      if (spanish) {
        palette.setAttribute("aria-label", pilbara ? "Cambiar a noche Pelagic" : "Cambiar a día Pilbara");
      } else {
        palette.setAttribute("aria-label", pilbara ? "Switch to Pelagic night" : "Switch to Pilbara day");
      }
    }
    try {
      localStorage.setItem("lang", spanish ? "es" : "en");
    } catch (e) {}
  }

  apply(lang());
  if (button) {
    button.addEventListener("click", function () {
      apply(lang() === "es" ? "en" : "es");
    });
  }
})();
