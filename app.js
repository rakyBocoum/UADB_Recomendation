// import { NavigationContainer } from '@react-navigation/native';
// import { StatusBar } from 'expo-status-bar';
// import { LogBox } from 'react-native';
// import { DefaultTheme, Provider as PaperProvider } from 'react-native-paper';

// // Import du contexte d'authentification
// import { AuthProvider } from './src/context/AuthContext';
// import { DataProvider } from './src/context/DataContext';

// // Navigation principale
// import AppNavigator from './src/navigation/AppNavigator';

// // Ignorer les warnings de développement
// LogBox.ignoreLogs([
//   'Warning: ReactDOM.render',
//   'source.uri should not be an empty string',
// ]);

// // Thème personnalisé Material Design
// const theme = {
//   ...DefaultTheme,
//   colors: {
//     ...DefaultTheme.colors,
//     primary: '#6200ee',
//     accent: '#03dac4',
//     background: '#f5f5f5',
//     surface: '#ffffff',
//     text: '#000000',
//     placeholder: '#666666',
//   },
// };

// export default function App() {
//   return (
//     <PaperProvider theme={theme}>
//       <StatusBar style="auto" backgroundColor="#6200ee" />
//       <NavigationContainer>
//         <AuthProvider>
//           <DataProvider>
//             <AppNavigator />
//           </DataProvider>
//         </AuthProvider>
//       </NavigationContainer>
//     </PaperProvider>
//   );
// }
import { NavigationContainer } from '@react-navigation/native';
import { registerRootComponent } from 'expo';
import { StatusBar } from 'expo-status-bar';
import { LogBox } from 'react-native';
import { DefaultTheme, Provider as PaperProvider } from 'react-native-paper';

// Import des contextes (à créer)
import { AuthProvider } from './src/context/AuthContext';
import { DataProvider } from './src/context/DataContext';

// Navigation principale (à créer)
import AppNavigator from './src/navigation/AppNavigator';

// Ignorer les warnings de développement
LogBox.ignoreLogs([
  'Warning: ReactDOM.render',
  'source.uri should not be an empty string',
  'VirtualizedLists should never be nested',
]);

// Thème personnalisé Material Design
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#6200ee',
    accent: '#03dac4',
    background: '#f5f5f5',
    surface: '#ffffff',
    text: '#000000',
    placeholder: '#666666',
  },
};

function App() {
  return (
    <PaperProvider theme={theme}>
      <StatusBar style="auto" backgroundColor="#6200ee" />
      <NavigationContainer>
        <AuthProvider>
          <DataProvider>
            <AppNavigator />
          </DataProvider>
        </AuthProvider>
      </NavigationContainer>
    </PaperProvider>
  );
}

// Enregistrement du composant principal
registerRootComponent(App);