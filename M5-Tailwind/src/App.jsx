import Datos from "./components/Datos";
import Footer from "./components/Footer";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Rutas from "./components/Rutas";
import Unete from "./components/Unete";
import Ventajas from "./components/Ventajas";

function App() {
  return (
    <div className="min-h-screen bg-papel font-sans text-tinta dark:bg-asfalto dark:text-papel">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:block focus:p-3 focus:font-bold focus:underline"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        <Intro />
        <Datos />
        <Ventajas />
        <Rutas />
        <Unete />
      </main>
      <Footer />
    </div>
  );
}

export default App;
