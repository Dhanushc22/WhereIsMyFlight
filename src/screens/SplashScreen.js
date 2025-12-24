import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

/**
 * Splash Screen - First screen shown on app launch
 */
const SplashScreen = ({ navigation }) => {
  const titleAnim = useRef(new Animated.Value(0)).current;
  const wave1 = useRef(new Animated.Value(0)).current;
  const wave2 = useRef(new Animated.Value(0)).current;
  const wave3 = useRef(new Animated.Value(0)).current;
  const curve1 = useRef(new Animated.Value(0)).current;
  const curve2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fluid curve loader animation - smooth wave movements
    const startFluidAnimation = () => {
      Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(wave1, {
              toValue: 1,
              duration: 1200,
              useNativeDriver: true,
            }),
            Animated.timing(wave1, {
              toValue: 0,
              duration: 1200,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(wave2, {
              toValue: 1,
              duration: 1200,
              delay: 400,
              useNativeDriver: true,
            }),
            Animated.timing(wave2, {
              toValue: 0,
              duration: 1200,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(wave3, {
              toValue: 1,
              duration: 1200,
              delay: 800,
              useNativeDriver: true,
            }),
            Animated.timing(wave3, {
              toValue: 0,
              duration: 1200,
              useNativeDriver: true,
            }),
          ]),
          Animated.timing(curve1, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(curve2, {
            toValue: 1,
            duration: 2500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    startFluidAnimation();

    // Title fade in
    setTimeout(() => {
      Animated.timing(titleAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }).start();
    }, 500);

    // Navigate to Home after animation
    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Fluid Curve Loader */}
      <View style={styles.loaderContainer}>
        {/* Wave dots */}
        <View style={styles.wavesContainer}>
          <Animated.View
            style={[
              styles.waveDot,
              {
                backgroundColor: '#007AFF',
                transform: [
                  {
                    translateY: wave1.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [0, -30, 0],
                    }),
                  },
                  {
                    scale: wave1.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [1, 1.3, 1],
                    }),
                  },
                ],
                opacity: wave1.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.5, 1, 0.5],
                }),
              },
            ]}
          />
          <Animated.View
            style={[
              styles.waveDot,
              {
                backgroundColor: '#5856D6',
                transform: [
                  {
                    translateY: wave2.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [0, -30, 0],
                    }),
                  },
                  {
                    scale: wave2.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [1, 1.3, 1],
                    }),
                  },
                ],
                opacity: wave2.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.5, 1, 0.5],
                }),
              },
            ]}
          />
          <Animated.View
            style={[
              styles.waveDot,
              {
                backgroundColor: '#FF9500',
                transform: [
                  {
                    translateY: wave3.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [0, -30, 0],
                    }),
                  },
                  {
                    scale: wave3.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [1, 1.3, 1],
                    }),
                  },
                ],
                opacity: wave3.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.5, 1, 0.5],
                }),
              },
            ]}
          />
        </View>

        {/* Fluid curves */}
        <Animated.View
          style={[
            styles.fluidCurve,
            styles.curve1,
            {
              transform: [
                {
                  rotate: curve1.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', '360deg'],
                  }),
                },
              ],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.fluidCurve,
            styles.curve2,
            {
              transform: [
                {
                  rotate: curve2.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', '-360deg'],
                  }),
                },
              ],
            },
          ]}
        />
      </View>

      {/* App title */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: titleAnim,
          },
        ]}
      >
        <Text style={styles.title}>Where is My Flight</Text>
        <Text style={styles.tagline}>Track flights worldwide</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderContainer: {
    width: 180,
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 60,
  },
  wavesContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    zIndex: 10,
  },
  waveDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  fluidCurve: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  curve1: {
    borderTopColor: '#007AFF',
    borderLeftColor: '#007AFF',
    opacity: 0.4,
  },
  curve2: {
    borderBottomColor: '#FF9500',
    borderRightColor: '#FF9500',
    opacity: 0.4,
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2D2D2D',
    marginBottom: 8,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 16,
    color: '#8E8E93',
    fontWeight: '500',
  },
});

export default SplashScreen;
