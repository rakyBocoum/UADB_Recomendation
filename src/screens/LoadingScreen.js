import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, Text, Title } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const LoadingScreen = () => {
  return (
    <View style={styles.container}>
      <Icon name="school" size={80} color="#6200ee" style={styles.icon} />
      <Title style={styles.title}>Plateforme Universitaire</Title>
      <ActivityIndicator 
        size="large" 
        color="#6200ee" 
        style={styles.loader}
      />
      <Text style={styles.loadingText}>
        Chargement en cours...
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6200ee',
    marginBottom: 40,
    textAlign: 'center',
  },
  loader: {
    marginBottom: 20,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});

export default LoadingScreen;