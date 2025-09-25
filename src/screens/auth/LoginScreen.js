import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import {
  Button,
  Card,
  Chip,
  Text,
  TextInput,
  Title,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { useAuth } from '../../context/AuthContext';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { login, demoLogin, isLoading } = useAuth();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    try {
      const result = await login(email.trim().toLowerCase(), password);
      
      if (result.success) {
        // Pas besoin d'Alert ici, la navigation se fera automatiquement
        console.log('Connexion réussie');
      } else {
        Alert.alert('Erreur', result.error || 'Erreur de connexion');
      }
    } catch (error) {
      Alert.alert('Erreur', 'Erreur de connexion. Vérifiez que l\'API est démarrée.');
    }
  };

  const handleDemoLogin = async () => {
    try {
      // Créer d'abord un compte démo via l'API si nécessaire
      setEmail('demo@uadb.edu.sn');
      setPassword('demo123');
      
      const result = await login('demo@uadb.edu.sn', 'demo123');
      if (!result.success) {
        // Si la connexion échoue, proposer de créer le compte démo
        Alert.alert(
          'Compte démo non trouvé', 
          'Voulez-vous créer un compte démo?',
          [
            { text: 'Non', style: 'cancel' },
            { 
              text: 'Oui', 
              onPress: () => navigation.navigate('Register', {
                demoData: {
                  email: 'demo@uadb.edu.sn',
                  nom: 'Démo',
                  prenom: 'Utilisateur'
                }
              })
            }
          ]
        );
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de se connecter. Vérifiez que l\'API est démarrée.');
    }
  };

  const fillDemoCredentials = () => {
    setEmail('demo@uadb.edu.sn');
    setPassword('demo123');
    Alert.alert('Info', 'Identifiants remplis !\n\nSi le compte n\'existe pas, vous pourrez le créer.');
  };

  const testApiConnection = async () => {
    try {
      const response = await fetch('http://10.192.40.133:8000/health');
      const data = await response.json();
      
      if (data.status === 'healthy') {
        Alert.alert('Test API', '✅ API accessible et fonctionnelle');
      } else {
        Alert.alert('Test API', '⚠️ API répond mais pas healthy');
      }
    } catch (error) {
      Alert.alert(
        'Test API', 
        '❌ API non accessible\n\nVérifiez que votre API FastAPI est démarrée:\npython -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000'
      );
    }
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#6200ee', '#3700b3']}
        style={styles.header}
      >
        <Icon name="school" size={60} color="white" />
        <Title style={styles.title}>UADB Recommandations</Title>
        <Text style={styles.subtitle}>Plateforme intelligente</Text>
      </LinearGradient>

      <View style={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Connexion</Title>
            
            {/* Test API */}
            <Card style={styles.apiCard}>
              <Card.Content>
                <Text style={styles.apiTitle}>🔧 Test API</Text>
                <Text style={styles.apiText}>Vérifier la connexion au serveur</Text>
                <Button
                  mode="outlined"
                  onPress={testApiConnection}
                  style={styles.apiButton}
                  compact
                >
                  Tester l'API
                </Button>
              </Card.Content>
            </Card>

            {/* Mode démo */}
            <Card style={styles.demoCard}>
              <Card.Content>
                <Text style={styles.demoTitle}>🚀 Mode Démo</Text>
                <Text style={styles.demoText}>Testez avec un compte démo</Text>
                <View style={styles.demoButtons}>
                  <Chip
                    mode="outlined"
                    onPress={fillDemoCredentials}
                    style={styles.demoChip}
                  >
                    Remplir identifiants
                  </Chip>
                  <Chip
                    mode="flat"
                    onPress={handleDemoLogin}
                    style={styles.demoChipFilled}
                    disabled={isLoading}
                  >
                    Connexion rapide
                  </Chip>
                </View>
              </Card.Content>
            </Card>

            <TextInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              mode="outlined"
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              left={<TextInput.Icon icon="email" />}
              disabled={isLoading}
            />

            <TextInput
              label="Mot de passe"
              value={password}
              onChangeText={setPassword}
              mode="outlined"
              style={styles.input}
              secureTextEntry={!showPassword}
              left={<TextInput.Icon icon="lock" />}
              right={
                <TextInput.Icon
                  icon={showPassword ? "eye-off" : "eye"}
                  onPress={() => setShowPassword(!showPassword)}
                />
              }
              disabled={isLoading}
            />

            <Button
              mode="contained"
              onPress={handleLogin}
              style={styles.button}
              disabled={isLoading}
              loading={isLoading}
            >
              {isLoading ? 'Connexion...' : 'Se connecter'}
            </Button>

            <Button
              mode="text"
              onPress={() => navigation.navigate('Register')}
              disabled={isLoading}
            >
              Pas de compte ? S'inscrire
            </Button>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 16,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 16,
    marginTop: 8,
  },
  content: {
    padding: 20,
    marginTop: -20,
  },
  card: {
    borderRadius: 16,
    elevation: 8,
  },
  cardTitle: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  apiCard: {
    backgroundColor: '#e3f2fd',
    marginBottom: 15,
  },
  apiTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0277bd',
    marginBottom: 8,
  },
  apiText: {
    color: '#01579b',
    marginBottom: 12,
  },
  apiButton: {
    alignSelf: 'flex-start',
  },
  demoCard: {
    backgroundColor: '#fff8e1',
    marginBottom: 20,
  },
  demoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100',
    marginBottom: 8,
  },
  demoText: {
    color: '#5D4037',
    marginBottom: 12,
  },
  demoButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  demoChip: {
    flex: 0.48,
  },
  demoChipFilled: {
    flex: 0.48,
    backgroundColor: '#FF9800',
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 8,
    marginBottom: 16,
    paddingVertical: 8,
  },
});

export default LoginScreen;