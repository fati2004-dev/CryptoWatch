import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TaskDetailsScreen = ({ route }) => {
  const { taskId, task } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Détails de la tâche</Text>
      <View style={styles.detailCard}>
        <Text style={styles.label}>ID de la tâche:</Text>
        <Text style={styles.value}>{taskId}</Text>
        
        <Text style={styles.label}>Titre:</Text>
        <Text style={styles.value}>{task?.title}</Text>
        
        <Text style={styles.label}>Description:</Text>
        <Text style={styles.value}>{task?.description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  detailCard: {
    backgroundColor: 'white',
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
    fontWeight: 'bold',
    color: '#666',
    marginTop: 15,
  },
  value: {
    fontSize: 18,
    marginTop: 5,
  },
});

export default TaskDetailsScreen;