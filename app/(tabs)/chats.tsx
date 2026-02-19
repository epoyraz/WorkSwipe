import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, BorderRadius } from '../../constants/theme';
import { MATCHES, CHATS, Match, ChatMessage } from '../../data/mockData';

function MatchItem({ match }: { match: Match }) {
  return (
    <TouchableOpacity style={styles.matchItem} activeOpacity={0.7}>
      <View style={styles.matchAvatarBorder}>
        <Image source={{ uri: match.logo }} style={styles.matchAvatar} />
      </View>
      <Text style={styles.matchName} numberOfLines={1}>
        {match.company}
      </Text>
    </TouchableOpacity>
  );
}

function ChatItem({ chat }: { chat: ChatMessage }) {
  return (
    <TouchableOpacity
      style={[styles.chatItem, chat.unread && styles.chatItemUnread]}
      activeOpacity={0.7}
    >
      <View style={styles.chatAvatarContainer}>
        <Image source={{ uri: chat.logo }} style={styles.chatAvatar} />
        {chat.online && <View style={styles.onlineIndicator} />}
      </View>
      <View style={styles.chatContent}>
        <View style={styles.chatHeader}>
          <Text style={styles.chatCompany} numberOfLines={1}>
            {chat.company}
          </Text>
          <Text
            style={[styles.chatTime, chat.unread && styles.chatTimeUnread]}
          >
            {chat.time}
          </Text>
        </View>
        <Text
          style={[styles.chatMessage, chat.unread && styles.chatMessageUnread]}
          numberOfLines={1}
        >
          {chat.lastMessage}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default function ChatsScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Matches</Text>
          <TouchableOpacity style={styles.filterButton}>
            <MaterialIcons name="tune" size={22} color={Colors.primary} />
          </TouchableOpacity>
        </View>
        {/* Search */}
        <View style={styles.searchContainer}>
          <MaterialIcons
            name="search"
            size={22}
            color={Colors.slate400}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search matches or chats"
            placeholderTextColor={Colors.slate400}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* New Matches */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>New Matches</Text>
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>4 NEW</Text>
            </View>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.matchesScroll}
          >
            {MATCHES.map((match) => (
              <MatchItem key={match.id} match={match} />
            ))}
          </ScrollView>
        </View>

        {/* Messages */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitleMuted}>Messages</Text>
          </View>
          <View>
            {CHATS.map((chat) => (
              <ChatItem key={chat.id} chat={chat} />
            ))}
          </View>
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
  header: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: Colors.white,
    letterSpacing: -0.5,
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(43,140,238,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardDark,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 48,
    color: Colors.white,
    fontSize: 14,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  section: {
    marginTop: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: Colors.primary,
  },
  sectionTitleMuted: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: Colors.slate400,
  },
  newBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  newBadgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  matchesScroll: {
    paddingHorizontal: 24,
    gap: 16,
  },
  matchItem: {
    alignItems: 'center',
    gap: 8,
    width: 72,
  },
  matchAvatarBorder: {
    padding: 3,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  matchAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  matchName: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
    textAlign: 'center',
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderLeftWidth: 4,
    borderLeftColor: 'transparent',
  },
  chatItemUnread: {
    borderLeftColor: Colors.primary,
  },
  chatAvatarContainer: {
    position: 'relative',
  },
  chatAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.green500,
    borderWidth: 2,
    borderColor: Colors.backgroundDark,
  },
  chatContent: {
    flex: 1,
    minWidth: 0,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 4,
  },
  chatCompany: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
    flex: 1,
    marginRight: 8,
  },
  chatTime: {
    fontSize: 12,
    color: Colors.slate400,
  },
  chatTimeUnread: {
    color: Colors.primary,
    fontWeight: '600',
  },
  chatMessage: {
    fontSize: 14,
    color: Colors.slate500,
  },
  chatMessageUnread: {
    color: Colors.white,
    fontWeight: '600',
  },
});
