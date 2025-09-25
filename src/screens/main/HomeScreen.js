import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  Avatar,
  Button,
  Card,
  Paragraph,
  Surface,
  Text,
  Title,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const HomeScreen = ({ navigation }) => {
  const { userProfile, getDisplayName, getInitials } = useAuth();
  const { recommendations, userStats } = useData();

  return (
    <ScrollView style={styles.container}>
      {/* Header avec gradient */}
      <LinearGradient
        colors={['#6200ee', '#3700b3']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Avatar.Text 
            size={60} 
            label={getInitials()} 
            style={styles.avatar}
          />
          <View style={styles.userInfo}>
            <Text style={styles.greeting}>Bonjour,</Text>
            <Title style={styles.userName}>{getDisplayName()}</Title>
            <Text style={styles.level}>
              {userProfile?.niveau} {userProfile?.specialite}
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Statistiques rapides */}
      <View style={styles.statsContainer}>
        <Title style={styles.sectionTitle}>Vue d'ensemble</Title>
        <View style={styles.statsGrid}>
          <Surface style={styles.statCard}>
            <Icon name="chart-line" size={24} color="#4CAF50" />
            <Text style={styles.statValue}>{userStats.averageGrade}/20</Text>
            <Text style={styles.statLabel}>Moyenne</Text>
          </Surface>
          
          <Surface style={styles.statCard}>
            <Icon name="star" size={24} color="#FF9800" />
            <Text style={styles.statValue}>{recommendations.length}</Text>
            <Text style={styles.statLabel}>Recommandations</Text>
          </Surface>
          
          <Surface style={styles.statCard}>
            <Icon name="file-document" size={24} color="#2196F3" />
            <Text style={styles.statValue}>{userStats.documentsCount}</Text>
            <Text style={styles.statLabel}>Documents</Text>
          </Surface>
          
          <Surface style={styles.statCard}>
            <Icon name="school" size={24} color="#9C27B0" />
            <Text style={styles.statValue}>{Math.round((userStats.completedCredits / userStats.totalCredits) * 100)}%</Text>
            <Text style={styles.statLabel}>Progression</Text>
          </Surface>
        </View>
      </View>

      {/* Top recommandations */}
      <View style={styles.section}>
        <Title style={styles.sectionTitle}>Top Recommandations</Title>
        {recommendations.slice(0, 2).map(rec => (
          <Card key={rec.id} style={styles.recommendationCard}>
            <Card.Content>
              <Title style={styles.recTitle}>{rec.program}</Title>
              <Paragraph style={styles.recUniversity}>{rec.university}</Paragraph>
              <View style={styles.recScore}>
                <Text style={styles.scoreText}>{Math.round(rec.score * 100)}%</Text>
                <Text style={styles.compatibilityText}>{rec.compatibility}</Text>
              </View>
            </Card.Content>
          </Card>
        ))}
        
        <Button
          mode="outlined"
          onPress={() => navigation.navigate('Recommandations')}
          style={styles.seeAllButton}
        >
          Voir toutes les recommandations
        </Button>
      </View>

      {/* Actions rapides */}
      <View style={styles.section}>
        <Title style={styles.sectionTitle}>Actions rapides</Title>
        <View style={styles.actionsGrid}>
          <Card style={styles.actionCard}>
            <Card.Content style={styles.actionContent}>
              <Icon name="chart-bar" size={32} color="#6200ee" />
              <Text style={styles.actionText}>Mes Notes</Text>
            </Card.Content>
          </Card>

          <Card style={styles.actionCard}>
            <Card.Content style={styles.actionContent}>
              <Icon name="robot" size={32} color="#6200ee" />
              <Text style={styles.actionText}>Assistant IA</Text>
            </Card.Content>
          </Card>

          <Card style={styles.actionCard}>
            <Card.Content style={styles.actionContent}>
              <Icon name="file-document" size={32} color="#6200ee" />
              <Text style={styles.actionText}>Documents</Text>
            </Card.Content>
          </Card>

          <Card style={styles.actionCard}>
            <Card.Content style={styles.actionContent}>
              <Icon name="school" size={32} color="#6200ee" />
              <Text style={styles.actionText}>Programmes</Text>
            </Card.Content>
          </Card>
        </View>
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
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  greeting: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
  userName: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 2,
  },
  level: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
  },
  statsContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 8,
    color: '#333',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  recommendationCard: {
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
  },
  recTitle: {
    fontSize: 16,
    marginBottom: 4,
  },
  recUniversity: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  recScore: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  compatibilityText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '500',
  },
  seeAllButton: {
    marginTop: 12,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
  },
  actionContent: {
    alignItems: 'center',
    padding: 16,
  },
  actionText: {
    marginTop: 8,
    fontSize: 14,
    textAlign: 'center',
    color: '#333',
  },
});

export default HomeScreen;