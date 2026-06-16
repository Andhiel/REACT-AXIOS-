import { useState } from 'react';
import { usePosts } from '../hooks/usePosts';

const GestorPosts = () => {
  const { posts, cargando, error, agregarPost, eliminarPost } = usePosts();
  const [titulo, setTitulo] = useState('');
  const [contenido, setContenido] = useState('');
  const [autor, setAutor] = useState('');
  const [busqueda, setBusqueda] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!titulo.trim() || !contenido.trim() || !autor.trim()) {
      alert('Por favor, completa todos los campos');
      return;
    }

    try {
      await agregarPost({
        title: titulo,
        body: contenido,
        userId: 1,
        author: autor
      });
      setTitulo('');
      setContenido('');
      setAutor('');
    } catch (err) {
      console.error('Error al agregar post:', err);
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta publicación?')) {
      try {
        await eliminarPost(id);
      } catch (err) {
        console.error('Error al eliminar post:', err);
      }
    }
  };

  const postsFiltrados = posts.filter(post =>
    post.title.toLowerCase().includes(busqueda.toLowerCase()) ||
    post.body.toLowerCase().includes(busqueda.toLowerCase()) ||
    (post.author && post.author.toLowerCase().includes(busqueda.toLowerCase()))
  );

  if (cargando) {
    return <div>Cargando publicaciones...</div>;
  }

  return (
    <div>
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="form">
        <h2>Nueva Publicación</h2>
        <div>
          <label htmlFor="autor">Autor:</label>
          <input
            type="text"
            id="autor"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            placeholder="Escribe el autor..."
            maxLength={50}
          />
          <small>{autor.length}/50 caracteres</small>
        </div>
        <div>
          <label htmlFor="titulo">Título:</label>
          <input
            type="text"
            id="titulo"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Escribe el título..."
            maxLength={100}
          />
          <small>{titulo.length}/100 caracteres</small>
        </div>
        <div>
          <label htmlFor="contenido">Contenido:</label>
          <textarea
            id="contenido"
            value={contenido}
            onChange={(e) => setContenido(e.target.value)}
            placeholder="Escribe el contenido..."
            rows="4"
            maxLength={500}
          />
          <small>{contenido.length}/500 caracteres</small>
        </div>
        <button type="submit">Agregar Publicación</button>
      </form>

      <div className="posts">
        <h2>Publicaciones ({posts.length})</h2>
        <div className="search">
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar publicaciones..."
            className="search-input"
          />
        </div>
        {postsFiltrados.map((post) => (
          <div key={post.id} className="post">
            {post.author && <small className="author">Por: {post.author}</small>}
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <button onClick={() => handleEliminar(post.id)}>Eliminar</button>
          </div>
        ))}
        {postsFiltrados.length === 0 && busqueda && (
          <p>No se encontraron publicaciones que coincidan con la búsqueda.</p>
        )}
      </div>
    </div>
  );
};

export default GestorPosts;
