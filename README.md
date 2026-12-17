<p align="center">
  <img src="assets/cabecera.png" alt="AJAX · DAW · Bloque 2 · Práctica 1 · 09 ejercicios" width="100%">
</p>
<p align="center">
  <img src="https://img.shields.io/badge/JAVASCRIPT-000000?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript">
  <img src="https://img.shields.io/badge/XMLHTTPREQUEST-000000?style=flat-square" alt="XMLHttpRequest">
  <img src="https://img.shields.io/badge/PHP-000000?style=flat-square&logo=php&logoColor=white" alt="PHP">
  <img src="https://img.shields.io/badge/BASH-000000?style=flat-square&logo=gnubash&logoColor=white" alt="Bash">
  <img src="https://img.shields.io/badge/●%20NOTHING%20HUD-D71921?style=flat-square" alt="Nothing HUD">
</p>
<p align="center"><code>[ DAW ] · [ DESARROLLO WEB EN ENTORNO CLIENTE ] · [ BLOQUE 2 · PRÁCTICA 1 ]</code></p>
<img src="assets/separador.svg" width="100%" alt="">
## ◉ &nbsp;`00` &nbsp;Qué es esto
 
Repositorio con los ejercicios de **Ajax** de la práctica del bloque 2. Cada ejercicio hace peticiones asíncronas con `XMLHttpRequest` (texto, HTML, imágenes, XML, JS, PHP y JSON) **sin recargar la página**.
 
Todos comparten el mismo estilo, `css/nothing-hud.css`, inspirado en el HUD de **Nothing**: fondo negro, rejilla de puntos, tarjetas de cristal con grano, tipografía de matriz de puntos y el rojo como único color de acento.
 
<img src="assets/separador.svg" width="100%" alt="">
## ◉ &nbsp;`01` &nbsp;Ejercicios
 
|   `Nº`   | Ejercicio                                     | Técnica                                              | Archivos de datos                |
| :------: | --------------------------------------------- | ---------------------------------------------------- | -------------------------------- |
| **`01`** | [Mostrar fichero de texto](ejercicio-01/)     | `responseText` · `readyState == 4` · `status == 200` | `datos.txt`                      |
| **`02`** | [Cargar páginas con enlaces](ejercicio-02/)   | `preventDefault()` + HTML parcial                    | `inicio.html` · `servicios.html` |
| **`03`** | [Cambio de imagen](ejercicio-03/)             | `responseType = "blob"`                              | `imagen-1.svg` · `imagen-2.svg`  |
| **`04`** | [Leer un XML](ejercicio-04/)                  | `responseXML` + DOM                                  | `practica.xml`                   |
| **`05`** | [Ejecutar JavaScript recibido](ejercicio-05/) | `eval()`                                             | `codigo.js`                      |
| **`06`** | [Fecha del sistema con PHP](ejercicio-06/)    | PHP sin parámetros                                   | `fecha.php`                      |
| **`07`** | [Tabla de multiplicar con PHP](ejercicio-07/) | `GET` con parámetros · error `400`                   | `tabla.php`                      |
| **`08`** | [Mostrar fichero JSON](ejercicio-08/)         | `JSON.parse()`                                       | `modulos.json`                   |
| **`09`** | [Logo de espera](ejercicio-09/)               | GIF de carga · `readyState` en directo               | `espera.php` · `cargando.gif`    |
 
<img src="assets/separador.svg" width="100%" alt="">
## ◉ &nbsp;`02` &nbsp;Estructura
 
```text
ejercicios-ajax-dec/
├── css/
│   └── nothing-hud.css      ← un único CSS para todos los ejercicios
├── plantilla/
│   ├── index.html           ← con marcadores {{NUMERO}} {{TITULO}} {{DESCRIPCION}}
│   └── script.js            ← peticionXhr(), peticionFetch(), mostrarMensaje()…
├── crear-ejercicio.sh       ← crea una carpeta nueva a partir de la plantilla
├── ejercicio-01/ … ejercicio-09/
│   ├── index.html
│   ├── script.js
│   └── (archivos de datos)
└── assets/                  ← imágenes de este README
```
 
<img src="assets/separador.svg" width="100%" alt="">
## ◉ &nbsp;`03` &nbsp;Cómo probarlo
 
> [!IMPORTANT]
> Abrir el `index.html` con doble clic (`file://`) **no funciona**: `XMLHttpRequest` necesita servidor. Del `06` al `09` además hace falta **PHP**.
 
```bash
git clone https://github.com/albertomartii/ejercicios-ajax-dec.git
cd ejercicios-ajax-dec
php -S localhost:8000
```
 
Después abre **`http://localhost:8000/ejercicio-01/`** y cambia el número para ir a los demás. También vale con XAMPP, copiando la carpeta en `htdocs/`.
 
<img src="assets/separador.svg" width="100%" alt="">
## ◉ &nbsp;`04` &nbsp;Crear un ejercicio nuevo
 
```bash
chmod +x crear-ejercicio.sh                                   # solo la primera vez
./crear-ejercicio.sh "Buscador de usuarios"                   # usa el siguiente número libre
./crear-ejercicio.sh "Buscador de usuarios" "Con descripción"
./crear-ejercicio.sh 10 "Ejercicio con número fijo"
```
 
- **Numeración:** si no pasas número, crea `ejercicio-XX` con el siguiente libre.
- **Seguro:** no sobrescribe una carpeta que ya exista.
- **Marcadores:** cambia `{{NUMERO}}`, `{{TITULO}}` y `{{DESCRIPCION}}` en todos los archivos de la plantilla.
<img src="assets/separador.svg" width="100%" alt="">
## ◉ &nbsp;`05` &nbsp;Estilo Nothing HUD
 
| Elemento | Cómo se ve |
|---|---|
| **Fondo** | Negro puro con rejilla de puntos, manchas de degradado rojo y gris que se mueven despacio y capa de grano |
| **Tarjetas** | `section`, `form`, `article` y `.tarjeta` salen con efecto cristal. Variantes: `.degradado-ruido` y `.cristal-ruido` |
| **Tipografía** | Títulos en **Doto** (matriz de puntos, la más parecida a NDot) y texto en **Space Mono** |
| **Estados** | `.cargando`, `.mensaje-exito`, `.mensaje-error`, `.mensaje-aviso` y animación `.aparecer` |
| **Acento** | `#D71921` · el rojo de Nothing, solo para lo importante |
[[AJAX]] 
> [!TIP]
> Si consigues la fuente **NDot** original, guárdala en `fuentes/ndot-57.otf` y el CSS la usa automáticamente.
 
<img src="assets/separador.svg" width="100%" alt="">
<p align="center">
  <code>● &nbsp;HECHO POR <a href="https://github.com/albertomartii">ALBERTOMARTII</a> &nbsp;·&nbsp; DAW &nbsp;·&nbsp; 2026</code>
</p>
 
