import UsuarioCard from "./UsuarioCard.jsx";

function ListaUsuarios({ usuarios }) {
  if (usuarios.length === 0) {
    return <p className="lista-usuarios-vacio">No se encontraron usuarios.</p>;
  }

  return (
    <div id="usuarios" className="lista-usuarios">
      {usuarios.map((usuario) => (
        <UsuarioCard key={usuario.id} usuario={usuario} />
      ))}
    </div>
  );
}

export default ListaUsuarios;
