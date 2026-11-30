import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/constants/Colors';
import { useThemeColors } from '@/hooks/use-theme-colors';
import PrimaryButton from './PrimaryButton';

/** `light`: feste helle Farben, z. B. über der immer weissen WebView. */
export function LoadingView({ light = false }: { light?: boolean }) {
  const themeColors = useThemeColors();
  const colors = light ? Colors.light : themeColors;
  return (
    <View style={[styles.center, { backgroundColor: colors.background }]}>
      <ActivityIndicator size="large" color={colors.primary} accessibilityLabel="Lädt" />
    </View>
  );
}

export function ErrorView({ message, onRetry }: { message?: string; onRetry?: () => void }) {
  const colors = useThemeColors();
  return (
    <View style={[styles.center, { backgroundColor: colors.background }]} accessibilityLiveRegion="polite">
      <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Das hat nicht geklappt</Text>
      <Text style={[styles.message, { color: colors.subtle }]}>
        {message ?? 'Prüfe deine Internetverbindung und versuche es nochmals.'}
      </Text>
      {onRetry ? <PrimaryButton title="Nochmals versuchen" onPress={onRetry} /> : null}
    </View>
  );
}

export function EmptyView({ message }: { message: string }) {
  const colors = useThemeColors();
  return (
    <View style={[styles.center, { backgroundColor: colors.background }]}>
      <Text style={[styles.message, { color: colors.subtle }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 8, textAlign: 'center' },
  message: { fontSize: 16, textAlign: 'center', marginBottom: 20 },
});
