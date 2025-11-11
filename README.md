# Todo List Node.js + MySQL + Pug

Esta aplicación es una lista de tareas (Todo List) construida con Node.js, conectada a una base de datos MySQL local (`sgc_prueba`, usuario `root`, sin contraseña) y utiliza Pug como motor de plantillas para la interfaz.

## Instalación

1. Instala las dependencias:
   ```
   npm install
   ```
2. Asegúrate de tener MySQL corriendo y la base de datos `sgc_prueba` creada.

## Uso

1. Inicia la aplicación:
   ```
   npm start
   ```
2. Abre tu navegador en [http://localhost:3000](http://localhost:3000)

## Estructura básica
- `app.js`: Archivo principal de la aplicación.
- `routes/`: Rutas de la aplicación.
- `views/`: Plantillas Pug.
- `public/`: Archivos estáticos (CSS, JS).

## Notas
- Usuario MySQL: `root` (sin contraseña)
- Base de datos: `sgc_prueba`
