import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Header, Card, Button } from '../../components';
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

interface CompetitionDetailsScreenProps {
  navigation: any;
  route: { params: { competitionId: string } };
}

const CompetitionDetailsScreen: React.FC<CompetitionDetailsScreenProps> = ({ navigation, route }) => {
  const { competitionId } = route.params;
  const { user, competitions, joinCompetition, leaveCompetition, isJoinedCompetition } = useAuth();
  const [loading, setLoading] = useState(false);

  const competition = competitions.find(c => c.id === competitionId);
  const isJoined = isJoinedCompetition(competitionId);
  const now = new Date();
  const deadlinePassed = competition ? new Date(competition.registrationDeadline) < now : true;
  const isFull = competition?.maxParticipants
    ? competition.participantIds.length >= competition.maxParticipants
    : false;

  if (!competition) {
    return (
      <View style={styles.container}>
        <Header title="Competition Details" showBack onBackPress={() => navigation.goBack()} />
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundIcon}>🏆</Text>
          <Text style={styles.notFoundText}>Competition not found</Text>
        </View>
      </View>
    );
  }

  const handleJoinLeave = async () => {
    if (!user) {
      Alert.alert('Error', 'You must be logged in to join competitions.');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    if (isJoined) {
      leaveCompetition(competitionId);
      Alert.alert('Success', 'You have left the competition.');
    } else {
      if (deadlinePassed) {
        Alert.alert('Registration Closed', 'The registration deadline has passed.');
        setLoading(false);
        return;
      }
      if (isFull) {
        Alert.alert('Competition Full', 'This competition has reached its maximum capacity.');
        setLoading(false);
        return;
      }
      joinCompetition(competitionId);
      Alert.alert('Success', 'You have joined the competition!');
    }

    setLoading(false);
  };

  const getStatusInfo = () => {
    if (deadlinePassed) {
      return { text: 'Registration Closed', color: COLORS.danger };
    }
    if (isFull) {
      return { text: 'Competition Full', color: COLORS.warning };
    }
    return { text: 'Registration Open', color: COLORS.success };
  };

  const status = getStatusInfo();

  return (
    <View style={styles.container}>
      <Header title="Competition Details" showBack onBackPress={() => navigation.goBack()} />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>{competition.title}</Text>
          <View style={[styles.statusBadge, { backgroundColor: status.color }]}>
            <Text style={styles.statusText}>{status.text}</Text>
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
                <Text style={styles.infoValue}>{competition.location}</Text>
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
                <Text style={styles.infoValue}>{formatDate(competition.startDate)}</Text>
                <Text style={styles.infoTime}>{formatTime(competition.startDate)}</Text>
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
                <Text style={styles.infoValue}>{formatDate(competition.endDate)}</Text>
                <Text style={styles.infoTime}>{formatTime(competition.endDate)}</Text>
              </View>
            </View>
          </Card>

          {/* Registration Deadline Card */}
          <Card style={deadlinePassed ? [styles.infoCard, styles.deadlineCardPassed] : styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={[styles.iconContainer, deadlinePassed && styles.iconContainerPassed]}>
                <Text style={styles.icon}>⏰</Text>
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Registration Deadline</Text>
                <Text style={[styles.infoValue, deadlinePassed && styles.deadlineTextPassed]}>
                  {formatDate(competition.registrationDeadline)}
                </Text>
                {deadlinePassed && (
                  <Text style={styles.deadlineWarning}>Deadline has passed</Text>
                )}
              </View>
            </View>
          </Card>

          {/* Participants Card */}
          <Card style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>👥</Text>
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Participants</Text>
                <Text style={styles.infoValue}>
                  {competition.participantIds.length}
                  {competition.maxParticipants && ` / ${competition.maxParticipants}`}
                </Text>
                {competition.maxParticipants && (
                  <View style={styles.progressBarContainer}>
                    <View
                      style={[
                        styles.progressBar,
                        {
                          width: `${(competition.participantIds.length / competition.maxParticipants) * 100}%`,
                          backgroundColor: isFull ? COLORS.danger : COLORS.primary.aquaBlue,
                        },
                      ]}
                    />
                  </View>
                )}
              </View>
            </View>
          </Card>
        </View>

        {/* Description Section */}
        {competition.description && (
          <View style={styles.descriptionSection}>
            <Text style={styles.descriptionTitle}>Description</Text>
            <Text style={styles.descriptionText}>{competition.description}</Text>
          </View>
        )}

        {/* Join/Leave Button */}
        <View style={styles.actionSection}>
          {isJoined ? (
            <View style={styles.joinedContainer}>
              <View style={styles.joinedBadge}>
                <Text style={styles.joinedIcon}>✓</Text>
                <Text style={styles.joinedText}>You are registered!</Text>
              </View>
              <Button
                title="Leave Competition"
                variant="danger"
                onPress={handleJoinLeave}
                loading={loading}
                fullWidth
                size="large"
              />
            </View>
          ) : (
            <Button
              title={deadlinePassed ? 'Registration Closed' : isFull ? 'Competition Full' : 'Join Competition'}
              variant="primary"
              onPress={handleJoinLeave}
              loading={loading}
              disabled={deadlinePassed || isFull}
              fullWidth
              size="large"
            />
          )}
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
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.round,
  },
  statusText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.white,
  },
  infoSection: {
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  infoCard: {
    marginVertical: 0,
  },
  deadlineCardPassed: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.danger,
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
  iconContainerPassed: {
    backgroundColor: COLORS.danger + '20',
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
  deadlineTextPassed: {
    color: COLORS.danger,
  },
  deadlineWarning: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.danger,
    fontWeight: '600',
    marginTop: SPACING.xs,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: COLORS.lightGray,
    borderRadius: BORDER_RADIUS.sm,
    marginTop: SPACING.sm,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: BORDER_RADIUS.sm,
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
  actionSection: {
    padding: SPACING.xl,
  },
  joinedContainer: {
    gap: SPACING.md,
  },
  joinedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.success + '20',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
  },
  joinedIcon: {
    fontSize: 20,
    color: COLORS.success,
    marginRight: SPACING.sm,
    fontWeight: '700',
  },
  joinedText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.success,
    fontWeight: '600',
  },
  bottomSpacer: {
    height: SPACING.xxxl,
  },
});

export default CompetitionDetailsScreen;
