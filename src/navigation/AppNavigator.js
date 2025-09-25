import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Import du contexte d'authentification
import { useAuth } from '../context/AuthContext';

// Import de l'écran de chargement
import LoadingScreen from '../screens/LoadingScreen';

// Import des écrans d'authentification
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

// Import des écrans principaux
import ChatBotScreen from '../screens/main/ChatBotScreen';
import HomeScreen from '../screens/main/HomeScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import ProgramsScreen from '../screens/main/ProgramsScreen';
import RecommendationsScreen from '../screens/main/RecommendationsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Navigation par onglets pour les écrans principaux
const MainTabNavigator = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          
          switch (route.name) {
            case 'Accueil':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Recommandations':
              iconName = focused ? 'star' : 'star-outline';
              break;
            case 'Programmes':
              iconName = focused ? 'school' : 'school-outline';
              break;
            case 'Assistant':
              iconName = focused ? 'robot' : 'robot-outline';
              break;
            case 'Profil':
              iconName = focused ? 'account' : 'account-outline';
              break;
            default:
              iconName = 'help-circle-outline';
          }
          
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: '#e0e0e0',
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerStyle: {
          backgroundColor: theme.colors.primary,
          elevation: 4,
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
      })}
    >
      <Tab.Screen 
        name="Accueil" 
        component={HomeScreen}
        options={{
          title: 'Accueil',
          headerTitle: 'Plateforme Universitaire'
        }}
      />
      <Tab.Screen 
        name="Recommandations" 
        component={RecommendationsScreen}
        options={{
          title: 'Recommandations',
          headerTitle: 'Mes Recommandations'
        }}
      />
      <Tab.Screen 
        name="Programmes" 
        component={ProgramsScreen}
        options={{
          title: 'Programmes',
          headerTitle: 'Recherche de Programmes'
        }}
      />
      <Tab.Screen 
        name="Assistant" 
        component={ChatBotScreen}
        options={{
          title: 'Assistant IA',
          headerTitle: 'Assistant Intelligent'
        }}
      />
      <Tab.Screen 
        name="Profil" 
        component={ProfileScreen}
        options={{
          title: 'Mon Profil',
          headerTitle: 'Mon Profil'
        }}
      />
    </Tab.Navigator>
  );
};

// Navigation Stack pour les écrans authentifiés
const AuthenticatedNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
    </Stack.Navigator>
  );
};

// Navigation Stack pour les écrans non authentifiés
const UnauthenticatedNavigator = () => {
  const theme = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.primary,
          elevation: 4,
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen 
        name="Login" 
        component={LoginScreen} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Register" 
        component={RegisterScreen} 
        options={{ title: 'Inscription' }}
      />
    </Stack.Navigator>
  );
};

// Navigateur principal de l'application
const AppNavigator = () => {
  const { user, initializing } = useAuth();

  // Afficher l'écran de chargement pendant l'initialisation
  if (initializing) {
    return <LoadingScreen />;
  }

  // Navigation conditionnelle basée sur l'état d'authentification
  return user ? <AuthenticatedNavigator /> : <UnauthenticatedNavigator />;
};

export default AppNavigator;