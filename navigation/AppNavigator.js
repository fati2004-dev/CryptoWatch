import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Import des écrans
import LoginScreen from '../screens/LoginScreen';
import TasksScreen from '../screens/TasksScreen';
import TaskDetailsScreen from '../screens/TaskDetailsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Stack pour les tâches (avec détails)
const TasksStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="TasksList" 
        component={TasksScreen} 
        options={{ title: 'Liste des tâches' }}
      />
      <Stack.Screen 
        name="TaskDetails" 
        component={TaskDetailsScreen} 
        options={{ title: 'Détails' }}
      />
    </Stack.Navigator>
  );
};

// Bottom Tab Navigator (zone privée)
const MainAppTabs = ({ route }) => {
  // Récupérer les paramètres passés depuis Login
  const { userId } = route.params || {};

  return (
    <Tab.Navigator>
      <Tab.Screen 
        name="Tasks" 
        component={TasksStack}
        options={{ headerShown: false }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        initialParams={{ userId }} // Passer userId au ProfileScreen
        options={{ title: 'Profil' }}
      />
    </Tab.Navigator>
  );
};

// Navigation conditionnelle principale
const AppNavigator = () => {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isLoggedIn ? (
          // Zone publique
          <Stack.Screen name="Login">
            {(props) => <LoginScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
          </Stack.Screen>
        ) : (
          // Zone privée
          <Stack.Screen name="MainApp" component={MainAppTabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;