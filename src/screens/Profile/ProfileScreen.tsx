import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Header, Button, Card, Input, TabSwitcher } from '../../components';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';
import { ProfileHistoryTab, Training, Competition } from '../../types';

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const ProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { user, updateProfile, logout, trainings, competitions, groups } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [description, setDescription] = useState(user?.description || '');
  const [historyTab, setHistoryTab] = useState<ProfileHistoryTab>('trainings');

  const historyTabs = [
    { key: 'trainings', label: 'Past Trainings' },
    { key: 'competitions', label: 'Past Competitions' },
  ];

  const now = new Date();

  // Get user's past trainings
  const pastTrainings = useMemo(() => {
    if (!user) return [];
    const userGroups = groups.filter(g => g.memberIds.includes(user.id));
    const userGroupIds = userGroups.map(g => g.id);
    return trainings
      .filter(t => new Date(t.endDate) <= now && userGroupIds.includes(t.groupId))
      .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
  }, [user, trainings, groups]);

  // Get user's past competitions
  const pastCompetitions = useMemo(() => {
    if (!user) return [];
    return competitions
      .filter(c => new Date(c.endDate) <= now && user.joinedCompetitionIds.includes(c.id))
      .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
  }, [user, competitions]);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (!permissionResult.granted) {
      Alert.alert('Permission Required', 'Please allow access to your photo library to change your profile picture.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled && result.assets[0]) {
      updateProfile({ profilePhoto: result.assets[0].uri });
    }
  };

  const handleSave = () => {
    updateProfile({ description });
    setIsEditing(false);
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout },
      ]
    );
  };

  const getRoleBadgeColor = () => {
    switch (user?.role) {
      case 'admin':
        return COLORS.danger;
      case 'coach':
        return COLORS.primary.aquaBlue;
      default:
        return COLORS.success;
    }
  };

  const renderTrainingHistoryItem = ({ item }: { item: Training }) => (
    <Card style={styles.historyCard}>
      <Text style={styles.historyTitle}>{item.title}</Text>
      <View style={styles.historyInfo}>
        <Text style={styles.historyText}>📍 {item.location}</Text>
        <Text style={styles.historyText}>📅 {formatDate(item.startDate)}</Text>
        <Text style={styles.historyText}>👥 {item.groupName}</Text>
      </View>
    </Card>
  );

  const renderCompetitionHistoryItem = ({ item }: { item: Competition }) => (
    <Card style={styles.historyCard}>
      <Text style={styles.historyTitle}>{item.title}</Text>
      <View style={styles.historyInfo}>
        <Text style={styles.historyText}>📍 {item.location}</Text>
        <Text style={styles.historyText}>📅 {formatDate(item.startDate)}</Text>
        <Text style={styles.historyText}>
          👥 {item.participantIds.length} participants
        </Text>
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Profile"
        rightIcon={
          <TouchableOpacity onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        }
      />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <TouchableOpacity onPress={pickImage} style={styles.avatarContainer}>
            {user?.profilePhoto ? (
              <Image source={{ uri: user.profilePhoto }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>
                  {user?.name?.charAt(0).toUpperCase() || '?'}
                </Text>
              </View>
            )}
            <View style={styles.editBadge}>
              <Text style={styles.editBadgeText}>📷</Text>
            </View>
          </TouchableOpacity>

          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          
          <View style={[styles.roleBadge, { backgroundColor: getRoleBadgeColor() }]}>
            <Text style={styles.roleBadgeText}>
              {user?.role?.toUpperCase()}
            </Text>
          </View>
        </View>

        {/* Bio Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>About Me</Text>
            <Button
              title={isEditing ? 'Cancel' : 'Edit'}
              variant="outline"
              size="small"
              onPress={() => {
                if (isEditing) {
                  setDescription(user?.description || '');
                }
                setIsEditing(!isEditing);
              }}
            />
          </View>

          {isEditing ? (
            <View style={styles.editContainer}>
              <Input
                placeholder="Write something about yourself..."
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4}
                style={styles.bioInput}
              />
              <Button
                title="Save Changes"
                onPress={handleSave}
                fullWidth
                style={styles.saveButton}
              />
            </View>
          ) : (
            <Text style={styles.bioText}>
              {user?.description || 'No description yet. Tap Edit to add one!'}
            </Text>
          )}
        </View>

        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{pastTrainings.length}</Text>
            <Text style={styles.statLabel}>Trainings</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{pastCompetitions.length}</Text>
            <Text style={styles.statLabel}>Competitions</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {groups.filter(g => g.memberIds.includes(user?.id || '')).length}
            </Text>
            <Text style={styles.statLabel}>Groups</Text>
          </View>
        </View>

        {/* History Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My History</Text>
          <TabSwitcher
            tabs={historyTabs}
            activeTab={historyTab}
            onTabChange={(key) => setHistoryTab(key as ProfileHistoryTab)}
          />
          
          <View style={styles.historyList}>
            {historyTab === 'trainings' ? (
              pastTrainings.length > 0 ? (
                pastTrainings.map((item) => (
                  <View key={item.id}>
                    {renderTrainingHistoryItem({ item })}
                  </View>
                ))
              ) : (
                <View style={styles.emptyHistory}>
                  <Text style={styles.emptyIcon}>🏊</Text>
                  <Text style={styles.emptyText}>No past trainings yet</Text>
                </View>
              )
            ) : (
              pastCompetitions.length > 0 ? (
                pastCompetitions.map((item) => (
                  <View key={item.id}>
                    {renderCompetitionHistoryItem({ item })}
                  </View>
                ))
              ) : (
                <View style={styles.emptyHistory}>
                  <Text style={styles.emptyIcon}>🏆</Text>
                  <Text style={styles.emptyText}>No past competitions yet</Text>
                </View>
              )
            )}
          </View>
        </View>

        {/* Coach/Admin Actions */}
        {(user?.role === 'coach' || user?.role === 'admin') && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsContainer}>
              <Button
                title="Manage Groups"
                variant="primary"
                onPress={() => navigation.navigate('GroupManagement')}
                style={styles.actionButton}
              />
              <Button
                title="Create Training"
                variant="outline"
                onPress={() => navigation.navigate('CreateTraining')}
                style={styles.actionButton}
              />
              <Button
                title="Create Competition"
                variant="outline"
                onPress={() => navigation.navigate('CreateCompetition')}
                style={styles.actionButton}
              />
            </View>
          </View>
        )}

        <View style={styles.bottomSpacer} />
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
  logoutText: {
    color: COLORS.white,
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: SPACING.xxxl,
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: BORDER_RADIUS.xxl,
    borderBottomRightRadius: BORDER_RADIUS.xxl,
    ...SHADOWS.medium,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: SPACING.lg,
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: BORDER_RADIUS.round,
    borderWidth: 4,
    borderColor: COLORS.primary.softCyan,
  },
  avatarPlaceholder: {
    width: 130,
    height: 130,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.primary.lightMarine,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: COLORS.primary.softCyan,
  },
  avatarText: {
    fontSize: 52,
    fontWeight: '800',
    color: COLORS.white,
  },
  editBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: COLORS.white,
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.round,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.small,
  },
  editBadgeText: {
    fontSize: 20,
  },
  userName: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: '800',
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
    letterSpacing: -0.5,
  },
  userEmail: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.secondary,
    marginBottom: SPACING.lg,
  },
  roleBadge: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.round,
  },
  roleBadgeText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  section: {
    backgroundColor: COLORS.white,
    marginTop: SPACING.lg,
    padding: SPACING.xl,
    borderRadius: BORDER_RADIUS.xl,
    marginHorizontal: SPACING.lg,
    ...SHADOWS.soft,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
    letterSpacing: -0.3,
  },
  editContainer: {
    gap: SPACING.md,
  },
  bioInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  saveButton: {
    marginTop: SPACING.sm,
  },
  bioText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.secondary,
    lineHeight: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    marginTop: SPACING.lg,
    marginHorizontal: SPACING.lg,
    padding: SPACING.xl,
    borderRadius: BORDER_RADIUS.xl,
    justifyContent: 'space-around',
    alignItems: 'center',
    ...SHADOWS.soft,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: FONTS.sizes.xxxl,
    fontWeight: '800',
    color: COLORS.primary.aquaBlue,
  },
  statLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.secondary,
    marginTop: SPACING.xs,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 50,
    backgroundColor: COLORS.lightGray,
  },
  historyList: {
    marginTop: SPACING.md,
  },
  historyCard: {
    marginBottom: SPACING.md,
    backgroundColor: COLORS.background.main,
  },
  historyTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  historyInfo: {
    gap: SPACING.sm,
  },
  historyText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.secondary,
  },
  emptyHistory: {
    alignItems: 'center',
    paddingVertical: SPACING.xxxl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.lg,
  },
  emptyText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.secondary,
    fontWeight: '500',
  },
  actionsContainer: {
    gap: SPACING.md,
  },
  actionButton: {
    marginBottom: SPACING.xs,
  },
  bottomSpacer: {
    height: 120,
  },
});

export default ProfileScreen;
