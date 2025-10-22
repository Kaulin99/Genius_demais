import React from 'react';
import { View, TouchableOpacity, SafeAreaView } from 'react-native';
import styles from './styles';
import { useState } from 'react';

export default function App() {

  const [activeColor, setActiveColor] = useState(null);

  const botaoApertado = (color) => {
    setActiveColor(color);
    setTimeout(() => setActiveColor(null), 400);
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.board}>
        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, styles.green, styles.topLeft, 
                                    activeColor === 'green' && styles.active,]} onPress={() => botaoApertado('green')} />
          <TouchableOpacity style={[styles.button, styles.red, styles.topRight,   
                                    activeColor === 'red' && styles.active,]} onPress={() => botaoApertado('red')} />
        </View>
        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, styles.yellow, styles.bottomLeft,  
                                    activeColor === 'yellow' && styles.active,]} onPress={() => botaoApertado('yellow')} />
          <TouchableOpacity style={[styles.button, styles.blue, styles.bottomRight, 
                                    activeColor === 'blue' && styles.active,]} onPress={() => botaoApertado('blue')} />
        </View>
      </View>
    </SafeAreaView>
  );
}