import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  Animated,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS, GRADIENTS } from '../constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
  fullWidth = false,
  icon,
  iconPosition = 'left',
}) => {
  const scaleValue = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          paddingVertical: SPACING.sm + 4,
          paddingHorizontal: SPACING.lg + 4,
          borderRadius: BORDER_RADIUS.lg,
        };
      case 'large':
        return {
          paddingVertical: SPACING.lg + 4,
          paddingHorizontal: SPACING.xxl,
          borderRadius: BORDER_RADIUS.xxl,
        };
      default:
        return {
          paddingVertical: SPACING.md + 6,
          paddingHorizontal: SPACING.xxl,
          borderRadius: BORDER_RADIUS.xl,
        };
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'small':
        return FONTS.sizes.sm;
      case 'large':
        return FONTS.sizes.lg;
      default:
        return FONTS.sizes.md;
    }
  };

  const getTextColor = () => {
    if (disabled) return COLORS.gray;
    switch (variant) {
      case 'primary':
        return COLORS.white;
      case 'secondary':
        return COLORS.primary.aquaBlue;
      case 'outline':
        return COLORS.primary.aquaBlue;
      case 'ghost':
        return COLORS.primary.aquaBlue;
      case 'danger':
        return COLORS.white;
      default:
        return COLORS.white;
    }
  };

  const sizeStyles = getSizeStyles();

  const renderContent = () => (
    <View style={styles.contentContainer}>
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <View style={styles.iconLeft}>{icon}</View>
          )}
          <Text
            style={[
              styles.text,
              { color: getTextColor(), fontSize: getFontSize() },
              textStyle,
            ]}
          >
            {title}
          </Text>
          {icon && iconPosition === 'right' && (
            <View style={styles.iconRight}>{icon}</View>
          )}
        </>
      )}
    </View>
  );

  if (variant === 'primary' && !disabled) {
    return (
      <Animated.View
        style={[
          { transform: [{ scale: scaleValue }] },
          fullWidth && styles.fullWidth,
          style,
        ]}
      >
        <TouchableOpacity
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          disabled={disabled || loading}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={GRADIENTS.primary as [string, string, ...string[]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.button, sizeStyles, SHADOWS.button]}
          >
            {renderContent()}
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  const getButtonStyle = () => {
    const baseStyle: ViewStyle = { ...sizeStyles };
    switch (variant) {
      case 'primary':
        return { ...baseStyle, backgroundColor: COLORS.lightGray };
      case 'secondary':
        return { ...baseStyle, backgroundColor: COLORS.accent.lightAqua };
      case 'outline':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
          borderWidth: 2,
          borderColor: disabled ? COLORS.lightGray : COLORS.primary.aquaBlue,
        };
      case 'ghost':
        return { ...baseStyle, backgroundColor: 'transparent' };
      case 'danger':
        return {
          ...baseStyle,
          backgroundColor: disabled ? COLORS.lightGray : COLORS.danger,
          ...SHADOWS.button,
        };
      default:
        return baseStyle;
    }
  };

  return (
    <Animated.View
      style={[
        { transform: [{ scale: scaleValue }] },
        fullWidth && styles.fullWidth,
        style,
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        activeOpacity={0.7}
        style={[styles.button, getButtonStyle(), disabled && { opacity: 0.5 }]}
      >
        {renderContent()}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  fullWidth: {
    width: '100%',
  },
  iconLeft: {
    marginRight: SPACING.sm,
  },
  iconRight: {
    marginLeft: SPACING.sm,
  },
});

export default Button;
