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
import { User } from '../../types';

const CoachManagementScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { user, users, addCoach, removeCoach, updateUserRole } = useAuth();
  const [isAdding, setIsAdding] = useState(false);
  const [newCoachName, setNewCoachName] = useState('');
  const [newCoachEmail, setNewCoachEmail] = useState('');
  const [promoteEmail, setPromoteEmail] = useState('');

  // Check permission - only admin can manage coaches
  const canManage = user?.role === 'admin';

  if (!canManage) {
    return (
      <View style={styles.container}>
        <Header title="Coach Management" showBack onBackPress={() => navigation.goBack()} />
        <View style={styles.accessDenied}>
          <Text style={styles.accessDeniedIcon}>🔒</Text>
          <Text style={styles.accessDeniedTitle}>Access Denied</Text>
          <Text style={styles.accessDeniedText}>Only administrators can manage coaches.</Text>
        </View>
      </View>
    );
  }

  // Get all coaches
  const coaches = users.filter(u => u.role === 'coach');

  const resetForm = () => {
    setNewCoachName('');
    setNewCoachEmail('');
    setIsAdding(false);
  };

  const handleAddCoach = () => {
    if (!newCoachName.trim()) {
      Alert.alert('Error', 'Please enter a name.');
      return;
    }
    if (!newCoachEmail.trim()) {
      Alert.alert('Error', 'Please enter an email.');
      return;
    }

    // Check if email already exists
    const existingUser = users.find(u => u.email === newCoachEmail.trim());
    if (existingUser) {
      Alert.alert('Error', 'A user with this email already exists.');
      return;
    }

    addCoach(newCoachName.trim(), newCoachEmail.trim());
    Alert.alert('Success', 'Coach added successfully!');
    resetForm();
  };

  const handleRemoveCoach = (coach: User) => {
    Alert.alert(
      'Remove Coach',
      `Are you sure you want to remove "${coach.name}" as a coach? They will be converted to a regular swimmer.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            updateUserRole(coach.id, 'user');
            Alert.alert('Success', `${coach.name} has been converted to a swimmer.`);
          },
        },
      ]
    );
  };

  const handlePromoteByEmail = () => {
    if (!promoteEmail.trim()) {
      Alert.alert('Error', 'Please enter an email address.');
      return;
    }

    const foundUser = users.find(u => u.email.toLowerCase() === promoteEmail.trim().toLowerCase());
    
    if (!foundUser) {
      Alert.alert('User Not Found', 'No user was found with this email address.');
      return;
    }

    if (foundUser.role === 'coach') {
      Alert.alert('Already a Coach', `${foundUser.name} is already a coach.`);
      return;
    }

    if (foundUser.role === 'admin') {
      Alert.alert('Cannot Promote', 'Cannot change the role of an administrator.');
      return;
    }

    Alert.alert(
      'Promote to Coach',
      `Are you sure you want to promote "${foundUser.name}" to coach?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Promote',
          onPress: () => {
            updateUserRole(foundUser.id, 'coach');
            Alert.alert('Success', `${foundUser.name} is now a coach!`);
            setPromoteEmail('');
          },
        },
      ]
    );
  };

  const renderCoachCard = ({ item }: { item: User }) => (
    <Card style={styles.coachCard}>
      <View style={styles.cardRow}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>{item.name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.coachName}>{item.name}</Text>
          <Text style={styles.coachEmail}>{item.email}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleBadgeText}>👨‍🏫 Coach</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => handleRemoveCoach(item)}
        >
          <Text style={styles.removeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );



  if (isAdding) {
    return (
      <View style={styles.container}>
        <Header title="Add New Coach" showBack onBackPress={resetForm} />
        <ScrollView style={styles.content} contentContainerStyle={styles.formContent}>
          <View style={styles.formSection}>
            <Text style={styles.formTitle}>New Coach Details</Text>
            <Input
              label="Full Name"
              placeholder="Enter coach's full name"
              value={newCoachName}
              onChangeText={setNewCoachName}
              autoCapitalize="words"
            />
            <Input
              label="Email"
              placeholder="Enter coach's email"
              value={newCoachEmail}
              onChangeText={setNewCoachEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Text style={styles.formNote}>
              ℹ️ The new coach will be created with a default password: "password123"
            </Text>
          </View>

          <View style={styles.formActions}>
            <Button
              title="Add Coach"
              onPress={handleAddCoach}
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
      <Header title="Coach Management" showBack onBackPress={() => navigation.goBack()} />
      <ScrollView style={styles.content}>
        {/* Current Coaches Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Current Coaches ({coaches.length})</Text>
            <Button
              title="+ Add"
              variant="primary"
              size="small"
              onPress={() => setIsAdding(true)}
            />
          </View>

          {coaches.length > 0 ? (
            <FlatList
              data={coaches}
              renderItem={renderCoachCard}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          ) : (
            <View style={styles.emptySection}>
              <Text style={styles.emptyText}>No coaches yet</Text>
            </View>
          )}
        </View>

        {/* Promote Existing User Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Promote User</Text>
          </View>
          <Text style={styles.sectionSubtitle}>Enter a user's email to promote them to coach</Text>

          <View style={styles.promoteForm}>
            <Input
              label="Email Address"
              placeholder="Enter user's email"
              value={promoteEmail}
              onChangeText={setPromoteEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Button
              title="Promote to Coach"
              onPress={handlePromoteByEmail}
              fullWidth
              style={styles.promoteButton}
            />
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
    backgroundColor: COLORS.background.main,
  },
  content: {
    flex: 1,
  },
  section: {
    backgroundColor: COLORS.white,
    marginTop: SPACING.md,
    padding: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  sectionSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.muted,
    marginBottom: SPACING.lg,
  },
  coachCard: {
    marginBottom: SPACING.sm,
    padding: SPACING.md,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.primary.aquaBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    fontSize: FONTS.sizes.xl,
    fontWeight: '700',
    color: COLORS.white,
  },
  cardInfo: {
    flex: 1,
  },
  coachName: {
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
    color: COLORS.text.primary,
  },
  coachEmail: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.secondary,
    marginTop: 2,
  },
  roleBadge: {
    backgroundColor: COLORS.accent.electricAqua,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.round,
    alignSelf: 'flex-start',
    marginTop: SPACING.xs,
  },
  roleBadgeText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '700',
    color: COLORS.secondary.deepNavy,
  },
  removeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },
  emptySection: {
    padding: SPACING.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text.muted,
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
  formTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  formNote: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.muted,
    backgroundColor: COLORS.accent.lightAqua,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginTop: SPACING.sm,
  },
  formActions: {
    marginTop: SPACING.xl,
    gap: SPACING.md,
  },
  cancelButton: {
    marginTop: SPACING.xs,
  },
  promoteForm: {
    marginTop: SPACING.md,
    gap: SPACING.md,
  },
  promoteButton: {
    marginTop: SPACING.sm,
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
  bottomSpacer: {
    height: SPACING.xxxl + 100,
  },
});

export default CoachManagementScreen;
