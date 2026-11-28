import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Spacing, Typography } from '@/constants/Colors';
import { useThemeColors } from '@/hooks/use-theme-colors';

type Props = {
  title?: string;
  /** Text oder eigene Inhalte. */
  children: React.ReactNode;
};

/** Abschnitt einer Detailseite: Überschrift mit Abstand und Fliesstext. */
export default function Section({ title, children }: Props) {
  const colors = useThemeColors();
  return (
    <View style={styles.section}>
      {title ? (
        <Text accessibilityRole="header" style={[Typography.heading, styles.heading, { color: colors.text }]}>
          {title}
        </Text>
      ) : null}
      {typeof children === 'string' ? (
        <Text selectable style={[Typography.body, { color: colors.text }]}>
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: Spacing.lg },
  heading: { marginBottom: Spacing.xs },
});
