import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import UserProfile from '../components/UserProfile';

const ProfileScreen = ({ route }) => {
  // Récupérer l'userId passé depuis LoginScreen via la navigation
  const userId = route.params?.userId || 101; // Valeur par défaut pour la démo
  const user = {
    id: userId,
    name: 'Admin User',
    avatar: 'https://via.placeholder.com/100',
    role: 'Administrateur'
  };

  return (
    <View style={styles.container}>
      <UserProfile user={user} />
      
      <View style={styles.infoCard}>
        <Text style={styles.label}>Rôle:</Text>
        <Text style={styles.value}>{user.role}</Text>
        
        <Text style={styles.label}>ID Utilisateur (depuis Login):</Text>
        <Text style={styles.value}>{userId}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  infoCard: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    color: '#666',
    marginTop: 10,
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
  },
});

export default ProfileScreen;