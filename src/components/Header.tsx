import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { RootStackNavigationProp } from '../navigation/types';
import { Colors } from '../contexts/ThemeContext';

const LogoImage = require('../../assets/LogoPreto.png');

interface HeaderProps {
  title?: string;
  showBackButton?: boolean;
  showLogo?: boolean;
}

export function Header({
  title,
  showBackButton = false,
  showLogo = true,
}: HeaderProps) {
  const navigation = useNavigation<RootStackNavigationProp>();

  return (
    <View style={styles.container}>
      {showLogo && (
        <Image
          source={LogoImage}
          style={styles.backgroundLogo}
          resizeMode="contain"
        />
      )}

      {showBackButton && (
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
      )}

      {title && <Text style={styles.title}>{title}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 140,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.accent,
    overflow: 'hidden',
    position: 'relative',
  },

  backgroundLogo: {
    position: 'absolute',
    width: '130%',
    height: '130%',
    opacity: 0.35,
  },

  backButton: {
    position: 'absolute',
    left: 16,
    top: 60,
    zIndex: 2,
  },

  backText: {
    fontSize: 24,
    color: Colors.accent,
    fontWeight: '600',
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textLight,
    letterSpacing: 2,
    zIndex: 2,
    textTransform: 'uppercase',
  },
});