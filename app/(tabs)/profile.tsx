import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, BorderRadius } from '../../constants/theme';
import { USER_PROFILE } from '../../data/mockData';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Top Nav */}
      <View style={styles.topNav}>
        <TouchableOpacity style={styles.backButton}>
          <MaterialIcons name="chevron-left" size={28} color={Colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.editButton}>
          <MaterialIcons name="edit" size={16} color={Colors.primary} />
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Avatar & Info */}
        <View style={styles.headerSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarBorder}>
              <Image
                source={{ uri: USER_PROFILE.avatar }}
                style={styles.avatar}
              />
            </View>
            <View style={styles.onlineDot} />
          </View>
          <Text style={styles.name}>{USER_PROFILE.name}</Text>
          <Text style={styles.titleText}>{USER_PROFILE.title}</Text>
          <View style={styles.badgeRow}>
            <View style={styles.badgePrimary}>
              <Text style={styles.badgePrimaryText}>OPEN TO WORK</Text>
            </View>
            <View style={styles.badgeDefault}>
              <Text style={styles.badgeDefaultText}>
                {USER_PROFILE.location.toUpperCase()}
              </Text>
            </View>
          </View>
        </View>

        {/* Resume Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Resume</Text>
            <TouchableOpacity>
              <Text style={styles.updateLink}>Update</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.resumeCard}>
            <View style={styles.resumeIcon}>
              <MaterialIcons name="description" size={24} color={Colors.red500} />
            </View>
            <View style={styles.resumeInfo}>
              <Text style={styles.resumeName} numberOfLines={1}>
                {USER_PROFILE.resume.name}
              </Text>
              <Text style={styles.resumeMeta}>
                Uploaded {USER_PROFILE.resume.uploadedDate} ·{' '}
                {USER_PROFILE.resume.size}
              </Text>
            </View>
            <TouchableOpacity style={styles.resumeViewButton}>
              <MaterialIcons name="visibility" size={20} color={Colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Skills Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Core Skills</Text>
          <View style={styles.skillsGrid}>
            {USER_PROFILE.skills.map((skill, index) => (
              <View
                key={skill}
                style={[
                  styles.skillChip,
                  index === 0 && styles.skillChipPrimary,
                ]}
              >
                <Text
                  style={[
                    styles.skillChipText,
                    index === 0 && styles.skillChipTextPrimary,
                  ]}
                >
                  {skill}
                </Text>
              </View>
            ))}
            <View style={styles.skillChipMore}>
              <Text style={styles.skillChipMoreText}>
                +{USER_PROFILE.moreSkillsCount} more
              </Text>
            </View>
          </View>
        </View>

        {/* Work Experience */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Work Experience</Text>
          <View style={styles.experienceList}>
            {USER_PROFILE.experience.map((exp) => (
              <View key={exp.id} style={styles.experienceCard}>
                <View style={styles.experienceRow}>
                  <View style={styles.experienceLogo}>
                    <Image
                      source={{ uri: exp.logo }}
                      style={styles.experienceLogoImage}
                    />
                  </View>
                  <View style={styles.experienceContent}>
                    <View style={styles.experienceHeader}>
                      <Text style={styles.experienceTitle}>{exp.title}</Text>
                      {exp.isCurrent && (
                        <Text style={styles.currentBadge}>CURRENT</Text>
                      )}
                    </View>
                    <Text style={styles.experienceCompany}>
                      {exp.company} · {exp.period}
                    </Text>
                    <Text style={styles.experienceDescription}>
                      {exp.description}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.addButton}>
            <MaterialIcons
              name="add-circle-outline"
              size={22}
              color={Colors.slate400}
            />
            <Text style={styles.addButtonText}>Add Experience</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
  },
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(43,140,238,0.3)',
  },
  editButtonText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 120,
  },
  headerSection: {
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 40,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarBorder: {
    width: 128,
    height: 128,
    borderRadius: 64,
    padding: 3,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 64,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.green500,
    borderWidth: 4,
    borderColor: Colors.backgroundDark,
  },
  name: {
    fontSize: 30,
    fontWeight: '800',
    color: Colors.white,
    marginTop: 20,
    letterSpacing: -0.5,
  },
  titleText: {
    fontSize: 18,
    fontWeight: '500',
    color: Colors.slate400,
    marginTop: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
  },
  badgePrimary: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(43,140,238,0.15)',
    borderRadius: BorderRadius.full,
  },
  badgePrimaryText: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  badgeDefault: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: BorderRadius.full,
  },
  badgeDefaultText: {
    color: Colors.slate300,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  section: {
    marginBottom: 36,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: -0.3,
    marginBottom: 16,
  },
  updateLink: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 16,
  },
  resumeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  resumeIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(239,68,68,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resumeInfo: {
    flex: 1,
    overflow: 'hidden',
  },
  resumeName: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: 0.3,
  },
  resumeMeta: {
    fontSize: 12,
    color: Colors.slate400,
    marginTop: 2,
  },
  resumeViewButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(43,140,238,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.full,
  },
  skillChipPrimary: {
    backgroundColor: 'rgba(43,140,238,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(43,140,238,0.2)',
  },
  skillChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.slate200,
  },
  skillChipTextPrimary: {
    color: Colors.primary,
  },
  skillChipMore: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: 'rgba(43,140,238,0.1)',
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(43,140,238,0.1)',
  },
  skillChipMoreText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  experienceList: {
    gap: 16,
  },
  experienceCard: {
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  experienceRow: {
    flexDirection: 'row',
    gap: 16,
  },
  experienceLogo: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.white,
    overflow: 'hidden',
    padding: 6,
  },
  experienceLogoImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    resizeMode: 'cover',
  },
  experienceContent: {
    flex: 1,
  },
  experienceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  experienceTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
  },
  currentBadge: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: Colors.primary,
  },
  experienceCompany: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.slate400,
    marginTop: 2,
  },
  experienceDescription: {
    fontSize: 14,
    color: Colors.slate300,
    lineHeight: 22,
    marginTop: 12,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 18,
    marginTop: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: BorderRadius.lg,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.slate400,
  },
});
