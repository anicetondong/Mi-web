# Tabernáculo Malaquías 4 — React + TypeScript

## Cómo ejecutar

### 1. Instalar dependencias
```bash
npm install
```

### 2. Copiar tus archivos en la carpeta public/
```
public/
  image/     ← todas tus imágenes (.jpg, .png)
  audios/    ← tus audios (.mp3)
  video/     ← video de fondo (fondo.mp4) si tienes
```

### 3. Iniciar en desarrollo
```bash
npm run dev
```
Abre http://localhost:3000

### 4. Compilar para producción
```bash
npm run build
```

## Estructura
```
src/
  types/index.ts
  data/index.ts
  hooks/useLanguage.tsx  useLightbox.ts
  components/  Header  Nav  Footer  Lightbox  GaleriaScroll  ChatWidget
  pages/       Home  Galeria  Pastor  Doctrina  Servicios  Bodas
               Cantores  Predicaciones  Dudas  Entrevistas  EscuelaDominical
  App.tsx
  main.tsx
  index.css
```

## Rutas
| Ruta | Página |
|------|--------|
| / | Inicio |
| /galeria | Galería |
| /pastor | Pastor |
| /doctrina | Sobre nosotros |
| /servicios | Servicios |
| /bodas | Bodas |
| /predicaciones | Predicaciones |
| /dudas | Contacto |
| /cantores | Cantores |
| /entrevistas | Entrevistas |
| /escuela-dominical | Escuela Dominical |
