import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import TaskCard from '../components/TaskCard';

// Données de démonstration
const mockTasks = [
  { id: 1, title: 'Réunion équipe', description: 'Préparer l\'ordre du jour' },
  { id: 2, title: 'Rapport mensuel', description: 'Finaliser les chiffres' },
  { id: 3, title: 'Mise à jour API', description: 'Tests d\'intégration' },
  { id: 4, title: 'Revue de code', description: 'Pull requests en attente' },
];

const TasksScreen = ({ navigation }) => {
  const handleTaskPress = (task) => {
    navigation.navigate('TaskDetails', { taskId: task.id, task });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={mockTasks}
        renderItem={({ item }) => (
          <TaskCard task={item} onPress={() => handleTaskPress(item)} />
        )}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

export default TasksScreen;