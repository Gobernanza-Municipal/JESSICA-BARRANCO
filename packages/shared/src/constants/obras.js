/**
 * Catálogo de obras · Gestión 2023–2026.
 * Fuente: tablero Canva «PROPUESTA 3 · CONTENIDO PARA LA WEB» (corte al 2 de diciembre de 2026).
 * Orden editorial por alcance vecinal, movilidad y valor patrimonial.
 *
 * Campos de la ficha emergente (pop-up):
 *  - queSeHizo / porQue / aQuienBeneficia: bloques «¿Qué se hizo?», «¿Por qué?», «¿A quién beneficia?»
 *  - fechas: hitos públicos verificables (inicio, entrega, reapertura)
 *  - fuentes: enlaces a la nota oficial o cobertura visual original
 *  - videosExternos: reels de Facebook y videos de YouTube enlazados en el tablero
 *  - destacada: aparece en la lista de «Impacto a la ciudad»
 *  - coords: ubicación aproximada para el mapa
 */
export const OBRAS_BARRANCO = [
  {
    id: 1,
    slug: 'puente-de-los-suspiros',
    nombre: 'Puente de los Suspiros',
    categoria: 'Patrimonio',
    sector: 'Patrimonio · Zona Monumental',
    estado: 'Reabierto · Agosto 2026',
    fechas: 'Inicio comunicado 02/02/2026 · Reapertura 21/08/2026',
    ejecutor: 'Mincetur–UICET, mediante el Consorcio Barranco, en convenio con la Municipalidad de Barranco',
    inversion: 'S/ 1 027 354,70',
    beneficiarios:
      'Los vecinos recuperan un paso peatonal más seguro. Los visitantes pueden volver a cruzar el puente y recorrer el entorno de la Bajada de Baños.',
    coords: [-12.1492, -77.0225],
    color: '#CD621C',
    structureType: 'bridge',
    destacada: true,
    resumenCorto: 'Recuperación del puente',
    resumen:
      'Se reforzó el puente de madera, se renovaron el entablado y los pasamanos y se recuperaron los faroles. Reabierto en agosto de 2026.',
    detalle:
      'Se reforzó el puente de madera, se renovaron el entablado y los pasamanos y se recuperaron los faroles.',
    queSeHizo:
      'Se reforzó el puente, se cambió la madera deteriorada y se restauraron las farolas. También se instaló iluminación LED.',
    porQue: 'Para proteger su estructura y conservar un símbolo de Barranco.',
    aQuienBeneficia:
      'Los vecinos recuperan un paso peatonal más seguro. Los visitantes pueden volver a cruzar el puente y recorrer el entorno de la Bajada de Baños.',
    imagenPrincipal: '/media/puente-suspiros/canva-1.jpg',
    galeria: [
      '/media/puente-suspiros/canva-1.jpg',
      '/media/puente-suspiros/canva-2.jpg',
      '/media/puente-suspiros/canva-3.jpg',
      '/media/puente-suspiros/foto-1.png',
      '/media/puente-suspiros/foto-2.png',
      '/media/puente-suspiros/foto-3.png',
      '/media/puente-suspiros/foto-4.png',
      '/media/puente-suspiros/foto-5.png',
      '/media/puente-suspiros/foto-6.png',
      '/media/puente-suspiros/foto-7.png'
    ],
    videos: ['/media/puente-suspiros/video.mp4'],
    videosExternos: [],
    fuentes: [
      {
        label: 'Fotos de la reapertura · Andina',
        url: 'https://andina.pe/agencia/galeria-puente-los-suspiros-reabrio-tras-seis-meses-trabajos-conservacion-sus-150-anos-30238.aspx'
      },
      {
        label: 'Inicio de obras · UICET (gob.pe)',
        url: 'https://www.gob.pe/institucion/uicet/noticias/1346117-mincetur-inicia-obras-de-reforzamiento-del-emblematico-puente-de-los-suspiros-en-barranco'
      }
    ]
  },
  {
    id: 2,
    slug: 'piscina-municipal-temperada',
    nombre: 'Piscina Municipal Luis Gálvez Chipoco',
    categoria: 'Deporte',
    sector: 'Deporte · Complejo Deportivo Municipal',
    estado: 'Inaugurada · 2026',
    fechas:
      'Inicio anunciado 17/12/2024 · Inauguración anunciada para el 30/06/2026 y confirmada en publicación del 08/07/2026',
    ejecutor: 'Municipalidad de Barranco',
    inversion: 'Piscina semiolímpica temperada y piscina infantil',
    beneficiarios:
      'Niños, jóvenes, adultos mayores (CIAM) y personas con discapacidad (OMAPED) que usan el complejo deportivo municipal.',
    coords: [-12.1444, -77.0212],
    color: '#126EA1',
    structureType: 'pool',
    resumenCorto: 'Piscina temperada e inclusiva',
    resumen:
      'Piscina semiolímpica temperada y piscina infantil en el complejo deportivo municipal, inaugurada en 2026.',
    detalle:
      'Municipalidad de Barranco. Piscina semiolímpica temperada y piscina infantil en el complejo deportivo municipal.',
    queSeHizo: 'Se construyó una piscina semiolímpica temperada y una piscina infantil en el complejo deportivo municipal.',
    porQue: 'Para ofrecer un espacio deportivo moderno, temperado e inclusivo durante todo el año.',
    aQuienBeneficia:
      'Niños, jóvenes, adultos mayores y personas con discapacidad que acceden a talleres y programas de natación.',
    imagenPrincipal: '/media/piscina-municipal/canva-1.jpg',
    antesImagenes: [
      '/media/piscina-municipal/antes-1.jpg',
      '/media/piscina-municipal/antes-2.jpg'
    ],
    galeria: [
      '/media/piscina-municipal/canva-1.jpg',
      '/media/piscina-municipal/canva-2.jpg',
      '/media/piscina-municipal/canva-obra-1.jpg',
      '/media/piscina-municipal/canva-obra-2.jpg',
      '/media/piscina-municipal/canva-obra-3.jpg',
      '/media/piscina-municipal/despues-1.png',
      '/media/piscina-municipal/despues-2.png',
      '/media/piscina-municipal/despues-3.png',
      '/media/piscina-municipal/despues-4.png'
    ],
    videos: ['/media/piscina-municipal/video-1.mp4', '/media/piscina-municipal/video-2.mp4'],
    videosExternos: [
      {
        titulo: 'Temperada e inclusiva: así es nuestra piscina',
        url: 'https://www.facebook.com/reel/1933676070907927'
      },
      {
        titulo: 'Ante algunos comentarios inexactos sobre la piscina',
        url: 'https://www.facebook.com/reel/743348818619671'
      }
    ],
    fuentes: [
      {
        label: 'Fotos de obra · Andina',
        url: 'https://andina.pe/agencia/noticia-barranco-inicia-construccion-nueva-piscina-municipal-1011879.aspx'
      },
      {
        label: 'Inauguración · Perú21',
        url: 'https://amp.peru21.pe/lima/atencion-vecinos-barranco-inaugurara-piscina-municipal-temperada/'
      },
      {
        label: 'Confirmación posterior · Polémica Municipal',
        url: 'https://polemicamunicipal.com/lima-sur/lima-sur-ed-1098-copy/'
      }
    ]
  },
  {
    id: 3,
    slug: 'las-palmas',
    nombre: 'Las Palmas · Av. Edmundo Aguilar Pastor',
    categoria: 'Vías y movilidad',
    sector: 'Conexión interdistrital · Barranco – Chorrillos',
    estado: 'Entregada · Abril 2026',
    fechas: 'Inicio en diciembre de 2025 · Inauguración 15/04/2026',
    ejecutor: 'Ejecución conjunta · Municipalidad de Barranco y Municipalidad de Chorrillos',
    inversion: 'Ejecución conjunta Barranco y Chorrillos',
    beneficiarios:
      'Los vecinos cuentan con mejores condiciones para caminar y circular. Quienes visitan la zona pueden desplazarse por una vía que conecta Barranco, Chorrillos y Surco.',
    coords: [-12.1558, -77.0186],
    color: '#126EA1',
    structureType: 'avenue',
    destacada: true,
    resumenCorto: 'Pistas y veredas',
    resumen:
      'Barranco y Chorrillos rehabilitaron pistas y veredas e incorporaron iluminación LED. Entregada en abril de 2026.',
    detalle:
      'Ejecución conjunta de Barranco y Chorrillos. Se rehabilitaron pistas y veredas y se incorporó iluminación LED.',
    queSeHizo: 'Se renovaron las pistas y veredas de la avenida y se incorporó iluminación LED.',
    porQue: 'Para mejorar una vía muy transitada que llevaba más de 40 años sin intervención.',
    aQuienBeneficia:
      'Los vecinos cuentan con mejores condiciones para caminar y circular. Quienes visitan la zona pueden desplazarse por una vía que conecta Barranco, Chorrillos y Surco.',
    imagenPrincipal: '/media/las-palmas/foto-1.png',
    galeria: [
      '/media/las-palmas/foto-1.png',
      '/media/las-palmas/canva-1.jpg',
      '/media/las-palmas/canva-2.jpg',
      '/media/las-palmas/foto-2.png',
      '/media/las-palmas/foto-3.png',
      '/media/las-palmas/foto-4.png',
      '/media/las-palmas/foto-5.png',
      '/media/las-palmas/foto-6.png',
      '/media/las-palmas/foto-7.png'
    ],
    videos: ['/media/las-palmas/video.mp4'],
    videosExternos: [
      {
        titulo: 'Edmundo Aguilar Pastor: reabrimos Las Palmas',
        url: 'https://www.facebook.com/reel/2359205451245674'
      },
      {
        titulo: '¡Ya llegan Las Palmas! Empezamos el trabajo',
        url: 'https://www.facebook.com/reel/1218558066097101'
      },
      {
        titulo: 'Las Palmas (Edmundo Aguilar Pastor) para todos',
        url: 'https://www.facebook.com/reel/24049486581312282'
      }
    ],
    fuentes: [
      {
        label: 'Fotos y cronología · Perú21',
        url: 'https://peru21.pe/lima/inauguran-renovada-avenida-edmundo-aguilar-pastor-entre-barranco-y-chorrillos/'
      },
      {
        label: 'Entrega · Municipalidad de Barranco (gob.pe)',
        url: 'https://www.gob.pe/institucion/munibarranco/noticias/1379231-barranco-y-chorrillos-entregan-renovadas-pistas-y-veredas-que-unen-sus-limites-luego-de-40-anos'
      }
    ]
  },
  {
    id: 4,
    slug: 'jirones-progreso-tejada-tiravanti',
    nombre: 'Jirones Progreso, Tejada y Tiravanti',
    categoria: 'Vías y movilidad',
    sector: 'Movilidad · 1,36 km renovados',
    estado: 'Inaugurada · Septiembre 2026',
    fechas: 'Primera piedra 27/11/2025 · Inauguración difundida el 02/09/2026',
    ejecutor: 'Municipalidad de Lima mediante el GRML. Jessica Vargas participó en el inicio.',
    inversion: 'Más de S/ 5,2 millones',
    beneficiarios: 'Vecinos y peatones de los jirones Progreso, Tejada y Tiravanti.',
    coords: [-12.1405, -77.0195],
    color: '#126EA1',
    structureType: 'avenue',
    resumenCorto: 'Pistas, veredas y rampas',
    resumen:
      'Se renovaron 1,36 km con pistas, veredas, rampas e iluminación. Inversión superior a S/ 5,2 millones.',
    detalle:
      'Ejecutó la Municipalidad de Lima mediante el GRML. Se renovaron 1,36 km con pistas, veredas, rampas e iluminación.',
    queSeHizo: 'Se renovaron 1,36 km con pistas, veredas, rampas e iluminación.',
    imagenPrincipal: '/media/progreso-tejada-tiravanti/foto-2.jpg',
    galeria: [
      '/media/progreso-tejada-tiravanti/foto-2.jpg',
      '/media/progreso-tejada-tiravanti/foto-1.jpg'
    ],
    videos: [],
    videosExternos: [
      {
        titulo: '¿Y Progreso para cuándo? Me preguntan mis vecinos',
        url: 'https://www.facebook.com/reel/595677583107506'
      },
      {
        titulo: 'Video de inauguración',
        url: 'https://www.youtube.com/watch?v=FFo_LocjsO8'
      }
    ],
    fuentes: [
      {
        label: 'Primera piedra · Municipalidad de Lima (gob.pe)',
        url: 'https://www.gob.pe/institucion/munilima/noticias/1299177-el-alcalde-de-lima-coloca-la-primera-piedra-del-mejoramiento-vial-en-barranco'
      }
    ]
  },
  {
    id: 5,
    slug: 'sendero-turistico-centro-historico',
    nombre: 'Sendero Turístico del Centro Histórico',
    categoria: 'Accesibilidad',
    sector: 'Accesibilidad · Centro histórico',
    estado: 'Inaugurado · Diciembre 2025',
    fechas: 'Inicio exacto por confirmar · Inauguración reportada 19/12/2025',
    ejecutor: 'Municipalidad de Barranco con financiamiento del Mincetur',
    inversion: 'Financiamiento del Mincetur',
    beneficiarios: 'Vecinos, comerciantes y visitantes que recorren el centro histórico de Barranco.',
    coords: [-12.1487, -77.0213],
    color: '#FFBF08',
    structureType: 'promenade',
    resumenCorto: 'Rampas y pisos podotáctiles',
    resumen:
      'Se renovaron vías en Bragante, Felipe Pardo, Ignacio Merino y jirón Colón, con rampas, pisos podotáctiles y señalización.',
    detalle:
      'Ejecutó la Municipalidad de Barranco con financiamiento del Mincetur. Se renovaron vías en Bragante, Felipe Pardo, Ignacio Merino y jirón Colón, con rampas, pisos podotáctiles y señalización.',
    queSeHizo:
      'Se renovaron vías en Bragante, Felipe Pardo, Ignacio Merino y jirón Colón, con rampas, pisos podotáctiles y señalización.',
    imagenPrincipal: '/media/sendero-turistico/foto-1.png',
    galeria: [
      '/media/sendero-turistico/foto-1.png',
      '/media/sendero-turistico/foto-2.png',
      '/media/sendero-turistico/foto-3.png',
      '/media/sendero-turistico/foto-4.png',
      '/media/sendero-turistico/foto-5.png',
      '/media/sendero-turistico/foto-6.png',
      '/media/sendero-turistico/foto-7.png'
    ],
    videos: [],
    videosExternos: [],
    fuentes: [
      {
        label: 'Nota oficial · Mincetur (gob.pe)',
        url: 'https://www.gob.pe/institucion/mincetur/noticias/1316496-ministra-teresa-mera-inaugura-el-renovado-sendero-turistico-de-barranco'
      },
      {
        label: 'Cobertura visual · Portal de Turismo',
        url: 'https://portaldeturismo.pe/ministra-teresa-mera-inaugura-renovado-sendero-turistico-en-barranco/'
      }
    ]
  },
  {
    id: 6,
    slug: 'av-bolognesi',
    nombre: 'Av. Bolognesi',
    categoria: 'Vías y movilidad',
    sector: 'Corredor vial · Augusto Tamayo – av. Balta',
    estado: 'Inaugurada · Enero 2025',
    fechas: 'Inicio exacto por confirmar · Inauguración 14/01/2025, con participación de la alcaldesa de Barranco',
    ejecutor: 'Municipalidad de Lima mediante EMAPE',
    inversion: '1,15 km rehabilitados',
    beneficiarios: 'Conductores, peatones y visitantes del eje turístico que une Miraflores, Barranco y Chorrillos.',
    coords: [-12.1425, -77.0225],
    color: '#126EA1',
    structureType: 'avenue',
    resumenCorto: 'Corredor vial rehabilitado',
    resumen: 'Se rehabilitaron 1,15 km entre Augusto Tamayo y av. Balta. Inaugurada el 14 de enero de 2025.',
    detalle:
      'Ejecutó la Municipalidad de Lima mediante EMAPE. Se rehabilitaron 1,15 km entre Augusto Tamayo y av. Balta.',
    queSeHizo: 'Se rehabilitaron 1,15 km de la avenida entre Augusto Tamayo y av. Balta.',
    galeria: [],
    videos: [],
    videosExternos: [
      {
        titulo: 'Video de inauguración',
        url: 'https://www.youtube.com/watch?v=7dRQRD0O08Y'
      }
    ],
    fuentes: [
      {
        label: 'Fotos · Andina',
        url: 'https://andina.pe/agencia/galeria-inauguran-renovada-avenida-bolognesi-eje-turistico-y-conexion-clave-entre-miraflores-y-chorrillos-24561.aspx'
      }
    ]
  },
  {
    id: 7,
    slug: 'puente-bajada-de-banos',
    nombre: 'Puente peatonal Bajada de Baños',
    categoria: 'Accesibilidad',
    sector: 'Acceso a la Costa Verde',
    estado: 'Renovado · Agosto 2025',
    fechas: 'Trabajos anunciados desde el 11/07/2025 · Renovación reportada el 09/08/2025',
    ejecutor: 'EMAPE',
    inversion: 'Vigas, pintura e iluminación',
    beneficiarios: 'Los vecinos y visitantes cuentan con un cruce mejor iluminado para llegar a la costa.',
    coords: [-12.1503, -77.0248],
    color: '#FFBF08',
    structureType: 'bridge',
    destacada: true,
    resumenCorto: 'Mejoras en el acceso',
    resumen:
      'EMAPE reparó vigas, pintura e iluminación. La comuna reportó un pórtico antiimpacto el 08/08/2025.',
    detalle:
      'Ejecutó EMAPE. Reparación de vigas, pintura e iluminación. La comuna reportó un pórtico antiimpacto el 08/08/2025.',
    queSeHizo: 'Se recuperaron las vigas, se pintó el puente y se restauró la iluminación.',
    porQue: 'Para mejorar la seguridad del paso peatonal que conecta Barranco con sus playas.',
    aQuienBeneficia: 'Los vecinos y visitantes cuentan con un cruce mejor iluminado para llegar a la costa.',
    imagenPrincipal: '/media/ilustraciones/bajada-de-banos.jpg',
    imagenReferencial: true,
    galeria: ['/media/ilustraciones/bajada-de-banos.jpg'],
    videos: [],
    videosExternos: [],
    fuentes: [
      {
        label: 'Fotos municipales · Municipalidad de Barranco (gob.pe)',
        url: 'https://www.gob.pe/institucion/munibarranco/noticias/1225338-el-puente-bajada-de-banos-luce-renovado'
      },
      {
        label: 'Inicio · Andina',
        url: 'https://andina.pe/ingles/noticia-costa-verde-inicia-plan-desvio-reparacion-del-puente-bajada-banos-1036963.aspx'
      }
    ]
  },
  {
    id: 8,
    slug: 'av-nicolas-de-pierola',
    nombre: 'Av. Nicolás de Piérola',
    categoria: 'Vías y movilidad',
    sector: 'Mejoramiento vial · Cuatro cuadras',
    estado: 'Entregada · Febrero 2024',
    fechas: 'En ejecución al 27/10/2023 · Entrega informada el 05/02/2024, sin día del acto',
    ejecutor: 'Municipalidad de Barranco',
    inversion: 'Más de 6 000 m² de asfaltado',
    beneficiarios: 'Vecinos, peatones y conductores de la av. Nicolás de Piérola.',
    coords: [-12.152, -77.02],
    color: '#126EA1',
    structureType: 'avenue',
    resumenCorto: 'Asfaltado y postes ornamentales',
    resumen: 'Cuatro cuadras rehabilitadas, más de 6 000 m² de asfaltado y 45 postes ornamentales.',
    detalle:
      'Municipalidad de Barranco. Cuatro cuadras rehabilitadas, más de 6 000 m² de asfaltado y 45 postes ornamentales.',
    queSeHizo: 'Se rehabilitaron cuatro cuadras con más de 6 000 m² de asfaltado y 45 postes ornamentales.',
    galeria: [],
    videos: [],
    videosExternos: [],
    fuentes: [
      {
        label: 'Fotos municipales · Municipalidad de Barranco (gob.pe)',
        url: 'https://www.gob.pe/institucion/munibarranco/noticias/881894-nueva-avenida-pierola'
      },
      {
        label: 'Avance · Municipalidad de Barranco (gob.pe)',
        url: 'https://www.gob.pe/institucion/munibarranco/noticias/857774-continuan-obras-en-pierola'
      }
    ]
  },
  {
    id: 9,
    slug: 'jiron-garcia-y-garcia',
    nombre: 'Jirón García y García',
    categoria: 'Vías y movilidad',
    sector: 'Intervención barrial · Tres cuadras',
    estado: 'Inaugurado · Febrero 2024',
    fechas: 'Inicio exacto por confirmar · Inauguración reportada el 05/02/2024',
    ejecutor: 'Municipalidad de Barranco',
    inversion: 'Cerca de 2 000 m² de pistas',
    beneficiarios: 'Vecinos y peatones del jirón García y García.',
    coords: [-12.146, -77.018],
    color: '#126EA1',
    structureType: 'avenue',
    resumenCorto: 'Pistas, veredas y reductores',
    resumen:
      'Tres cuadras renovadas con cerca de 2 000 m² de pistas, 1 000 m² de veredas y tres reductores.',
    detalle:
      'Municipalidad de Barranco. Tres cuadras renovadas con cerca de 2 000 m² de pistas, 1 000 m² de veredas y tres reductores.',
    queSeHizo:
      'Se renovaron tres cuadras con cerca de 2 000 m² de pistas, 1 000 m² de veredas y tres reductores de velocidad.',
    galeria: [],
    videos: [],
    videosExternos: [],
    fuentes: [
      {
        label: 'Fotos municipales · Municipalidad de Barranco (gob.pe)',
        url: 'https://www.gob.pe/institucion/munibarranco/noticias/902101-nuevas-pistas-y-veredas-en-el-jiron-garcia-y-garcia'
      }
    ]
  },
  {
    id: 10,
    slug: 'jirones-alfonso-ugarte-genova',
    nombre: 'Jirones Alfonso Ugarte y Génova y Pasaje Nicolás de Piérola',
    categoria: 'Accesibilidad',
    sector: 'Accesibilidad barrial · 380 m',
    estado: 'Culminada · Agosto 2025',
    fechas: 'En ejecución al 12/05/2025 · Culminación publicada 19/08/2025',
    ejecutor: 'Municipalidad Metropolitana de Lima mediante Invermet',
    inversion: '380 m renovados',
    beneficiarios: 'Vecinos y peatones de los jirones Alfonso Ugarte y Génova y del pasaje Nicolás de Piérola.',
    coords: [-12.1535, -77.0225],
    color: '#FFBF08',
    structureType: 'promenade',
    resumenCorto: 'Adoquines, rampas y farolas LED',
    resumen: 'Se renovaron 380 m con adoquines, rampas y farolas LED.',
    detalle:
      'Municipalidad Metropolitana de Lima mediante Invermet. Se renovaron 380 m con adoquines, rampas y farolas LED.',
    queSeHizo: 'Se renovaron 380 m con adoquines, rampas y farolas LED.',
    galeria: [],
    videos: [],
    videosExternos: [],
    fuentes: [
      {
        label: 'Fotos de culminación · Municipalidad de Lima (gob.pe)',
        url: 'https://www.gob.pe/institucion/munilima/noticias/1229670-culmina-la-rehabilitacion-del-jr-alfonso-ugarte-en-barranco'
      },
      {
        label: 'Avance · Municipalidad de Barranco (gob.pe)',
        url: 'https://www.gob.pe/institucion/munibarranco/noticias/1165806-adoquinado-de-obras-en-jr-alfonso-ugarte-genova-y-psje-nicolas-de-pierola'
      }
    ]
  },
  {
    id: 11,
    slug: 'jiron-28-de-julio',
    nombre: 'Jirón 28 de Julio, cuadra 4',
    categoria: 'Vías y movilidad',
    sector: 'Intervención puntual',
    estado: 'Terminada · Junio 2025',
    fechas:
      'Inicio exacto por confirmar · Trabajos terminados reportados el 17/06/2025, sin fecha de recepción publicada en la nota',
    ejecutor: 'Municipalidad de Barranco',
    inversion: 'Pistas, veredas, mobiliario e iluminación LED',
    beneficiarios: 'Vecinos y peatones de la cuadra 4 del jirón 28 de Julio.',
    coords: [-12.1468, -77.02],
    color: '#126EA1',
    structureType: 'avenue',
    resumenCorto: 'Pistas, veredas e iluminación LED',
    resumen: 'Se renovaron pistas, veredas, mobiliario urbano e iluminación LED.',
    detalle: 'Municipalidad de Barranco. Se renovaron pistas, veredas, mobiliario urbano e iluminación LED.',
    queSeHizo: 'Se renovaron pistas, veredas, mobiliario urbano e iluminación LED.',
    galeria: [],
    videos: [],
    videosExternos: [],
    fuentes: [
      {
        label: 'Fotos municipales · Municipalidad de Barranco (gob.pe)',
        url: 'https://www.gob.pe/institucion/munibarranco/noticias/1189431-nuevas-pistas-y-veredas-en-28-de-julio'
      }
    ]
  },
  {
    id: 12,
    slug: 'la-ermita-de-barranco',
    nombre: 'La Ermita de Barranco',
    categoria: 'Patrimonio',
    sector: 'Proyecto patrimonial en ejecución · Restauración integral',
    estado: 'En ejecución',
    enEjecucion: true,
    fechas:
      'Entrega de terreno publicada el 05/06/2026 · Inicio comunicado el 18/06/2026 · Entrega final por confirmar',
    ejecutor:
      'Mincetur–UICET con participación de Barranco. Contratista Consorcio Circuito Barranco. Plazo contractual de 480 días.',
    inversion: 'Inversión anunciada · Más de S/ 12 millones',
    beneficiarios:
      'Los vecinos podrán reencontrarse con un lugar de su memoria. Los visitantes podrán conocerlo en mejores condiciones de acceso.',
    coords: [-12.1494, -77.0231],
    color: '#CD621C',
    structureType: 'church',
    destacada: true,
    resumenCorto: 'Restauración en marcha',
    resumen:
      'Trabajos iniciados en junio de 2026: restauración de techos, muros, torres, fachada y altares, con una rampa de acceso.',
    detalle:
      'Mincetur–UICET con participación de Barranco. Contratista Consorcio Circuito Barranco. Plazo contractual de 480 días.',
    tituloQueSeHizo: '¿Qué se contempla?',
    queSeHizo: 'Restaurar techos, muros, torres, fachada y altares, e incorporar una rampa de acceso.',
    tituloPorQue: '¿Por qué se interviene?',
    porQue: 'Para conservar uno de los monumentos históricos más representativos de Barranco.',
    tituloAQuien: '¿A quién beneficiará?',
    aQuienBeneficia:
      'Los vecinos podrán reencontrarse con un lugar de su memoria. Los visitantes podrán conocerlo en mejores condiciones de acceso.',
    imagenPrincipal: '/media/la-ermita/foto-2.jpg',
    galeria: [
      '/media/la-ermita/foto-2.jpg',
      '/media/la-ermita/foto-1.jpg',
      '/media/la-ermita/foto-4.jpg',
      '/media/la-ermita/foto-3.jpg',
      '/media/la-ermita/foto-5.jpg',
      '/media/la-ermita/foto-6.jpg',
      '/media/ilustraciones/la-ermita.jpg'
    ],
    videos: [],
    videosExternos: [],
    fuentes: [
      {
        label: 'Fotos del inicio · RPP',
        url: 'https://rpp.pe/lima/actualidad/barranco-inician-recuperacion-de-historica-ermita-con-una-inversion-de-mas-de-s-12-millones-fotos-noticia-1693690'
      },
      {
        label: 'Acta y plazo · UICET (gob.pe)',
        url: 'https://www.gob.pe/institucion/uicet/noticias/1402114-uicet-suscribe-acta-de-entrega-de-terreno-para-la-restauracion-de-la-ermita-de-barranco'
      }
    ]
  },
  {
    id: 13,
    slug: 'centro-control-monitoreo',
    nombre: 'Centro de Control y Monitoreo',
    categoria: 'Seguridad',
    sector: 'Central de Seguridad Ciudadana de Barranco',
    estado: 'Operativo 24/7',
    ejecutor: 'Municipalidad de Barranco · Serenazgo y PNP',
    inversion: 'Tecnología al servicio de tu seguridad',
    beneficiarios: 'Todos los sectores y cuadrantes vecinales de Barranco',
    coords: [-12.1476, -77.0205],
    color: '#DD0E22',
    structureType: 'control',
    resumenCorto: 'Videovigilancia 24/7',
    resumen:
      'Central de videovigilancia modernizada con videowall en alta definición, patrullaje integrado con la PNP y 28 alarmas disuasivas reactivadas.',
    detalle:
      'Monitoreo continuo 24/7 con operadores capacitados, despacho rápido de unidades de Serenazgo y articulación directa con las comisarías del distrito.',
    imagenPrincipal: '/media/centro-control/foto-1.png',
    galeria: [
      '/media/centro-control/foto-1.png',
      '/media/centro-control/foto-2.png',
      '/media/centro-control/foto-3.png',
      '/media/centro-control/foto-4.png',
      '/media/centro-control/foto-5.png'
    ],
    videos: [],
    videosExternos: [],
    fuentes: []
  }
];

/** Obras de la rendición municipal de 2024 aún sin fechas ni material visual confirmados. */
export const OTRAS_OBRAS_RENDICION_2024 = {
  titulo: 'Otras obras en la rendición municipal de 2024',
  descripcion:
    'Jr. Centenario (CUI 2494082) y Av. Miraflores, cuadras 1–2, y Plaza Pekín (CUI 2536779).',
  fuente:
    'https://cdn.www.gob.pe/uploads/document/file/6975881/76336-resumen-ejecutivo-de-informe-de-rendicion-de-cuentas-de-titulares-por-periodo-de-enero-a-agosto-2024.pdf#page=11'
};

const YT_REGEX = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/;

/** Devuelve el ID de YouTube de una URL, o null. */
export function getYoutubeId(url = '') {
  const m = String(url).match(YT_REGEX);
  return m ? m[1] : null;
}

/** URL embebible (iframe) para un video externo de YouTube o Facebook. */
export function getEmbedUrl(url = '') {
  const yt = getYoutubeId(url);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt}`;
  if (/facebook\.com/.test(url)) {
    return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=400`;
  }
  return url;
}

/** Portada de la obra: foto principal o, si no hay, miniatura del video de YouTube. */
export function getObraCover(obra) {
  if (obra?.imagenPrincipal) return obra.imagenPrincipal;
  const yt = (obra?.videosExternos || []).map((v) => getYoutubeId(v.url)).find(Boolean);
  return yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : null;
}
