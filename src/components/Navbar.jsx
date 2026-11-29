import { useState } from "react";

function cambiarTema() {
  const oscuro = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("tema", oscuro ? "dark" : "light");
  } catch {
    // ignorar
  }
}

const enlaces = [
  { href: "#club", texto: "El club" },
  { href: "#rutas", texto: "Rutas" },
  { href: "#unete", texto: "Unete" },
];

const claseEnlace =
  "hover:text-hinomaru dark:hover:text-neon focus-visible:ring-2 focus-visible:ring-hinomaru focus-visible:outline-hidden dark:focus-visible:ring-neon";

const claseBoton =
  "size-11 cursor-pointer rounded-full border border-tinta/20 text-xl transition hover:bg-tinta/5 focus-visible:ring-2 focus-visible:ring-hinomaru focus-visible:outline-hidden dark:border-papel/20 dark:hover:bg-papel/10 dark:focus-visible:ring-neon";

function Navbar() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-tinta/10 bg-papel/90 backdrop-blur dark:border-papel/10 dark:bg-asfalto/90">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 md:px-8">
        <a
          href="#"
          className="font-display text-3xl tracking-wide focus-visible:ring-2 focus:visible:ring-hinomaru focus-visible:outline-hidden dark:focus-visible:ring-neon"
        >
          JDM<span className="text-hinomaru dark:text-neon">.</span>
        </a>

        <ul
          id="menu"
          className={`${abierto ? "flex" : "hidden"} order-last w-full flex-col gap-4 pb-2 font-medium md:order-none md:flex md:w-auto md:flex-row md:gap-8 md:pb-0`}
        >
          {enlaces.map((e) => (
            <li key={e.href}>
              <a
                href={e.href}
                onClick={() => setAbierto(false)}
                className={claseEnlace}
              >
                {e.texto}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex gap-2">
          <button
            onClick={() => setAbierto(!abierto)}
            aria-expanded={abierto}
            aria-controls="menu"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            className={`${claseBoton} md:hidden`}
          >
            {abierto ? "✕" : "☰"}
          </button>
          <button
            onClick={cambiarTema}
            aria-label="Cambiar tema claro u oscuro"
            className={claseBoton}
          >
            <span className="dark:hidden">☾</span>
            <span className="hidden dark:inline">☀</span>
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
