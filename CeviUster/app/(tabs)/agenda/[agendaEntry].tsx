import React, { useEffect, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { decode } from 'html-entities';
import LocalCalendarModalComponent from '../../../components/local-calendar-modal-component';
import PrimaryButton from '@/components/ui/PrimaryButton';
import { ErrorView, LoadingView } from '@/components/ui/StateView';
import { Calendar, CalendarEventInput, addCalendarEvent } from '../../../services/agenda/localCalendarService';
import { fetchJson } from '../../../services/http';
import URLs from '../../../constants/URLs';
import Section from '@/components/ui/Section';
import { Spacing, Typography } from '@/constants/Colors';
import { useThemeColors } from '@/hooks/use-theme-colors';
import { EventDates, formatEventDateTime, formatEventDescription } from '../../../utils/eventUtils';

interface EventDetails extends EventDates, CalendarEventInput {
  image?: { url: string; height: number; width: number };
}

export default function AgendaEntryScreen() {
  const { agendaEntry } = useLocalSearchParams<{ agendaEntry: string }>();
  const eventId = Number(agendaEntry);
  const colors = useThemeColors();
  const navigation = useNavigation();
  const { width } = useWindowDimensions();

  const [isVisibleCalendars, setIsVisibleCalendars] = useState(false);

  const { data: event, isPending, isError, error, refetch } = useQuery({
    queryKey: ['event', { eventId }],
    queryFn: () => fetchJson<EventDetails>(`${URLs.AGENDA_BASE_URL}events/${eventId}`),
  });

  useEffect(() => {
    navigation.setOptions({ title: event?.title ? decode(event.title) : 'Anlass' });
  }, [navigation, event?.title]);

  const closeLocalCalendarModal = () => setIsVisibleCalendars(false);

  const saveEvent = (calendar: Calendar) => {
    if (!event) return;
    addCalendarEvent(
      event,
      calendar,
      () => {
        Alert.alert('Gespeichert', 'Der Kalendereintrag wurde gespeichert.', [
          { text: 'OK', onPress: closeLocalCalendarModal },
        ]);
      },
      (e) => {
        Alert.alert('Fehler', `Fehler beim Speichern im Kalender: ${e.message}`, [
          { text: 'OK', onPress: closeLocalCalendarModal },
        ]);
      }
    );
  };

  if (isPending) return <LoadingView />;
  if (isError) return <ErrorView message={error.message} onRetry={() => refetch()} />;

  const imageWidth = width - 2 * Spacing.md;
  const imageHeight =
    event.image?.height && event.image?.width
      ? Math.round(event.image.height * (imageWidth / event.image.width))
      : 0;

  const description = formatEventDescription(event.description || '');
  const venue = decode(event.venue?.venue ?? '');

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.content}>
      <LocalCalendarModalComponent
        isVisible={isVisibleCalendars}
        closeModal={closeLocalCalendarModal}
        handleCalendarSelected={saveEvent}
        label="Kalender wählen"
      />
      <Text accessibilityRole="header" maxFontSizeMultiplier={1.5} style={[Typography.title, { color: colors.text }]}>
        {decode(event.title)}
      </Text>
      <Text style={[Typography.meta, styles.date, { color: colors.accent }]}>{formatEventDateTime(event)}</Text>
      {venue ? <Section title="Treffpunkt">{venue}</Section> : null}
      {description ? <Section title="Infos">{description}</Section> : null}
      {event.image?.url ? (
        <Image
          accessibilityIgnoresInvertColors
          style={styles.image}
          source={{ uri: event.image.url }}
          resizeMode="contain"
          width={imageWidth}
          height={imageHeight}
        />
      ) : null}
      <View style={styles.button}>
        <PrimaryButton title="Im Kalender speichern" icon="save-outline" onPress={() => setIsVisibleCalendars(true)} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: Spacing.md, paddingBottom: Spacing.lg * 2 },
  date: { marginTop: Spacing.sm },
  image: { marginTop: Spacing.lg },
  button: { marginTop: Spacing.lg, alignItems: 'center' },
});
