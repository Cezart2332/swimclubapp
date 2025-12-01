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
import { Group, User } from '../../types';

const GroupManagementScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { user, groups, users, createGroup, updateGroup, deleteGroup } = useAuth();
  const [isCreating, setIsCreating] = useState(false);
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupDescription, setNewGroupDescription] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

  // Get groups created by this coach/admin
  const myGroups = groups.filter(g => 
    user?.role === 'admin' || g.coachId === user?.id
  );

  // Get available swimmers to add to groups
  const availableSwimmers = users.filter(u => u.role === 'user');

  const resetForm = () => {
    setNewGroupName('');
    setNewGroupDescription('');
    setSelectedMembers([]);
    setIsCreating(false);
    setEditingGroupId(null);
  };

  const handleCreateGroup = () => {
    if (!newGroupName.trim()) {
      Alert.alert('Error', 'Please enter a group name.');
      return;
    }

    createGroup(newGroupName.trim(), newGroupDescription.trim(), selectedMembers);
    Alert.alert('Success', 'Group created successfully!');
    resetForm();
  };

  const handleUpdateGroup = () => {
    if (!editingGroupId) return;
    if (!newGroupName.trim()) {
      Alert.alert('Error', 'Please enter a group name.');
      return;
    }

    updateGroup(editingGroupId, {
      name: newGroupName.trim(),
      description: newGroupDescription.trim(),
      memberIds: selectedMembers,
    });
    Alert.alert('Success', 'Group updated successfully!');
    resetForm();
  };

  const handleDeleteGroup = (groupId: string, groupName: string) => {
    Alert.alert(
      'Delete Group',
      `Are you sure you want to delete "${groupName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteGroup(groupId);
            Alert.alert('Success', 'Group deleted successfully!');
          },
        },
      ]
    );
  };

  const startEditing = (group: Group) => {
    setEditingGroupId(group.id);
    setNewGroupName(group.name);
    setNewGroupDescription(group.description || '');
    setSelectedMembers(group.memberIds);
    setIsCreating(true);
  };

  const toggleMember = (userId: string) => {
    setSelectedMembers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const renderMemberItem = ({ item }: { item: User }) => {
    const isSelected = selectedMembers.includes(item.id);
    return (
      <TouchableOpacity
        style={[styles.memberItem, isSelected && styles.memberItemSelected]}
        onPress={() => toggleMember(item.id)}
      >
        <View style={styles.memberAvatar}>
          <Text style={styles.memberAvatarText}>
            {item.name.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={styles.memberInfo}>
          <Text style={styles.memberName}>{item.name}</Text>
          <Text style={styles.memberEmail}>{item.email}</Text>
        </View>
        <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
          {isSelected && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </TouchableOpacity>
    );
  };

  const renderGroupCard = ({ item }: { item: Group }) => (
    <Card style={styles.groupCard}>
      <View style={styles.groupHeader}>
        <View style={styles.groupTitleContainer}>
          <Text style={styles.groupName}>{item.name}</Text>
          <Text style={styles.groupCoach}>Coach: {item.coachName}</Text>
        </View>
        <View style={styles.memberCountBadge}>
          <Text style={styles.memberCountText}>{item.memberIds.length}</Text>
          <Text style={styles.memberCountLabel}>members</Text>
        </View>
      </View>
      
      {item.description && (
        <Text style={styles.groupDescription}>{item.description}</Text>
      )}

      <View style={styles.groupMembers}>
        <Text style={styles.membersTitle}>Members:</Text>
        {item.memberIds.length > 0 ? (
          <View style={styles.membersList}>
            {item.memberIds.map(memberId => {
              const member = users.find(u => u.id === memberId);
              return member ? (
                <View key={memberId} style={styles.memberTag}>
                  <Text style={styles.memberTagText}>{member.name}</Text>
                </View>
              ) : null;
            })}
          </View>
        ) : (
          <Text style={styles.noMembers}>No members yet</Text>
        )}
      </View>

      <View style={styles.groupActions}>
        <Button
          title="Edit"
          variant="outline"
          size="small"
          onPress={() => startEditing(item)}
          style={styles.groupActionButton}
        />
        <Button
          title="Delete"
          variant="danger"
          size="small"
          onPress={() => handleDeleteGroup(item.id, item.name)}
          style={styles.groupActionButton}
        />
      </View>
    </Card>
  );

  if (isCreating) {
    return (
      <View style={styles.container}>
        <Header
          title={editingGroupId ? 'Edit Group' : 'Create Group'}
          showBack
          onBackPress={resetForm}
        />
        <ScrollView style={styles.content}>
          <View style={styles.formSection}>
            <Input
              label="Group Name"
              placeholder="Enter group name"
              value={newGroupName}
              onChangeText={setNewGroupName}
            />
            <Input
              label="Description (Optional)"
              placeholder="Enter group description"
              value={newGroupDescription}
              onChangeText={setNewGroupDescription}
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.membersSection}>
            <Text style={styles.sectionTitle}>Select Members</Text>
            <Text style={styles.sectionSubtitle}>
              {selectedMembers.length} swimmers selected
            </Text>
            <FlatList
              data={availableSwimmers}
              renderItem={renderMemberItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          </View>

          <View style={styles.formActions}>
            <Button
              title={editingGroupId ? 'Update Group' : 'Create Group'}
              onPress={editingGroupId ? handleUpdateGroup : handleCreateGroup}
              fullWidth
              size="large"
            />
          </View>

          <View style={styles.bottomSpacer} />
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Manage Groups" showBack onBackPress={() => navigation.goBack()} />
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.headerTitle}>Your Groups</Text>
          <Button
            title="+ New Group"
            variant="primary"
            size="small"
            onPress={() => setIsCreating(true)}
          />
        </View>

        {myGroups.length > 0 ? (
          <FlatList
            data={myGroups}
            renderItem={renderGroupCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>👥</Text>
            <Text style={styles.emptyTitle}>No Groups Yet</Text>
            <Text style={styles.emptyText}>
              Create your first training group to get started
            </Text>
            <Button
              title="Create Group"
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
    backgroundColor: COLORS.secondary.lightGray,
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
  },
  headerTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.secondary.deepNavy,
  },
  listContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxxl,
  },
  groupCard: {
    marginBottom: SPACING.md,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  groupTitleContainer: {
    flex: 1,
  },
  groupName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.secondary.deepNavy,
  },
  groupCoach: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.gray,
    marginTop: SPACING.xs,
  },
  memberCountBadge: {
    backgroundColor: COLORS.primary.aquaBlue,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
  },
  memberCountText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
  memberCountLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.accent.electricAqua,
  },
  groupDescription: {
    fontSize: FONTS.sizes.md,
    color: COLORS.gray,
    marginBottom: SPACING.md,
    fontStyle: 'italic',
  },
  groupMembers: {
    marginBottom: SPACING.md,
  },
  membersTitle: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.secondary.deepNavy,
    marginBottom: SPACING.sm,
  },
  membersList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
  },
  memberTag: {
    backgroundColor: COLORS.accent.electricAqua,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.round,
  },
  memberTagText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.secondary.deepNavy,
  },
  noMembers: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.gray,
    fontStyle: 'italic',
  },
  groupActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  groupActionButton: {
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
    color: COLORS.secondary.deepNavy,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.gray,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  emptyButton: {
    paddingHorizontal: SPACING.xxl,
  },
  formSection: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  membersSection: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.secondary.deepNavy,
    marginBottom: SPACING.xs,
  },
  sectionSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.primary.aquaBlue,
    marginBottom: SPACING.md,
  },
  memberItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.secondary.lightGray,
    marginBottom: SPACING.sm,
  },
  memberItemSelected: {
    backgroundColor: COLORS.accent.electricAqua,
  },
  memberAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary.lightMarine,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  memberAvatarText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.white,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.secondary.deepNavy,
  },
  memberEmail: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.gray,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BORDER_RADIUS.sm,
    borderWidth: 2,
    borderColor: COLORS.gray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: COLORS.primary.aquaBlue,
    borderColor: COLORS.primary.aquaBlue,
  },
  checkmark: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
  formActions: {
    padding: SPACING.lg,
  },
  bottomSpacer: {
    height: SPACING.xxxl,
  },
});

export default GroupManagementScreen;
