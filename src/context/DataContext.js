import { createContext, useContext, useState } from 'react';

const DataContext = createContext({});

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData doit être utilisé dans un DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  // Données mockées des recommandations
  const [recommendations, setRecommendations] = useState([
    {
      id: 1,
      program: 'Master Intelligence Artificielle',
      description: 'Formation avancée en IA, machine learning et deep learning avec applications pratiques en industrie et recherche.',
      type: 'Master',
      niveau: 'Bac+5',
      score: 0.94,
      compatibility: 'Excellente',
      duration: '2 ans',
      university: 'Université Paris-Saclay',
      location: 'Paris, Île-de-France',
      requirements: ['Licence Informatique', 'Mathématiques avancées', 'Programmation Python'],
      strengths: ['Profil technique excellent', 'Notes remarquables en algorithmique', 'Projet ML réussi'],
      weaknesses: ['Renforcer les statistiques', 'Acquérir expérience en deep learning'],
      isNew: true,
      createdAt: new Date('2024-01-15'),
      details: {
        modules: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP'],
        debouches: ['Data Scientist', 'ML Engineer', 'Chercheur IA'],
        salaire: '45-70k€',
        admissionRate: '25%'
      }
    },
    {
      id: 2,
      program: 'Master Cybersécurité',
      description: 'Spécialisation complète en sécurité informatique, cryptographie et gestion des risques numériques.',
      type: 'Master',
      niveau: 'Bac+5',
      score: 0.87,
      compatibility: 'Excellente',
      duration: '2 ans',
      university: 'INSA Lyon',
      location: 'Lyon, Auvergne-Rhône-Alpes',
      requirements: ['Licence Informatique', 'Réseaux et systèmes', 'Cryptographie de base'],
      strengths: ['Solides compétences réseaux', 'Projet sécurité remarquable', 'Stage en cybersécurité'],
      weaknesses: ['Approfondir la cryptographie avancée', 'Certification éthique hacking'],
      isNew: false,
      createdAt: new Date('2024-01-10'),
      details: {
        modules: ['Ethical Hacking', 'Cryptographie', 'Forensics', 'Risk Management'],
        debouches: ['CISO', 'Pentester', 'Analyste SOC'],
        salaire: '42-65k€',
        admissionRate: '30%'
      }
    },
    {
      id: 3,
      program: 'Master Data Science',
      description: 'Formation complète en analyse de données, big data et intelligence artificielle appliquée.',
      type: 'Master',
      niveau: 'Bac+5',
      score: 0.82,
      compatibility: 'Bonne',
      duration: '2 ans',
      university: 'Université Grenoble Alpes',
      location: 'Grenoble, Auvergne-Rhône-Alpes',
      requirements: ['Licence Informatique/Maths', 'Statistiques', 'Programmation R/Python'],
      strengths: ['Excellente base mathématique', 'Expérience en programmation', 'Projets d\'analyse'],
      weaknesses: ['Acquérir expérience en big data', 'Maîtriser les outils cloud'],
      isNew: false,
      createdAt: new Date('2024-01-05'),
      details: {
        modules: ['Big Data', 'Statistics', 'Data Visualization', 'Business Intelligence'],
        debouches: ['Data Analyst', 'Business Intelligence', 'Data Engineer'],
        salaire: '40-60k€',
        admissionRate: '35%'
      }
    },
    {
      id: 4,
      program: 'Master Développement Web Full-Stack',
      description: 'Spécialisation en technologies web modernes, applications mobiles et architecture cloud.',
      type: 'Master',
      niveau: 'Bac+5',
      score: 0.76,
      compatibility: 'Bonne',
      duration: '2 ans',
      university: 'Université de Bordeaux',
      location: 'Bordeaux, Nouvelle-Aquitaine',
      requirements: ['Licence Informatique', 'Développement web', 'JavaScript avancé'],
      strengths: ['Portfolio projets web impressionnant', 'Maîtrise React/Node.js', 'UX/UI skills'],
      weaknesses: ['Développer compétences cloud', 'Architecture microservices'],
      isNew: false,
      createdAt: new Date('2024-01-01'),
      details: {
        modules: ['React', 'Node.js', 'Cloud Computing', 'DevOps'],
        debouches: ['Full-Stack Developer', 'Tech Lead', 'Solution Architect'],
        salaire: '38-55k€',
        admissionRate: '40%'
      }
    },
    {
      id: 5,
      program: 'Master Systèmes Embarqués et IoT',
      description: 'Formation spécialisée dans les systèmes embarqués, IoT et programmation temps réel.',
      type: 'Master',
      niveau: 'Bac+5',
      score: 0.71,
      compatibility: 'Moyenne',
      duration: '2 ans',
      university: 'INSA Toulouse',
      location: 'Toulouse, Occitanie',
      requirements: ['Licence Informatique/Électronique', 'Programmation C/C++', 'Systèmes temps réel'],
      strengths: ['Bases solides en programmation', 'Projet Arduino réussi'],
      weaknesses: ['Approfondir l\'électronique', 'Expérience systèmes embarqués'],
      isNew: true,
      createdAt: new Date('2024-01-12'),
      details: {
        modules: ['IoT', 'RTOS', 'Embedded Systems', 'Wireless Networks'],
        debouches: ['Embedded Engineer', 'IoT Developer', 'System Designer'],
        salaire: '40-58k€',
        admissionRate: '45%'
      }
    }
  ]);

  // Données mockées des programmes
  const [programs, setPrograms] = useState([
    {
      id: 'prog_1',
      name: 'Master Intelligence Artificielle',
      university: 'Université Paris-Saclay',
      type: 'Master',
      niveau: 'Bac+5',
      specialization: 'Informatique',
      description: 'Formation d\'excellence en IA avec partenariats industriels forts.',
      duration: '2 ans',
      location: 'Paris',
      admissionRequirements: ['Licence Informatique', 'Moyenne > 12/20', 'Projet technique'],
      modules: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP'],
      career: ['Data Scientist', 'ML Engineer', 'Chercheur IA'],
      tuition: '243€/an (public)',
      deadline: '2024-04-15',
      rating: 4.8,
      studentsCount: 120
    },
    {
      id: 'prog_2', 
      name: 'Master Cybersécurité',
      university: 'INSA Lyon',
      type: 'Master',
      niveau: 'Bac+5',
      specialization: 'Sécurité',
      description: 'Programme complet couvrant tous les aspects de la cybersécurité.',
      duration: '2 ans',
      location: 'Lyon',
      admissionRequirements: ['Licence Informatique', 'Bases réseaux', 'Motivation sécurité'],
      modules: ['Ethical Hacking', 'Cryptographie', 'Forensics', 'Risk Management'],
      career: ['CISO', 'Pentester', 'Analyste SOC'],
      tuition: '601€/an (public)',
      deadline: '2024-05-01',
      rating: 4.6,
      studentsCount: 85
    }
  ]);

  // Données mockées des notes
  const [userGrades, setUserGrades] = useState([
    { id: 1, matiere: 'Algorithmique', note: 16.5, coefficient: 3, semestre: 'S3' },
    { id: 2, matiere: 'Programmation Python', note: 17.0, coefficient: 4, semestre: 'S3' },
    { id: 3, matiere: 'Mathématiques', note: 14.5, coefficient: 3, semestre: 'S3' },
    { id: 4, matiere: 'Base de données', note: 15.0, coefficient: 2, semestre: 'S3' },
    { id: 5, matiere: 'Réseaux', note: 13.5, coefficient: 2, semestre: 'S4' },
    { id: 6, matiere: 'Développement Web', note: 16.0, coefficient: 3, semestre: 'S4' },
    { id: 7, matiere: 'Intelligence Artificielle', note: 17.5, coefficient: 4, semestre: 'S4' },
    { id: 8, matiere: 'Anglais', note: 12.0, coefficient: 1, semestre: 'S4' }
  ]);

  // Données mockées des documents
  const [documents, setDocuments] = useState([
    {
      id: 'doc_1',
      name: 'CV_Raky_Bocoum_2024.pdf',
      type: 'application/pdf',
      size: '245 KB',
      category: 'CV',
      uploadDate: new Date('2024-01-10'),
      description: 'CV actualisé pour candidatures Master'
    },
    {
      id: 'doc_2',
      name: 'Lettre_Motivation_IA.pdf',
      type: 'application/pdf',
      size: '180 KB',
      category: 'Lettre de motivation',
      uploadDate: new Date('2024-01-12'),
      description: 'Lettre pour Master IA Paris-Saclay'
    },
    {
      id: 'doc_3',
      name: 'Relevé_Notes_L2.pdf',
      type: 'application/pdf',
      size: '320 KB',
      category: 'Relevé de notes',
      uploadDate: new Date('2024-01-08'),
      description: 'Relevé de notes Licence 2 Informatique'
    },
    {
      id: 'doc_4',
      name: 'Projet_ML_Presentation.pptx',
      type: 'application/vnd.ms-powerpoint',
      size: '2.1 MB',
      category: 'Projet',
      uploadDate: new Date('2024-01-15'),
      description: 'Présentation projet Machine Learning S4'
    }
  ]);

  // Historique des messages du chatbot
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      text: "Bonjour ! Je suis votre assistant virtuel pour vous aider dans votre parcours universitaire. Comment puis-je vous aider aujourd'hui ?",
      isBot: true,
      timestamp: new Date('2024-01-15T09:00:00'),
    }
  ]);

  // Statistiques utilisateur
  const [userStats, setUserStats] = useState({
    currentLevel: 'Licence 2',
    specialite: 'Informatique',
    averageGrade: 15.2,
    recommendationsCount: recommendations.length,
    documentsCount: documents.length,
    totalCredits: 120,
    completedCredits: 80,
    nextSemesterCredits: 30,
    studyStreak: 12, // jours consécutifs
    favoriteSubjects: ['Intelligence Artificielle', 'Programmation', 'Algorithmique']
  });

  // Fonctions pour gérer les recommandations
  const updateRecommendation = (id, updates) => {
    setRecommendations(prev => 
      prev.map(rec => rec.id === id ? { ...rec, ...updates } : rec)
    );
  };

  const addRecommendation = (newRecommendation) => {
    const recommendation = {
      ...newRecommendation,
      id: recommendations.length + 1,
      createdAt: new Date(),
      isNew: true
    };
    setRecommendations(prev => [recommendation, ...prev]);
  };

  const removeRecommendation = (id) => {
    setRecommendations(prev => prev.filter(rec => rec.id !== id));
  };

  // Fonctions pour gérer les messages du chat
  const addChatMessage = (message, isBot = false) => {
    const newMessage = {
      id: chatMessages.length + 1,
      text: message,
      isBot,
      timestamp: new Date()
    };
    setChatMessages(prev => [...prev, newMessage]);
    return newMessage;
  };

  const clearChatHistory = () => {
    setChatMessages([
      {
        id: 1,
        text: "Historique effacé. Comment puis-je vous aider ?",
        isBot: true,
        timestamp: new Date(),
      }
    ]);
  };

  // Fonctions pour gérer les notes
  const addGrade = (grade) => {
    const newGrade = {
      ...grade,
      id: userGrades.length + 1
    };
    setUserGrades(prev => [...prev, newGrade]);
    
    // Recalculer la moyenne
    const newAverage = calculateAverage([...userGrades, newGrade]);
    setUserStats(prev => ({ ...prev, averageGrade: newAverage }));
  };

  const updateGrade = (id, updates) => {
    setUserGrades(prev => {
      const updatedGrades = prev.map(grade => 
        grade.id === id ? { ...grade, ...updates } : grade
      );
      
      // Recalculer la moyenne
      const newAverage = calculateAverage(updatedGrades);
      setUserStats(prevStats => ({ ...prevStats, averageGrade: newAverage }));
      
      return updatedGrades;
    });
  };

  const deleteGrade = (id) => {
    setUserGrades(prev => {
      const filteredGrades = prev.filter(grade => grade.id !== id);
      
      // Recalculer la moyenne
      const newAverage = calculateAverage(filteredGrades);
      setUserStats(prevStats => ({ ...prevStats, averageGrade: newAverage }));
      
      return filteredGrades;
    });
  };

  // Fonction utilitaire pour calculer la moyenne
  const calculateAverage = (grades) => {
    if (grades.length === 0) return 0;
    
    let totalPoints = 0;
    let totalCoefficients = 0;
    
    grades.forEach(grade => {
      totalPoints += grade.note * grade.coefficient;
      totalCoefficients += grade.coefficient;
    });
    
    return Math.round((totalPoints / totalCoefficients) * 100) / 100;
  };

  // Fonctions pour gérer les documents
  const addDocument = (document) => {
    const newDocument = {
      ...document,
      id: `doc_${documents.length + 1}`,
      uploadDate: new Date()
    };
    setDocuments(prev => [...prev, newDocument]);
    setUserStats(prev => ({ 
      ...prev, 
      documentsCount: prev.documentsCount + 1 
    }));
  };

  const deleteDocument = (id) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id));
    setUserStats(prev => ({ 
      ...prev, 
      documentsCount: prev.documentsCount - 1 
    }));
  };

  // Fonctions de recherche et filtrage
  const searchPrograms = (query, filters = {}) => {
    return programs.filter(program => {
      const matchesQuery = program.name.toLowerCase().includes(query.toLowerCase()) ||
                          program.university.toLowerCase().includes(query.toLowerCase()) ||
                          program.description.toLowerCase().includes(query.toLowerCase());
      
      const matchesType = !filters.type || program.type === filters.type;
      const matchesLevel = !filters.niveau || program.niveau === filters.niveau;
      const matchesLocation = !filters.location || 
                             program.location.toLowerCase().includes(filters.location.toLowerCase());
      
      return matchesQuery && matchesType && matchesLevel && matchesLocation;
    });
  };

  const filterRecommendations = (filters = {}) => {
    return recommendations.filter(rec => {
      const matchesType = !filters.type || rec.type === filters.type;
      const matchesCompatibility = !filters.compatibility || rec.compatibility === filters.compatibility;
      const matchesNew = !filters.onlyNew || rec.isNew;
      
      return matchesType && matchesCompatibility && matchesNew;
    });
  };

  // Valeurs du contexte
  const value = {
    // Données
    recommendations,
    programs,
    userGrades,
    documents,
    chatMessages,
    userStats,
    
    // Fonctions recommandations
    updateRecommendation,
    addRecommendation,
    removeRecommendation,
    filterRecommendations,
    
    // Fonctions chat
    addChatMessage,
    clearChatHistory,
    
    // Fonctions notes
    addGrade,
    updateGrade,
    deleteGrade,
    calculateAverage,
    
    // Fonctions documents
    addDocument,
    deleteDocument,
    
    // Fonctions recherche
    searchPrograms,
    
    // Mise à jour stats
    setUserStats,
    setRecommendations,
    setPrograms,
    setChatMessages,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};