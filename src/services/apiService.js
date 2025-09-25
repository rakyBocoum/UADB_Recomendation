import API_CONFIG from '../config/api';
import authService from './authService';

class ApiService {
  async makeRequest(endpoint, options = {}) {
    try {
      const token = await authService.getToken();
      
      const config = {
        headers: {
          'Content-Type': 'application/json',
          ...(token && { 'Authorization': `Bearer ${token}` }),
          ...options.headers,
        },
        ...options,
      };

      const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Erreur API');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // Méthodes pour vos écrans
  async getRecommendations() {
    return await this.makeRequest('/recommendations');
  }

  async generateRecommendations() {
    return await this.makeRequest('/recommendations/generate', { method: 'POST' });
  }

  async getProgrammes() {
    return await this.makeRequest('/academic/programmes');
  }

  async getNotes() {
    return await this.makeRequest('/academic/notes');
  }

  async getProfile() {
    return await this.makeRequest('/auth/me');
  }

  async uploadDocument(fileUri, documentType) {
    try {
      const token = await authService.getToken();
      const formData = new FormData();
      
      formData.append('file', {
        uri: fileUri,
        type: 'application/pdf',
        name: 'document.pdf',
      });
      formData.append('type_document', documentType);

      const response = await fetch(`${API_CONFIG.BASE_URL}/documents/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || 'Erreur upload');

      return data;
    } catch (error) {
      throw error;
    }
  }
}

export default new ApiService();