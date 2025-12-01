import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Header, Card } from '../../components';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const AnnouncementDetailsScreen: React.FC<{ navigation: any; route: any }> = ({ navigation, route }) => {
  const { announcementId } = route.params;
  const { announcements } = useAuth();

  const announcement = announcements.find(a => a.id === announcementId);

  if (!announcement) {
    return (
      <View style={styles.container}>
        <Header title="Announcement" showBack onBackPress={() => navigation.goBack()} />
        <View style={styles.notFound}>
          <Text style={styles.notFoundIcon}>📢</Text>
          <Text style={styles.notFoundTitle}>Announcement Not Found</Text>
          <Text style={styles.notFoundText}>This announcement may have been deleted.</Text>
        </View>
      </View>
    );
  }

  const getPriorityColor = () => {
    switch (announcement.priority) {
      case 'high':
        return COLORS.danger;
      case 'medium':
        return COLORS.warning;
      default:
        return COLORS.primary.lightMarine;
    }
  };

  const getPriorityLabel = () => {
    switch (announcement.priority) {
      case 'high':
        return '🔴 High Priority';
      case 'medium':
        return '🟡 Medium Priority';
      default:
        return '🟢 Low Priority';
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Announcement" showBack onBackPress={() => navigation.goBack()} />
      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
        <Card style={styles.card}>
          {/* Priority Badge */}
          <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor() }]}>
            <Text style={styles.priorityText}>{getPriorityLabel()}</Text>
          </View>

          {/* Title */}
          <Text style={styles.title}>{announcement.title}</Text>

          {/* Meta Info */}
          <View style={styles.metaSection}>
            <View style={styles.metaRow}>
              <Text style={styles.metaIcon}>👤</Text>
              <Text style={styles.metaText}>Posted by {announcement.authorName}</Text>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.metaIcon}>📅</Text>
              <Text style={styles.metaText}>{formatDate(announcement.createdAt)}</Text>
            </View>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Content */}
          <Text style={styles.contentText}>{announcement.content}</Text>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.main,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxxl + 100,
  },
  card: {
    padding: SPACING.xl,
  },
  priorityBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.round,
    marginBottom: SPACING.lg,
  },
  priorityText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
    color: COLORS.white,
  },
  title: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '800',
    color: COLORS.text.primary,
    lineHeight: 32,
    marginBottom: SPACING.lg,
  },
  metaSection: {
    gap: SPACING.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaIcon: {
    fontSize: 16,
    marginRight: SPACING.sm,
  },
  metaText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.secondary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: SPACING.xl,
  },
  contentText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.primary,
    lineHeight: 26,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  notFoundIcon: {
    fontSize: 64,
    marginBottom: SPACING.lg,
  },
  notFoundTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  notFoundText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
});

export default AnnouncementDetailsScreen;
