import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button, Input } from '../../components';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS, ANIMATION } from '../../constants/theme';
import { useAuth } from '../../context/AuthContext';

const { width } = Dimensions.get('window');

const LoginScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const { login, register, isLoading } = useAuth();

  const logoScale = React.useRef(new Animated.Value(0)).current;
  const formOpacity = React.useRef(new Animated.Value(0)).current;
  const formTranslateY = React.useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(formOpacity, {
        toValue: 1,
        duration: 600,
        delay: 200,
        useNativeDriver: true,
      }),
      Animated.timing(formTranslateY, {
        toValue: 0,
        duration: 600,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleSubmit = async () => {
    if (isLogin) {
      await login(email || 'user@swim.com', password || 'password123');
    } else {
      await register(email || 'user@swim.com', password || 'password123', name || 'Swimmer', 'user');
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.primary.aquaBlue, COLORS.primary.softCyan, COLORS.accent.electricAqua]}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            {/* Animated Logo */}
            <Animated.View style={[styles.logoSection, { transform: [{ scale: logoScale }] }]}>
              <View style={styles.logoContainer}>
                <Text style={styles.logoIcon}>🏊</Text>
                <View style={styles.ripple1} />
                <View style={styles.ripple2} />
              </View>
              <Text style={styles.appName}>SwimClub</Text>
              <Text style={styles.tagline}>Dive into Excellence</Text>
            </Animated.View>

            {/* Form Card with Animation */}
            <Animated.View style={[styles.formCard, { opacity: formOpacity, transform: [{ translateY: formTranslateY }] }]}>
              <View style={styles.tabSwitcher}>
                <Button
                  title="Sign In"
                  variant={isLogin ? 'primary' : 'secondary'}
                  onPress={() => setIsLogin(true)}
                  style={styles.tabButton}
                  size="small"
                />
                <Button
                  title="Sign Up"
                  variant={!isLogin ? 'primary' : 'secondary'}
                  onPress={() => setIsLogin(false)}
                  style={styles.tabButton}
                  size="small"
                />
              </View>

              <View style={styles.formContent}>
                {!isLogin && (
                  <View>
                    <Input
                      label="Full Name"
                      placeholder="Enter your full name"
                      value={name}
                      onChangeText={setName}
                      autoCapitalize="words"
                    />
                  </View>
                )}

                <Input
                  label="Email"
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <Input
                  label="Password"
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />

                <Button
                  title={isLogin ? 'Sign In' : 'Create Account'}
                  onPress={handleSubmit}
                  loading={isLoading}
                  fullWidth
                  size="large"
                  style={styles.submitButton}
                />
              </View>
            </Animated.View>

            <View style={styles.bottomSpacer} />
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.xxl,
    paddingTop: SPACING.huge,
    paddingBottom: SPACING.xxl,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: SPACING.xxxl,
  },
  logoContainer: {
    width: 130,
    height: 130,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
    ...SHADOWS.glow,
  },
  logoIcon: {
    fontSize: 70,
  },
  ripple1: {
    position: 'absolute',
    width: 155,
    height: 155,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  ripple2: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  appName: {
    fontSize: FONTS.sizes.display,
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: SPACING.xs,
    letterSpacing: -1,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  tagline: {
    fontSize: FONTS.sizes.lg,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.xxl + 8,
    padding: SPACING.xxl,
    paddingTop: SPACING.xl,
    ...SHADOWS.large,
  },
  tabSwitcher: {
    flexDirection: 'row',
    backgroundColor: COLORS.background.main,
    borderRadius: BORDER_RADIUS.xl,
    padding: SPACING.xs + 2,
    marginBottom: SPACING.xl,
  },
  tabButton: {
    flex: 1,
  },
  formContent: {
    gap: SPACING.sm,
  },
  submitButton: {
    marginTop: SPACING.xxl,
  },
  bottomSpacer: {
    height: SPACING.xxl,
  },
});

export default LoginScreen;
