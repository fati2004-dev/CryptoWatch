import React from 'react';
import { View, Text, CheckBox } from 'react-native';

const TaskItem = ({ title, completed }) => {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', padding: 10 }}>
      <CheckBox value={completed} />
      <Text style={{ marginLeft: 10, fontSize: 16 }}>{title}</Text>
    </View>
  );
};

export default TaskItem;