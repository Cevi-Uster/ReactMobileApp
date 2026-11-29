import React, { useLayoutEffect, useRef, useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import validator from 'validator';
import Checkbox from '@/components/ui/Checkbox';
import PrimaryButton from '@/components/ui/PrimaryButton';
import { useThemeColors } from '@/hooks/use-theme-colors';
import URLs from '../../../constants/URLs';
import { Spacing, Typography } from '@/constants/Colors';
import { fetchWithTimeout } from '../../../services/http';

const SUBJECT = 'ich möchte mich für das nächste Programm abmelden';

export default function DropOut() {
  const { stufe, email } = useLocalSearchParams<Record<string, string>>();
  const navigation = useNavigation();

  useLayoutEffect(() => {
    if (stufe) {
      navigation.setOptions({ title: stufe });
    }
  }, [navigation, stufe]);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <DropOutForm stufe={stufe} destinationEmail={email} />
    </KeyboardAvoidingView>
  );
}

function DropOutForm({ stufe, destinationEmail }: { stufe?: string; destinationEmail?: string }) {
  const colors = useThemeColors();
  const [isSending, setIsSending] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [acceptance, setAcceptance] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; acceptance?: string }>({});
  const emailRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const messageRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const inputStyle = (hasError: boolean) => [
    styles.input,
    { color: colors.text, borderColor: hasError ? colors.error : colors.inputBorder, backgroundColor: colors.card },
  ];

  function validateData() {
    const next: typeof errors = {};
    if (!senderName.trim()) next.name = 'Bitte gib deinen Namen ein.';
    if (!validator.isEmail(senderEmail.trim())) next.email = 'Bitte gib eine gültige E-Mailadresse ein.';
    if (!acceptance) next.acceptance = 'Bitte stimme der Datenverwendung zu.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function sendData() {
    const formData = new FormData();
    formData.append('_wpcf7', '1510');
    formData.append('_wpcf7_unit_tag', 'wpcf7-f1510-p286-o2');
    formData.append('destination-email', destinationEmail || '');
    formData.append('your-name', senderName.trim());
    formData.append('your-email', senderEmail.trim().toLowerCase());
    formData.append('your-subject', SUBJECT);
    formData.append('your-message', message);
    formData.append('acceptance', acceptance.toString());

    // Kein Content-Type setzen: fetch ergänzt die multipart-Boundary selbst.
    const response = await fetchWithTimeout(URLs.DROP_OFF_FORM_URL, { method: 'POST', body: formData });
    if (!response.ok) {
      throw new Error(`Serverfehler (${response.status})`);
    }
    return (await response.json()) as { status: string; message: string };
  }

  async function handleSubmit() {
    if (isSending || !validateData()) {
      return;
    }
    setIsSending(true);
    try {
      const json = await sendData();
      if (json.status === 'mail_sent') {
        Alert.alert('Gesendet', 'Vielen Dank für deine Abmeldung.', [{ text: 'Ok', onPress: () => router.back() }], {
          cancelable: true,
          onDismiss: () => router.back(),
        });
      } else {
        Alert.alert('Senden fehlgeschlagen', `Nachricht: ${json.message}`);
      }
    } catch (error) {
      Alert.alert('Fehler beim Senden!', error instanceof Error ? error.message : String(error));
    } finally {
      setIsSending(false);
    }
  }

  return (
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
      <Text accessibilityRole="header" maxFontSizeMultiplier={1.5} style={[Typography.title, { color: colors.text }]}>
        Abmeldung
      </Text>
      <Text style={[Typography.body, styles.intro, { color: colors.subtle }]}>
        für das nächste Programm der Stufe {stufe}
      </Text>

      <Text style={[Typography.label, styles.label, { color: colors.text }]}>Dein Name *</Text>
      <TextInput
        accessibilityLabel="Dein Name"
        style={inputStyle(!!errors.name)}
        placeholder="Vor- und Nachname"
        placeholderTextColor={colors.subtle}
        autoComplete="name"
        textContentType="name"
        returnKeyType="next"
        onSubmitEditing={() => emailRef.current?.focus()}
        onChangeText={(t) => {
          setSenderName(t);
          setErrors((e) => ({ ...e, name: undefined }));
        }}
        value={senderName}
      />
      {errors.name ? <Text style={[styles.error, { color: colors.error }]}>{errors.name}</Text> : null}

      <Text style={[Typography.label, styles.label, { color: colors.text }]}>Deine E-Mailadresse *</Text>
      <TextInput
        ref={emailRef}
        accessibilityLabel="Deine E-Mailadresse"
        style={inputStyle(!!errors.email)}
        placeholder="name@beispiel.ch"
        placeholderTextColor={colors.subtle}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        textContentType="emailAddress"
        autoCorrect={false}
        returnKeyType="next"
        onSubmitEditing={() => messageRef.current?.focus()}
        onChangeText={(t) => {
          setSenderEmail(t);
          setErrors((e) => ({ ...e, email: undefined }));
        }}
        value={senderEmail}
      />
      {errors.email ? <Text style={[styles.error, { color: colors.error }]}>{errors.email}</Text> : null}

      <Text style={[Typography.label, styles.label, { color: colors.text }]}>Deine Nachricht</Text>
      <TextInput
        ref={messageRef}
        accessibilityLabel="Deine Nachricht (optional)"
        style={[inputStyle(false), styles.multiline]}
        placeholder="z.B. Grund der Abmeldung (optional)"
        placeholderTextColor={colors.subtle}
        onChangeText={setMessage}
        onBlur={Keyboard.dismiss}
        value={message}
        multiline
      />

      <Checkbox
        checked={acceptance}
        onToggle={() => {
          setAcceptance(!acceptance);
          setErrors((e) => ({ ...e, acceptance: undefined }));
        }}
        label="Ich stimme zu, dass meine Angaben für diese Abmeldung an die Stufenleitung gesendet werden."
      />
      {errors.acceptance ? <Text style={[styles.error, { color: colors.error }]}>{errors.acceptance}</Text> : null}
      <Text
        accessibilityRole="link"
        style={[Typography.body, styles.privacy, { color: colors.accent }]}
        onPress={() => router.push('/dataprotectionpolicy')}
      >
        Datenschutzerklärung lesen
      </Text>

      <View style={styles.button}>
        <PrimaryButton title="Senden" onPress={handleSubmit} loading={isSending} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: Spacing.md, paddingBottom: Spacing.lg * 2 },
  intro: { marginTop: Spacing.xs },
  label: { marginTop: Spacing.md, marginBottom: Spacing.xs },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    minHeight: 48,
    fontSize: 16,
    paddingHorizontal: 12,
  },
  multiline: { minHeight: 110, textAlignVertical: 'top', paddingTop: 12 },
  error: { marginTop: Spacing.xs, fontSize: 14 },
  privacy: { textDecorationLine: 'underline', marginBottom: Spacing.sm },
  button: { marginTop: Spacing.md, alignItems: 'center' },
});
