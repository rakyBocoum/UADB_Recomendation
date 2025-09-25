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

import { useAuth } from '../../context/AuthContext';

const RegisterScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    password: '',
    confirmPassword: '',
    niveau: 'Licence2',
    specialite: 'Informatique',
  });

  const { register, isLoading } = useAuth();

  const handleRegister = async () => {
    if (!formData.nom || !formData.prenom || !formData.email || !formData.password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas');
      return;
    }

    try {
      const userData = {
        nom: formData.nom.trim(),
        prenom: formData.prenom.trim(),
        niveau: formData.niveau,
        specialite: formData.specialite,
      };

      const result = await register(formData.email, formData.password, userData);

      if (result.success) {
        Alert.alert('Succès', 'Inscription réussie !', [
          { text: 'OK', onPress: () => navigation.goBack() }
        ]);
      } else {
        Alert.alert('Erreur', result.error);
      }
    } catch (error) {
      Alert.alert('Erreur', 'Erreur lors de l\'inscription');
    }
  };

  const niveaux = ['Licence1', 'Licence2', 'Licence3', 'Master1', 'Master2'];
  const specialites = ['Informatique', 'Mathématiques', 'Physique', 'Économie'];

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Créer un compte</Title>

          <TextInput
            label="Nom *"
            value={formData.nom}
            onChangeText={(text) => setFormData(prev => ({ ...prev, nom: text }))}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="Prénom *"
            value={formData.prenom}
            onChangeText={(text) => setFormData(prev => ({ ...prev, prenom: text }))}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="Email *"
            value={formData.email}
            onChangeText={(text) => setFormData(prev => ({ ...prev, email: text }))}
            mode="outlined"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            label="Mot de passe *"
            value={formData.password}
            onChangeText={(text) => setFormData(prev => ({ ...prev, password: text }))}
            mode="outlined"
            style={styles.input}
            secureTextEntry
          />

          <TextInput
            label="Confirmer mot de passe *"
            value={formData.confirmPassword}
            onChangeText={(text) => setFormData(prev => ({ ...prev, confirmPassword: text }))}
            mode="outlined"
            style={styles.input}
            secureTextEntry
          />

          <Text style={styles.sectionTitle}>Niveau d'études</Text>
          <View style={styles.chipContainer}>
            {niveaux.map(niveau => (
              <Chip
                key={niveau}
                mode={formData.niveau === niveau ? 'flat' : 'outlined'}
                onPress={() => setFormData(prev => ({ ...prev, niveau }))}
                style={styles.chip}
              >
                {niveau}
              </Chip>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Spécialité</Text>
          <View style={styles.chipContainer}>
            {specialites.map(specialite => (
              <Chip
                key={specialite}
                mode={formData.specialite === specialite ? 'flat' : 'outlined'}
                onPress={() => setFormData(prev => ({ ...prev, specialite }))}
                style={styles.chip}
              >
                {specialite}
              </Chip>
            ))}
          </View>

          <Button
            mode="contained"
            onPress={handleRegister}
            style={styles.button}
            loading={isLoading}
            disabled={isLoading}
          >
            Créer le compte
          </Button>

          <Button
            mode="text"
            onPress={() => navigation.goBack()}
          >
            Déjà un compte ? Se connecter
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  card: {
    borderRadius: 16,
    elevation: 4,
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 12,
    color: '#333',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
  button: {
    marginTop: 16,
    marginBottom: 16,
    paddingVertical: 8,
  },
});

export default RegisterScreen;