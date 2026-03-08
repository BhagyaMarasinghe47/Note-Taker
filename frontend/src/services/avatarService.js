import api from './api';

// Upload avatar
export const uploadAvatar = async (formData) => {
  const response = await api.post('/auth/avatar', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Delete avatar (reset to default)
export const deleteAvatar = async () => {
  const response = await api.delete('/auth/avatar');
  return response.data;
};
