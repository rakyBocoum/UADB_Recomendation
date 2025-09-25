import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import {
    Button,
    Card,
    Chip,
    Paragraph,
    ProgressBar,
    Searchbar,
    Surface,
    Text,
    Title,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { useData } from '../../context/DataContext';

const RecommendationsScreen = ({ navigation }) => {
  const { recommendations, filterRecommendations } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Tous');

  const filterOptions = ['Tous', 'Master', 'Licence', 'Excellente', 'Bonne'];

  const getCompatibilityColor = (compatibility) => {
    switch (compatibility) {
      case 'Excellente':
        return '#4CAF50';
      case 'Bonne':
        return '#FF9800';
      case 'Moyenne':
        return '#FFC107';
      default:
        return '#757575';
    }
  };

  const filteredRecs = recommendations.filter(rec => {
    const matchesSearch = rec.program.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'Tous' || 
                         rec.type === selectedFilter || 
                         rec.compatibility === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <View style={styles.container}>
      {/* Recherche et filtres */}
      <Surface style={styles.searchContainer} elevation={2}>
        <Searchbar
          placeholder="Rechercher un programme..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
        />
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.filterChips}>
            {filterOptions.map(filter => (
              <Chip
                key={filter}
                mode={selectedFilter === filter ? 'flat' : 'outlined'}
                selected={selectedFilter === filter}
                onPress={() => setSelectedFilter(filter)}
                style={styles.filterChip}
              >
                {filter}
              </Chip>
            ))}
          </View>
        </ScrollView>
      </Surface>

      {/* Stats rapides */}
      <Surface style={styles.statsContainer} elevation={1}>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{recommendations.length}</Text>
            <Text style={styles.statLabel}>Recommandations</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {recommendations.filter(r => r.isNew).length}
            </Text>
            <Text style={styles.statLabel}>Nouvelles</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {Math.round(recommendations.reduce((acc, r) => acc + r.score, 0) / recommendations.length * 100)}%
            </Text>
            <Text style={styles.statLabel}>Score moyen</Text>
          </View>
        </View>
      </Surface>

      {/* Liste des recommandations */}
      <ScrollView style={styles.scrollContainer}>
        {filteredRecs.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name="star-outline" size={64} color="#ccc" />
            <Text style={styles.emptyTitle}>Aucune recommandation trouvée</Text>
            <Text style={styles.emptySubtitle}>
              Essayez de modifier votre recherche ou vos filtres
            </Text>
          </View>
        ) : (
          filteredRecs.map((recommendation) => (
            <Card 
              key={recommendation.id} 
              style={[
                styles.recommendationCard,
                recommendation.isNew && styles.newRecommendation
              ]}
              onPress={() => Alert.alert('Détails', `Programme: ${recommendation.program}`)}
            >
              <Card.Content>
                <View style={styles.cardHeader}>
                  <View style={styles.titleContainer}>
                    <Title style={styles.programTitle}>{recommendation.program}</Title>
                    {recommendation.isNew && (
                      <Chip
                        mode="flat"
                        style={styles.newBadge}
                        textStyle={styles.newBadgeText}
                      >
                        NOUVEAU
                      </Chip>
                    )}
                  </View>
                  <View style={styles.scoreContainer}>
                    <Text style={styles.scoreText}>
                      {Math.round(recommendation.score * 100)}%
                    </Text>
                  </View>
                </View>

                <Text style={styles.university}>{recommendation.university}</Text>
                
                <View style={styles.infoRow}>
                  <Chip mode="outlined" style={styles.infoChip}>
                    {recommendation.type} - {recommendation.niveau}
                  </Chip>
                  <Chip mode="outlined" style={styles.infoChip}>
                    {recommendation.duration}
                  </Chip>
                </View>

                <Paragraph style={styles.description} numberOfLines={2}>
                  {recommendation.description}
                </Paragraph>

                <View style={styles.compatibilityContainer}>
                  <Text style={styles.compatibilityLabel}>Compatibilité:</Text>
                  <Chip
                    style={[
                      styles.compatibilityChip,
                      { backgroundColor: getCompatibilityColor(recommendation.compatibility) }
                    ]}
                    textStyle={styles.compatibilityText}
                  >
                    {recommendation.compatibility}
                  </Chip>
                </View>
                
                <ProgressBar
                  progress={recommendation.score}
                  color={getCompatibilityColor(recommendation.compatibility)}
                  style={styles.progressBar}
                />

                <View style={styles.actionsContainer}>
                  <Button
                    mode="outlined"
                    onPress={() => Alert.alert('Info', 'Fonctionnalité à venir')}
                    style={styles.actionButton}
                  >
                    Sauvegarder
                  </Button>
                  <Button
                    mode="contained"
                    onPress={() => Alert.alert('Info', 'Redirection vers le site')}
                    style={styles.actionButton}
                  >
                    En savoir plus
                  </Button>
                </View>
              </Card.Content>
            </Card>
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchContainer: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchBar: {
    marginBottom: 12,
  },
  filterChips: {
    flexDirection: 'row',
    gap: 8,
  },
  filterChip: {
    marginRight: 8,
  },
  statsContainer: {
    backgroundColor: 'white',
    marginBottom: 8,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  scrollContainer: {
    flex: 1,
    padding: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
  },
  recommendationCard: {
    marginBottom: 16,
    borderRadius: 12,
    elevation: 3,
  },
  newRecommendation: {
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  titleContainer: {
    flex: 1,
    marginRight: 12,
  },
  programTitle: {
    fontSize: 18,
    marginBottom: 4,
  },
  newBadge: {
    backgroundColor: '#4CAF50',
    height: 24,
    alignSelf: 'flex-start',
  },
  newBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  scoreContainer: {
    backgroundColor: '#6200ee',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  scoreText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  university: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 8,
  },
  infoChip: {
    height: 28,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  compatibilityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  compatibilityLabel: {
    marginRight: 8,
    color: '#666',
    fontSize: 14,
  },
  compatibilityChip: {
    height: 28,
  },
  compatibilityText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    marginBottom: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionButton: {
    flex: 1,
  },
});

export default RecommendationsScreen;