// ─────────────────────────────────────────────
//  DATOS COMPLETOS CON IMÁGENES LOCALES
// ─────────────────────────────────────────────
const IMG = 'img/';

const data = [
  {
    id: 'bov-leche', icon: '🐄', name: 'Bovinos Leche', desc: 'Holstein · Normando · Girolando · Jersey',
    razas: [
      { nombre: 'Holstein', img: IMG + 'HOLSTEIN - RAZA BOVINA.JPG', desc: 'Raza de alta producción lechera originaria de Holanda. Pelaje blanco y negro. Produce en promedio 25–35 L/día.' },
      { nombre: 'Normando', img: IMG + 'NORMANDO RAZA BOVINA.JPG', desc: 'Raza doble propósito de origen francés. Rustica y adaptable a climas variados. Producción media de 15–20 L/día.' },
      { nombre: 'Girolando', img: IMG + 'GIROLANDO RAZA BOVINA.JPG', desc: 'Cruce de Gir × Holstein, muy popular en trópico colombiano. Buena producción con alta resistencia al calor.' },
      { nombre: 'Jersey', img: IMG + 'JERSEY RAZA BOVINA.JPG', desc: 'Raza pequeña con leche de alto contenido graso (5–6%). Ideal para quesos artesanales.' },
      { nombre: 'Pardo Suizo', img: IMG + 'PARDO SUIZO RAZA BOVINA.JPG', desc: 'Doble propósito, buena adaptación a zonas de ladera. Leche con proteína elevada.' },
    ],
    instalaciones: [
      { l: 'Tipo de establo', v: 'Establo abierto lateral, manga de manejo, corral de espera' },
      { l: 'Área por animal', v: '10–15 m² por vaca en producción' },
      { l: 'Piso recomendado', v: 'Concreto rugoso con pendiente 2–3% hacia drenaje' },
      { l: 'Paredes', v: 'Muros bajos (0,8 m) + malla o varilla hasta 1,8 m' },
      { l: 'Techo / Cubierta', v: 'Zinc o teja, altura cumbrera ≥ 3,5 m, alero 1,5 m' },
      { l: 'Ventilación', v: 'Orientación Este–Oeste para brisa cruzada' },
      { l: 'Comedero', v: 'Lineal de concreto: 70 cm largo × 50 cm ancho' },
      { l: 'Bebedero', v: 'Artesa automática o flotador; 1 cada 15–20 vacas' },
    ],
    imgInstalaciones: [
      { src: IMG + 'INSTALACIONES VACAS DE LECHE.JPG', cap: 'Instalaciones para vacas de leche' },
      { src: IMG + 'BEBEDEROS PARA VACAS.JPG', cap: 'Bebedero automático para vacas' },
      { src: IMG + 'SALADERO PARA VACAS DE LECHE.JPG', cap: 'Saladero para vacas de leche' },
    ],
    nutricion: [
      { l: 'Sistema Digestivo', v: 'Rumiante poligástrico (fermentación pre-gástrica)' },
      { l: 'Consumo Base (MS)', v: '3% a 3.5% de su peso vivo en Materia Seca' },
      { l: 'Forrajes Princ.', v: 'Kikuyo, Ryegrass, Alfalfa (mín. 60% de la dieta)' },
      { l: 'Suplemento Prot.', v: 'Concentrado comercial de 16-18% de Proteína según litro prod.' },
      { l: 'Agua de Bebida', v: '60 a 100 Litros al día (crítico para la leche)' },
      { l: 'Minerales', v: 'Sal mineralizada (8-10% Fósforo) a voluntad' }
    ],
    reproduccion: [
      { l: 'Corral maternidad', v: '12–16 m² por vaca; piso en tierra o aserrín' },
      { l: 'Cuándo separar', v: '15 días antes de la fecha probable de parto' },
      { l: 'Señales de parto', v: 'Edema de ubre, relajación sacrociática, flujo vaginal' },
      { l: 'Corral machos', v: 'Separado, 20 m² mín., cercado robusto' },
      { l: 'Cuidados post-parto', v: 'Desinfección del ombligo, calostro las primeras 6 horas' },
    ],
    imgReproduccion: [
      { src: IMG + 'tracto reproductor de la vaca.JPG', cap: 'Tracto reproductor de la vaca' },
      { src: IMG + 'ciclo estral vacas.JPG', cap: 'Ciclo estral de la vaca' },
      { src: IMG + 'tiempo exacto de IA. vacas - diagrama de ciclo estral.JPG', cap: 'Diagrama ciclo estral e IA' },
    ],
    enfermedades: [
      { nombre: 'Mastitis Bovina', tx: 'Secado higiénico, antibióticos intramamarios profilácticos', vacuna: 'Sí (J5 cepa en hatos problema)', zoonotica: 'Sí (por consumo crudo)' },
      { nombre: 'Fiebre Aftosa', tx: 'Ninguno (Declaración obligatoria y sacrificio)', vacuna: 'Sí (Ciclos nacionales obligatorios)', zoonotica: 'No' },
      { nombre: 'Brucelosis Bovina', tx: 'Descarte y sacrificio (enfermedad reproductiva limitante)', vacuna: 'Sí (Cepa 19 o RB51 en terneras)', zoonotica: 'Sí (Fiebre ondulante)' }
    ]
  },
  {
    id: 'bov-carne', icon: '🐂', name: 'Bovinos Carne', desc: 'Brahman · Cebú · Angus · Simmental',
    razas: [
      { nombre: 'Brahman Blanco', img: IMG + 'BRAHMAN BLANCO RAZA BOVINO DE CARNE.JPG', desc: 'Raza Bos indicus con gran resistencia a parasitos y calor. Base de los cruces en el trópico colombiano.' },
      { nombre: 'Brahman Rojo', img: IMG + 'BRAHMAN ROJO RAZA BOVINO DE CARNE.JPG', desc: 'Variante del Brahman con pelaje rojo. Alta rusticidad y buena ganancia de peso en pastoreo extensivo.' },
      { nombre: 'Angus', img: IMG + 'ANGUS RAZA BOVINO DE CARNE.JPG', desc: 'Raza británica de excelente conformación carnicera. Carne con marmoleado y terneza superior.' },
      { nombre: 'Simmental', img: IMG + 'SIMMENTAL RAZA BOVINO DE CARNE.JPG', desc: 'Raza de origen suizo, doble propósito. Grandes volúmenes de carne y buena producción láctea.' },
      { nombre: 'Blond d\'Aquitaine', img: IMG + 'BLOND DE AQUITAINE.JPG', desc: 'Raza francesa de carne con excelente desarrollo muscular y alta eficiencia alimenticia.' },
    ],
    instalaciones: [
      { l: 'Sistema productivo', v: 'Extensivo (pastoreo) / Semi-intensivo / Feedlot' },
      { l: 'Área pastoreo', v: '0,5–2 ha/animal según capacidad de carga del suelo' },
      { l: 'Corrales engorde', v: '8–12 m² por novillo en confinamiento' },
      { l: 'Materiales cerca', v: 'Alambre de púas calibre 12,5 (5 hilos)' },
      { l: 'Manga', v: '70 cm ancho, 2,2 m alto, cepo metálico al final' },
      { l: 'Sombra', v: '5–7 m² de sombra por animal' },
      { l: 'Comedero', v: 'Lineal: 60–80 cm/animal; tolva para alimento seco' },
      { l: 'Bebedero', v: '30–60 L/animal/día; 1 bebedero por 20 animales' },
    ],
    imgInstalaciones: [
      { src: IMG + 'INSTALACIONES PARA GANADO DE CARNE.JPG', cap: 'Instalaciones para ganado de carne' },
      { src: IMG + 'COMEDEROS PARA GANADO DE CARNE O CEBA.JPG', cap: 'Comederos para ganado de ceba' },
      { src: IMG + 'SALADERO PARA GANADO DE CEBA O CARNE.JPG', cap: 'Saladero para ganado de carne' },
    ],
    nutricion: [
      { l: 'Bases Forrajeras', v: 'Pastos tropicales (Brachiaria, Guinea, Angleton)' },
      { l: 'Dieta de Engorde', v: 'Pastoreo intensivo o Feedlot (Silaje de maíz + soya)' },
      { l: 'Conversión (FCR)', v: '6 a 8 kg de alimento por 1 kg de carne viva' },
      { l: 'Agua de Bebida', v: '40 a 60 Litros diarios' },
      { l: 'Suplementos', v: 'Bloques multinutricionales y Sal Blanca/Mineral (4-6% P)' },
    ],
    reproduccion: [
      { l: 'Vaca preñada', v: 'Separar 20 días antes del parto; corral maternidad 15 m²' },
      { l: 'Toro reproductor', v: 'Corral individual 25 m²; 1 toro/25–30 vacas' },
      { l: 'Destete', v: '6–8 meses de edad; destete brusco o con tablilla nasal' },
      { l: 'Terneros', v: 'Corral individual las primeras 2 semanas' },
    ],
    imgReproduccion: [
      { src: IMG + 'aparato reproductor macho bovino -.JPG', cap: 'Aparato reproductor macho bovino' },
      { src: IMG + 'ciclo reproductivo vacas.JPG', cap: 'Ciclo reproductivo de la vaca' },
    ],
    enfermedades: [
      { nombre: 'Carbón Sintomático', tx: 'Penicilina masiva (mala prognosis, muerte súbita)', vacuna: 'Sí (Clostridial múltiple anual)', zoonotica: 'No' },
      { nombre: 'Babesiosis (Tristeza)', tx: 'Imidocarb o Diminazene; control riguroso de vectores', vacuna: 'Pre-munización en focos', zoonotica: 'Muy raro' },
      { nombre: 'Rabia Silvestre', tx: 'Ninguno, enfermedad mortal y agresiva', vacuna: 'Sí (Control y vacunación en áreas endémicas)', zoonotica: 'Sí (Mortal por mordedura)' }
    ]
  },
  {
    id: 'porcinos', icon: '🐷', name: 'Porcinos', desc: 'Landrace · Yorkshire · Pietrain · Duroc',
    razas: [
      { nombre: 'Landrace Belga', img: IMG + 'LANDRACE BELGA RAZA PORCINO.JPG', desc: 'Raza de cuerpo largo y orejas caídas. Excelente porcentaje de canal, muy utilizada como línea materna.' },
      { nombre: 'Yorkshire', img: IMG + 'YORKSHIRE RAZA PORCINO.JPG', desc: 'Raza blanca de gran tamaño. Destaca por su prolificidad y calidad de la canal. Línea materna principal.' },
      { nombre: 'Pietrain', img: IMG + 'PIETRAIN RAZA PORCINOS.JPG', desc: 'Raza belga con moteado negro. Músculo magro excepcional. Usada como línea paterna en cruces.' },
      { nombre: 'Duroc', img: IMG + 'DUROC RAZA PORCINO.JPG', desc: 'Raza americana de color rojo. Buena ganancia de peso y calidad de carne con marmoleado intramuscular.' },
    ],
    instalaciones: [
      { l: 'Área por cerdo', v: 'Gestación: 1,4 m² · Lactancia: 4–5 m² · Engorde: 0,8 m²' },
      { l: 'Piso', v: 'Rejilla de concreto o plástico sobre fosa de purines' },
      { l: 'Temperatura', v: '18–22°C adultos; 28–32°C lechones neonatos' },
      { l: 'Ventilación', v: 'Cortinas regulables o forzada (0,5 m³/h por kg)' },
      { l: 'Comedero lechones', v: 'Tolva de acero inoxidable; 1 tolva / 10–12 lechones' },
      { l: 'Bebedero', v: 'Chupón (nipple): 1 nipple / 10 cerdos; caudal 1,5 L/min' },
    ],
    imgInstalaciones: [
      { src: IMG + 'BEBEDERO AUTOMATICO CERDOS.JPG', cap: 'Bebedero automático para cerdos' },
      { src: IMG + 'COMEDEROS AUTOMATICO CERDOS.JPG', cap: 'Comederos automáticos para cerdos' },
    ],
    nutricion: [
      { l: 'Fisiología', v: 'Monogástrico omnívoro de alta eficiencia' },
      { l: 'Iniciación (Destete)', v: 'Dieta de 20-22% Proteína Cruda (Base láctea/vegetal)' },
      { l: 'Engorde Libre', v: 'Dieta de 14-16% Proteína, a voluntad en tolvas' },
      { l: 'Conversión (FCR)', v: '2.5 a 3.0 kg de pienso por 1 kg de carne viva' },
      { l: 'Fuente Energética', v: 'Maíz amarillo, sorgo, aceite de palma' },
      { l: 'Bebedero', v: 'Chupones Nipple con caudal min 1.5 a 2 L/min' }
    ],
    reproduccion: [
      { l: 'Gestación', v: '114 días promedio (3 meses, 3 semanas, 3 días)' },
      { l: 'Jaula de partos', v: '2,0 × 0,6 m jaula cerda; área lechones 1,2 × 2 m' },
      { l: 'Camada promedio', v: '10–14 lechones; atención al nacimiento es crítica' },
      { l: 'Verraco', v: 'Alojamiento individual; 6 m² mín.; 1 verraco/15 cerdas' },
      { l: 'Destete', v: '21–28 días de edad; peso ideal >6 kg al destete' },
    ],
    imgReproduccion: [
      { src: IMG + 'tracto reproductivo del cerdo.JPG', cap: 'Tracto reproductivo del cerdo (macho)' },
      { src: IMG + 'tracto reproductivo de cerda.JPG', cap: 'Tracto reproductivo de la cerda' },
      { src: IMG + 'tiempo exacto de IA. en cerdas.JPG', cap: 'Momento óptimo para IA en cerdas' },
    ],
    enfermedades: [
      { nombre: 'Peste Porcina Clásica', tx: 'Ninguno (Declaración oficial obligatoria)', vacuna: 'Sí (Cepa china o atenuada intermitente)', zoonotica: 'No' },
      { nombre: 'Erisipela Porcina', tx: 'Penicilinas en dosis masivas si se detecta a tiempo', vacuna: 'Sí (Bacterina antes de la etapa de monta)', zoonotica: 'Sí (Erisipeloide humano en granjeros)' },
      { nombre: 'PRRS (Síndrome Resp/Repro)', tx: 'Sintomático (Antipiréticos y antibióticos sistémicos)', vacuna: 'Sí (Vacunas atenuadas modificadas)', zoonotica: 'No' }
    ]
  },
  {
    id: 'aves-pos', icon: '🐓', name: 'Aves Postura', desc: 'Hy-Line · ISA Brown · Lohmann',
    razas: [
      { nombre: 'Hy-Line', img: IMG + 'HY LINE RAZA GALLINA PONEDORA.JPG', desc: 'Línea comercial de alta postura. Puede superar los 320 huevos/año con excelente conversión alimenticia.' },
      { nombre: 'ISA Brown', img: IMG + 'ISA BROWN RAZA GALLINA PONEDORA.JPG', desc: 'Gallina rubia de gran docilidad. Producción de más de 300 huevos/año, huevo de color café claro.' },
      { nombre: 'Lohmann Brown', img: IMG + 'LOHMANN BROWN RAZA GALLINA PONEDORA.JPG', desc: 'Raza europea de alta persistencia en postura. Excelente calidad del cascarón y bajo consumo de alimento.' },
    ],
    instalaciones: [
      { l: 'Alojamiento', v: 'Jaulas batería (450–550 cm²/ave) o piso (750 cm²)' },
      { l: 'Ventilación', v: 'Renovar 5–8 m³/ave/hora' },
      { l: 'Iluminación', v: '16 horas luz/día para máxima postura' },
      { l: 'Nidales', v: '1 nidal por 5 gallinas; 30×35 cm por nidal en granjas de piso' },
      { l: 'Comedero', v: '10 cm lineales/ave o tubular 1/20 aves' },
      { l: 'Bebedero', v: 'Nipple automático 1/10 aves; caudal 60 ml/min' },
    ],
    imgInstalaciones: [
      { src: IMG + 'BEBEDERO AUTOMATICO POLLOS.JPG', cap: 'Bebedero automático aves postura' },
      { src: IMG + 'BEBEDERO AUTOMATICO DE NIPLE POLLOS.JPG', cap: 'Bebedero nipple para aves' },
      { src: IMG + 'COMEDERO AUTOMATICO POLLOS.JPG', cap: 'Comedero automático para aves' },
    ],
    nutricion: [
      { l: 'Requerimiento Picos', v: 'Calcio muy alto (3.5% a 4.5%) durante plena postura' },
      { l: 'Granulometría', v: 'Harina o migaja fina (fundamental para absorción lenta)' },
      { l: 'Ración Diaria', v: '110 - 120 gramos de concentrado / día por ave' },
      { l: 'Fuente Mineral', v: 'Carbonato de calcio y harina de concha extra' },
      { l: 'Consumo Agua', v: 'Renovado en línea nipple; 250 a 300 ml diarios/ave' }
    ],
    reproduccion: [
      { l: 'Ciclo reproductivo', v: 'Aves de postura comercial NO se reproducen en la granja' },
      { l: 'Reemplazos', v: 'Las pollitas llegan de un día de nacidas o de 16 semanas' },
      { l: 'Manejo del lote', v: 'Sistema "todo dentro, todo fuera" para control sanitario' },
      { l: 'Genética', v: 'Uso de líneas híbridas comerciales de alta producción' },
      { l: 'Muda forzada', v: 'Práctica zootécnica para extender el período de vida útil' },
    ],
    imgReproduccion: [
      { src: IMG + 'anatomia de la gallina.JPG', cap: 'Anatomía de la gallina' },
      { src: IMG + 'anatomia del gallo.JPG', cap: 'Anatomía del gallo' },
      { src: IMG + 'apareamiento de gallo y gallina.JPG', cap: 'Apareamiento en aves' },
    ],
    enfermedades: [
      { nombre: 'Enfermedad de Newcastle', tx: 'Inexistente o sintomático (Alta mortalidad en galpones)', vacuna: 'Sí (Gotas vivas o vectorizadas recurrentes)', zoonotica: 'Sí (Causa conjuntivitis en humanos)' },
      { nombre: 'Viruela Aviar', tx: 'Remoción de costras falsas y curaciones con yodo', vacuna: 'Sí (Punción en pliegue del ala temprana)', zoonotica: 'No' },
      { nombre: 'Coriza Infecciosa', tx: 'Antibióticos en agua (macrólidos o tetraciclinas)', vacuna: 'Sí (Bacterinas trivalentes en biológicos combinados)', zoonotica: 'No' }
    ]
  },
  {
    id: 'aves-eng', icon: '🍗', name: 'Aves Engorde', desc: 'Ross 308 · Cobb 500 · Hubbard',
    razas: [
      { nombre: 'Ross 308 / Cobb 500', img: IMG + 'ROS 308 Y COB 500 RAZA POLLOS ENGORDE.JPG', desc: 'Las dos líneas más usadas a nivel mundial en producción de pollo de engorde. Excelente conversión alimenticia y crecimiento uniforme.' },
      { nombre: 'Hubbard', img: IMG + 'HUBBARD RAZA POLLO DE ENGORDE.JPG', desc: 'Línea francesa con buena adaptación a climas cálidos. Rendimiento en canal competitivo con bajo costo de producción.' },
    ],
    instalaciones: [
      { l: 'Densidad', v: '10–14 aves/m² (ajustar según el clima y la ventilación)' },
      { l: 'Cama', v: 'Cascarilla de arroz o viruta de 10 cm; debe estar seca' },
      { l: 'Criadora', v: '32–35°C bajo criadora durante la primera semana' },
      { l: 'Ventilación', v: 'Túnel; velocidad del aire 2–3 m/s en las semanas finales' },
      { l: 'Comedero', v: 'Bandeja inicio (1–7d); tolva automática adulto 1/50 aves' },
      { l: 'Bebedero', v: 'Campana: 1/80 aves; Nipple: 1/10 aves' },
    ],
    imgInstalaciones: [
      { src: IMG + 'COMEDERO DE POLLOS DE ENGORDE.JPG', cap: 'Comedero pollos de engorde' },
      { src: IMG + 'COMEDEROS TOLVA POLLOS.JPG', cap: 'Comedero tolva para pollos' },
      { src: IMG + 'BEBEDERO AUTOMATICO DE NIPLE POLLOS.JPG', cap: 'Bebedero nipple pollos engorde' },
    ],
    nutricion: [
      { l: 'Fases de Alimento', v: 'Pre-Inicio, Inicio, Crecimiento (Engorde) y Retiro' },
      { l: 'Densidad Energética', v: 'Muy alta (>3,000 Kcal EM/kg) para rápida conversión' },
      { l: 'Conversión Ideal', v: '1.5 - 1.7 kg de pienso produciendo 1 kg de carne viva' },
      { l: 'Textura', v: 'Migaja gruesa o Pellet particulado (estimula el consumo)' },
      { l: 'Aditivos Clave', v: 'Coccidiostáticos y Enzimas Fitasa para mejora biológica' }
    ],
    reproduccion: [
      { l: 'Hibridación', v: 'Aves terminales. No tienen fin reproductivo.' },
      { l: 'Pollitos de 1 día', v: 'Se compran a granjas genéticas (reproductoras pesadas)' },
      { l: 'Macho y Hembra', v: 'Usualmente se engordan en lotes mixtos' },
      { l: 'Conversión alimenticia', v: 'La genética moderna optimiza la conversión de grano a carne' },
    ],
    imgReproduccion: [
      { src: IMG + 'anatomia del gallo.JPG', cap: 'Anatomía reproductiva del gallo' },
      { src: IMG + 'anatomia de la gallina.JPG', cap: 'Anatomía reproductiva de la gallina' },
    ],
    enfermedades: [
      { nombre: 'Gumboro (Inmunosupresión)', tx: 'Cuidados de soporte. Reduce las defensas para otras bacterias.', vacuna: 'Sí (Administrada en agua de bebida)', zoonotica: 'No' },
      { nombre: 'Bronquitis Infecciosa', tx: 'Aumentar temperatura 2°C, fluidificación natural', vacuna: 'Sí (Subcepa de rápida vaporización al primer día)', zoonotica: 'No' },
      { nombre: 'Coccidiosis Aviar', tx: 'Anticoccidiales en agua (Tolzaruril, Amprolio)', vacuna: 'Sí (Sistemas de shuttles biológicos en reproductoras)', zoonotica: 'No (Especie-específica)' }
    ]
  },
  {
    id: 'equinos', icon: '🐴', name: 'Equinos', desc: 'Criollo colombiano · Paso fino · Cuarto de milla',
    razas: [
      { nombre: 'Criollo Colombiano', img: IMG + 'CABALLO CRIOLLO COLOMBIANO - RAZA.JPG', desc: 'Raza autóctona colombiana. Alta rusticidad y resistencia. Utilizado en labores de ganadería extensiva.' },
      { nombre: 'Paso Fino', img: IMG + 'CABALLO CRIOLLO COLOMBIANO PASO FINO - RAZA.JPG', desc: 'Conocido por su marcha suave y cadenciosa. Muy valorado en deportes ecuestres y exhibición.' },
      { nombre: 'Cuarto de Milla', img: IMG + 'CABALLO CUARTO DE MILLA RAZA.JPG', desc: 'Raza americana de alta velocidad en distancias cortas. Muy usada en rodeos y trabajo de ganado.' },
      { nombre: 'Árabe', img: IMG + 'CABALLO ARABE RAZA.JPG', desc: 'Una de las razas más antiguas. Elegancia, resistencia y velocidad. Altamente valorada en cruzamientos.' },
      { nombre: 'Frisón', img: IMG + 'CABALLO FRISON RAZA.JPG', desc: 'Raza neerlandesa negra y de gran alzada. Usada en carruajes y como caballo de exhibición.' },
      { nombre: 'Percheron', img: IMG + 'CABALLO PERCHERON RAZA.JPG', desc: 'Caballo de tiro de origen francés. Gran potencia y docilidad, ideal para trabajo agrícola pesado.' },
      { nombre: 'Trote y Galope', img: IMG + 'CABALLO TROTE Y GALOPE - RAZA.JPG', desc: 'Tipo de caballo colombiano seleccionado por sus aires de trote y galope en competencias.' },
      { nombre: 'Clydesdale', img: IMG + 'CLYDESDALE RAZA.JPG', desc: 'Raza escocesa de tiro pesado. Reconocida por sus patas con mechones y gran musculatura.' },
    ],
    instalaciones: [
      { l: 'Box individual', v: '3,5 × 3,5 m mínimo para adultos sin cría' },
      { l: 'Piso del box', v: 'Tierra apisonada, caucho o ladrillo' },
      { l: 'Corral (Paddock)', v: '200–400 m² por caballo para permitir ejercicio' },
      { l: 'Pesebre', v: '60 × 40 × 30 cm; instalado a 80–100 cm del piso' },
      { l: 'Redil de heno', v: 'Porta-heno metálico elevado a 1,2–1,4 m de altura' },
      { l: 'Bebedero', v: 'Artesa de 30–50 L; sistema automático tipo flotador' },
    ],
    imgInstalaciones: [
      { src: IMG + 'BEBEDERO AUTOMATICO CABALLOS.JPG', cap: 'Bebedero automático para caballos' },
      { src: IMG + 'COMEDERO EQUINO.JPG', cap: 'Comedero equino (pesebre)' },
    ],
    nutricion: [
      { l: 'Fisiología', v: 'Monogástrico de fermentación intestinal / ciego gigante' },
      { l: 'Consumo (MS)', v: '1.5% a 2.0% del peso vivo en ración diaria' },
      { l: 'Forraje Obligatorio', v: 'Mínimo del 50-70% de la dieta para evitar cólicos (Heno/Pasto)' },
      { l: 'Concentrados', v: 'Avena o maíz según la energía requerida por el trabajo (ejercicio)' },
      { l: 'Tolerancia', v: 'No pueden vomitar ni eructar; raciones pequeñas muy frecuentes' }
    ],
    reproduccion: [
      { l: 'Gestación', v: '340 días en promedio; los partos suelen ser nocturnos' },
      { l: 'Box de maternidad', v: '4 × 4 m mínimo; cama limpia y vigilancia constante' },
      { l: 'Señales de parto', v: 'Edema prepucial, goteo de calostro, signos de inquietud' },
      { l: 'Manejo del semental', v: '1 salto/día o 3/semana; descanso anual requerido' },
      { l: 'Cuidados del potro', v: 'Asegurar consumo de calostro; desinfección del cordón umbilical' },
    ],
    imgReproduccion: [
      { src: IMG + 'organos masculinos del caballo.JPG', cap: 'Órganos reproductores del semental' },
      { src: IMG + 'aparato reproductor yegua.JPG', cap: 'Aparato reproductor de la yegua' },
      { src: IMG + 'etapas del ciclo estral de yegua.JPG', cap: 'Etapas del ciclo estral de la yegua' },
      { src: IMG + 'Fotoperiodo en las yeguas para estimulo estral.JPG', cap: 'Fotoperiodo y estímulo estral en yeguas' },
    ],
    enfermedades: [
      { nombre: 'Síndrome Cólico Equino', tx: 'Sonda gástrica descompresiva, fluidoterapia masiva y cirugía', vacuna: 'No (Esopatología motora gastrointestinal)', zoonotica: 'No' },
      { nombre: 'Encefalitis Equina (EEE/WEE)', tx: 'Soporte intensivo analgésico y barbitúricos', vacuna: 'Sí (Bivalente o trivalente anual mandatoria)', zoonotica: 'Sí (Vectores mosquitos transmiten al humano)' },
      { nombre: 'Tétanos Equino', tx: 'Antitóxina, penicilina y relajantes. Ambiente silencioso oscuro.', vacuna: 'Sí (Toxoide tetánico de calendario)', zoonotica: 'No (Infección pura desde suelo o metales oxidables)' }
    ]
  },
  {
    id: 'caprinos', icon: '🐐', name: 'Caprinos', desc: 'Saanen · Alpina · Boer · Nubian',
    razas: [
      { nombre: 'Saanen', img: IMG + 'CABRA SAANEN  RAZA.JPG', desc: 'Raza suiza de leche. Pelaje blanco. Producción de 3–5 L/día. La más productiva en climas templados.' },
      { nombre: 'Alpina', img: IMG + 'CABRA ALPINA RAZA.JPG', desc: 'Origen francés-suizo. Pelaje variado. Buena producción lechera con fácil adaptación al trópico alto.' },
      { nombre: 'Boer', img: IMG + 'CABRA BOER RAZA.JPG', desc: 'Raza sudafricana de carne. Alta ganancia diaria de peso y excelente conformación carnicera.' },
      { nombre: 'Anglo Nubiana', img: IMG + 'CABRA ANGLO NUBIANA RAZA.JPG', desc: 'Orejas largas y perfil convexo. Leche con alto contenido graso. Buena productividad en trópico.' },
    ],
    instalaciones: [
      { l: 'Área por cabra', v: 'Alojamiento estabulado: 1,5–2 m²' },
      { l: 'Piso aprisco', v: 'Listones de madera elevados (slats) 10–15 cm del piso' },
      { l: 'Sala ordeño', v: 'Plataforma construida a 40 cm de altura' },
      { l: 'Corral del macho', v: 'Separado al menos 30 m de las hembras por razones de olor' },
      { l: 'Comedero heno', v: 'Tipo V o redil perimetral; 30–40 cm/cabra' },
      { l: 'Bebedero', v: 'Artesa o balde de fácil limpieza; 3–8 L/cabra/día' },
    ],
    imgInstalaciones: [
      { src: IMG + 'INSTALACIONES CABRAS.JPG', cap: 'Instalaciones para caprinos' },
      { src: IMG + 'BEBEDERO AUTOMATICO CABRAS.JPG', cap: 'Bebedero automático para cabras' },
      { src: IMG + 'COMEDERO Y SALADERO CABRAS.JPG', cap: 'Comedero y saladero para cabras' },
    ],
    nutricion: [
      { l: 'Comportamiento', v: 'Exploradores y ramoneadores (altísima asimilación de lignina)' },
      { l: 'Dieta Lechera', v: 'Complemento de Cobre, Cobalto, Zinc y Calcio mineralizado al 6%' },
      { l: 'Alimentos', v: 'Forrajes arbustivos, leguminosas como matarratón y acacia forrajera' },
      { l: 'Suplemento de Ordeño', v: 'Alimentos balanceados 16-18% PB entregados durante la extracción' }
    ],
    reproduccion: [
      { l: 'Gestación', v: '150 días promedio; frecuentemente paren mellizos' },
      { l: 'Pre-parto', v: 'Separación de la manada 5–7 días antes; módulo de maternidad' },
      { l: 'Chivo reproductor', v: 'Un solo chivo alcanza para 25–30 cabras' },
      { l: 'Cuidados del chivito', v: 'Calostro en menos de 6h (200ml/kg); desinfección umbilical' },
      { l: 'Destete', v: '60–90 días; lactancia artificial en caprinos de leche' },
    ],
    imgReproduccion: [
      { src: IMG + 'aparato reproductor caprino macho.JPG', cap: 'Aparato reproductor del chivo' },
      { src: IMG + 'organos sexuales de cabra.JPG', cap: 'Órganos sexuales de la cabra' },
    ],
    enfermedades: [
      { nombre: 'Artritis Encefalitis Caprina (CAE)', tx: 'Enfermedad progresiva sin cura. Eutanasia de seropositivos.', vacuna: 'No (Viral tipo Retrovirus)', zoonotica: 'No' },
      { nombre: 'Mastitis Aguda (Gangrenosa)', tx: 'Antibióticos agresivos sistémicos y locales, amputación glándula afectada', vacuna: 'Vacunas bacterianas estafilocócicas disponibles mitigantes', zoonotica: 'Sí (A través de consumo de suero o queso no pasteurizado)' },
      { nombre: 'Linfadenitis Caseosa (Abscesos)', tx: 'Aislamiento, punción de nódulos formados bajo anestesia local', vacuna: 'Comercial atenuada en áreas endémicas fuertes', zoonotica: 'Rara (Posibilidad ocupacional leve)' }
    ]
  },
  {
    id: 'ovinos', icon: '🐑', name: 'Ovinos', desc: 'Pelibuey · Dorper · Santa Inés',
    razas: [
      { nombre: 'Pelibuey', img: IMG + 'OVEJA PELIBUEY RAZA.JPG', desc: 'Raza colombiana de pelo. Sin lana, muy adaptada al trópico. Alta prolificidad y rusticidad.' },
      { nombre: 'Dorper', img: IMG + 'OVEJA DORPER RAZA.JPG', desc: 'Raza sudafricana de carne. Cabeza y cuello negros. Alta ganancia diaria de peso.' },
      { nombre: 'Santa Inés', img: IMG + 'OVEJA SANTA INES RAZA.JPG', desc: 'Raza brasilera de pelo. Muy buena adaptación al trópico y resistencia a parásitos gastrointestinales.' },
      { nombre: 'Camuro', img: IMG + 'OVEJA CAMURO RAZA CRIOLLA.JPG', desc: 'Raza criolla colombiana de pelo. Muy rustica y prolífica, base del cruzamiento con Pelibuey y Dorper.' },
    ],
    instalaciones: [
      { l: 'Área cubierta', v: '1,5–2 m² por oveja adulta o madre' },
      { l: 'Características piso', v: 'Tierra seca compactada o slats de madera en climas húmedos' },
      { l: 'Brete / manga', v: 'Fabricado en madera o tubo, de 45–50 cm de ancho' },
      { l: 'Esquiladero', v: 'Piso de madera elevado 80 cm para razas laneras' },
      { l: 'Comedero', v: 'Comedero en forma de V; 30–40 cm lineales por oveja' },
      { l: 'Bebedero', v: 'Abrevadero o artesa colectiva; 2–5 L/oveja/día' },
    ],
    imgInstalaciones: [
      { src: IMG + 'INSTALACIONES PARA OVEJAS.JPG', cap: 'Instalaciones para ovinos' },
      { src: IMG + 'COMEDEROS PARA OVEJAS.JPG', cap: 'Comederos para ovejas' },
    ],
    nutricion: [
      { l: 'Estrategia', v: 'Altos consumidores de gramíneas al ras del suelo' },
      { l: 'Sensibilidad Específica', v: 'Tóxicos severos al exceso de COBRE (usar sal mineralizada especial)' },
      { l: 'Suplemento Pre-Monta', v: 'Práctica "Flushing": Carga energética alta 3 semanas previas a parir' },
      { l: 'Agua de Bebida', v: 'Vital de 2 a 5 L/dia según humedad del pastizal' }
    ],
    reproduccion: [
      { l: 'Tiempo de gestación', v: 'Aproximadamente 145 a 155 días' },
      { l: 'Separación de machos', v: 'Carneros separados excepto en la época de empadre' },
      { l: 'Relación macho/hembra', v: '1 carnero habilitado por cada 30 a 40 ovejas' },
      { l: 'Maternidad', v: 'Corraletas individuales (ahijamiento) las primeras 48 h' },
      { l: 'Cuidados del cordero', v: 'Calostro imperativo; descole en razas laneras' },
    ],
    imgReproduccion: [
      { src: IMG + 'aparato reproductor oveja.JPG', cap: 'Aparato reproductor de la oveja' },
      { src: IMG + 'aparato reproductor ovejo.JPG', cap: 'Aparato reproductor del carnero' },
    ],
    enfermedades: [
      { nombre: 'Ectima Contagioso (Boqueras)', tx: 'Enfermedad autolimitante. Yodo o azul de metileno local para evitar bacterias secundarias.', vacuna: 'Sí (Punzando piel de corvejón con cepas en regiones altas)', zoonotica: 'Sí (Al humano le produce "Nódulo del ordeñador")' },
      { nombre: 'Pododermatitis (Pudrición del pie)', tx: 'Limpiar cascos, pediluvios con Formalina al 5% o Sulfato de Zinc.', vacuna: 'Sí (Biologicos contra Dichelobacter y Fusobacterium comunes)', zoonotica: 'No' },
      { nombre: 'Oestrosis (Gusano de Nariz)', tx: 'Ivermectina / Doramectina parenteral profunda desparasitante', vacuna: 'No aplica (Infestación por mosca de las ovejas)', zoonotica: 'Excepcionalmente, raro' }
    ]
  },
  {
    id: 'cunicultura', icon: '🐇', name: 'Cunicultura', desc: 'Nueva Zelanda · California · Chinchilla',
    razas: [
      { nombre: 'Nueva Zelanda', img: IMG + 'CONEJO NUEVA ZELANDA RAZA.JPG', desc: 'Raza cárnica por excelencia. Pelaje blanco, alta ganancia diaria y buena conformación en canal.' },
      { nombre: 'Californiano', img: IMG + 'CONEJO CALIFORNIANO RAZA.JPG', desc: 'Blanco con extremidades negras. Excelente conversión alimenticia, muy utilizado en cruzamientos.' },
      { nombre: 'Chinchilla', img: IMG + 'CONEJO AMERICAN CHINCHILLA RAZA.JPG', desc: 'Pelaje gris similar a la chinchilla. Doble propósito: piel y carne. Alta rusticidad.' },
      { nombre: 'Mariposa', img: IMG + 'CONEJO MARIPOSA RAZA.JPG', desc: 'Pelaje blanco con manchas negras simétricas. Raza de exposición y producción de carne.' },
      { nombre: 'Rex', img: IMG + 'CONEJO REX RAZA.JPG', desc: 'Pelaje aterciopelado único. Producción mixta de piel de alta calidad y carne.' },
    ],
    instalaciones: [
      { l: 'Jaula de reproducción', v: '80 × 50 × 40 cm; malla de 16×16 mm en el fondo' },
      { l: 'Jaula de engorde', v: '60 × 40 × 30 cm; de 5 a 6 gazapos por jaula' },
      { l: 'Ventilación', v: 'Tránsito de aire mínimo 0,5 m/s; evacuar el amoníaco' },
      { l: 'Comedero', v: 'Tolva galvanizada 200–300 g; 1 por jaula' },
      { l: 'Bebedero', v: 'Válvula automática (nipple) por jaula; 40 ml/min' },
    ],
    imgInstalaciones: [
      { src: IMG + 'INSTALACIONES PARA CONEJOS.JPG', cap: 'Instalaciones para cunicultura' },
      { src: IMG + 'COMEDEROS PARA CONEJOS.JPG', cap: 'Comederos para conejos' },
      { src: IMG + 'BEBEDERO AUTOMATICO PARA CONEJOS.JPG', cap: 'Bebedero automático para conejos' },
    ],
    nutricion: [
      { l: 'Fisiología', v: 'Monogástricos con digestión ciega. Hacen "Cecotrofia" obligatoria (doble pase)' },
      { l: 'Importancia', v: 'Fibra Bruta indispensable (>14-16%) para evitar parálisis intestinal' },
      { l: 'Alimento Base', v: 'Heno de follajes duros, alfalfa concentrada (pellet duro que desgasta sus dientes)' },
      { l: 'Lactancia', v: 'Una coneja preñada/lactante supera su ingesta normal de agua en enorme proporción' }
    ],
    reproduccion: [
      { l: 'Gestación', v: '30 a 32 días; camada esperada de 7 a 12 gazapos' },
      { l: 'El Nidal', v: 'Inserción 3–4 días antes de la fecha del parto' },
      { l: 'Cópula / Monta', v: 'Trasladar a la hembra hacia la jaula del macho; registrar fecha' },
      { l: 'Señales pre-parto', v: 'La hembra arranca pelo de su pecho para construir el nido' },
      { l: 'Destete', v: '28–35 días; peso mínimo 500 gramos al destete' },
    ],
    imgReproduccion: [
      { src: IMG + 'aparato reproductivo de conejo.JPG', cap: 'Aparato reproductivo del conejo' },
      { src: IMG + 'organos sexuales de coneja.JPG', cap: 'Órganos sexuales de la coneja' },
      { src: IMG + 'NIDALES PARA CONEJOS.JPG', cap: 'Nidales para maternidad en conejos' },
    ],
    enfermedades: [
      { nombre: 'Mixomatosis', tx: 'Sin cura, 100% de muertes. Nódulos purulentos gelatinosos y edemas', vacuna: 'Sí (Heteróloga vírica atenuada, obligatoria)', zoonotica: 'No' },
      { nombre: 'Enfermedad Hemorrágica Viral', tx: 'Fallo sistémico brutal multiorgánico sin posibilidad', vacuna: 'Sí (Anual, obligatoria en áreas de riesgo)', zoonotica: 'No' },
      { nombre: 'Sarna Psoróptica (Ótica)', tx: 'Acaricidas locales (gotas de aceite) o Ivermectina cutánea', vacuna: 'No (Ectoparásito invasivo de cerumen)', zoonotica: 'Extremadamente raras irritaciones temporales' }
    ]
  },
  {
    id: 'piscicultura', icon: '🐟', name: 'Piscicultura', desc: 'Tilapia · Trucha arcoíris · Cachama',
    razas: [
      { nombre: 'Tilapia Roja', img: IMG + 'PEZ TILAPIA ROJA ESPECIE.JPG', desc: 'Especie tropical de gran demanda comercial. Rápido crecimiento, tolerante a altas densidades y omnívora.' },
      { nombre: 'Trucha Arco Iris', img: IMG + 'PEZ TRUCHA ARCO IRIS ESPECIE.JPG', desc: 'Especie de agua fría. Alta calidad de carne. Requiere agua limpia y oxigenada (>7 mg/L de O₂).' },
      { nombre: 'Cachama', img: IMG + 'PEZ CACHAMA ESPECIE.JPG', desc: 'Especie nativa sudamericana. Omnívora y de rápido crecimiento. Muy popular en estanques de tierra.' },
      { nombre: 'Salmón', img: IMG + 'PEZ SALMON ESPECIE.JPG', desc: 'Especie de alto valor comercial. Requiere condiciones de agua muy controladas y alimentos especializados.' },
    ],
    instalaciones: [
      { l: 'Tipo de estanque', v: 'De tierra apisonada, concreto o geomembrana de HDPE' },
      { l: 'Dimensiones ideales', v: '500 a 1.000 m²; profundidad 0,8 a 1,5 metros' },
      { l: 'Sistema entrada agua', v: 'Tubo PVC con malla (2 mm) para filtrar sedimentos' },
      { l: 'Desagüe', v: 'Monje o telescópico con tubería PVC de 4 pulgadas' },
      { l: 'Aireadores', v: 'Paleta superficial o difusores de fondo (O₂ > 5 mg/L)' },
    ],
    imgInstalaciones: [
      { src: IMG + 'INSTALACIONES DE PECES.JPG', cap: 'Instalaciones generales para peces' },
      { src: IMG + 'INSTALACIONES PECES TRUCHAS.JPG', cap: 'Instalaciones para truchas' },
    ],
    nutricion: [
      { l: 'Densidad Proteínica (Trucha)', v: 'Carnívoras de aguas frías; >45% PC requerida' },
      { l: 'Dietas Base Tilapia', v: 'Formulaciones Omnívoras de extrudido flotante para mejor higiene en agua' },
      { l: 'Etapas de Alimentación', v: 'Alevinaje (Polvo 45%), Levante (Miga 38%), Ceba (Pellet 28%)' },
      { l: 'Periodicidad', v: 'Múltiple dosis (alevines 8x, gordos 2-3x al día con reloj o esparcidor)' }
    ],
    reproduccion: [
      { l: 'Manejo reproductivo', v: 'Inducción hormonal e incubación artificial de huevos' },
      { l: 'Estanques maternidad', v: 'Aislamiento de reproductores; redes contra aves' },
      { l: 'Alevinaje', v: 'Fase crítica; dietas en polvo de alta proteína' },
      { l: 'Reversión Sexual', v: 'En tilapias: hormona 17-alfa-metiltestosterona' },
      { l: 'El Desove', v: 'Ordeño manual (truchas) o en nidos naturales' },
    ],
    imgReproduccion: [
      { src: IMG + 'reproduccion de peces.JPG', cap: 'Reproducción de peces' },
      { src: IMG + 'anatomia pez macho.JPG', cap: 'Anatomía del pez macho' },
      { src: IMG + 'aparato reproductor pez hembra.JPG', cap: 'Aparato reproductor del pez hembra' },
    ],
    enfermedades: [
      { nombre: 'Estreptococosis (S. agalactiae)', tx: 'Enrofloxacina / Florfenicol empírico, bajando ración de cebo', vacuna: 'Sí (Inmersión de alevines masiva en etapas muy inmaduras)', zoonotica: 'Sí (Ciertas mutaciones infectan heridas en humanos bajo el agua)' },
      { nombre: 'Infecciones por Hongos (Saprolegnia)', tx: 'Baños de Cloruro de Sodio (Sal) al 1% a 3%, o Peróxido. Prohibido malasquita.', vacuna: 'No', zoonotica: 'No' },
      { nombre: 'Viremia Primaveral de la Carpa (VHS)', tx: 'Virus fulminante altamente contagioso. Sacrificio y cal a fondos de estanque entero', vacuna: 'Sí (Disponibilidad muy exclusiva y de manejo logístico complejo)', zoonotica: 'No' }
    ]
  },
];

// ─────────────────────────────────────────────
//  CONSTRUCCIÓN DEL HTML
// ─────────────────────────────────────────────
function buildHTML() {
  const main = document.getElementById('main-content');
  if (!main) return;
  main.innerHTML = '';

  ['g10', 'g11'].forEach(grado => {
    const panel = document.createElement('div');
    panel.id = grado;
    panel.className = 'grado-panel' + (grado === 'g10' ? ' active' : '');

    const container = document.createElement('div');

    // NAV DE ESPECIES
    const nav = document.createElement('div');
    nav.className = 'especie-nav';
    data.forEach((esp, idx) => {
      nav.innerHTML += `<button class="esp-btn ${idx === 0 ? 'active' : ''}" onclick="cambiarEspecie('${grado}','${esp.id}',this)">${esp.icon} ${esp.name}</button>`;
    });
    container.appendChild(nav);

    // PANELES DE CADA ESPECIE
    data.forEach((esp, idx) => {
      const p = document.createElement('div');
      p.id = `${grado}-${esp.id}`;
      p.className = 'especie-panel' + (idx === 0 ? ' active' : '');

      let htmlContenido = `
        <div class="especie-header">
          <div class="especie-icon">${esp.icon}</div>
          <div><h2>${esp.name}</h2><p>${esp.desc}</p></div>
        </div>
      `;

      if (grado === 'g10') {
        // RAZAS
        if (esp.razas && esp.razas.length) {
          htmlContenido += `
            <div class="razas-section print-hide">
              <h4>🐾 Selecciona una raza para ver su ficha visual</h4>
              <div class="razas-grid">
                ${esp.razas.map(r =>
            `<div class="raza-chip" onclick='abrirModal(${JSON.stringify(r)})'>
                    <img src="${r.img}" alt="${r.nombre}" onerror="this.style.display='none'">
                    ${r.nombre}
                  </div>`
          ).join('')}
              </div>
            </div>`;
        }

        // INSTALACIONES
        let imgsInst = esp.imgInstalaciones ? `<div class="sec-img-row">${esp.imgInstalaciones.map(i => `<div class="sec-img-box"><img src="${i.src}" alt="${i.cap}" onerror="this.parentElement.style.display='none'"><div class="sec-img-caption">${i.cap}</div></div>`).join('')}</div>` : '';
        let gridInst = esp.instalaciones ? `<div class="datos-grid">${esp.instalaciones.map(i => `<div class="dato-campo"><label>${i.l}</label><input class="valor" value="${i.v}" readonly></div>`).join('')}</div>` : '';

        htmlContenido += `
          <div class="secciones">
            <div class="seccion">
              <div class="sec-header open" onclick="toggleSec(this)">
                <span class="sec-title"><span class="sec-icon">🏗️</span> Instalaciones y Equipamiento Físico</span><span class="sec-arrow">▼</span>
              </div>
              <div class="sec-body open">
                ${imgsInst}
                ${gridInst}
              </div>
            </div>
          `;

        // NUTRICION
        let gridNut = esp.nutricion ? `<div class="datos-grid">${esp.nutricion.map(n => `<div class="dato-campo"><label>${n.l}</label><input class="valor" value="${n.v}" readonly></div>`).join('')}</div>` : '';
        htmlContenido += `
            <div class="seccion">
              <div class="sec-header open" onclick="toggleSec(this)">
                <span class="sec-title"><span class="sec-icon">🌾</span> Nutrición y Digestión Animal</span><span class="sec-arrow">▼</span>
              </div>
              <div class="sec-body open">
                ${gridNut}
              </div>
            </div>
          </div>`;
      }
      else {
        // GRADO 11: REPRODUCCION
        let imgsRepro = esp.imgReproduccion ? `<div class="sec-img-row">${esp.imgReproduccion.map(i => `<div class="sec-img-box"><img src="${i.src}" alt="${i.cap}" onerror="this.parentElement.style.display='none'"><div class="sec-img-caption">${i.cap}</div></div>`).join('')}</div>` : '';
        let gridRepro = esp.reproduccion ? `<div class="datos-grid">${esp.reproduccion.map(i => `<div class="dato-campo"><label>${i.l}</label><input class="valor" value="${i.v}" readonly></div>`).join('')}</div>` : '';

        htmlContenido += `
          <div class="secciones">
            <div class="seccion">
              <div class="sec-header open" onclick="toggleSec(this)">
                <span class="sec-title"><span class="sec-icon">🤱</span> Manejo y Fisiología Reproductiva</span><span class="sec-arrow">▼</span>
              </div>
              <div class="sec-body open">
                ${imgsRepro}
                ${gridRepro}
              </div>
            </div>
          `;

        // GRADO 11: ENFERMEDADES
        let gridEnf = '';
        if (esp.enfermedades && esp.enfermedades.length > 0) {
          gridEnf = `<div class="enf-grid">
                  ${esp.enfermedades.map(enf => `
                    <div class="enf-card">
                       <h4 class="enf-title">🔬 ${enf.nombre}</h4>
                       <div class="enf-body">
                          <div class="enf-dato"><span class="enf-label">Tratamiento Clínico:</span> <span class="enf-val tx">${enf.tx}</span></div>
                          <div class="enf-meta">
                             <span class="enf-badge ${enf.vacuna.toLowerCase().includes('sí') ? 'badge-ok' : 'badge-warn'}">💉 Vacuna: ${enf.vacuna}</span>
                             <span class="enf-badge ${enf.zoonotica.toLowerCase().includes('sí') ? 'badge-danger' : 'badge-safe'}">⚠️ Zoonótica: ${enf.zoonotica}</span>
                          </div>
                       </div>
                    </div>
                  `).join('')}
              </div>`;
        }

        htmlContenido += `
            <div class="seccion">
              <div class="sec-header open" onclick="toggleSec(this)">
                <span class="sec-title"><span class="sec-icon">🩺</span> Enfermedades y Patologías Clínicas</span><span class="sec-arrow">▼</span>
              </div>
              <div class="sec-body open" style="background:var(--crema-oscuro)">
                ${gridEnf}
              </div>
            </div>
          </div>`;
      }

      htmlContenido += `
        <div class="btn-bar print-hide">
          <button class="btn btn-print" onclick="window.print()">🖨️ Imprimir / Guardar Ficha PDF</button>
        </div>`;

      p.innerHTML = htmlContenido;
      container.appendChild(p);
    });

    panel.appendChild(container);
    main.appendChild(panel);
  });
}

// ─────────────────────────────────────────────
//  MODAL DE RAZAS
// ─────────────────────────────────────────────
function abrirModal(raza) {
  document.getElementById('modal-img').src = raza.img;
  document.getElementById('modal-img').alt = raza.nombre;
  document.getElementById('modal-nombre').textContent = raza.nombre;
  document.getElementById('modal-desc').textContent = raza.desc;
  document.getElementById('raza-modal-overlay').classList.add('open');
}
function cerrarModalBtn() {
  document.getElementById('raza-modal-overlay').classList.remove('open');
}
function cerrarModal(e) {
  if (e.target === document.getElementById('raza-modal-overlay')) cerrarModalBtn();
}

// ─────────────────────────────────────────────
//  NAVEGACIÓN
// ─────────────────────────────────────────────
function cambiarGrado(id, el) {
  document.querySelectorAll('.grado-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.grado-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  el.classList.add('active');
}
function cambiarEspecie(grado, especie, el) {
  const panel = document.getElementById(grado);
  panel.querySelectorAll('.especie-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(`${grado}-${especie}`).classList.add('active');
  el.closest('.especie-nav').querySelectorAll('.esp-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  if (window.qaInstance) {
    const espName = data.find(d => d.id === especie).name;
    window.qaInstance.setTopic(`${espName} (${grado === 'g10' ? '10°' : '11°'})`);
  }
}
function toggleSec(header) {
  header.classList.toggle('open');
  header.nextElementSibling.classList.toggle('open');
}

// ─────────────────────────────────────────────
//  FORO QA
// ─────────────────────────────────────────────
class QAModule {
  constructor() {
    this.currentTopic = 'Bovinos Leche (10°)';
    this.storageKey = 'pecuaria_qa_data_v2';
    this.questions = this.loadData();
    this.initUI();
  }
  loadData() { try { const d = localStorage.getItem(this.storageKey); return d ? JSON.parse(d) : {}; } catch (e) { return {}; } }
  saveData() { try { localStorage.setItem(this.storageKey, JSON.stringify(this.questions)); } catch (e) { } }
  setTopic(t) { this.currentTopic = t; document.getElementById('current-qa-topic').textContent = t; this.renderQuestions(); }
  initUI() {
    document.getElementById('qa-form').addEventListener('submit', e => { e.preventDefault(); this.handleSubmission(); });
    this.setTopic(this.currentTopic);
  }
  handleSubmission() {
    const author = document.getElementById('qa-author').value.trim();
    const text = document.getElementById('qa-question').value.trim();
    if (!author || !text) return;
    if (!this.questions[this.currentTopic]) this.questions[this.currentTopic] = [];
    this.questions[this.currentTopic].push({ id: Date.now(), author, text, date: new Date().toLocaleString('es-CO') });
    this.saveData();
    document.getElementById('qa-question').value = '';
    this.renderQuestions();
  }
  renderQuestions() {
    const list = document.getElementById('qa-list');
    list.innerHTML = '';
    const qs = this.questions[this.currentTopic] || [];
    if (!qs.length) { list.innerHTML = '<div class="empty-qa">Aún no hay preguntas. ¡Anímate a ser el primero!</div>'; return; }
    qs.forEach(q => {
      const item = document.createElement('div');
      item.className = 'qa-item';
      item.innerHTML = `<div class="qa-meta"><span class="qa-author">👤 ${q.author}</span><span>🕒 ${q.date}</span></div><div>${q.text}</div>`;
      list.prepend(item);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  buildHTML();
  window.qaInstance = new QAModule();
});