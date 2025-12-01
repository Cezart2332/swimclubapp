import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle, Animated, StyleProp } from 'react-native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  variant?: 'default' | 'highlighted' | 'outlined' | 'gradient';
  padding?: 'none' | 'small' | 'medium' | 'large';
}

const Card: React.FC<CardProps> = ({
  children,
  title,
  subtitle,
  onPress,
  style,
  variant = 'default',
  padding = 'medium',
}) => {
  const scaleValue = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (onPress) {
      Animated.spring(scaleValue, {
        toValue: 0.98,
        useNativeDriver: true,
      }).start();
    }
  };

  const handlePressOut = () => {
    if (onPress) {
      Animated.spring(scaleValue, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }).start();
    }
  };

  const getPadding = () => {
    switch (padding) {
      case 'none':
        return 0;
      case 'small':
        return SPACING.md;
      case 'large':
        return SPACING.xxl;
      default:
        return SPACING.lg;
    }
  };

  const getCardStyle = () => {
    switch (variant) {
      case 'highlighted':
        return {
          backgroundColor: COLORS.accent.lightAqua,
          borderLeftColor: COLORS.primary.aquaBlue,
          borderLeftWidth: 4,
        };
      case 'outlined':
        return {
          backgroundColor: COLORS.white,
          borderColor: COLORS.primary.softCyan,
          borderWidth: 1.5,
        };
      case 'gradient':
        return {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.primary.softCyan,
          borderTopWidth: 3,
        };
      default:
        return {
          backgroundColor: COLORS.white,
        };
    }
  };

  const content = (
    <Animated.View
      style={[
        styles.card,
        getCardStyle(),
        SHADOWS.medium,
        { padding: getPadding(), transform: [{ scale: scaleValue }] },
        style,
      ]}
    >
      {(title || subtitle) && (
        <View style={styles.header}>
          {title && <Text style={styles.title}>{title}</Text>}
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      )}
      <View style={styles.content}>{children}</View>
    </Animated.View>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.95}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: BORDER_RADIUS.xxl,
    overflow: 'hidden',
  },
  header: {
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '700',
    color: COLORS.text.primary,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text.secondary,
    marginTop: SPACING.xs,
  },
  content: {},
});

export default Card;
