import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import {
    Button,
    Card,
    Chip,
    Searchbar,
    Surface,
    Text,
    Title,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { useData } from '../../context/DataContext';

const ProgramsScreen = ({ navigation }) => {
  const { programs, searchPrograms } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    type: null,
    niveau: null,
    location: null,
  });

  const typeOptions = ['Licence', 'Master', 'Doctorat'];
  const niveauOptions = ['Bac+3', 'Bac+4', 'Bac+5'];
  const locationOptions = ['Paris', 'Lyon', 'Bordeaux', 'Toulouse'];

  const toggleFilter = (filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType] === value ? null : value
    }));
  };

  const searchResults = searchPrograms(searchQuery, selectedFilters);

  const getProgramIcon = (type) => {
    switch (type) {
      case 'Licence': return 'school';
      case 'Master': return 'school-outline';
      case 'Doctorat': return 'school';
      default: return 'book-education';
    }
  };

  const getProgramColor = (type) => {
    switch (type) {
      case 'Licence': return '#4CAF50';
      case 'Master': return '#2196F3';
      case 'Doctorat': return '#9C27B0';
      default: return '#607D8B';
    }
  };

  const getRatingStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Icon key={`star-${i}`} name="star" size={14} color="#FFC107" />);
    }
    
    const emptyStars = 5 - fullStars;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Icon key={`empty-${i}`} name="star-outline" size={14} color="#FFC107" />);
    }
    
    return stars;
  };

  return (
    <View style={styles.container}>
      {/* Barre de recherche */}
      <Surface style={styles.searchContainer} elevation={4}>
        <Searchbar
          placeholder="Rechercher un programme ou une université..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
        />
        
        {/* Filtres actifs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.filterChips}>
            {selectedFilters.type && (
              <Chip
                mode="flat"
                onClose={() => toggleFilter('type', selectedFilters.type)}
                style={styles.activeFilter}
                textStyle={styles.activeFilterText}
              >
                {selectedFilters.type}
              </Chip>
            )}
            
            {selectedFilters.niveau && (
              <Chip
                mode="flat"
                onClose={() => toggleFilter('niveau', selectedFilters.niveau)}
                style={styles.activeFilter}
                textStyle={styles.activeFilterText}
              >
                {selectedFilters.niveau}
              </Chip>
            )}
            
            {selectedFilters.location && (
              <Chip
                mode="flat"
                onClose={() => toggleFilter('location', selectedFilters.location)}
                style={styles.activeFilter}
                textStyle={styles.activeFilterText}
              >
                {selectedFilters.location}
              </Chip>
            )}
          </View>
        </ScrollView>

        {/* Options de filtres */}
        <Text style={styles.filterTitle}>Type de formation</Text>
        <View style={styles.filterOptions}>
          {typeOptions.map(type => (
            <Chip
              key={type}
              mode={selectedFilters.type === type ? 'flat' : 'outlined'}
              selected={selectedFilters.type === type}
              onPress={() => toggleFilter('type', type)}
              style={styles.filterChip}
            >
              {type}
            </Chip>
          ))}
        </View>

        <Text style={styles.filterTitle}>Niveau</Text>
        <View style={styles.filterOptions}>
          {niveauOptions.map(niveau => (
            <Chip
              key={niveau}
              mode={selectedFilters.niveau === niveau ? 'flat' : 'outlined'}
              selected={selectedFilters.niveau === niveau}
              onPress={() => toggleFilter('niveau', niveau)}
              style={styles.filterChip}
            >
              {niveau}
            </Chip>
          ))}
        </View>

        <Text style={styles.filterTitle}>Localisation</Text>
        <View style={styles.filterOptions}>
          {locationOptions.map(location => (
            <Chip
              key={location}
              mode={selectedFilters.location === location ? 'flat' : 'outlined'}
              selected={selectedFilters.location === location}
              onPress={() => toggleFilter('location', location)}
              style={styles.filterChip}
            >
              {location}
            </Chip>
          ))}
        </View>
      </Surface>

      {/* Résultats */}
      <ScrollView style={styles.resultsContainer}>
        <Text style={styles.resultsCount}>
          {searchResults.length} programme{searchResults.length > 1 ? 's' : ''} trouvé{searchResults.length > 1 ? 's' : ''}
        </Text>

        {searchResults.length === 0 ? (
          <View style={styles.emptyState}>
            <Icon name="school-outline" size={64} color="#ccc" />
            <Text style={styles.emptyTitle}>Aucun programme trouvé</Text>
            <Text style={styles.emptySubtitle}>
              Essayez de modifier votre recherche ou vos filtres
            </Text>
          </View>
        ) : (
          searchResults.map((program) => (
            <Card
              key={program.id}
              style={styles.programCard}
              onPress={() => Alert.alert('Détails', `Programme: ${program.name}`)}
            >
              <Card.Content>
                <View style={styles.programHeader}>
                  <View style={styles.programIcon}>
                    <Icon 
                      name={getProgramIcon(program.type)} 
                      size={24} 
                      color={getProgramColor(program.type)} 
                    />
                  </View>
                  <View style={styles.programInfo}>
                    <Title style={styles.programName}>{program.name}</Title>
                    <Text style={styles.programUniversity}>{program.university}</Text>
                  </View>
                  <Chip
                    style={[styles.typeChip, { backgroundColor: getProgramColor(program.type) }]}
                    textStyle={styles.typeChipText}
                  >
                    {program.type}
                  </Chip>
                </View>

                <Text style={styles.programDescription} numberOfLines={2}>
                  {program.description}
                </Text>

                <View style={styles.programDetails}>
                  <View style={styles.detailItem}>
                    <Icon name="map-marker" size={16} color="#666" />
                    <Text style={styles.detailText}>{program.location}</Text>
                  </View>
                  
                  <View style={styles.detailItem}>
                    <Icon name="clock" size={16} color="#666" />
                    <Text style={styles.detailText}>{program.duration}</Text>
                  </View>
                  
                  <View style={styles.detailItem}>
                    <Icon name="account-group" size={16} color="#666" />
                    <Text style={styles.detailText}>{program.studentsCount} étudiants</Text>
                  </View>
                </View>

                <View style={styles.programFooter}>
                  <View style={styles.ratingContainer}>
                    <View style={styles.stars}>
                      {getRatingStars(program.rating)}
                    </View>
                    <Text style={styles.ratingText}>{program.rating}/5</Text>
                  </View>
                  
                  <Text style={styles.tuitionText}>{program.tuition}</Text>
                  
                  <Button
                    mode="contained"
                    compact
                    onPress={() => Alert.alert('Info', 'Voir détails du programme')}
                  >
                    Détails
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
    maxHeight: '50%',
  },
  searchBar: {
    marginBottom: 12,
  },
  filterChips: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  activeFilter: {
    backgroundColor: '#6200ee',
    marginRight: 8,
  },
  activeFilterText: {
    color: 'white',
    fontWeight: 'bold',
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  filterOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  filterChip: {
    marginRight: 8,
    marginBottom: 8,
  },
  resultsContainer: {
    flex: 1,
    padding: 16,
  },
  resultsCount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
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
  programCard: {
    marginBottom: 16,
    borderRadius: 12,
    elevation: 3,
  },
  programHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  programIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  programInfo: {
    flex: 1,
    marginRight: 12,
  },
  programName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  programUniversity: {
    fontSize: 14,
    color: '#666',
  },
  typeChip: {
    height: 28,
  },
  typeChipText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  programDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  programDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 100,
  },
  detailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  programFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stars: {
    flexDirection: 'row',
    marginRight: 6,
  },
  ratingText: {
    fontSize: 12,
    color: '#666',
  },
  tuitionText: {
    fontSize: 12,
    color: '#333',
    fontWeight: 'bold',
  },
});

export default ProgramsScreen;