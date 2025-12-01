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
  });
};

const formatTime = (date: Date) => {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

interface TrainingDetailsScreenProps {
  navigation: any;
  route: { params: { trainingId: string } };
}

const TrainingDetailsScreen: React.FC<TrainingDetailsScreenProps> = ({ navigation, route }) => {
  const { trainingId } = route.params;
  const { trainings, groups } = useAuth();

  const training = trainings.find(t => t.id === trainingId);
  const group = training ? groups.find(g => g.id === training.groupId) : null;

  if (!training) {
    return (
      <View style={styles.container}>
        <Header title="Training Details" showBack onBackPress={() => navigation.goBack()} />
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundIcon}>🏊</Text>
          <Text style={styles.notFoundText}>Training not found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Training Details" showBack onBackPress={() => navigation.goBack()} />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>{training.title}</Text>
          <View style={styles.groupBadge}>
            <Text style={styles.groupBadgeText}>{training.groupName}</Text>
          </View>
        </View>

        {/* Info Cards */}
        <View style={styles.infoSection}>
          {/* Location Card */}
          <Card style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>📍</Text>
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Location</Text>
                <Text style={styles.infoValue}>{training.location}</Text>
              </View>
            </View>
          </Card>

          {/* Start Date Card */}
          <Card style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>🗓️</Text>
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Start Date & Time</Text>
                <Text style={styles.infoValue}>{formatDate(training.startDate)}</Text>
                <Text style={styles.infoTime}>{formatTime(training.startDate)}</Text>
              </View>
            </View>
          </Card>

          {/* End Date Card */}
          <Card style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>🏁</Text>
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>End Date & Time</Text>
                <Text style={styles.infoValue}>{formatDate(training.endDate)}</Text>
                <Text style={styles.infoTime}>{formatTime(training.endDate)}</Text>
              </View>
            </View>
          </Card>

          {/* Coach Card */}
          <Card style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>👨‍🏫</Text>
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Coach</Text>
                <Text style={styles.infoValue}>{training.coachName}</Text>
              </View>
            </View>
          </Card>

          {/* Group Info Card */}
          {group && (
            <Card style={styles.infoCard}>
              <View style={styles.infoRow}>
                <View style={styles.iconContainer}>
                  <Text style={styles.icon}>👥</Text>
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>Group Details</Text>
                  <Text style={styles.infoValue}>{group.name}</Text>
                  <Text style={styles.infoSubtext}>
                    {group.memberIds.length} members
                  </Text>
                  {group.description && (
                    <Text style={styles.groupDescription}>{group.description}</Text>
                  )}
                </View>
              </View>
            </Card>
          )}
        </View>

        {/* Description Section */}
        {training.description && (
          <View style={styles.descriptionSection}>
            <Text style={styles.descriptionTitle}>Description</Text>
            <Text style={styles.descriptionText}>{training.description}</Text>
          </View>
        )}

        {/* Duration Info */}
        <View style={styles.durationSection}>
          <View style={styles.durationCard}>
            <Text style={styles.durationIcon}>⏱️</Text>
            <Text style={styles.durationLabel}>Duration</Text>
            <Text style={styles.durationValue}>
              {Math.round((new Date(training.endDate).getTime() - new Date(training.startDate).getTime()) / (1000 * 60))} minutes
            </Text>
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondary.lightGray,
  },
  content: {
    flex: 1,
  },
  notFoundContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundIcon: {
    fontSize: 64,
    marginBottom: SPACING.lg,
  },
  notFoundText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.gray,
  },
  titleSection: {
    backgroundColor: COLORS.white,
    padding: SPACING.xl,
    borderBottomLeftRadius: BORDER_RADIUS.xl,
    borderBottomRightRadius: BORDER_RADIUS.xl,
    ...SHADOWS.medium,
  },
  title: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '700',
    color: COLORS.secondary.deepNavy,
    marginBottom: SPACING.md,
  },
  groupBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accent.electricAqua,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.round,
  },
  groupBadgeText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.secondary.deepNavy,
  },
  infoSection: {
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  infoCard: {
    marginVertical: 0,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.accent.electricAqua,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  icon: {
    fontSize: 24,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.gray,
    marginBottom: SPACING.xs,
  },
  infoValue: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '600',
    color: COLORS.secondary.deepNavy,
  },
  infoTime: {
    fontSize: FONTS.sizes.md,
    color: COLORS.primary.aquaBlue,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
  infoSubtext: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.gray,
    marginTop: SPACING.xs,
  },
  groupDescription: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.gray,
    marginTop: SPACING.sm,
    fontStyle: 'italic',
  },
  descriptionSection: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.md,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    marginTop: SPACING.sm,
  },
  descriptionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.secondary.deepNavy,
    marginBottom: SPACING.sm,
  },
  descriptionText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.gray,
    lineHeight: 24,
  },
  durationSection: {
    padding: SPACING.md,
    alignItems: 'center',
  },
  durationCard: {
    backgroundColor: COLORS.primary.aquaBlue,
    padding: SPACING.xl,
    borderRadius: BORDER_RADIUS.xl,
    alignItems: 'center',
    width: '100%',
  },
  durationIcon: {
    fontSize: 32,
    marginBottom: SPACING.sm,
  },
  durationLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.accent.electricAqua,
    marginBottom: SPACING.xs,
  },
  durationValue: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '700',
    color: COLORS.white,
  },
  bottomSpacer: {
    height: SPACING.xxxl,
  },
});

export default TrainingDetailsScreen;
