/* ===========================================================
   RAÍZ FIEL — Datos de demostración
   Todo el contenido es ficticio, con fines de portafolio (NCTS).
   =========================================================== */

const ANIMALES = [
  {
    id: "a01", tipo: "Perro", nombre: "Rocco", raza: "Mestizo de Labrador",
    edad: "1 año", sexo: "Macho", tamano: "Grande", estado: "disponible",
    cuidado: "Medio", espacio: "Casa con patio", familia: "Excelente con niños",
    precio: 3800, etiqueta: "Ideal para familias", img: "assets/images/animals/perro.svg",
    desc: "Juguetón y leal, disfruta de paseos largos y aprende comandos básicos con facilidad."
  },
  {
    id: "a02", tipo: "Gato", nombre: "Luna", raza: "Mestizo de pelo corto",
    edad: "2 años", sexo: "Hembra", tamano: "Mediano", estado: "disponible",
    cuidado: "Bajo", espacio: "Departamento o casa", familia: "Buena con niños mayores",
    precio: 2500, etiqueta: "Tranquilo", img: "assets/images/animals/gato.svg",
    desc: "Independiente y cariñosa a su ritmo, se adapta bien a espacios pequeños."
  },
  {
    id: "a03", tipo: "Conejo", nombre: "Café", raza: "Holland Lop",
    edad: "8 meses", sexo: "Macho", tamano: "Pequeño", estado: "reservado",
    cuidado: "Medio", espacio: "Jaula amplia + área de juego", familia: "Buena con supervisión",
    precio: 1600, etiqueta: "Principiante", img: "assets/images/animals/conejo.svg",
    desc: "Curioso y dócil, ideal para quienes buscan su primera mascota de conejo."
  },
  {
    id: "a04", tipo: "Hámster", nombre: "Nuez", raza: "Sirio dorado",
    edad: "4 meses", sexo: "Hembra", tamano: "Pequeño", estado: "disponible",
    cuidado: "Bajo", espacio: "Jaula individual", familia: "Ideal con supervisión infantil",
    precio: 450, etiqueta: "Principiante", img: "assets/images/animals/hamster.svg",
    desc: "Activa durante la tarde-noche, perfecta para un primer acercamiento a roedores."
  },
  {
    id: "a05", tipo: "Cuyo o cobaya", nombre: "Canela", raza: "Peruano",
    edad: "6 meses", sexo: "Hembra", tamano: "Pequeño", estado: "disponible",
    cuidado: "Medio", espacio: "Jaula amplia, mejor en pareja", familia: "Excelente con niños",
    precio: 900, etiqueta: "Ideal para familias", img: "assets/images/animals/cuyo.svg",
    desc: "Sociable y vocal, se lleva mejor acompañada de otro cuyo."
  },
  {
    id: "a06", tipo: "Jerbo", nombre: "Kiwi", raza: "Mongol",
    edad: "5 meses", sexo: "Macho", tamano: "Pequeño", estado: "disponible",
    cuidado: "Medio", espacio: "Terrario con sustrato profundo", familia: "Buena con supervisión",
    precio: 500, etiqueta: "Activo", img: "assets/images/animals/jerbo.svg",
    desc: "Enérgico y excavador, disfruta de un terrario enriquecido con túneles."
  },
  {
    id: "a07", tipo: "Ratón doméstico", nombre: "Pixel", raza: "Fancy mouse",
    edad: "3 meses", sexo: "Macho", tamano: "Pequeño", estado: "disponible",
    cuidado: "Bajo", espacio: "Jaula pequeña bien ventilada", familia: "Recomendado para jóvenes y adultos",
    precio: 350, etiqueta: "Principiante", img: "assets/images/animals/raton.svg",
    desc: "Pequeño y ágil, requiere manejo suave y frecuente para socializar bien."
  },
  {
    id: "a08", tipo: "Rata doméstica", nombre: "Simona", raza: "Dumbo rat",
    edad: "4 meses", sexo: "Hembra", tamano: "Pequeño", estado: "disponible",
    cuidado: "Bajo", espacio: "Jaula multinivel", familia: "Muy sociable con la familia",
    precio: 500, etiqueta: "Tranquilo", img: "assets/images/animals/rata.svg",
    desc: "Inteligente y afectuosa, se vincula rápido con quien la cuida."
  },
  {
    id: "a09", tipo: "Hurón doméstico", nombre: "Milo", raza: "Hurón doméstico",
    edad: "1 año", sexo: "Macho", tamano: "Mediano", estado: "proximamente",
    cuidado: "Alto", espacio: "Jaula grande + tiempo libre diario", familia: "Requiere supervisión con niños pequeños",
    precio: 4500, etiqueta: "Requiere experiencia", img: "assets/images/animals/huron.svg",
    desc: "Curioso y juguetón, necesita estímulo diario y un espacio a prueba de escapes."
  },
  {
    id: "a10", tipo: "Canario", nombre: "Sol", raza: "Canario Timbrado",
    edad: "8 meses", sexo: "Macho", tamano: "Pequeño", estado: "disponible",
    cuidado: "Bajo", espacio: "Jaula alta con perchas", familia: "Ideal como primera ave",
    precio: 1200, etiqueta: "Tranquilo", img: "assets/images/animals/canario.svg",
    desc: "Canto suave y constante, agradece luz natural y rutinas estables."
  },
  {
    id: "a11", tipo: "Periquito", nombre: "Azul", raza: "Periquito australiano",
    edad: "6 meses", sexo: "Macho", tamano: "Pequeño", estado: "disponible",
    cuidado: "Bajo", espacio: "Jaula amplia horizontal", familia: "Ideal para familias",
    precio: 850, etiqueta: "Activo", img: "assets/images/animals/periquito.svg",
    desc: "Vivaz y curioso, puede aprender a imitar sonidos con paciencia."
  },
  {
    id: "a12", tipo: "Cacatúa doméstica", nombre: "Bianca", raza: "Ninfa",
    edad: "1 año", sexo: "Hembra", tamano: "Mediano", estado: "reservado",
    cuidado: "Alto", espacio: "Jaula grande + estímulo diario", familia: "Vínculo fuerte, requiere tiempo",
    precio: 3200, etiqueta: "Requiere experiencia", img: "assets/images/animals/cacatua.svg",
    desc: "Afectuosa y expresiva, agradece interacción diaria y compañía constante."
  },
  {
    id: "a13", tipo: "Agapornis", nombre: "Coco y Nube", raza: "Agapornis roseicollis",
    edad: "7 meses", sexo: "Pareja", tamano: "Pequeño", estado: "disponible",
    cuidado: "Medio", espacio: "Jaula amplia en pareja", familia: "Mejor en pareja, buena con la familia",
    precio: 1400, etiqueta: "Ideal para familias", img: "assets/images/animals/agapornis.svg",
    desc: "Se entregan en pareja para mantener su bienestar social y equilibrio."
  },
  {
    id: "a14", tipo: "Pez betta", nombre: "Fuego", raza: "Betta splendens",
    edad: "5 meses", sexo: "Macho", tamano: "Pequeño", estado: "disponible",
    cuidado: "Bajo", espacio: "Acuario individual de 10L o más", familia: "Ideal como primera experiencia acuática",
    precio: 280, etiqueta: "Principiante", img: "assets/images/animals/betta.svg",
    desc: "De aletas vistosas, vive solo en su propio espacio, sin otros bettas."
  },
  {
    id: "a15", tipo: "Pez dorado", nombre: "Momo", raza: "Goldfish común",
    edad: "6 meses", sexo: "Macho", tamano: "Mediano", estado: "disponible",
    cuidado: "Medio", espacio: "Acuario amplio con filtro", familia: "Ideal para familias con acuario",
    precio: 200, etiqueta: "Principiante", img: "assets/images/animals/dorado.svg",
    desc: "Longevo y resistente, crece más de lo esperado con buen mantenimiento."
  },
  {
    id: "a16", tipo: "Pez guppy", nombre: "Grupo Arcoíris", raza: "Guppy",
    edad: "3 meses", sexo: "Mixto", tamano: "Pequeño", estado: "disponible",
    cuidado: "Bajo", espacio: "Acuario comunitario", familia: "Excelente en grupo",
    precio: 450, etiqueta: "Principiante", img: "assets/images/animals/guppy.svg",
    desc: "Se entregan en grupo de cinco, coloridos y de fácil cuidado en comunidad."
  },
  {
    id: "a17", tipo: "Tortuga doméstica", nombre: "Coraza", raza: "Tortuga de tierra permitida",
    edad: "2 años", sexo: "Hembra", tamano: "Mediano", estado: "proximamente",
    cuidado: "Alto", espacio: "Terrario o patio con resguardo", familia: "Compromiso a largo plazo",
    precio: 2800, etiqueta: "Requiere experiencia", img: "assets/images/animals/tortuga.svg",
    desc: "Especie de cría legal y permitida, con expectativa de vida muy larga."
  },
  {
    id: "a18", tipo: "Gecko leopardo", nombre: "Mango", raza: "Criado en cautiverio",
    edad: "10 meses", sexo: "Macho", tamano: "Pequeño", estado: "disponible",
    cuidado: "Medio", espacio: "Terrario con control de temperatura", familia: "Manejo tranquilo, no apto para manipulación constante",
    precio: 1900, etiqueta: "Requiere experiencia", img: "assets/images/animals/gecko.svg",
    desc: "Dócil y de hábitos nocturnos, necesita un terrario con gradiente térmico."
  },
  {
    id: "a19", tipo: "Gallina doméstica", nombre: "Pepita", raza: "Gallina ponedora",
    edad: "5 meses", sexo: "Hembra", tamano: "Mediano", estado: "disponible",
    cuidado: "Medio", espacio: "Gallinero con corral", familia: "Ideal para patios grandes",
    precio: 600, etiqueta: "Ideal para familias", img: "assets/images/animals/gallina.svg",
    desc: "Tranquila y productiva, se adapta bien a la vida en patio o rancho."
  },
  {
    id: "a20", tipo: "Pato doméstico", nombre: "Remo", raza: "Pato Pekín",
    edad: "4 meses", sexo: "Macho", tamano: "Mediano", estado: "disponible",
    cuidado: "Medio", espacio: "Espacio exterior con acceso a agua", familia: "Requiere espacio abierto",
    precio: 700, etiqueta: "Activo", img: "assets/images/animals/pato.svg",
    desc: "Sociable en grupo, necesita área exterior amplia y una fuente de agua."
  }
];

const PRODUCTOS = [
  { id: "p01", nombre: "Alimento premium para perro adulto", categoria: "Alimentos", precio: 620, precioAnterior: null, rating: 4.8, icon: "assets/images/products/alimento.svg" },
  { id: "p02", nombre: "Alimento natural para gato", categoria: "Alimentos", precio: 540, precioAnterior: 610, rating: 4.7, icon: "assets/images/products/alimento.svg" },
  { id: "p03", nombre: "Mezcla de semillas para aves", categoria: "Alimentos", precio: 180, precioAnterior: null, rating: 4.6, icon: "assets/images/products/alimento.svg" },
  { id: "p04", nombre: "Collar ajustable acolchado", categoria: "Collares", precio: 280, precioAnterior: null, rating: 4.7, icon: "assets/images/products/collar.svg" },
  { id: "p05", nombre: "Collar reflectante para paseos nocturnos", categoria: "Collares", precio: 320, precioAnterior: 380, rating: 4.5, icon: "assets/images/products/collar.svg" },
  { id: "p06", nombre: "Correa retráctil resistente", categoria: "Correas", precio: 450, precioAnterior: null, rating: 4.6, icon: "assets/images/products/correa.svg" },
  { id: "p07", nombre: "Correa acolchada de mano corta", categoria: "Correas", precio: 260, precioAnterior: null, rating: 4.4, icon: "assets/images/products/correa.svg" },
  { id: "p08", nombre: "Cama ortopédica para perros grandes", categoria: "Camas", precio: 890, precioAnterior: 1050, rating: 4.9, icon: "assets/images/products/cama.svg" },
  { id: "p09", nombre: "Cama acolchada para gatos", categoria: "Camas", precio: 420, precioAnterior: null, rating: 4.7, icon: "assets/images/products/cama.svg" },
  { id: "p10", nombre: "Transportadora rígida para viajes", categoria: "Transportadoras", precio: 950, precioAnterior: null, rating: 4.6, icon: "assets/images/products/transportadora.svg" },
  { id: "p11", nombre: "Bolso transportador para mascotas pequeñas", categoria: "Transportadoras", precio: 680, precioAnterior: 760, rating: 4.5, icon: "assets/images/products/transportadora.svg" },
  { id: "p12", nombre: "Set de juguetes interactivos", categoria: "Juguetes", precio: 340, precioAnterior: null, rating: 4.8, icon: "assets/images/products/juguete.svg" },
  { id: "p13", nombre: "Rueda de ejercicio silenciosa", categoria: "Juguetes", precio: 260, precioAnterior: null, rating: 4.6, icon: "assets/images/products/juguete.svg" },
  { id: "p14", nombre: "Comedero antiahogo para perros", categoria: "Comederos", precio: 310, precioAnterior: null, rating: 4.7, icon: "assets/images/products/comedero.svg" },
  { id: "p15", nombre: "Comedero doble acero inoxidable", categoria: "Comederos", precio: 250, precioAnterior: 290, rating: 4.5, icon: "assets/images/products/comedero.svg" },
  { id: "p16", nombre: "Bebedero automático con filtro", categoria: "Bebederos", precio: 520, precioAnterior: null, rating: 4.8, icon: "assets/images/products/bebedero.svg" },
  { id: "p17", nombre: "Bebedero colgante para roedores", categoria: "Bebederos", precio: 140, precioAnterior: null, rating: 4.4, icon: "assets/images/products/bebedero.svg" },
  { id: "p18", nombre: "Kit de higiene y cepillado", categoria: "Higiene", precio: 380, precioAnterior: 430, rating: 4.7, icon: "assets/images/products/higiene.svg" },
  { id: "p19", nombre: "Shampoo natural hipoalergénico", categoria: "Higiene", precio: 220, precioAnterior: null, rating: 4.6, icon: "assets/images/products/higiene.svg" },
  { id: "p20", nombre: "Chaleco de paseo acolchado", categoria: "Accesorios", precio: 480, precioAnterior: null, rating: 4.5, icon: "assets/images/products/accesorio.svg" },
  { id: "p21", nombre: "Placa de identificación grabada", categoria: "Accesorios", precio: 150, precioAnterior: null, rating: 4.8, icon: "assets/images/products/accesorio.svg" },
  { id: "p22", nombre: "Suplemento articular para mascotas mayores", categoria: "Cuidados", precio: 460, precioAnterior: 520, rating: 4.6, icon: "assets/images/products/cuidado.svg" },
  { id: "p23", nombre: "Botiquín básico de primeros auxilios", categoria: "Cuidados", precio: 390, precioAnterior: null, rating: 4.7, icon: "assets/images/products/cuidado.svg" }
];
