import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Header, Button, Input } from '../../components';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

const CreateCompetitionScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { user, createCompetition } = useAuth();
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [maxParticipants, setMaxParticipants] = useState('');
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');
  const [registrationDeadlineDate, setRegistrationDeadlineDate] = useState('');

  const validateForm = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a competition title.');
      return false;
    }
    if (!location.trim()) {
      Alert.alert('Error', 'Please enter a location.');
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
    if (!registrationDeadlineDate) {
      Alert.alert('Error', 'Please enter registration deadline.');
      return false;
    }
    return true;
  };

  const parseDateTime = (dateStr: string, timeStr: string = '23:59'): Date => {
    const [year, month, day] = dateStr.split('-').map(Number);
    const [hours, minutes] = timeStr.split(':').map(Number);
    return new Date(year, month - 1, day, hours, minutes);
  };

  const handleCreate = () => {
    if (!validateForm()) return;

    const startDateTime = parseDateTime(startDate, startTime);
    const endDateTime = parseDateTime(endDate, endTime);
    const registrationDeadline = parseDateTime(registrationDeadlineDate);

    if (endDateTime <= startDateTime) {
      Alert.alert('Error', 'End time must be after start time.');
      return;
    }

    if (registrationDeadline >= startDateTime) {
      Alert.alert('Error', 'Registration deadline must be before the competition starts.');
      return;
    }

    createCompetition({
      title: title.trim(),
      location: location.trim(),
      description: description.trim(),
      startDate: startDateTime,
      endDate: endDateTime,
      registrationDeadline: registrationDeadline,
      participantIds: [],
      maxParticipants: maxParticipants ? parseInt(maxParticipants, 10) : undefined,
    });

    Alert.alert('Success', 'Competition created successfully!', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <View style={styles.container}>
      <Header title="Create Competition" showBack onBackPress={() => navigation.goBack()} />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.formSection}>
          <Input
            label="Competition Title"
            placeholder="e.g., Regional Swimming Championship"
            value={title}
            onChangeText={setTitle}
          />
          <Input
            label="Location"
            placeholder="e.g., City Aquatic Center"
            value={location}
            onChangeText={setLocation}
          />
          <Input
            label="Description (Optional)"
            placeholder="Describe the competition..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
          />
          <Input
            label="Max Participants (Optional)"
            placeholder="e.g., 100"
            value={maxParticipants}
            onChangeText={setMaxParticipants}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Start Date & Time</Text>
          <Text style={styles.dateHint}>Format: YYYY-MM-DD and HH:MM</Text>
          <View style={styles.dateTimeRow}>
            <Input
              placeholder="2025-12-15"
              value={startDate}
              onChangeText={setStartDate}
              containerStyle={styles.dateInput}
            />
            <Input
              placeholder="08:00"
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
              placeholder="2025-12-15"
              value={endDate}
              onChangeText={setEndDate}
              containerStyle={styles.dateInput}
            />
            <Input
              placeholder="18:00"
              value={endTime}
              onChangeText={setEndTime}
              containerStyle={styles.timeInput}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Registration Deadline</Text>
          <Text style={styles.dateHint}>Last day to register</Text>
          <Input
            placeholder="2025-12-10"
            value={registrationDeadlineDate}
            onChangeText={setRegistrationDeadlineDate}
          />
        </View>

        <View style={styles.actionSection}>
          <Button
            title="Create Competition"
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

export default CreateCompetitionScreen;
