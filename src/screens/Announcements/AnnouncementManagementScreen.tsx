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
import { Announcement } from '../../types';

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

type Priority = 'low' | 'medium' | 'high';

const AnnouncementManagementScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { user, announcements, createAnnouncement, updateAnnouncement, deleteAnnouncement } = useAuth();
  const [isCreating, setIsCreating] = useState(false);
  const [editingAnnouncementId, setEditingAnnouncementId] = useState<string | null>(null);
  
  // Form state
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  // Check permission - only coaches and admins can manage announcements
  const canManage = user?.role === 'coach' || user?.role === 'admin';

  if (!canManage) {
    return (
      <View style={styles.container}>
        <Header title="Announcements" showBack onBackPress={() => navigation.goBack()} />
        <View style={styles.accessDenied}>
          <Text style={styles.accessDeniedIcon}>🔒</Text>
          <Text style={styles.accessDeniedTitle}>Access Denied</Text>
          <Text style={styles.accessDeniedText}>Only coaches and admins can manage announcements.</Text>
        </View>
      </View>
    );
  }

  const resetForm = () => {
    setTitle('');
    setContent('');
    setPriority('medium');
    setIsCreating(false);
    setEditingAnnouncementId(null);
  };

  const handleCreate = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title.');
      return;
    }
    if (!content.trim()) {
      Alert.alert('Error', 'Please enter the announcement content.');
      return;
    }

    createAnnouncement({
      title: title.trim(),
      content: content.trim(),
      priority,
    });

    Alert.alert('Success', 'Announcement posted successfully!');
    resetForm();
  };

  const handleUpdate = () => {
    if (!editingAnnouncementId) return;
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title.');
      return;
    }
    if (!content.trim()) {
      Alert.alert('Error', 'Please enter the announcement content.');
      return;
    }

    updateAnnouncement(editingAnnouncementId, {
      title: title.trim(),
      content: content.trim(),
      priority,
    });

    Alert.alert('Success', 'Announcement updated successfully!');
    resetForm();
  };

  const handleDelete = (announcementId: string, announcementTitle: string) => {
    Alert.alert(
      'Delete Announcement',
      `Are you sure you want to delete "${announcementTitle}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteAnnouncement(announcementId);
            Alert.alert('Success', 'Announcement deleted successfully!');
          },
        },
      ]
    );
  };

  const startEditing = (announcement: Announcement) => {
    setEditingAnnouncementId(announcement.id);
    setTitle(announcement.title);
    setContent(announcement.content);
    setPriority(announcement.priority);
    setIsCreating(true);
  };

  const getPriorityColor = (p: Priority) => {
    switch (p) {
      case 'high':
        return COLORS.danger;
      case 'medium':
        return COLORS.warning;
      default:
        return COLORS.primary.lightMarine;
    }
  };

  const renderPrioritySelector = () => (
    <View style={styles.prioritySelector}>
      <Text style={styles.priorityLabel}>Priority</Text>
      <View style={styles.priorityOptions}>
        {(['low', 'medium', 'high'] as Priority[]).map((p) => (
          <TouchableOpacity
            key={p}
            style={[
              styles.priorityOption,
              priority === p && styles.priorityOptionSelected,
              { borderColor: getPriorityColor(p) },
              priority === p && { backgroundColor: getPriorityColor(p) },
            ]}
            onPress={() => setPriority(p)}
          >
            <Text
              style={[
                styles.priorityOptionText,
                priority === p && styles.priorityOptionTextSelected,
              ]}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderAnnouncementCard = ({ item }: { item: Announcement }) => {
    const isOwnAnnouncement = item.authorId === user?.id || user?.role === 'admin';

    return (
      <Card style={styles.announcementCard}>
        <View style={styles.cardHeader}>
          <View style={styles.cardTitleContainer}>
            <Text style={styles.cardEmoji}>📢</Text>
            <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
          </View>
          <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) }]}>
            <Text style={styles.priorityBadgeText}>{item.priority.toUpperCase()}</Text>
          </View>
        </View>

        <Text style={styles.cardContent} numberOfLines={3}>{item.content}</Text>

        <View style={styles.cardFooter}>
          <View>
            <Text style={styles.authorText}>By {item.authorName}</Text>
            <Text style={styles.dateText}>{formatDate(item.createdAt)}</Text>
          </View>
        </View>

        {isOwnAnnouncement && (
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
        )}
      </Card>
    );
  };

  if (isCreating) {
    return (
      <View style={styles.container}>
        <Header
          title={editingAnnouncementId ? 'Edit Announcement' : 'New Announcement'}
          showBack
          onBackPress={resetForm}
        />
        <ScrollView style={styles.content} contentContainerStyle={styles.formContent}>
          <View style={styles.formSection}>
            <Input
              label="Title"
              placeholder="Enter announcement title"
              value={title}
              onChangeText={setTitle}
            />
            <Input
              label="Content"
              placeholder="Write your announcement..."
              value={content}
              onChangeText={setContent}
              multiline
              numberOfLines={6}
            />
            {renderPrioritySelector()}
          </View>

          <View style={styles.formActions}>
            <Button
              title={editingAnnouncementId ? 'Update Announcement' : 'Post Announcement'}
              onPress={editingAnnouncementId ? handleUpdate : handleCreate}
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
      <Header title="Manage Announcements" showBack onBackPress={() => navigation.goBack()} />
      <View style={styles.content}>
        <View style={styles.headerSection}>
          <Text style={styles.headerTitle}>All Announcements</Text>
          <Button
            title="+ New"
            variant="primary"
            size="small"
            onPress={() => setIsCreating(true)}
          />
        </View>

        {announcements.length > 0 ? (
          <FlatList
            data={announcements}
            renderItem={renderAnnouncementCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📢</Text>
            <Text style={styles.emptyTitle}>No Announcements</Text>
            <Text style={styles.emptyText}>Post your first announcement to inform swimmers</Text>
            <Button
              title="Create Announcement"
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
    paddingBottom: SPACING.xxxl + 100,
  },
  announcementCard: {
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
  priorityBadge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.round,
    marginLeft: SPACING.sm,
  },
  priorityBadgeText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  cardContent: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.secondary,
    lineHeight: 22,
    marginBottom: SPACING.md,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  authorText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.primary.lightMarine,
  },
  dateText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.text.muted,
    marginTop: 2,
  },
  cardActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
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
    gap: SPACING.md,
    ...SHADOWS.medium,
  },
  prioritySelector: {
    marginTop: SPACING.sm,
  },
  priorityLabel: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  priorityOptions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  priorityOption: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 2,
    alignItems: 'center',
  },
  priorityOptionSelected: {
    borderWidth: 2,
  },
  priorityOptionText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.text.secondary,
  },
  priorityOptionTextSelected: {
    color: COLORS.white,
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

export default AnnouncementManagementScreen;
