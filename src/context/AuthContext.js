import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);

  // Simuler le chargement initial de l'utilisateur
  useEffect(() => {
    checkStoredUser();
  }, []);

  const checkStoredUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('mockUser');
      const storedProfile = await AsyncStorage.getItem('mockUserProfile');
      
      if (storedUser && storedProfile) {
        setUser(JSON.parse(storedUser));
        setUserProfile(JSON.parse(storedProfile));
      }
    } catch (error) {
      console.error('Erreur lors du chargement de l\'utilisateur:', error);
    } finally {
      setInitializing(false);
    }
  };

  // Données utilisateur mockées
  const mockUserProfile = {
    uid: 'mock_user_123',
    nom: 'Bocoum',
    prenom: 'Raky',
    email: 'raky.bocoum@email.com',
    niveau: 'Master 2',
    specialite: 'Informatique',
    universite: 'Université de Bambey',
    dateCreation: '2024-01-01T00:00:00Z',
    derniereMiseAJour: new Date().toISOString(),
    roleUser: 'Etudiant',
    competences: [
      'Python', 'JavaScript', 'React', 'Java', 'SQL', 'Git',
      'HTML/CSS', 'Node.js', 'MongoDB', 'Docker'
    ],
    interets: [
      'Intelligence Artificielle', 
      'Développement Web', 
      'Data Science',
      'Machine Learning',
      'Cybersécurité'
    ],
    moyenne: 15.2,
    parcours: [
      {
        niveau: 'Baccalauréat',
        specialite: 'Mathématiques',
        annee: '2022',
        mention: 'Bien',
        moyenne: null
      },
      {
        niveau: 'Licence 1',
        specialite: 'Informatique',
        annee: '2022-2023',
        moyenne: 14.1,
        mention: 'Assez bien'
      },
      {
        niveau: 'Licence 2',
        specialite: 'Informatique',
        annee: '2023-2024 (en cours)',
        moyenne: 15.2,
        mention: null
      }
    ],
    preferences: {
      notifications: true,
      emailNotifications: false,
      darkMode: false,
      language: 'fr'
    }
  };

  const mockUser = {
    uid: 'mock_user_123',
    email: 'Raky.Bocoum@email.com',
    displayName: 'Raky Bocoum',
    emailVerified: true,
    photoURL: null,
    createdAt: '2024-01-01T00:00:00Z'
  };

  // Fonction de connexion mockée
  const login = async (email, password) => {
    setIsLoading(true);
    
    try {
      // Simuler un délai d'authentification
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Validation basique
      if (email === 'demo@universite.fr' && password === 'demo123') {
        // Stocker l'utilisateur
        await AsyncStorage.setItem('mockUser', JSON.stringify(mockUser));
        await AsyncStorage.setItem('mockUserProfile', JSON.stringify(mockUserProfile));
        
        setUser(mockUser);
        setUserProfile(mockUserProfile);
        
        return { 
          success: true, 
          user: mockUser,
          message: 'Connexion réussie !' 
        };
      } else {
        return { 
          success: false, 
          error: 'Email ou mot de passe incorrect.\n\nUtilisez:\nEmail: demo@universite.fr\nMot de passe: demo123' 
        };
      }
    } catch (error) {
      return { 
        success: false, 
        error: 'Erreur de connexion: ' + error.message 
      };
    } finally {
      setIsLoading(false);
    }
  };

  // Fonction d'inscription mockée
  const register = async (email, password, userData) => {
    setIsLoading(true);
    
    try {
      // Simuler un délai d'inscription
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Créer un nouvel utilisateur avec les données fournies
      const newUser = {
        uid: `mock_user_${Date.now()}`,
        email: email,
        displayName: `${userData.prenom} ${userData.nom}`,
        emailVerified: false,
        photoURL: null,
        createdAt: new Date().toISOString()
      };

      const newUserProfile = {
        ...mockUserProfile,
        uid: newUser.uid,
        email: email,
        nom: userData.nom,
        prenom: userData.prenom,
        niveau: userData.niveau || 'Licence1',
        specialite: userData.specialite || 'Informatique',
        universite: userData.universite || 'Non définie',
        dateCreation: new Date().toISOString(),
        competences: [],
        interets: [],
        moyenne: null,
        parcours: [
          {
            niveau: userData.niveau || 'Licence1',
            specialite: userData.specialite || 'Informatique',
            annee: new Date().getFullYear() + ' (en cours)',
            moyenne: null,
            mention: null
          }
        ]
      };

      // Stocker le nouvel utilisateur
      await AsyncStorage.setItem('mockUser', JSON.stringify(newUser));
      await AsyncStorage.setItem('mockUserProfile', JSON.stringify(newUserProfile));
      
      setUser(newUser);
      setUserProfile(newUserProfile);
      
      return { 
        success: true, 
        user: newUser,
        message: 'Inscription réussie ! Profil créé avec succès.' 
      };
      
    } catch (error) {
      return { 
        success: false, 
        error: 'Erreur lors de l\'inscription: ' + error.message 
      };
    } finally {
      setIsLoading(false);
    }
  };

  // Fonction de déconnexion
  const logout = async () => {
    setIsLoading(true);
    
    try {
      // Supprimer les données stockées
      await AsyncStorage.removeItem('mockUser');
      await AsyncStorage.removeItem('mockUserProfile');
      
      setUser(null);
      setUserProfile(null);
      
      return { success: true, message: 'Déconnexion réussie' };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  // Connexion démo rapide
  const demoLogin = async () => {
    setIsLoading(true);
    
    try {
      await AsyncStorage.setItem('mockUser', JSON.stringify(mockUser));
      await AsyncStorage.setItem('mockUserProfile', JSON.stringify(mockUserProfile));
      
      setUser(mockUser);
      setUserProfile(mockUserProfile);
      
      return { success: true, message: 'Connexion démo réussie' };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  // Obtenir le nom complet
  const getDisplayName = () => {
    if (userProfile?.prenom && userProfile?.nom) {
      return `${userProfile.prenom} ${userProfile.nom}`;
    }
    return user?.displayName || user?.email || 'Utilisateur';
  };

  // Obtenir les initiales pour l'avatar
  const getInitials = () => {
    if (userProfile?.prenom && userProfile?.nom) {
      return `${userProfile.prenom.charAt(0)}${userProfile.nom.charAt(0)}`.toUpperCase();
    }
    if (user?.displayName) {
      const names = user.displayName.split(' ');
      return names.length > 1 
        ? `${names[0].charAt(0)}${names[1].charAt(0)}`.toUpperCase()
        : names[0].charAt(0).toUpperCase();
    }
    return user?.email?.charAt(0).toUpperCase() || 'U';
  };

  // Calculer le niveau de complétude du profil
  const getProfileCompleteness = () => {
    if (!userProfile) return 0;
    
    let score = 0;
    const maxScore = 100;
    
    // Informations personnelles (30 points)
    if (userProfile.nom) score += 5;
    if (userProfile.prenom) score += 5;
    if (userProfile.email) score += 5;
    if (userProfile.universite && userProfile.universite !== 'Non définie') score += 5;
    if (userProfile.niveau) score += 5;
    if (userProfile.specialite) score += 5;
    
    // Compétences (25 points)
    if (userProfile.competences?.length > 0) score += 10;
    if (userProfile.competences?.length >= 5) score += 10;
    if (userProfile.competences?.length >= 10) score += 5;
    
    // Centres d'intérêt (20 points)
    if (userProfile.interets?.length > 0) score += 10;
    if (userProfile.interets?.length >= 3) score += 10;
    
    // Parcours académique (25 points)
    if (userProfile.parcours?.length > 1) score += 10;
    if (userProfile.moyenne !== null) score += 15;
    
    return Math.min(score, maxScore);
  };

  // Vérifier si l'utilisateur est authentifié
  const isAuthenticated = () => {
    return user !== null;
  };

  // Valeurs du contexte
  const value = {
    // État
    user,
    userProfile,
    isLoading,
    initializing,
    
    // Méthodes d'authentification
    login,
    register,
    logout,
    demoLogin,
    
    // Utilitaires
    isAuthenticated,
    getDisplayName,
    getInitials,
    getProfileCompleteness,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;