import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, StyleSheet, Platform, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS, GRADIENTS } from '../constants/theme';

import {
  LoginScreen,
  HomeScreen,
  ProfileScreen,
  TrainingDetailsScreen,
  CreateTrainingScreen,
  CompetitionDetailsScreen,
  CreateCompetitionScreen,
  CompetitionManagementScreen,
  GroupManagementScreen,
  CoachManagementScreen,
  AnnouncementManagementScreen,
  AnnouncementDetailsScreen,
} from '../screens';

// Stack navigator types
export type RootStackParamList = {
  Login: undefined;
  MainTabs: undefined;
  TrainingDetails: { trainingId: string };
  CompetitionDetails: { competitionId: string };
  AnnouncementDetails: { announcementId: string };
  GroupManagement: undefined;
  CompetitionManagement: undefined;
  CoachManagement: undefined;
  AnnouncementManagement: undefined;
  CreateTraining: undefined;
  CreateCompetition: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// Simple icon components
const HomeIcon: React.FC<{ size: number; color: string; filled?: boolean }> = ({ size, color, filled }) => (
  <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
    <View style={{
      width: size * 0.85,
      height: size * 0.7,
      borderWidth: filled ? 0 : 2,
      borderColor: color,
      backgroundColor: filled ? color : 'transparent',
      borderRadius: 3,
      marginTop: size * 0.2,
    }} />
    <View style={{
      position: 'absolute',
      top: 0,
      width: 0,
      height: 0,
      borderLeftWidth: size * 0.5,
      borderRightWidth: size * 0.5,
      borderBottomWidth: size * 0.35,
      borderLeftColor: 'transparent',
      borderRightColor: 'transparent',
      borderBottomColor: color,
    }} />
  </View>
);

const ProfileIcon: React.FC<{ size: number; color: string; filled?: boolean }> = ({ size, color, filled }) => (
  <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
    <View style={{
      width: size * 0.4,
      height: size * 0.4,
      borderRadius: size * 0.2,
      borderWidth: filled ? 0 : 2,
      borderColor: color,
      backgroundColor: filled ? color : 'transparent',
      marginBottom: 2,
    }} />
    <View style={{
      width: size * 0.7,
      height: size * 0.35,
      borderTopLeftRadius: size * 0.35,
      borderTopRightRadius: size * 0.35,
      borderWidth: filled ? 0 : 2,
      borderBottomWidth: 0,
      borderColor: color,
      backgroundColor: filled ? color : 'transparent',
    }} />
  </View>
);

// Modern Tab icon component with animated indicator
const TabIcon: React.FC<{ type: 'home' | 'profile'; focused: boolean; label: string }> = ({
  type,
  focused,
  label,
}) => {
  const scaleValue = React.useRef(new Animated.Value(focused ? 1 : 0.9)).current;

  React.useEffect(() => {
    Animated.spring(scaleValue, {
      toValue: focused ? 1 : 0.9,
      friction: 5,
      useNativeDriver: true,
    }).start();
  }, [focused]);

  return (
    <View style={styles.tabIconContainer}>
      {focused && (
        <View style={styles.activeIndicator}>
          <LinearGradient
            colors={GRADIENTS.primary as [string, string, ...string[]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.activeIndicatorGradient}
          />
        </View>
      )}
      <Animated.View style={[styles.iconWrapper, { transform: [{ scale: scaleValue }] }]}>
        <View style={[styles.iconBackground, focused && styles.iconBackgroundFocused]}>
          {type === 'home' ? (
            <HomeIcon size={focused ? 24 : 22} color={focused ? COLORS.primary.aquaBlue : COLORS.text.muted} filled={focused} />
          ) : (
            <ProfileIcon size={focused ? 24 : 22} color={focused ? COLORS.primary.aquaBlue : COLORS.text.muted} filled={focused} />
          )}
        </View>
      </Animated.View>
      <Text style={[styles.tabLabel, focused && styles.tabLabelFocused]} numberOfLines={1}>{label}</Text>
    </View>
  );
};

// Main Tab Navigator
const MainTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon type="home" focused={focused} label="Home" />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon type="profile" focused={focused} label="Profile" />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Auth Stack (for logged out users)
const AuthStack: React.FC = () => (
  <Stack.Navigator 
    screenOptions={{ 
      headerShown: false,
      animation: 'fade',
    }}
  >
    <Stack.Screen name="Login" component={LoginScreen} />
  </Stack.Navigator>
);

// Main Stack (for logged in users)
const MainStack: React.FC = () => (
  <Stack.Navigator 
    screenOptions={{ 
      headerShown: false,
      animation: 'slide_from_right',
      animationDuration: 250,
    }}
  >
    <Stack.Screen name="MainTabs" component={MainTabNavigator} />
    <Stack.Screen 
      name="TrainingDetails" 
      component={TrainingDetailsScreen}
      options={{ animation: 'slide_from_bottom' }}
    />
    <Stack.Screen 
      name="CompetitionDetails" 
      component={CompetitionDetailsScreen}
      options={{ animation: 'slide_from_bottom' }}
    />
    <Stack.Screen 
      name="AnnouncementDetails" 
      component={AnnouncementDetailsScreen}
      options={{ animation: 'slide_from_bottom' }}
    />
    <Stack.Screen 
      name="GroupManagement" 
      component={GroupManagementScreen}
      options={{ animation: 'slide_from_right' }}
    />
    <Stack.Screen 
      name="CompetitionManagement" 
      component={CompetitionManagementScreen}
      options={{ animation: 'slide_from_right' }}
    />
    <Stack.Screen 
      name="CoachManagement" 
      component={CoachManagementScreen}
      options={{ animation: 'slide_from_right' }}
    />
    <Stack.Screen 
      name="AnnouncementManagement" 
      component={AnnouncementManagementScreen}
      options={{ animation: 'slide_from_right' }}
    />
    <Stack.Screen 
      name="CreateTraining" 
      component={CreateTrainingScreen}
      options={{ animation: 'slide_from_bottom' }}
    />
    <Stack.Screen 
      name="CreateCompetition" 
      component={CreateCompetitionScreen}
      options={{ animation: 'slide_from_bottom' }}
    />
  </Stack.Navigator>
);

// Root Navigator
const AppNavigator: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 24 : 16,
    left: 20,
    right: 20,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xxl,
    height: 64,
    paddingBottom: 0,
    paddingTop: 0,
    borderTopWidth: 0,
    ...SHADOWS.large,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: SPACING.xs,
    width: 70,
  },
  activeIndicator: {
    position: 'absolute',
    top: -SPACING.xs,
    width: 32,
    height: 3,
    borderRadius: BORDER_RADIUS.round,
    overflow: 'hidden',
  },
  activeIndicatorGradient: {
    flex: 1,
    borderRadius: BORDER_RADIUS.round,
  },
  iconWrapper: {
    marginBottom: 2,
  },
  iconBackground: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  iconBackgroundFocused: {
    backgroundColor: COLORS.accent.lightAqua,
  },
  tabLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.text.muted,
    fontWeight: '600',
  },
  tabLabelFocused: {
    color: COLORS.primary.aquaBlue,
    fontWeight: '800',
  },
});

export default AppNavigator;
