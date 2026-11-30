import React from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeColors } from '@/hooks/use-theme-colors';

type Props = {
  title: string;
  onPress: () => void;
  icon?: React.ComponentProps<typeof Ionicons>['name'];
  disabled?: boolean;
  loading?: boolean;
};

export default function PrimaryButton({ title, onPress, icon, disabled = false, loading = false }: Props) {
  const colors = useThemeColors();
  const inactive = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.buttonBackground },
        (pressed || inactive) && styles.dimmed,
      ]}
    >
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator color={colors.buttonText} />
        ) : (
          <>
            {icon ? <Ionicons name={icon} size={20} color={colors.buttonText} style={styles.icon} /> : null}
            <Text style={[styles.title, { color: colors.buttonText }]}>{title}</Text>
          </>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: 140,
    minHeight: 50,
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 999,
    // Kapsel mit feinem Lichtrand und weichem Schatten statt flacher Fläche.
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderColor: 'rgba(255,255,255,0.28)',
    ...Platform.select({
      ios: { shadowColor: '#001a40', shadowOpacity: 0.28, shadowRadius: 8, shadowOffset: { width: 0, height: 3 } },
      android: { elevation: 3 },
    }),
    justifyContent: 'center',
    alignItems: 'center',
  },
  dimmed: { opacity: 0.6 },
  content: { flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  icon: { marginRight: 8 },
  title: { fontSize: 16, fontWeight: '600', textAlign: 'center', flexShrink: 1 },
});
