import React, { useLayoutEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import PrimaryButton from '@/components/ui/PrimaryButton';
import { ErrorView, LoadingView } from '@/components/ui/StateView';
import { useThemeColors } from '@/hooks/use-theme-colors';
import Section from '@/components/ui/Section';
import { Spacing, Typography } from '@/constants/Colors';
import fetchInfoData, { Info } from '../../../services/box/infoService';

const pad = (n: number) => String(n).padStart(2, '0');

function formatInfoDateTime(info: Info): string {
  let dateTime = '';
  if (info.von) {
    dateTime = `${pad(info.von.getDate())}.${pad(info.von.getMonth() + 1)}.${info.von.getFullYear()} ${pad(info.von.getHours())}:${pad(info.von.getMinutes())}`;
  }
  if (info.bis) {
    dateTime = `${dateTime} - ${pad(info.bis.getHours())}:${pad(info.bis.getMinutes())}`;
  }
  return dateTime;
}

export default function InfoBox() {
  const { parentStufe, title } = useLocalSearchParams<{ parentStufe: string; title: string }>();
  const colors = useThemeColors();
  const navigation = useNavigation();

  useLayoutEffect(() => {
    if (title) {
      navigation.setOptions({ title });
    }
  }, [navigation, title]);

  const { data: info, isPending, isError, error, refetch } = useQuery({
    queryKey: ['chaeschtlizettel', parentStufe, title],
    queryFn: () => fetchInfoData(parentStufe, title),
    enabled: !!parentStufe && !!title,
  });

  if (isPending) return <LoadingView />;
  if (isError) return <ErrorView message={error.message} onRetry={() => refetch()} />;

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.content}>
      <Text accessibilityRole="header" maxFontSizeMultiplier={1.5} style={[Typography.title, { color: colors.text }]}>
        {info.stufe}
      </Text>
      {info.aktuell ? (
        <>
          <Text style={[Typography.meta, styles.date, { color: colors.accent }]}>{formatInfoDateTime(info)}</Text>
          {info.wo ? <Section title="Treffpunkt">{info.wo}</Section> : null}
          {info.infos ? <Section title="Infos">{info.infos}</Section> : null}
          {info.mitnehmen ? <Section title="Mitnehmen">{info.mitnehmen}</Section> : null}
          <View style={styles.button}>
            <PrimaryButton title="Abmelden" onPress={() => dropOutButtonClicked(info)} />
          </View>
        </>
      ) : (
        <Section title="Infos">{info.infos ?? ''}</Section>
      )}
    </ScrollView>
  );
}

function dropOutButtonClicked(info: Info) {
  router.push({
    pathname: '/box/dropout',
    params: {
      stufe: info.stufe,
      aktuell: info.aktuell.toString(),
      infos: info.infos,
      von: info.von?.toISOString(),
      bis: info.bis?.toISOString(),
      wo: info.wo,
      mit: info.mitnehmen,
      email: info.email,
    },
  });
}

const styles = StyleSheet.create({
  content: { padding: Spacing.md, paddingBottom: Spacing.lg * 2 },
  date: { marginTop: Spacing.sm },
  button: { marginTop: Spacing.lg, alignItems: 'center' },
});
