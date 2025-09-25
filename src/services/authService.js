import AsyncStorage from '@react-native-async-storage/async-storage';
import API_CONFIG from '../config/api';

class AuthService {
  async login(email, password) {
    const response = await fetch(`${API_CONFIG.BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, mot_de_passe: password }),
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || 'Erreur connexion');
    
    await AsyncStorage.setItem('access_token', data.access_token);
    await AsyncStorage.setItem('refresh_token', data.refresh_token);
    await AsyncStorage.setItem('user_data', JSON.stringify(data.user));
    
    return data;
  }

  async register(userData) {
    const response = await fetch(`${API_CONFIG.BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nom: userData.lastName,
        prenom: userData.firstName,
        email: userData.email,
        mot_de_passe: userData.password,
        role: 'Etudiant',
        telephone: userData.phone || null,
      }),
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || 'Erreur inscription');
    
    return data;
  }

  async getToken() {
    return await AsyncStorage.getItem('access_token');
  }

  async getUserData() {
    const userData = await AsyncStorage.getItem('user_data');
    return userData ? JSON.parse(userData) : null;
  }

  async isAuthenticated() {
    const token = await this.getToken();
    return !!token;
  }

  async logout() {
    await AsyncStorage.multiRemove(['access_token', 'refresh_token', 'user_data']);
  }
}

export default new AuthService();