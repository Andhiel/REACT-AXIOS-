import api from './api';

export const obtenerPosts = async () => {
  const response = await api.get('/posts');
  return response.data;
};

export const crearPost = async (post) => {
  const response = await api.post('/posts', post);
  return response.data;
};

export const eliminarPostApi = async (id) => {
  await api.delete(`/posts/${id}`);
};
