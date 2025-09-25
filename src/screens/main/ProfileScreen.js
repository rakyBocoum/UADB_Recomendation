import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  Paragraph,
  Avatar,
  Button,
  List,
  Divider,
  Switch,
  Surface,
  Chip,
  ProgressBar,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const ProfileScreen = ({ navigation }) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);

  const { userProfile, getDisplayName, getInitials, getProfileCompleteness, logout } = useAuth();
  const { userStats } = useData();

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Déconnexion', 
          style: 'destructive',
          onPress: async () => {
            await logout();
          }
        }
      ]
    );
  };

  const handleEditProfile = () => {
    Alert.alert('Info', 'Fonctionnalité de modification à venir');
  };

  const profileCompleteness = getProfileCompleteness();

  return (
    <ScrollView style={styles.container}>
      {/* Header avec info utilisateur */}
      <Surface style={styles.headerSurface}>
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Avatar.Text 
              size={70} 
              label={getInitials()} 
              style={styles.avatar}
            />
            <View style={styles.userText}>
              <Title style={styles.userName}>{getDisplayName()}</Title>
              <Paragraph style={styles.level}>
                {userProfile?.niveau} - {userProfile?.specialite}
              </Paragraph>
              <Paragraph style={styles.university}>
                {userProfile?.universite}
              </Paragraph>
              <View style={styles.averageContainer}>
                <Icon name="school" size={16} color="#6200ee" />
                <Text style={styles.averageText}>
                  Moyenne: {userStats.averageGrade}/20
                </Text>
              </View>
            </View>
          </View>
          <Button 
            mode="outlined" 
            onPress={handleEditProfile}
            style={styles.editButton}
            icon="pencil"
          >
            Modifier
          </Button>
        </View>
      </Surface>

      {/* Complétude du profil */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.completionHeader}>
            <Title style={styles.cardTitle}>Complétude du profil</Title>
            <Text style={styles.completionScore}>{profileCompleteness}%</Text>
          </View>
          <ProgressBar 
            progress={profileCompleteness / 100} 
            color="#6200ee"
            style={styles.progressBar}
          />
          <Text style={styles.completionText}>
            {profileCompleteness < 80 
              ? 'Complétez votre profil pour de meilleures recommandations'
              : 'Excellent ! Votre profil est bien complété'
            }
          </Text>
        </Card.Content>
      </Card>

      {/* Compétences */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Title style={styles.cardTitle}>Compétences</Title>
            <Button 
              mode="text" 
              onPress={() => Alert.alert('Info', 'Gestion des compétences à venir')}
            >
              Gérer
            </Button>
          </View>
          <View style={styles.chipsContainer}>
            {userProfile?.competences?.slice(0, 6).map((competence, index) => (
              <Chip
                key={index}
                mode="outlined"
                style={styles.competenceChip}
                icon="code-tags"
              >
                {competence}
              </Chip>
            ))}
          </View>
        </Card.Content>
      </Card>

      {/* Centres d'intérêt */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.sectionHeader}>
            <Title style={styles.cardTitle}>Centres d'intérêt</Title>
            <Button 
              mode="text" 
              onPress={() => Alert.alert('Info', 'Gestion des intérêts à venir')}
            >
              Gérer
            </Button>
          </View>
          <View style={styles.chipsContainer}>
            {userProfile?.interets?.map((interet, index) => (
              <Chip
                key={index}
                mode="flat"
                style={styles.interestChip}
                icon="heart"
              >
                {interet}
              </Chip>
            ))}
          </View>
        </Card.Content>
      </Card>

      {/* Parcours académique */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>Parcours académique</Title>
          {userProfile?.parcours?.map((etape, index) => (
            <View key={index} style={styles.parcoursItem}>
              <View style={styles.parcoursIcon}>
                <Icon 
                  name={index === userProfile.parcours.length - 1 ? "school" : "check-circle"} 
                  size={20} 
                  color={index === userProfile.parcours.length - 1 ? "#6200ee" : "#4CAF50"} 
                />
              </View>
              <View style={styles.parcoursContent}>
                <Text style={styles.parcoursLevel}>
                  {etape.niveau} - {etape.specialite}
                </Text>
                <Text style={styles.parcoursYear}>{etape.annee}</Text>
                {etape.moyenne && (
                  <Text style={styles.parcoursMoyenne}>
                    Moyenne: {etape.moyenne}/20
                  </Text>
                )}
                {etape.mention && (
                  <Text style={styles.parcoursMention}>
                    Mention: {etape.mention}
                  </Text>
                )}
              </View>
            </View>
          ))}
        </Card.Content>
      </Card>

      {/* Statistiques */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>Mes statistiques</Title>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Icon name="star" size={24} color="#FF9800" />
              <Text style={styles.statValue}>{userStats.recommendationsCount}</Text>
              <Text style={styles.statLabel}>Recommandations</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="file-document" size={24} color="#2196F3" />
              <Text style={styles.statValue}>{userStats.documentsCount}</Text>
              <Text style={styles.statLabel}>Documents</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="calendar" size={24} color="#4CAF50" />
              <Text style={styles.statValue}>{userStats.studyStreak}</Text>
              <Text style={styles.statLabel}>Jours consécutifs</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="trophy" size={24} color="#9C27B0" />
              <Text style={styles.statValue}>{userStats.completedCredits}</Text>
              <Text style={styles.statLabel}>Crédits obtenus</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Paramètres */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>Paramètres</Title>
          
          <List.Item
            title="Notifications push"
            description="Recevoir les notifications"
            left={props => <List.Icon {...props} icon="bell" />}
            right={() => (
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
              />
            )}
          />
          <Divider />
          
          <List.Item
            title="Notifications par email"
            description="Recevoir les recommandations par email"
            left={props => <List.Icon {...props} icon="email" />}
            right={() => (
              <Switch
                value={emailNotifications}
                onValueChange={setEmailNotifications}
              />
            )}
          />
          <Divider />
          
          <List.Item
            title="Aide et support"
            left={props => <List.Icon {...props} icon="help-circle" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => Alert.alert('Aide', 'Contactez-nous à support@universite-app.fr')}
          />
          <Divider />
          
          <List.Item
            title="À propos"
            left={props => <List.Icon {...props} icon="information" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => Alert.alert('À propos', 'Plateforme Universitaire v1.0\nRecommandations intelligentes')}
          />
        </Card.Content>
      </Card>

      {/* Bouton de déconnexion */}
      <Card style={styles.logoutCard}>
        <Card.Content>
          <Button
            mode="contained"
            onPress={handleLogout}
            icon="logout"
            buttonColor="#f44336"
            style={styles.logoutButton}
          >
            Se déconnecter
          </Button>
        </Card.Content>
      </Card>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerSurface: {
    elevation: 4,
    backgroundColor: 'white',
    marginBottom: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    backgroundColor: '#6200ee',
    marginRight: 20,
  },
  userText: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  level: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  university: {
    fontSize: 12,
    color: '#888',
    marginBottom: 8,
  },
  averageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  averageText: {
    marginLeft: 6,
    fontSize: 14,
    color: '#6200ee',
    fontWeight: 'bold',
  },
  editButton: {
    alignSelf: 'flex-start',
  },
  card: {
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 12,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    marginBottom: 15,
  },
  completionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  completionScore: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 10,
  },
  completionText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  competenceChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  interestChip: {
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: '#e8f5e8',
  },
  parcoursItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  parcoursIcon: {
    marginRight: 15,
    marginTop: 2,
  },
  parcoursContent: {
    flex: 1,
  },
  parcoursLevel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  parcoursYear: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  parcoursMoyenne: {
    fontSize: 13,
    color: '#6200ee',
    fontWeight: 'bold',
  },
  parcoursMention: {
    fontSize: 13,
    color: '#4CAF50',
    fontStyle: 'italic',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginBottom: 10,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  logoutCard: {
    marginHorizontal: 15,
    marginTop: 20,
    borderRadius: 12,
  },
  logoutButton: {
    paddingVertical: 8,
  },
  bottomPadding: {
    height: 30,
  },
});

export default ProfileScreen;