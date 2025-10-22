import React, { useState } from 'react';
import styles from './styles';
import { View, TouchableOpacity, SafeAreaView, Button, Alert } from 'react-native';
import { Audio } from 'expo-av';

export default function App() {
  const [sequence, setSequence] = useState([]);
  const [playerSequence, setPlayerSequence] = useState([]);
  const [activeColor, setActiveColor] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [level, setLevel] = useState(0);

  // sons por cor
  const colorSounds = {
    green: require('./assets/green.mp3'),
    red: require('./assets/red.mp3'),
    yellow: require('./assets/yellow.mp3'),
    blue: require('./assets/blue.mp3'),
  };

  const playSound = async (color) => {
    const { sound } = await Audio.Sound.createAsync(colorSounds[color]);
    await sound.playAsync();
    setTimeout(() => sound.unloadAsync(), 500);
  };

  const flashColor = (color) => {
    return new Promise((resolve) => {
      playSound(color);
      setActiveColor(color);
      setTimeout(() => {
        setActiveColor(null);
        setTimeout(resolve, 250);
      }, 500);
    });
  };

  const getRandomColor = () => {
    const colors = ['green', 'red', 'yellow', 'blue'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const playSequence = async () => {
    setIsPlaying(true);
    setPlayerSequence([]);
    const newColor = getRandomColor();
    const newSequence = [...sequence, newColor];
    setSequence(newSequence);
    setLevel(newSequence.length);

    for (let color of newSequence) {
      await flashColor(color);
    }

    setIsPlaying(false);
  };

  const handlePlayerPress = (color) => {
    if (isPlaying) return;
    playSound(color);
    setActiveColor(color);
    setTimeout(() => setActiveColor(null), 300);

    const newPlayerSequence = [...playerSequence, color];
    setPlayerSequence(newPlayerSequence);

    const currentIndex = newPlayerSequence.length - 1;

    if (newPlayerSequence[currentIndex] !== sequence[currentIndex]) {
      Alert.alert('❌ Errou!', `Você chegou até o nível ${level}.`);
      setSequence([]);
      setPlayerSequence([]);
      setLevel(0);
      return;
    }

    if (newPlayerSequence.length === sequence.length) {
      setTimeout(playSequence, 1000);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.board}>
        {/* 4 cores */}
        <View style={styles.row}>
          <TouchableOpacity
            onPress={() => handlePlayerPress('green')}
            disabled={isPlaying}
            style={[
              styles.button,
              styles.green,
              activeColor === 'green' && styles.active,
              styles.topLeft,
            ]}
          />
          <TouchableOpacity
            onPress={() => handlePlayerPress('red')}
            disabled={isPlaying}
            style={[
              styles.button,
              styles.red,
              activeColor === 'red' && styles.active,
              styles.topRight,
            ]}
          />
        </View>

        <View style={styles.row}>
          <TouchableOpacity
            onPress={() => handlePlayerPress('yellow')}
            disabled={isPlaying}
            style={[
              styles.button,
              styles.yellow,
              activeColor === 'yellow' && styles.active,
              styles.bottomLeft,
            ]}
          />
          <TouchableOpacity
            onPress={() => handlePlayerPress('blue')}
            disabled={isPlaying}
            style={[
              styles.button,
              styles.blue,
              activeColor === 'blue' && styles.active,
              styles.bottomRight,
            ]}
          />
        </View>

        {/* círculo central */}
        <View style={styles.centerCircle}>
          <TouchableOpacity 
            style={styles.startButton} 
            onPress={playSequence}
            disabled={isPlaying}
          >
            <Text style={styles.startText}>
              {level === 0 ? 'START' : `LVL ${level}`}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}