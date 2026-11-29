import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BORDER_RADIUS } from '@/constants/Colors';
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
          <ActivityIndicator color="white" />
        ) : (
          <>
            {icon ? <Ionicons name={icon} size={20} color="white" style={styles.icon} /> : null}
            <Text style={styles.title}>{title}</Text>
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
    paddingHorizontal: 20,
    borderRadius: BORDER_RADIUS,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dimmed: { opacity: 0.6 },
  content: { flexDirection: 'row', alignItems: 'center', flexShrink: 1 },
  icon: { marginRight: 8 },
  title: { color: 'white', fontSize: 16, fontWeight: '600', textAlign: 'center', flexShrink: 1 },
});
