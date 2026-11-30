import React, { useRef } from 'react';
import { Linking, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { ErrorView, LoadingView } from './StateView';

export default function AppWebView({ uri }: { uri: string }) {
  const ref = useRef<React.ComponentRef<typeof WebView>>(null);
  return (
    <WebView
      ref={ref}
      style={styles.container}
      // Die Seiten auf cevi-uster.ch kennen keinen Dark Mode: immer hell darstellen.
      forceDarkOn={false}
      source={{ uri }}
      startInLoadingState
      pullToRefreshEnabled
      // tel:, mailto: und andere Schemas öffnet das System; Webseiten bleiben im WebView.
      onShouldStartLoadWithRequest={(request) => {
        if (/^(https?|about|data|blob):/i.test(request.url)) return true;
        Linking.openURL(request.url).catch(() => {});
        return false;
      }}
      renderLoading={() => <LoadingView light />}
      renderError={() => <ErrorView onRetry={() => ref.current?.reload()} />}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
});
