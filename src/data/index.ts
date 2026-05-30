import { Translations, GaleriaImage } from '../types'
import { PredicacionesPage } from '../pages/PredicacionesPage';
import { FaPhone } from 'react-icons/fa';

export const traducciones: Translations = {
  es: {
    titulo: 'TABERNÁCULO MALAQUIAS 4',
    ubicacion: 'Ubicación',
    predicaciones: 'Predicaciones Grabadas',
    galeria: 'Galería',
    doctrina: 'Sobre nosotros',
    pastor: 'Acerca del Pastor',
    dudas: 'Contactar',
    registro: 'Registro',
    contactoTexto: '¿Tienes preguntas? Contáctanos por WhatsApp:',
    enviar: 'Enviar',
    footer: '© 2025 Iglesia Malaquías 4 - Todos los derechos reservados',
    navInicio: 'Inicio',
    navPredicaciones: 'Predicaciones',
    navGaleria: 'Galería',
    navServicios: 'Servicios',
    navSobreNosotros: 'Sobre nosotros',
    navPastor: 'Acerca del Pastor',
    navRegistro: 'Registro',
    navOtros: 'Contacto',
  },
  en: {
    titulo: 'TABERNACLE MALACHI 4',
    ubicacion: 'Location',
    predicaciones: 'Recorded Sermons',
    galeria: 'Gallery',
    doctrina: 'About us',
    pastor: 'About the Pastor',
    dudas: 'Contact',
    registro: 'Register',
    contactoTexto: 'Do you have questions? Contact us on WhatsApp:',
    enviar: 'Send',
    footer: '© 2025 Malachi 4 Church - All rights reserved',
    navInicio: 'Home',
    navPredicaciones: 'Sermons',
    navGaleria: 'Gallery',
    navServicios: 'Services',
    navSobreNosotros: 'About Us',
    navPastor: 'About the Pastor',
    navRegistro: 'Register',
    navOtros: 'Contact',
  },
  fr: {
    titulo: 'TABERNACLE MALACHIE 4',
    ubicacion: 'Emplacement',
    predicaciones: 'Prédications Enregistrées',
    galeria: 'Galerie',
    doctrina: 'À propos de nous',
    pastor: 'À propos du Pasteur',
    dudas: 'Contact',
    registro: 'Inscription',
    contactoTexto: 'Avez-vous des questions ? Contactez-nous via WhatsApp :',
    enviar: 'Envoyer',
    footer: '© 2025 Église Malachie 4 - Tous droits réservés',
    navInicio: 'Accueil',
    navPredicaciones: 'Prédications',
    navGaleria: 'Galerie',
    navServicios: 'Services',
    navSobreNosotros: 'À propos de nous',
    navPastor: 'À propos du Pasteur',
    navRegistro: 'Inscription',
    navOtros: 'Contact',
  },
}

export const predicaciones = [
  { id: 1, predicador: 'Miguel',    nombre: 'Predicador: Miguel',                 tema: 'Salvación',                         imagen: 'image/Miguel.jpg',   audio: 'audios/audio1.mp3', youtubeId: 'JDE_JWaGH8A', comentarios: 0 },
  { id: 2, predicador: 'Ono',       nombre: 'Predicador: Onofre Masaha',           tema: 'Esperanza',                        imagen: 'image/ono-1.jpg',    audio: 'audios/audio2.mp3', youtubeId: 'dQw4w9WgXcQ', comentarios: 1 },
  { id: 3, predicador: 'Co-Pastor', nombre: 'Co-Pastor: Octavio Ndong', tema: 'Fidelidad',                        imagen: 'image/co-past1.jpg', audio: 'audios/audio1.mp3', youtubeId: 'wokoTjBx4go', comentarios: 0 },
  { id: 4, predicador: 'Jose M',    nombre: 'Predicador: Jose Miguel Etoho',       tema: 'Una Iglesia dirigida por Jezabel', imagen: 'image/etoo.jpg',     audio: 'audios/audio1.mp3', youtubeId: 'wokoTjBx4go', comentarios: 0 },
  { id: 5, predicador: 'Pastor',    nombre: 'Predicador: Rv Jacinto Mba Micha',    tema: 'Fe',                               imagen: 'image/pas.jpg',      audio: 'audios/audio1.mp3', youtubeId: 'aASyAGW7vbc', comentarios: 0 },
  { id: 6, predicador: 'Zacarias',  nombre: 'Predicador: Zacarias ',   tema: 'La fe es nuestra victoria',          imagen: 'image/za.jpg',       audio: 'audios/audio1.mp3', youtubeId: 'aASyAGW7vbc', comentarios: 0 },
]

export const horarios = [
  { dia: 'Domingo',   horario: '17:00 - 20:00', tipo: 'Culto de enseñanza' },
  { dia: 'Miércoles', horario: '17:00 - 20:00', tipo: 'Culto de enseñanza' },
  { dia: 'Jueves',    horario: '17:00 - 20:00', tipo: 'Culto de ayuno y oración' },
  { dia: 'Viernes',   horario: '17:00 - 20:00', tipo: 'Culto de enseñanza' },
]

export const estadisticas = [
  { valor: '500+', label: 'Miembros Activos' },
  { valor: '25',   label: 'Años de Ministerio' },
  { valor: '150+', label: 'Predicaciones' },
  { valor: '1',    label: 'Ministerio' },
]

export const testimonios = [
  { texto: 'Mi vida cambió completamente cuando acepté a Jesús en esta iglesia. Ahora tengo paz y propósito.',    autor: 'Aniceto Ndong' },
  { texto: 'La comunidad aquí es como una familia. Encontré apoyo y amor en cada hermano y hermana.',             autor: 'Baltazar Nvo' },
  { texto: 'Las predicaciones me han enseñado a conocer mejor a Dios y a vivir conforme a Su Palabra.',           autor: 'Antonia Nnegue' },
  { texto: ' Mi vida ha cambiado despues de recibir al señor',                                                    autor: 'Felisa Mibuy'},
  { texto: ' MI vida ha cambiado desde que fui bautizada',                                                        autor: 'Adelina Ayang'}, 
]

export const galeriaImages: GaleriaImage[] = [
  { src: 'image/evento1.jpg', alt: 'Evento 1' },
  { src: 'image/evento2.jpg', alt: 'Evento 2' },
  { src: 'image/Jesus.jpg',   alt: 'Evento 3' },
  { src: 'image/ig3.jpg',     alt: 'Evento 4' },
  { src: 'image/Miguel.jpg',  alt: 'Evento 5' },
  { src: 'image/JoR.jpg',     alt: 'Evento 6' },
  { src: 'image/ZM.jpg',      alt: 'Evento 7' },
  { src: 'image/JF.jpg',      alt: 'Evento 8' },
  { src: 'image/ig1.jpg',     alt: 'Evento 9' },
  { src: 'image/ig2.jpg',     alt: 'Evento 10' },
  { src: 'image/JR.jpg',      alt: 'Evento 11' },
  { src: 'image/bau1.jpg',    alt: 'Evento 12' },
  { src: 'image/nom.jpg',     alt: 'evento 13'},

]

export const predicadoresServicio = [
  { nombre: 'Co-Pastor',     imagen: 'image/co-pastor.jpg' },
  { nombre: 'Onofre Masaha', imagen: 'image/ono-1.jpg' },
  { nombre: 'Miguel',        imagen: 'image/Miguel.jpg' },
  { nombre: 'Zacarias',      imagen: 'image/za.jpg' },
]

export const pastorAlbum: GaleriaImage[] = [
  { src: 'image/Pas.jpg',      alt: 'Pastor en evento 1' },
  { src: 'image/Miguel.jpg',   alt: 'Pastor con Miguel' },
  { src: 'image/co-past1.jpg', alt: 'Pastor con Co-Pastor' },
  { src: 'image/Jesus.jpg',    alt: 'Pastor en adoración' },
  { src: 'image/JoR.jpg',      alt: 'Pastor en reunión' },
  { src: 'image/ZM.jpg',       alt: 'Pastor con feligreses' },
]

export const bodas: { nombre: string; imagenes: GaleriaImage[] }[] = [
  {
    nombre: 'Jacinto y Florida',
    imagenes: [
      { src: 'image/JF.jpg', alt: 'Jacinto y Florida' },
      { src: 'image/JF.jpg', alt: 'Jacinto y Florida 2' },
    ],
  },
  {
    nombre: 'Zacarias y Marta Reyes',
    imagenes: [
      { src: 'image/ZM.jpg',  alt: 'Zacarias y Marta' },
      { src: 'image/ZM2.jpg', alt: 'Zacarias y Marta 2' },
    ],
  },
  {
    nombre: 'Juan Esono y Rosa',
    imagenes: [
      { src: 'image/JR.jpg',  alt: 'Juan Esono' },
      { src: 'image/JoR.jpg', alt: 'Rosa' },
    ],
  },

  {
    nombre: 'Agapito y Crstobalna',
    imagenes: [
      { src: 'image/jpg', alt: 'Agapito'},
      {src: 'image/jpg', alt: 'Roasa'},
    ]  
  }
]
