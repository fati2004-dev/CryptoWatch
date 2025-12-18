import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { Message } from './src/types';

export default function App() {
  // 1. البيانات الأولية كما في صورة الأستاذ
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Bonjour, comment ça va ?',
      sender: 'other', // رسالة من الطرف الآخر (يسار)
      timestamp: Date.now() - 10000,
    },
    {
      id: '2',
      text: 'Très bien, merci ! Et toi ?',
      sender: 'user', // رسالة منك (يمين)
      timestamp: Date.now() - 5000,
    },
  ]);

  const [inputText, setInputText] = useState('');

  // 2. دالة الإرسال
  const handleSend = () => {
    if (inputText.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: inputText.trim(),
        sender: 'user',
        timestamp: Date.now(),
      };

      setMessages((prevMessages) => [...prevMessages, newMessage]);
      setInputText('');
    }
  };

  
  const renderMessageItem = ({ item }: { item: Message }) => {
    const isUser = item.sender === 'user';
    
    return (
      <View
        style={[
          styles.bubble,
          isUser ? styles.rightBubble : styles.leftBubble,
        ]}
      >
        <Text style={isUser ? styles.userText : styles.otherText}>
          {item.text}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardContainer}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Chat</Text>
        </View>

        <FlatList
          data={messages}
          renderItem={renderMessageItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />

        <View style={styles.inputContainer}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Type a message..."
              value={inputText}
              onChangeText={setInputText}
              placeholderTextColor="#999"
            />
            <Text
              onPress={handleSend}
              style={{
                fontSize: 24,
                color: '#007AFF',
                fontWeight: 'bold',
                paddingRight: 10,
              }}
            >
              Send
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardContainer: {
    flex: 1,
  },
  header: {
    paddingTop: 40,
    paddingBottom: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  listContent: {
    padding: 15,
  },
  bubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 20,
    marginBottom: 10,
  },
  rightBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#007AFF', 
    borderBottomRightRadius: 2,
  },
  leftBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#E5E5EA', 
    borderBottomLeftRadius: 2,
  },
  userText: {
    color: '#fff',
    fontSize: 16,
  },
  otherText: {
    color: '#000',
    fontSize: 16,
  },
  inputContainer: {
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fff',
  },
  input: {
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    height: 40,
    color: '#000',
  },
});