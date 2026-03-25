export type Language = 'es' | 'en' | 'fr'

export interface Translation {
  titulo: string
  ubicacion: string
  predicaciones: string
  galeria: string
  doctrina: string
  pastor: string
  dudas: string
  registro: string
  contactoTexto: string
  enviar: string
  footer: string
  navInicio: string
  navPredicaciones: string
  navGaleria: string
  navServicios: string
  navSobreNosotros: string
  navPastor: string
  navRegistro: string
  navOtros: string
}

export interface Translations {
  es: Translation
  en: Translation
  fr: Translation
}

export interface GaleriaImage {
  src: string
  alt: string
}

export interface ChatMessage {
  text: string
  type: 'user' | 'bot'
}
