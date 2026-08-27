import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ListaUsuarios from "../components/ListaUsuarios.jsx";
import { usuarios } from "../data/usuarios.js";

function Home() {
  const [busqueda, setBusqueda] = useState("");

  const usuariosFiltrados = usuarios.filter((usuario) =>
    usuario.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <main className="contenido">
        <h1>Nuestros usuarios</h1>
        <input
          className="buscador"
          type="text"
          placeholder="Buscar por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <ListaUsuarios usuarios={usuariosFiltrados} />
      </main>
      <Footer />
    </>
  );
}

export default Home;
