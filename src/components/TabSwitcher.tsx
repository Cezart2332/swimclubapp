import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, BORDER_RADIUS, SHADOWS, GRADIENTS } from '../constants/theme';

interface Tab {
  key: string;
  label: string;
  icon?: string;
}

interface TabSwitcherProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (key: string) => void;
}

const TabSwitcher: React.FC<TabSwitcherProps> = ({ tabs, activeTab, onTabChange }) => {
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                onPress={() => onTabChange(tab.key)}
                activeOpacity={0.8}
                style={styles.tabWrapper}
              >
                {isActive ? (
                  <LinearGradient
                    colors={GRADIENTS.primary as [string, string, ...string[]]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.tab, styles.activeTab, SHADOWS.button]}
                  >
                    {tab.icon && <Text style={styles.tabIcon}>{tab.icon}</Text>}
                    <Text style={[styles.tabText, styles.activeTabText]}>{tab.label}</Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.tab}>
                    {tab.icon && <Text style={styles.tabIcon}>{tab.icon}</Text>}
                    <Text style={styles.tabText}>{tab.label}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background.main,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.lg,
  },
  innerContainer: {
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.xxl,
    padding: SPACING.xs + 2,
    ...SHADOWS.medium,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xs,
    gap: SPACING.xs,
  },
  tabWrapper: {
    marginRight: SPACING.xs,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg + 4,
    borderRadius: BORDER_RADIUS.xl,
    backgroundColor: 'transparent',
  },
  activeTab: {
    backgroundColor: COLORS.primary.aquaBlue,
  },
  tabIcon: {
    fontSize: FONTS.sizes.md,
    marginRight: SPACING.sm,
  },
  tabText: {
    fontSize: FONTS.sizes.md,
    fontWeight: '700',
    color: COLORS.text.secondary,
  },
  activeTabText: {
    color: COLORS.white,
  },
});

export default TabSwitcher;
