import { useState, useEffect } from 'react';
import { obtenerPosts, crearPost, eliminarPostApi } from '../services/postService';

export const usePosts = () => {
  const [posts, setPosts] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarPosts = async () => {
    try {
      setCargando(true);
      setError(null);
      const data = await obtenerPosts();
      setPosts(data);
    } catch (err) {
      setError('Error al cargar las publicaciones. Por favor, intenta nuevamente.');
      console.error('Error al cargar posts:', err);
    } finally {
      setCargando(false);
    }
  };

  const agregarPost = async (nuevoPost) => {
    try {
      setError(null);
      const postCreado = await crearPost(nuevoPost);
      setPosts([postCreado, ...posts]);
      return postCreado;
    } catch (err) {
      setError('Error al crear la publicación. Por favor, intenta nuevamente.');
      console.error('Error al crear post:', err);
      throw err;
    }
  };

  const eliminarPost = async (id) => {
    try {
      setError(null);
      await eliminarPostApi(id);
      setPosts(posts.filter(post => post.id !== id));
    } catch (err) {
      setError('Error al eliminar la publicación. Por favor, intenta nuevamente.');
      console.error('Error al eliminar post:', err);
      throw err;
    }
  };

  useEffect(() => {
    cargarPosts();
  }, []);

  return {
    posts,
    cargando,
    error,
    agregarPost,
    eliminarPost,
    recargarPosts: cargarPosts
  };
};
