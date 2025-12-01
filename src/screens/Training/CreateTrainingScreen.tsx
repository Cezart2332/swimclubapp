import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Header, Button, Input, Card } from '../../components';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

const CreateTrainingScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { user, groups, createTraining } = useAuth();
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');

  // Get groups this coach can create trainings for
  const availableGroups = groups.filter(g => 
    user?.role === 'admin' || g.coachId === user?.id
  );

  const validateForm = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a training title.');
      return false;
    }
    if (!location.trim()) {
      Alert.alert('Error', 'Please enter a location.');
      return false;
    }
    if (!selectedGroupId) {
      Alert.alert('Error', 'Please select a group.');
      return false;
    }
    if (!startDate || !startTime) {
      Alert.alert('Error', 'Please enter start date and time.');
      return false;
    }
    if (!endDate || !endTime) {
      Alert.alert('Error', 'Please enter end date and time.');
      return false;
    }
    return true;
  };

  const parseDateTime = (dateStr: string, timeStr: string): Date => {
    // Expected format: YYYY-MM-DD and HH:MM
    const [year, month, day] = dateStr.split('-').map(Number);
    const [hours, minutes] = timeStr.split(':').map(Number);
    return new Date(year, month - 1, day, hours, minutes);
  };

  const handleCreate = () => {
    if (!validateForm()) return;

    const group = groups.find(g => g.id === selectedGroupId);
    if (!group) {
      Alert.alert('Error', 'Selected group not found.');
      return;
    }

    const startDateTime = parseDateTime(startDate, startTime);
    const endDateTime = parseDateTime(endDate, endTime);

    if (endDateTime <= startDateTime) {
      Alert.alert('Error', 'End time must be after start time.');
      return;
    }

    createTraining({
      title: title.trim(),
      location: location.trim(),
      description: description.trim(),
      groupId: selectedGroupId!,
      groupName: group.name,
      coachId: user!.id,
      coachName: user!.name,
      startDate: startDateTime,
      endDate: endDateTime,
    });

    Alert.alert('Success', 'Training created successfully!', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <View style={styles.container}>
      <Header title="Create Training" showBack onBackPress={() => navigation.goBack()} />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.formSection}>
          <Input
            label="Training Title"
            placeholder="e.g., Morning Sprint Training"
            value={title}
            onChangeText={setTitle}
          />
          <Input
            label="Location"
            placeholder="e.g., Olympic Pool - Lane 1-3"
            value={location}
            onChangeText={setLocation}
          />
          <Input
            label="Description (Optional)"
            placeholder="Describe the training session..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Group</Text>
          {availableGroups.length > 0 ? (
            <View style={styles.groupList}>
              {availableGroups.map((group) => (
                <TouchableOpacity
                  key={group.id}
                  style={[
                    styles.groupItem,
                    selectedGroupId === group.id && styles.groupItemSelected,
                  ]}
                  onPress={() => setSelectedGroupId(group.id)}
                >
                  <Text
                    style={[
                      styles.groupItemText,
                      selectedGroupId === group.id && styles.groupItemTextSelected,
                    ]}
                  >
                    {group.name}
                  </Text>
                  <Text style={styles.groupMemberCount}>
                    {group.memberIds.length} members
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.noGroupsContainer}>
              <Text style={styles.noGroupsText}>
                No groups available. Create a group first.
              </Text>
              <Button
                title="Create Group"
                variant="outline"
                size="small"
                onPress={() => navigation.navigate('GroupManagement')}
              />
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Start Date & Time</Text>
          <Text style={styles.dateHint}>Format: YYYY-MM-DD and HH:MM</Text>
          <View style={styles.dateTimeRow}>
            <Input
              placeholder="2025-12-01"
              value={startDate}
              onChangeText={setStartDate}
              containerStyle={styles.dateInput}
            />
            <Input
              placeholder="09:00"
              value={startTime}
              onChangeText={setStartTime}
              containerStyle={styles.timeInput}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>End Date & Time</Text>
          <View style={styles.dateTimeRow}>
            <Input
              placeholder="2025-12-01"
              value={endDate}
              onChangeText={setEndDate}
              containerStyle={styles.dateInput}
            />
            <Input
              placeholder="11:00"
              value={endTime}
              onChangeText={setEndTime}
              containerStyle={styles.timeInput}
            />
          </View>
        </View>

        <View style={styles.actionSection}>
          <Button
            title="Create Training"
            onPress={handleCreate}
            fullWidth
            size="large"
          />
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
  formSection: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
  },
  section: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    marginTop: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.secondary.deepNavy,
    marginBottom: SPACING.md,
  },
  dateHint: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.gray,
    marginBottom: SPACING.sm,
  },
  groupList: {
    gap: SPACING.sm,
  },
  groupItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.secondary.lightGray,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  groupItemSelected: {
    backgroundColor: COLORS.accent.electricAqua,
    borderColor: COLORS.primary.aquaBlue,
  },
  groupItemText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.secondary.deepNavy,
  },
  groupItemTextSelected: {
    color: COLORS.primary.aquaBlue,
  },
  groupMemberCount: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.gray,
  },
  noGroupsContainer: {
    alignItems: 'center',
    padding: SPACING.xl,
    gap: SPACING.md,
  },
  noGroupsText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.gray,
    textAlign: 'center',
  },
  dateTimeRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  dateInput: {
    flex: 2,
  },
  timeInput: {
    flex: 1,
  },
  actionSection: {
    padding: SPACING.xl,
  },
  bottomSpacer: {
    height: SPACING.xxxl,
  },
});

export default CreateTrainingScreen;
