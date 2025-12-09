import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Keyboard, TouchableWithoutFeedback } from 'react-native';

const BmiCalculator = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const calculateBMI = () => {
    const w = parseFloat(weight.replace(',', '.'));
    const h = parseFloat(height.replace(',', '.'));
    if (!w || !h || w <= 0 || h <= 0) {
      setError('Veuillez saisir des valeurs valides pour le poids et la taille.');
      setResult(null);
      return;
    }
    setError('');
    // BMI formula for height in centimeters
    const bmi = w / ((h / 100) ** 2);
    setResult(bmi.toFixed(2));
  };

  const reset = () => {
    setWeight('');
    setHeight('');
    setResult(null);
    setError('');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <Text style={styles.title}>Calculateur d'IMC</Text>
        <TextInput
          style={styles.input}
          placeholder="Poids (kg)"
          keyboardType="numeric"
          value={weight}
          onChangeText={setWeight}
        />
        <TextInput
          style={styles.input}
          placeholder="Taille (cm)"
          keyboardType="numeric"
          value={height}
          onChangeText={setHeight}
        />
        <View style={styles.buttonContainer}>
          <Button title="Calculer" onPress={calculateBMI} color="#03506F" />
          <Button title="Réinitialiser" onPress={reset} color="#B1B2FF" />
        </View>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {result && !error && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultLabel}>Votre IMC :</Text>
            <Text style={styles.result}>{result}</Text>
            <Text style={styles.advice}>{getBmiAdvice(parseFloat(result))}</Text>
          </View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
};

function getBmiAdvice(bmi) {
  if (bmi < 18.5) return "Insuffisance pondérale (maigreur)";
  if (bmi < 25) return "Corpulence normale";
  if (bmi < 30) return "Surpoids";
  if (bmi < 35) return "Obésité modérée";
  if (bmi < 40) return "Obésité sévère";
  return "Obésité morbide ou massive";
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e9ecef',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#03506F',
  },
  input: {
    width: '100%',
    borderColor: '#B1B2FF',
    borderWidth: 1.5,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#fff',
    fontSize: 18,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
    gap: 10,
  },
  resultContainer: {
    alignItems: 'center',
    marginTop: 24,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  resultLabel: {
    fontSize: 20,
    color: '#646699',
    marginBottom: 8,
  },
  result: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#03506F',
  },
  advice: {
    marginTop: 10,
    fontSize: 16,
    color: '#6c757d',
    fontStyle: 'italic',
  },
  error: {
    color: "#D7263D",
    marginTop: 8,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default BmiCalculator;