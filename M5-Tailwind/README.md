# JDM Night Club — M5 Tailwind

Landing page de un club ficticio de conducción nocturna para coches japoneses (JDM) en Madrid. Práctica del módulo 5 (Tailwind CSS) de la asignatura de Web.

**Autor:** David San Martín Mateos

## Tecnología

| Herramienta | Versión | Uso |
|---|---|---|
| [React](https://react.dev) | 19 | Componentes de la interfaz |
| [Vite](https://vite.dev) | 8 | Servidor de desarrollo y build |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Estilos, integrado con `@tailwindcss/vite` |

Tailwind 4 se configura desde CSS, sin `tailwind.config.js`. En [src/index.css](src/index.css) están:

- `@theme` con los tokens propios: colores (`papel`, `tinta`, `asfalto`, `carbon`, `piedra`, `niebla`, `hinomaru`, `neon`, `ambar`), fuentes (`Bebas Neue`, `Space Grotesk`), espaciado `seccion`, radio `tarjeta` y la animación `entrada`.
- `@custom-variant dark` para que el modo oscuro dependa de la clase `.dark` y no de la preferencia del sistema. El botón de la barra de navegación cambia esa clase.

## Estructura

```
M5-Tailwind/
├── index.html            # HTML base, punto de montaje #root
├── public/               # favicon.svg, icons.svg
└── src/
    ├── main.jsx          # Monta <App /> en StrictMode
    ├── App.jsx           # Une las secciones y el enlace "Saltar al contenido"
    ├── index.css         # Import de Tailwind, tema y variante dark
    └── components/
        ├── Navbar.jsx    # Cabecera fija, enlaces y botón de tema
        ├── Intro.jsx     # Hero con llamadas a la acción
        ├── Datos.jsx     # Cifras del club
        ├── Ventajas.jsx  # "Qué es el club": tres tarjetas
        ├── Rutas.jsx     # Tarjetas de las próximas rutas
        ├── Unete.jsx     # Llamada final para apuntarse
        └── Footer.jsx    # Pie de página
```

Los componentes que repiten contenido (`Datos`, `Ventajas`, `Rutas`) guardan sus datos en un array al principio del archivo y los pintan con `map`.

## Puesta en marcha


```bash
cd M5-Tailwind
npm install
npm run dev       # servidor de desarrollo
npm run build     # build de producción en dist/
npm run preview   # sirve el build
npm run lint      # ESLint
```

## Declaración de uso de IA

Durante la práctica se ha usado IA generativa como apoyo:

- En el caso especifico de esta practica he optado por tener a un agente revisor de claude en la terminal, he ido leyendo el pdf y he
  ido implementando las tecnicas de tailwind que iban apareciendo en el pdf de la teoria y el agente ha ido revisando y corrigiendo errores tanto de escritura como aportando posibles mejoras y luego las he implementado a posteriori de revisar que se adaptaba a mi criterio. Por tanto no hay ningun prompt como tal que declarar.

- Una opcion que descarte de la ia fue la decision de utilizar alguna tecnica algo avanzada o liosa que realmente no aparecia en el pdf y decidi probar por mi cuenta pero no incluir en el proyecto porque realmente no queria mezclar conceptos y no tenia 100% claro que es lo que hacia.
