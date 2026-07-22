export const site = {
  /**
   * Logo: archivo en frontend/public/logo.png
   */
  logo: '/logo.png',
  name: 'Servicio Técnico Industrial JYI',
  tagline: 'Mecanizado en acero inoxidable y arreglos industriales',
  description:
    'Taller industrial con torno y maquinaria especializada. Más de 25 años trabajando el acero inoxidable y resolviendo piezas a medida.',
  /**
   * Imagen principal de la página de inicio (frontend/public/hero.png).
   * Para cambiarla, reemplaza ese archivo por otra foto con el mismo nombre.
   */
  heroImage: '/hero.png',
  owner: {
    name: 'Servicio Técnico Industrial JYI',
    experienceYears: 25,
    blurb:
      'Más de 25 años dedicados al oficio: torno, acero inoxidable y soluciones prácticas para quien necesita piezas que funcionen.',
  },
  location: {
    /** Dirección exacta del taller */
    address: 'Calle 103 # 31-25, Diamante 1, Bucaramanga, Santander, Colombia',
    city: 'Bucaramanga',
    hours: 'Lunes a sábado · 7:00 – 18:00',
    mapHint: 'Taller con acceso para carga y descarga de piezas.',
    /**
     * Solo funciona con enlaces de "Compartir → Insertar un mapa"
     * (deben empezar con https://www.google.com/maps/embed?pb=...).
     * El link normal de Maps o Street View da "rechazó la conexión".
     */
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3959!2d-73.1069477!3d7.093398!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e683f96c005ab45%3A0xaeaf9a2ad01f9c59!2sCl.%20103%20%23%2031-25%2C%20Sotomayor%2C%20Bucaramanga%2C%20Santander!5e0!3m2!1ses!2sco!4v1!5m2!1ses!2sco',
    mapsLink:
      'https://www.google.com/maps/place/Cl.+103+%23+31-25,+Sotomayor,+Bucaramanga,+Santander/@7.093398,-73.1069477,17z',
  },
  contact: {
    phone: '+57 314 312 2582',
    email: 'Luis-0615@hotmail.com',
    /** Solo dígitos con código de país (Colombia = 57) */
    whatsapp: '573143122582',
    scheduleNote: 'Respondemos consultas de cotización en horario laboral.',
  },
} as const

export type ProductCategory =
  | 'torneado'
  | 'inox'
  | 'reparacion'
  | 'fabricacion'

export type Product = {
  id: string
  name: string
  category: ProductCategory
  description: string
  /** Ruta en /public/catalog — reemplaza el archivo por la foto real */
  image: string
  featured?: boolean
}

export const categoryLabels: Record<ProductCategory, string> = {
  torneado: 'Torneado',
  inox: 'Acero inoxidable',
  reparacion: 'Reparación',
  fabricacion: 'Fabricación',
}

export const products: Product[] = [
  {
    id: 'bases-niveladoras',
    name: 'Bases niveladoras',
    category: 'fabricacion',
    description:
      'Bases niveladoras fabricadas a medida para equipos y maquinaria que requieren apoyo estable.',
    image: '/catalog/bases-niveladoras.png',
    featured: true,
  },
  {
    id: 'roscas-tuberia-conicas',
    name: 'Roscas de tubería cónicas',
    category: 'torneado',
    description:
      'Mecanizado de roscas cónicas para tubería, con ajuste preciso según muestra o especificación.',
    image: '/catalog/roscas-tuberia-conicas.png',
  },
  {
    id: 'roscas-especiales',
    name: 'Roscas especiales',
    category: 'torneado',
    description:
      'Roscas de paso especial fabricadas en torno cuando el estándar de mercado no alcanza.',
    image: '/catalog/roscas-especiales.png',
    featured: true,
  },
  {
    id: 'mantenimiento-ejes',
    name: 'Mantenimiento de ejes',
    category: 'reparacion',
    description:
      'Recuperación y mantenimiento de ejes: torneado, ajuste y restauración de tolerancias.',
    image: '/catalog/mantenimiento-ejes.png',
    featured: true,
  },
  {
    id: 'niveladores',
    name: 'Niveladores',
    category: 'fabricacion',
    description:
      'Niveladores mecanizados para asentar y nivelar equipos en taller o planta.',
    image: '/catalog/niveladores.png',
  },
  {
    id: 'mecanizado-poleas',
    name: 'Mecanizado de poleas',
    category: 'torneado',
    description:
      'Mecanizado y ajuste de poleas para transmisión, según medida o pieza de referencia.',
    image: '/catalog/mecanizado-poleas.png',
  },
  {
    id: 'rectificado-discos-campanas',
    name: 'Rectificado de discos y campanas',
    category: 'reparacion',
    description:
      'Rectificado de discos y campanas para recuperar superficie de fricción y buen asiento.',
    image: '/catalog/rectificado-discos-campanas.png',
  },
  {
    id: 'pasamanos-paredes',
    name: 'Pasamanos para paredes',
    category: 'fabricacion',
    description:
      'Fabricación e instalación de pasamanos para paredes, con acabado listo para montaje.',
    image: '/catalog/pasamanos-paredes.png',
  },
  {
    id: 'mantenimiento-cortalozas',
    name: 'Mantenimiento de cortalozas',
    category: 'reparacion',
    description:
      'Mantenimiento y reparación de cortalozas: ajuste, recuperación de piezas y puesta a punto.',
    image: '/catalog/mantenimiento-cortalozas.png',
  },
  {
    id: 'secretarias-cana-pesca',
    name: 'Secretarias para caña de pesca',
    category: 'fabricacion',
    description:
      'Fabricación de secretarias para caña de pesca, mecanizadas según medida del cliente.',
    image: '/catalog/secretarias-cana-pesca.png',
  },
  {
    id: 'seguro-puertas-piso',
    name: 'Seguro de puertas de piso',
    category: 'fabricacion',
    description:
      'Seguros para puertas de piso fabricados a medida, con ajuste firme y durable.',
    image: '/catalog/seguro-puertas-piso.png',
  },
  {
    id: 'maquina-moler-maiz',
    name: 'Máquina para moler maíz',
    category: 'fabricacion',
    description:
      'Fabricación y armado de máquina para moler maíz, con partes mecanizadas en el taller.',
    image: '/catalog/maquina-moler-maiz.png',
  },
  {
    id: 'mantenimiento-rolleras',
    name: 'Mantenimiento de rolleras',
    category: 'reparacion',
    description:
      'Mantenimiento de rolleras: revisión, mecanizado de componentes y recuperación de desgaste.',
    image: '/catalog/mantenimiento-rolleras.png',
  },
  {
    id: 'fabricacion-repuestos',
    name: 'Fabricación de repuestos',
    category: 'fabricacion',
    description:
      'Repuestos mecanizados a partir de muestra o plano cuando la pieza original ya no se consigue.',
    image: '/catalog/fabricacion-repuestos.png',
    featured: true,
  },
  {
    id: 'fabricacion-ejes',
    name: 'Fabricación de ejes',
    category: 'torneado',
    description:
      'Ejes fabricados en torno a medida, listos para montaje en equipos y maquinaria.',
    image: '/catalog/fabricacion-ejes.png',
  },
  {
    id: 'mecanizado-sobre-medidas',
    name: 'Mecanizado sobre medidas',
    category: 'torneado',
    description:
      'Mecanizado de piezas según medidas del cliente, con control de ajuste y acabado.',
    image: '/catalog/mecanizado-sobre-medidas.png',
  },
  {
    id: 'pivote-puertas-inox',
    name: 'Pivote para puertas en acero inoxidable',
    category: 'inox',
    description:
      'Pivote para puertas fabricado en acero inoxidable, resistente a humedad y uso continuo.',
    image: '/catalog/pivote-puertas-inox.png',
  },
]
