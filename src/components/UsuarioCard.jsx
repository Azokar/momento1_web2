function UsuarioCard({ usuario }) {
  const { nombre, categoria, rol, descripcion, tags, foto, badge } = usuario;

  return (
    <div className="usuario-card">
      <div className="usuario-card-header">
        <span className="usuario-card-badge">{badge}</span>
        <img className="usuario-card-foto" src={foto} alt={nombre} />
      </div>

      <div className="usuario-card-body">
        <p className="usuario-card-categoria">{categoria}</p>
        <h3 className="usuario-card-nombre">{nombre}</h3>
        <p className="usuario-card-rol">{rol}</p>
        <p className="usuario-card-descripcion">{descripcion}</p>

        <div className="usuario-card-tags">
          {tags.map((tag) => (
            <span key={tag} className="usuario-card-tag">
              {tag}
            </span>
          ))}
        </div>

        <button className="usuario-card-boton">Contactar</button>
      </div>
    </div>
  );
}

export default UsuarioCard;
