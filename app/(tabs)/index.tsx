import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  Animated,
  PanResponder,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '../../constants/theme';
import { JOBS, Job } from '../../data/mockData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;

function JobCard({
  job,
  isTop,
  onSwipeLeft,
  onSwipeRight,
  onTap,
}: {
  job: Job;
  isTop: boolean;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onTap: () => void;
}) {
  const position = useRef(new Animated.ValueXY()).current;
  const isTopRef = useRef(isTop);
  isTopRef.current = isTop;
  const onSwipeLeftRef = useRef(onSwipeLeft);
  onSwipeLeftRef.current = onSwipeLeft;
  const onSwipeRightRef = useRef(onSwipeRight);
  onSwipeRightRef.current = onSwipeRight;
  const onTapRef = useRef(onTap);
  onTapRef.current = onTap;
  const isDragging = useRef(false);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => isTopRef.current,
      onMoveShouldSetPanResponder: (_, gesture) =>
        isTopRef.current && (Math.abs(gesture.dx) > 5 || Math.abs(gesture.dy) > 5),
      onPanResponderGrant: () => {
        isDragging.current = false;
      },
      onPanResponderMove: (_, gesture) => {
        if (Math.abs(gesture.dx) > 5 || Math.abs(gesture.dy) > 5) {
          isDragging.current = true;
        }
        position.setValue({ x: gesture.dx, y: gesture.dy * 0.5 });
      },
      onPanResponderRelease: (_, gesture) => {
        if (!isDragging.current) {
          onTapRef.current();
          return;
        }
        if (gesture.dx > SWIPE_THRESHOLD) {
          Animated.timing(position, {
            toValue: { x: SCREEN_WIDTH * 1.5, y: gesture.dy },
            duration: 300,
            useNativeDriver: true,
          }).start(() => onSwipeRightRef.current());
        } else if (gesture.dx < -SWIPE_THRESHOLD) {
          Animated.timing(position, {
            toValue: { x: -SCREEN_WIDTH * 1.5, y: gesture.dy },
            duration: 300,
            useNativeDriver: true,
          }).start(() => onSwipeLeftRef.current());
        } else {
          Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            friction: 5,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  const rotation = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
    outputRange: ['-15deg', '0deg', '15deg'],
    extrapolate: 'clamp',
  });

  const applyOpacity = position.x.interpolate({
    inputRange: [0, SWIPE_THRESHOLD],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const nopeOpacity = position.x.interpolate({
    inputRange: [-SWIPE_THRESHOLD, 0],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const cardStyle = {
    transform: [
      { translateX: position.x },
      { translateY: position.y },
      { rotate: rotation },
    ],
  };

  return (
    <Animated.View
      style={[styles.card, isTop ? cardStyle : undefined, !isTop && styles.cardBehind]}
      {...(isTop ? panResponder.panHandlers : {})}
    >
      {/* Cover Image */}
      <View style={styles.cardImageContainer}>
        <Image source={{ uri: job.coverImage }} style={styles.cardImage} />
        <View style={styles.cardImageOverlay} />
        <View style={styles.matchBadge}>
          <Text style={styles.matchText}>{job.matchPercentage}% Match</Text>
        </View>
      </View>

      {/* Job Info */}
      <View style={styles.cardContent}>
        <View style={styles.companyLogoRow}>
          <View style={styles.companyLogoContainer}>
            <Image source={{ uri: job.companyLogo }} style={styles.companyLogo} />
          </View>
        </View>

        <Text style={styles.jobTitle}>{job.title}</Text>
        <View style={styles.companyRow}>
          <Text style={styles.companyName}>{job.company}</Text>
          {job.companyVerified && (
            <MaterialIcons name="verified" size={14} color={Colors.primary} />
          )}
        </View>

        <View style={styles.chipRow}>
          <View style={styles.chip}>
            <MaterialIcons name="payments" size={14} color={Colors.primary} />
            <Text style={styles.chipText}>{job.salaryRange}</Text>
          </View>
          <View style={styles.chip}>
            <MaterialIcons name="location-on" size={14} color={Colors.primary} />
            <Text style={styles.chipText}>{job.location}</Text>
          </View>
        </View>

        <Text style={styles.jobDescription} numberOfLines={3}>
          {job.description}
        </Text>

        <View style={styles.skillsRow}>
          {job.skills.map((skill) => (
            <View key={skill} style={styles.skillBadge}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Swipe Overlays */}
      {isTop && (
        <>
          <Animated.View style={[styles.applyOverlay, { opacity: applyOpacity }]}>
            <Text style={styles.applyText}>APPLY</Text>
          </Animated.View>
          <Animated.View style={[styles.nopeOverlay, { opacity: nopeOpacity }]}>
            <Text style={styles.nopeText}>NOPE</Text>
          </Animated.View>
        </>
      )}
    </Animated.View>
  );
}

export default function DiscoverScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSwipeLeft = useCallback(() => {
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const handleSwipeRight = useCallback(() => {
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const handleInfo = useCallback(() => {
    if (currentIndex < JOBS.length) {
      router.push(`/job/${JOBS[currentIndex].id}`);
    }
  }, [currentIndex]);

  const handlePass = useCallback(() => {
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const handleApply = useCallback(() => {
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const visibleJobs = JOBS.slice(currentIndex, currentIndex + 3);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton}>
          <MaterialIcons name="person" size={22} color={Colors.slate400} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>WORKSWIPE</Text>
          <View style={styles.headerDots}>
            <View style={[styles.headerDot, styles.headerDotActive]} />
            <View style={styles.headerDot} />
            <View style={styles.headerDot} />
          </View>
        </View>
        <TouchableOpacity style={styles.headerButton}>
          <MaterialIcons name="tune" size={22} color={Colors.slate400} />
        </TouchableOpacity>
      </View>

      {/* Card Stack */}
      <View style={styles.cardArea}>
        {currentIndex >= JOBS.length ? (
          <View style={styles.emptyState}>
            <MaterialIcons name="check-circle" size={64} color={Colors.primary} />
            <Text style={styles.emptyTitle}>All caught up!</Text>
            <Text style={styles.emptySubtitle}>
              Check back later for new job matches.
            </Text>
          </View>
        ) : (
          <>
            {visibleJobs.length > 2 && (
              <View style={[styles.stackCard, styles.stackCard3]} />
            )}
            {visibleJobs.length > 1 && (
              <View style={[styles.stackCard, styles.stackCard2]} />
            )}
            {visibleJobs
              .map((job, index) => (
                <JobCard
                  key={job.id}
                  job={job}
                  isTop={index === 0}
                  onSwipeLeft={handleSwipeLeft}
                  onSwipeRight={handleSwipeRight}
                  onTap={() => router.push(`/job/${job.id}`)}
                />
              ))
              .reverse()}
          </>
        )}
      </View>

      {/* Action Buttons */}
      {currentIndex < JOBS.length && (
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton} onPress={handlePass}>
            <View style={[styles.actionInner, styles.actionPass]}>
              <MaterialIcons name="close" size={32} color={Colors.rose500} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButtonSmall} onPress={handleInfo}>
            <View style={[styles.actionInnerSmall, styles.actionInfo]}>
              <MaterialIcons name="info" size={26} color={Colors.primary} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={handleApply}>
            <View style={[styles.actionInner, styles.actionApply]}>
              <MaterialIcons name="check" size={32} color={Colors.emerald500} />
            </View>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 3,
    color: Colors.primary,
  },
  headerDots: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 4,
  },
  headerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.slate700,
  },
  headerDotActive: {
    backgroundColor: Colors.primary,
  },
  cardArea: {
    flex: 1,
    paddingHorizontal: 24,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stackCard: {
    position: 'absolute',
    width: '85%',
    height: '90%',
    borderRadius: BorderRadius.lg,
  },
  stackCard2: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    transform: [{ translateY: 12 }, { scale: 0.95 }],
  },
  stackCard3: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    transform: [{ translateY: 24 }, { scale: 0.9 }],
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: Colors.surfaceDark,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 25,
    elevation: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  cardBehind: {},
  cardImageContainer: {
    height: '40%',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardImageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  matchBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(43,140,238,0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
  },
  matchText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  cardContent: {
    flex: 1,
    paddingHorizontal: 24,
  },
  companyLogoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: -32,
  },
  companyLogoContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: Colors.white,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
  },
  companyLogo: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    resizeMode: 'cover',
  },
  jobTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
    marginTop: 16,
    lineHeight: 30,
  },
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  companyName: {
    fontSize: 18,
    fontWeight: '500',
    color: Colors.slate400,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 20,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },
  jobDescription: {
    fontSize: 14,
    color: Colors.slate400,
    lineHeight: 22,
    marginTop: 20,
  },
  skillsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 'auto',
    marginBottom: 24,
    flexWrap: 'wrap',
  },
  skillBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: 'rgba(43,140,238,0.1)',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(43,140,238,0.2)',
  },
  skillText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.primary,
    textTransform: 'uppercase',
  },
  applyOverlay: {
    position: 'absolute',
    top: 60,
    right: 32,
    borderWidth: 4,
    borderColor: Colors.emerald500,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 4,
    transform: [{ rotate: '15deg' }],
  },
  applyText: {
    fontSize: 30,
    fontWeight: '900',
    color: Colors.emerald500,
    letterSpacing: -1,
  },
  nopeOverlay: {
    position: 'absolute',
    top: 60,
    left: 32,
    borderWidth: 4,
    borderColor: Colors.rose500,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 4,
    transform: [{ rotate: '-15deg' }],
  },
  nopeText: {
    fontSize: 30,
    fontWeight: '900',
    color: Colors.rose500,
    letterSpacing: -1,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    paddingVertical: 20,
    paddingBottom: 8,
  },
  actionButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  actionButtonSmall: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  actionInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  actionInnerSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  actionPass: {
    borderColor: 'rgba(244,63,94,0.2)',
  },
  actionInfo: {
    borderColor: 'rgba(43,140,238,0.2)',
  },
  actionApply: {
    borderColor: 'rgba(16,185,129,0.2)',
  },
  emptyState: {
    alignItems: 'center',
    gap: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
  },
  emptySubtitle: {
    fontSize: 16,
    color: Colors.slate400,
    textAlign: 'center',
  },
});
