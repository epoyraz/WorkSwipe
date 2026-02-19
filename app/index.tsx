import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '../constants/theme';
import { ROLES } from '../data/mockData';

const { width } = Dimensions.get('window');

const ICON_MAP: Record<string, keyof typeof MaterialIcons.glyphMap> = {
  'code': 'code',
  'palette': 'palette',
  'campaign': 'campaign',
  'trending-up': 'trending-up',
  'insights': 'insights',
  'movie-filter': 'movie-filter',
};

export default function OnboardingScreen() {
  const [selectedRoles, setSelectedRoles] = useState<string[]>(['1']);

  const toggleRole = (id: string) => {
    setSelectedRoles((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          <View style={styles.illustrationOuter}>
            <View style={styles.illustrationInner}>
              <MaterialIcons name="style" size={40} color={Colors.white} />
            </View>
          </View>
          <View style={styles.checkBadge}>
            <MaterialIcons name="check" size={16} color={Colors.white} />
          </View>
          <View style={styles.heartBadge}>
            <MaterialIcons name="favorite" size={14} color={Colors.white} />
          </View>
        </View>

        {/* Headlines */}
        <View style={styles.headlineContainer}>
          <Text style={styles.headline}>
            Find your dream job{'\n'}with a <Text style={styles.headlineAccent}>swipe</Text>
          </Text>
          <Text style={styles.subtitle}>
            Select the roles you're interested in to start matching.
          </Text>
        </View>

        {/* Role Selection */}
        <View style={styles.rolesContainer}>
          {ROLES.map((role) => {
            const isSelected = selectedRoles.includes(role.id);
            return (
              <TouchableOpacity
                key={role.id}
                style={[styles.roleButton, isSelected && styles.roleButtonSelected]}
                onPress={() => toggleRole(role.id)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.roleIcon,
                    isSelected ? styles.roleIconSelected : styles.roleIconDefault,
                  ]}
                >
                  <MaterialIcons
                    name={ICON_MAP[role.icon] || 'work'}
                    size={24}
                    color={isSelected ? Colors.white : Colors.slate400}
                  />
                </View>
                <Text
                  style={[styles.roleName, isSelected && styles.roleNameSelected]}
                >
                  {role.name}
                </Text>
                <View
                  style={[
                    styles.roleCheck,
                    isSelected ? styles.roleCheckSelected : styles.roleCheckDefault,
                  ]}
                >
                  {isSelected && (
                    <MaterialIcons name="done" size={16} color={Colors.white} />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Sticky Footer */}
      <LinearGradient
        colors={['transparent', Colors.backgroundDark, Colors.backgroundDark]}
        style={styles.footer}
      >
        <TouchableOpacity
          style={[
            styles.continueButton,
            selectedRoles.length === 0 && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={selectedRoles.length === 0}
          activeOpacity={0.8}
        >
          <Text style={styles.continueText}>Continue</Text>
          <MaterialIcons name="arrow-forward" size={20} color={Colors.white} />
        </TouchableOpacity>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
  },
  progressContainer: {
    paddingHorizontal: 32,
    paddingTop: 16,
  },
  progressTrack: {
    height: 6,
    backgroundColor: 'rgba(43,140,238,0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    width: '66%',
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 32,
    paddingTop: 24,
    paddingBottom: 140,
  },
  illustrationContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 160,
    marginBottom: 32,
  },
  illustrationOuter: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: 'rgba(43,140,238,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  checkBadge: {
    position: 'absolute',
    right: width / 2 - 90,
    top: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.emerald500,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.backgroundDark,
  },
  heartBadge: {
    position: 'absolute',
    left: width / 2 - 95,
    bottom: 20,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.amber500,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.backgroundDark,
  },
  headlineContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  headline: {
    fontSize: 30,
    fontWeight: '700',
    color: Colors.white,
    textAlign: 'center',
    lineHeight: 38,
    letterSpacing: -0.5,
  },
  headlineAccent: {
    color: Colors.primary,
  },
  subtitle: {
    fontSize: 18,
    color: Colors.slate400,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 26,
  },
  rolesContainer: {
    gap: 16,
  },
  roleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderColor: Colors.slate800,
    backgroundColor: 'rgba(15,23,42,0.5)',
  },
  roleButtonSelected: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(43,140,238,0.1)',
  },
  roleIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleIconDefault: {
    backgroundColor: Colors.slate800,
  },
  roleIconSelected: {
    backgroundColor: Colors.primary,
  },
  roleName: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: Colors.slate300,
  },
  roleNameSelected: {
    color: Colors.white,
  },
  roleCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleCheckDefault: {
    borderWidth: 2,
    borderColor: Colors.slate700,
  },
  roleCheckSelected: {
    backgroundColor: Colors.primary,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 32,
    paddingBottom: 40,
    paddingTop: 48,
  },
  continueButton: {
    height: 64,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  continueButtonDisabled: {
    opacity: 0.5,
  },
  continueText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
  },
});
