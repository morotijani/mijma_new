import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, Animated } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../theme';

const GREETINGS = [
  { text: 'Habari', language: 'Swahili' },
  { text: 'Sawubona', language: 'Zulu' },
  { text: 'Akwaaba', language: 'Akan' },
  { text: 'Bawo ni', language: 'Yoruba' },
  { text: 'E ku abo', language: 'Yoruba' },
  { text: 'Bonjour', language: 'French' },
];

export default function WelcomeScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useState(new Animated.Value(1))[0];

  useEffect(() => {
    const interval = setInterval(() => {
      // Fade out
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        // Change text
        setCurrentIndex((prev) => (prev + 1) % GREETINGS.length);
        // Fade in
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }).start();
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [fadeAnim]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoArea}>
          <View style={styles.logoPlaceholder}>
            <Text style={styles.logoText}>M</Text>
          </View>
          <Text style={styles.brandName}>Mijma</Text>
          <Text style={styles.brandTagline}>The Digital Village</Text>
        </View>

        <View style={styles.greetingArea}>
          <Animated.View style={{ opacity: fadeAnim, alignItems: 'center' }}>
            <Text style={styles.dynamicGreeting}>{GREETINGS[currentIndex].text}</Text>
            <Text style={styles.greetingLang}>({GREETINGS[currentIndex].language})</Text>
          </Animated.View>
        </View>
      </View>

      <View style={styles.actionArea}>
        <TouchableOpacity 
          style={styles.btnPrimary} 
          onPress={() => navigation.navigate('Auth', { mode: 'signup' })}
        >
          <Text style={styles.btnPrimaryText}>Join the Village</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.btnGhost}
          onPress={() => navigation.navigate('Auth', { mode: 'login' })}
        >
          <Text style={styles.btnGhostText}>Log In</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logoArea: {
    alignItems: 'center',
    marginBottom: 60,
  },
  logoPlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: COLORS.accent,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    transform: [{ rotate: '-10deg' }],
  },
  logoText: {
    fontSize: 48,
    fontWeight: '700',
    color: COLORS.white,
  },
  brandName: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
  },
  brandTagline: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  greetingArea: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dynamicGreeting: {
    fontSize: 42,
    fontWeight: 'bold',
    color: COLORS.accent,
    marginBottom: 8,
  },
  greetingLang: {
    ...TYPOGRAPHY.label,
    color: COLORS.textSecondary,
    letterSpacing: 1,
  },
  actionArea: {
    padding: 24,
    paddingBottom: 40,
    gap: 16,
  },
  btnPrimary: {
    backgroundColor: COLORS.accent,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  btnPrimaryText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.white,
  },
  btnGhost: {
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  btnGhostText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
  },
});
