import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { Header, Card, Button, Input } from '../../components';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { Competition } from '../../types';

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const CompetitionManagementScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { user, competitions, users, createCompetition, updateCompetition, deleteCompetition } = useAuth();
  const [isCreating, setIsCreating] = useState(false);
  const [editingCompetitionId, setEditingCompetitionId] = useState<string | null>(null);
  
  // Form state
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [maxParticipants, setMaxParticipants] = useState('');

  // Check permission
  const canManage = user?.role === 'coach' || user?.role === 'admin';

  if (!canManage) {
    return (
      <View style={styles.container}>
        <Header title="Competitions" showBack onBackPress={() => navigation.goBack()} />
        <View style={styles.accessDenied}>
          <Text style={styles.accessDeniedIcon}>🔒</Text>
          <Text style={styles.accessDeniedTitle}>Access Denied</Text>
          <Text style={styles.accessDeniedText}>Only coaches and admins can manage competitions.</Text>
        </View>
      </View>
    );
  }

  const resetForm = () => {
    setTitle('');
    setLocation('');
    setDescription('');
    setMaxParticipants('');
    setIsCreating(false);
    setEditingCompetitionId(null);
  };

  const handleCreate = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a competition title.');
      return;
    }
    if (!location.trim()) {
      Alert.alert('Error', 'Please enter a location.');
      return;
    }

    const now = new Date();
    const startDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 1 week from now
    const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000); // 2 hours duration
    const registrationDeadline = new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000); // 5 days from now

    createCompetition({
      title: title.trim(),
      location: location.trim(),
      description: description.trim(),
      startDate,
      endDate,
      registrationDeadline,
      participantIds: [],
      maxParticipants: maxParticipants ? parseInt(maxParticipants) : undefined,
    });

    Alert.alert('Success', 'Competition created successfully!');
    resetForm();
  };

  const handleUpdate = () => {
    if (!editingCompetitionId) return;
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a competition title.');
      return;
    }

    updateCompetition(editingCompetitionId, {
      title: title.trim(),
      location: location.trim(),
      description: description.trim(),
      maxParticipants: maxParticipants ? parseInt(maxParticipants) : undefined,
    });

    Alert.alert('Success', 'Competition updated successfully!');
    resetForm();
  };

  const handleDelete = (competitionId: string, competitionTitle: string) => {
    Alert.alert(
      'Delete Competition',
      `Are you sure you want to delete "${competitionTitle}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteCompetition(competitionId);
            Alert.alert('Success', 'Competition deleted successfully!');
          },
        },
      ]
    );
  };

  const startEditing = (competition: Competition) => {
    setEditingCompetitionId(competition.id);
    setTitle(competition.title);
    setLocation(competition.location);
    setDescription(competition.description || '');
    setMaxParticipants(competition.maxParticipants?.toString() || '');
    setIsCreating(true);
  };

  const renderCompetitionCard = ({ item }: { item: Competition }) => (
    <Card style={styles.competitionCard}>
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleContainer}>
          <Text style={styles.cardEmoji}>🏆</Text>
          <Text style={styles.cardTitle}>{item.title}</Text>
        </View>
        <View style={styles.participantsBadge}>
          <Text style={styles.participantsCount}>{item.participantIds.length}</Text>
          <Text style={styles.participantsLabel}>
            {item.maxParticipants ? `/ ${item.maxParticipants}` : 'swimmers'}
          </Text>
        </View>
      </View>

      <View style={styles.cardInfo}>
        <View style={styles.infoRow}>
          <Text style={styles.infoIcon}>📍</Text>
          <Text style={styles.infoText}>{item.location}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoIcon}>📅</Text>
          <Text style={styles.infoText}>{formatDate(item.startDate)}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoIcon}>⏰</Text>
          <Text style={styles.infoText}>
            Registration: {formatDate(item.registrationDeadline)}
          </Text>
        </View>
      </View>

      {item.description && (
        <Text style={styles.cardDescription} numberOfLines={2}>
          {item.description}
        </Text>
      )}

      <View style={styles.cardActions}>
        <Button
          title="Edit"
          variant="outline"
          size="small"
          onPress={() => startEditing(item)}
          style={styles.actionButton}
        />
        <Button
          title="Delete"
          variant="danger"
          size="small"
          onPress={() => handleDelete(item.id, item.title)}
          style={styles.actionButton}
        />
      </View>
    </Card>
  );

  if (isCreating) {
    return (
      <View style={styles.container}>
        <Header
          title={editingCompetitionId ? 'Edit Competition' : 'New Competition'}
          showBack
          onBackPress={resetForm}
        />
        <ScrollView style={styles.content} contentContainerStyle={styles.formContent}>
          <View style={styles.formSection}>
            <Input
              label="Competition Title"
              placeholder="e.g., Regional Championship 2025"
              value={title}
              onChangeText={setTitle}
            />
            <Input
              label="Location"
              placeholder="e.g., Olympic Aquatic Center"
              value={location}
              onChangeText={setLocation}
            />
            <Input
              label="Max Participants (Optional)"
              placeholder="Leave empty for unlimited"
              value={maxParticipants}
              onChangeText={setMaxParticipants}
              keyboardType="number-pad"
            />
            <Input
              label="Description (Optional)"
              placeholder="Enter competition details..."
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={styles.formActions}>
            <Button
              title={editingCompetitionId ? 'Update Competition' : 'Create Competition'}
              onPress={editingCompetitionId ? handleUpdate : handleCreate}
              fullWidth
              size="large"
            />
            <Button
              title="Cancel"
              variant="secondary"
              onPress={resetForm}
              fullWidth
              size="large"
              style={styles.cancelButton}
            />
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Manage Competitions" showBack onBackPress={() => navigation.goBack()} />
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.headerTitle}>All Competitions</Text>
          <Button
            title="+ New"
            variant="primary"
            size="small"
            onPress={() => setIsCreating(true)}
          />
        </View>

        {competitions.length > 0 ? (
          <FlatList
            data={competitions}
            renderItem={renderCompetitionCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🏆</Text>
            <Text style={styles.emptyTitle}>No Competitions</Text>
            <Text style={styles.emptyText}>Create your first competition to get started</Text>
            <Button
              title="Create Competition"
              onPress={() => setIsCreating(true)}
              style={styles.emptyButton}
            />
          </View>
        )}
      </View>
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
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  headerTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  listContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxxl,
  },
  competitionCard: {
    marginBottom: SPACING.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  cardTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cardEmoji: {
    fontSize: 24,
    marginRight: SPACING.sm,
  },
  cardTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.text.primary,
    flex: 1,
  },
  participantsBadge: {
    backgroundColor: COLORS.primary.aquaBlue,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
  },
  participantsCount: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
  participantsLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.accent.electricAqua,
  },
  cardInfo: {
    gap: SPACING.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    fontSize: 16,
    marginRight: SPACING.sm,
    width: 24,
  },
  infoText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.secondary,
  },
  cardDescription: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.muted,
    marginTop: SPACING.md,
    fontStyle: 'italic',
  },
  cardActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.lg,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  actionButton: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.lg,
  },
  emptyTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.secondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  emptyButton: {
    paddingHorizontal: SPACING.xxl,
  },
  formContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  formSection: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.xl,
    gap: SPACING.sm,
    ...SHADOWS.medium,
  },
  formActions: {
    marginTop: SPACING.xl,
    gap: SPACING.md,
  },
  cancelButton: {
    marginTop: SPACING.xs,
  },
  accessDenied: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  accessDeniedIcon: {
    fontSize: 64,
    marginBottom: SPACING.lg,
  },
  accessDeniedTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  accessDeniedText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
});

export default CompetitionManagementScreen;
