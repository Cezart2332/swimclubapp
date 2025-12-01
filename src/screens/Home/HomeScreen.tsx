import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Header, TabSwitcher, Card, Button } from '../../components';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS, GRADIENTS } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { HomeTab, Training, Competition, Announcement } from '../../types';

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

const formatTime = (date: Date) => {
  return new Date(date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<HomeTab>('competitions');
  const [refreshing, setRefreshing] = useState(false);
  const { user, trainings, competitions, announcements } = useAuth();

  const tabs = [
    { key: 'competitions', label: 'Competitions', icon: '🏆' },
    { key: 'announcements', label: 'News', icon: '📢' },
    { key: 'trainings', label: 'Trainings', icon: '🏊' },
  ];

  const canManage = user?.role === 'coach' || user?.role === 'admin';
  const isAdmin = user?.role === 'admin';

  const now = new Date();

  const futureTrainings = useMemo(() => {
    return trainings.filter(t => new Date(t.startDate) > now)
      .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  }, [trainings]);

  const futureCompetitions = useMemo(() => {
    return competitions.filter(c => new Date(c.startDate) > now)
      .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  }, [competitions]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const renderTrainingCard = ({ item }: { item: Training }) => (
    <Card
      onPress={() => navigation.navigate('TrainingDetails', { trainingId: item.id })}
      style={styles.card}
    >
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleRow}>
          <Text style={styles.cardEmoji}>🏊</Text>
          <Text style={styles.cardTitle}>{item.title}</Text>
        </View>
        <View style={styles.groupBadge}>
          <Text style={styles.groupBadgeText}>{item.groupName}</Text>
        </View>
      </View>
      <View style={styles.cardInfo}>
        <View style={styles.infoRow}>
          <View style={styles.infoIconContainer}>
            <Text style={styles.infoIcon}>📍</Text>
          </View>
          <Text style={styles.infoText}>{item.location}</Text>
        </View>
        <View style={styles.infoRow}>
          <View style={styles.infoIconContainer}>
            <Text style={styles.infoIcon}>📅</Text>
          </View>
          <Text style={styles.infoText}>{formatDate(item.startDate)}</Text>
        </View>
        <View style={styles.infoRow}>
          <View style={styles.infoIconContainer}>
            <Text style={styles.infoIcon}>🕐</Text>
          </View>
          <Text style={styles.infoText}>
            {formatTime(item.startDate)} - {formatTime(item.endDate)}
          </Text>
        </View>
      </View>
    </Card>
  );

  const renderCompetitionCard = ({ item }: { item: Competition }) => {
    const deadlinePassed = new Date(item.registrationDeadline) < now;
    
    return (
      <Card
        onPress={() => navigation.navigate('CompetitionDetails', { competitionId: item.id })}
        style={styles.card}
        variant="gradient"
      >
        <View style={styles.cardHeader}>
          <View style={styles.cardTitleRow}>
            <Text style={styles.cardEmoji}>🏆</Text>
            <Text style={styles.cardTitle}>{item.title}</Text>
          </View>
        </View>
        <View style={styles.cardInfo}>
          <View style={styles.infoRow}>
            <View style={styles.infoIconContainer}>
              <Text style={styles.infoIcon}>📍</Text>
            </View>
            <Text style={styles.infoText}>{item.location}</Text>
          </View>
          <View style={styles.infoRow}>
            <View style={styles.infoIconContainer}>
              <Text style={styles.infoIcon}>📅</Text>
            </View>
            <Text style={styles.infoText}>{formatDate(item.startDate)}</Text>
          </View>
          <View style={styles.infoRow}>
            <View style={styles.infoIconContainer}>
              <Text style={styles.infoIcon}>🕐</Text>
            </View>
            <Text style={styles.infoText}>
              {formatTime(item.startDate)} - {formatTime(item.endDate)}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <View style={styles.infoIconContainer}>
              <Text style={styles.infoIcon}>⏰</Text>
            </View>
            <Text style={[styles.infoText, deadlinePassed && styles.deadlinePassed]}>
              Registration: {formatDate(item.registrationDeadline)}
              {deadlinePassed && ' (Closed)'}
            </Text>
          </View>
          <View style={styles.participantsBadge}>
            <Text style={styles.participantsText}>
              👥 {item.participantIds.length}
              {item.maxParticipants ? ` / ${item.maxParticipants}` : ''} swimmers
            </Text>
          </View>
        </View>
      </Card>
    );
  };

  const renderAnnouncementCard = ({ item }: { item: Announcement }) => {
    const getPriorityColor = () => {
      switch (item.priority) {
        case 'high':
          return COLORS.danger;
        case 'medium':
          return COLORS.warning;
        default:
          return COLORS.primary.lightMarine;
      }
    };

    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('AnnouncementDetails', { announcementId: item.id })}
        activeOpacity={0.7}
      >
        <Card style={styles.card} variant="highlighted">
          <View style={styles.cardHeader}>
            <View style={styles.cardTitleRow}>
              <Text style={styles.cardEmoji}>📢</Text>
              <Text style={styles.cardTitle}>{item.title}</Text>
            </View>
            <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor() }]}>
              <Text style={styles.priorityText}>{item.priority.toUpperCase()}</Text>
            </View>
          </View>
          <Text style={styles.announcementContent} numberOfLines={3}>
            {item.content}
          </Text>
          <View style={styles.announcementFooter}>
            <Text style={styles.authorText}>By {item.authorName}</Text>
            <Text style={styles.dateText}>{formatDate(item.createdAt)}</Text>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'trainings':
        return (
          <FlatList
            data={futureTrainings}
            renderItem={renderTrainingCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyIcon}>🏊</Text>
                <Text style={styles.emptyText}>No upcoming trainings</Text>
              </View>
            }
          />
        );
      case 'competitions':
        return (
          <FlatList
            data={futureCompetitions}
            renderItem={renderCompetitionCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyIcon}>🏆</Text>
                <Text style={styles.emptyText}>No upcoming competitions</Text>
              </View>
            }
          />
        );
      case 'announcements':
        return (
          <FlatList
            data={announcements}
            renderItem={renderAnnouncementCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyIcon}>📢</Text>
                <Text style={styles.emptyText}>No announcements</Text>
              </View>
            }
          />
        );
    }
  };

  return (
    <View style={styles.container}>
      <Header
        title="SwimClub"
        subtitle={`Welcome, ${user?.name?.split(' ')[0] || 'Swimmer'}!`}
      />
      
      {/* Management Actions for Coach/Admin */}
      {canManage && (
        <View style={styles.managementSection}>
          <Text style={styles.managementTitle}>Quick Actions</Text>
          <View style={styles.managementButtons}>
            <TouchableOpacity 
              style={styles.managementButton}
              onPress={() => navigation.navigate('GroupManagement')}
            >
              <Text style={styles.managementButtonIcon}>👥</Text>
              <Text style={styles.managementButtonText} numberOfLines={1}>Groups</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.managementButton}
              onPress={() => navigation.navigate('CompetitionManagement')}
            >
              <Text style={styles.managementButtonIcon}>🏆</Text>
              <Text style={styles.managementButtonText} numberOfLines={1}>Compete</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.managementButton}
              onPress={() => navigation.navigate('AnnouncementManagement')}
            >
              <Text style={styles.managementButtonIcon}>📢</Text>
              <Text style={styles.managementButtonText} numberOfLines={1}>News</Text>
            </TouchableOpacity>
            {isAdmin && (
              <TouchableOpacity 
                style={[styles.managementButton, styles.adminButton]}
                onPress={() => navigation.navigate('CoachManagement')}
              >
                <Text style={styles.managementButtonIcon}>👨‍🏫</Text>
                <Text style={styles.managementButtonText} numberOfLines={1}>Coaches</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}
      
      <TabSwitcher
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={(key) => setActiveTab(key as HomeTab)}
      />
      {renderContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.main,
  },
  listContent: {
    padding: SPACING.lg,
    paddingBottom: 120,
  },
  card: {
    marginBottom: SPACING.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cardEmoji: {
    fontSize: FONTS.sizes.xxl,
    marginRight: SPACING.sm,
  },
  cardTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.text.primary,
    flex: 1,
    letterSpacing: -0.3,
  },
  groupBadge: {
    backgroundColor: COLORS.accent.electricAqua,
    paddingHorizontal: SPACING.md + 2,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.round,
    marginLeft: SPACING.sm,
  },
  groupBadgeText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
    color: COLORS.secondary.deepNavy,
    letterSpacing: 0.3,
  },
  priorityBadge: {
    paddingHorizontal: SPACING.md + 2,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.round,
    marginLeft: SPACING.sm,
  },
  priorityText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  cardInfo: {
    gap: SPACING.md,
    marginTop: SPACING.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIconContainer: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.accent.lightAqua,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  infoIcon: {
    fontSize: FONTS.sizes.md,
  },
  infoText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.secondary,
    flex: 1,
  },
  deadlinePassed: {
    color: COLORS.danger,
    fontWeight: '600',
  },
  participantsBadge: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.accent.lightAqua,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 2,
    borderRadius: BORDER_RADIUS.lg,
    alignSelf: 'flex-start',
  },
  participantsText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.primary.aquaBlue,
    fontWeight: '700',
  },
  announcementContent: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.secondary,
    lineHeight: 24,
    marginBottom: SPACING.lg,
    marginTop: SPACING.sm,
  },
  announcementFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  authorText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.primary.lightMarine,
    fontWeight: '700',
  },
  dateText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.muted,
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.massive,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: SPACING.xl,
  },
  emptyText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.text.secondary,
    fontWeight: '600',
  },
  managementSection: {
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  managementTitle: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
    color: COLORS.text.muted,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  managementButtons: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  managementButton: {
    flex: 1,
    backgroundColor: COLORS.accent.lightAqua,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.xs,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    minWidth: 60,
  },
  adminButton: {
    backgroundColor: COLORS.accent.electricAqua,
  },
  managementButtonIcon: {
    fontSize: 18,
    marginBottom: 2,
  },
  managementButtonText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.text.primary,
    textAlign: 'center',
  },
});

export default HomeScreen;
