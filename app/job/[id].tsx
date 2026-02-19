import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, router } from 'expo-router';
import { Colors, BorderRadius } from '../../constants/theme';
import { JOBS } from '../../data/mockData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function JobDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const job = JOBS.find((j) => j.id === id);

  if (!job) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Job not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <View style={styles.hero}>
          <Image source={{ uri: job.coverImage }} style={styles.heroImage} />
          <LinearGradient
            colors={['transparent', 'rgba(16,25,34,0.4)', Colors.backgroundDark]}
            style={styles.heroOverlay}
          />
          {/* Company Info */}
          <View style={styles.heroContent}>
            <View style={styles.heroLogoRow}>
              <View style={styles.heroLogoContainer}>
                <Image source={{ uri: job.companyLogo }} style={styles.heroLogo} />
              </View>
              <View style={styles.heroInfo}>
                <View style={styles.hiringBadge}>
                  <Text style={styles.hiringBadgeText}>Hiring Now</Text>
                </View>
                <Text style={styles.heroTitle}>{job.title}</Text>
                <Text style={styles.heroCompany}>
                  {job.company} · {job.location}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Info Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsScroll}
        >
          <View style={styles.chipPrimary}>
            <MaterialIcons name="payments" size={18} color={Colors.primary} />
            <Text style={styles.chipPrimaryText}>{job.salaryRange}</Text>
          </View>
          <View style={styles.chipDefault}>
            <MaterialIcons name="schedule" size={18} color={Colors.slate400} />
            <Text style={styles.chipDefaultText}>{job.schedule}</Text>
          </View>
          <View style={styles.chipDefault}>
            <MaterialIcons name="public" size={18} color={Colors.slate400} />
            <Text style={styles.chipDefaultText}>{job.type}</Text>
          </View>
        </ScrollView>

        {/* Job Description */}
        <View style={styles.bodyContent}>
          <View style={styles.sectionBlock}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionAccent} />
              <Text style={styles.sectionTitle}>Job Description</Text>
            </View>
            <Text style={styles.bodyText}>{job.description}</Text>
            <View style={styles.responsibilitiesList}>
              {job.responsibilities.map((item, index) => (
                <View key={index} style={styles.responsibilityItem}>
                  <MaterialIcons
                    name="check-circle"
                    size={18}
                    color={Colors.primary}
                  />
                  <Text style={styles.responsibilityText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Requirements */}
          <View style={styles.sectionBlock}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionAccent} />
              <Text style={styles.sectionTitle}>Requirements</Text>
            </View>
            <View style={styles.requirementsList}>
              {job.requirements.map((req, index) => (
                <View key={index} style={styles.requirementCard}>
                  <View style={styles.requirementContent}>
                    <Text style={styles.requirementLabel}>{req.label}</Text>
                    <Text style={styles.requirementValue}>{req.value}</Text>
                  </View>
                  <MaterialIcons
                    name={index === 0 ? 'verified' : 'auto-awesome'}
                    size={22}
                    color={Colors.primary}
                  />
                </View>
              ))}
            </View>
          </View>

          {/* Company Culture */}
          <View style={styles.sectionBlock}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionAccent} />
              <Text style={styles.sectionTitle}>Company Culture</Text>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cultureScroll}
            >
              {job.cultureImages.map((img, index) => (
                <View key={index} style={styles.cultureImageContainer}>
                  <Image source={{ uri: img }} style={styles.cultureImage} />
                </View>
              ))}
            </ScrollView>
            <Text style={styles.cultureQuote}>"{job.cultureQuote}"</Text>
          </View>
        </View>
      </ScrollView>

      {/* Floating Dismiss Button */}
      <View style={styles.dismissContainer}>
        <TouchableOpacity
          style={styles.dismissButton}
          onPress={() => router.back()}
        >
          <MaterialIcons name="close" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>

      {/* Floating Apply Button */}
      <View style={styles.applyContainer}>
        <View style={styles.applyGlass}>
          <TouchableOpacity
            style={styles.applyButton}
            activeOpacity={0.8}
            onPress={() => router.back()}
          >
            <MaterialIcons name="check-circle" size={22} color={Colors.white} />
            <Text style={styles.applyButtonText}>APPLY NOW</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  errorText: {
    color: Colors.white,
    fontSize: 18,
    textAlign: 'center',
    marginTop: 100,
  },
  hero: {
    height: 340,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  heroContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  heroLogoRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 16,
  },
  heroLogoContainer: {
    width: 72,
    height: 72,
    borderRadius: 18,
    backgroundColor: Colors.white,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(43,140,238,0.2)',
  },
  heroLogo: {
    width: '100%',
    height: '100%',
    borderRadius: 14,
    resizeMode: 'cover',
  },
  heroInfo: {
    flex: 1,
    paddingBottom: 4,
  },
  hiringBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(43,140,238,0.2)',
    marginBottom: 8,
  },
  hiringBadgeText: {
    color: Colors.primary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.white,
    lineHeight: 34,
  },
  heroCompany: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.slate300,
    marginTop: 4,
  },
  dismissContainer: {
    position: 'absolute',
    top: 56,
    right: 24,
    zIndex: 10,
  },
  dismissButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(16,25,34,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  chipsScroll: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 12,
  },
  chipPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: 'rgba(43,140,238,0.1)',
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(43,140,238,0.2)',
    marginRight: 12,
  },
  chipPrimaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  chipDefault: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    marginRight: 12,
  },
  chipDefaultText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.slate300,
  },
  bodyContent: {
    paddingHorizontal: 24,
    gap: 32,
  },
  sectionBlock: {},
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  sectionAccent: {
    width: 6,
    height: 24,
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
  },
  bodyText: {
    fontSize: 15,
    color: Colors.slate400,
    lineHeight: 24,
    marginBottom: 16,
  },
  responsibilitiesList: {
    gap: 12,
  },
  responsibilityItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  responsibilityText: {
    flex: 1,
    fontSize: 15,
    color: Colors.slate300,
    lineHeight: 22,
  },
  requirementsList: {
    gap: 12,
  },
  requirementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  requirementContent: {},
  requirementLabel: {
    fontSize: 12,
    color: Colors.slate500,
    fontWeight: '500',
  },
  requirementValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.slate200,
    marginTop: 2,
  },
  cultureScroll: {
    gap: 16,
    marginBottom: 16,
  },
  cultureImageContainer: {
    width: 240,
    height: 160,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  cultureImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cultureQuote: {
    fontSize: 14,
    color: Colors.slate400,
    fontStyle: 'italic',
    lineHeight: 22,
  },
  applyContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingBottom: 40,
    paddingTop: 24,
  },
  applyGlass: {
    backgroundColor: 'rgba(16,25,34,0.85)',
    borderRadius: BorderRadius.full,
    padding: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 20,
  },
  applyButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  applyButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
  },
});
