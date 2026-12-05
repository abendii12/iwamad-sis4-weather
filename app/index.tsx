import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { RecentList } from '../src/components/RecentList';
import { Theme, useTheme } from '../src/theme';

export default function HomeScreen() {
  const theme = useTheme();
  const styles = makeStyles(theme);
  const router = useRouter();
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');

  function search() {
    const city = text.trim();
    if (city === '') {
      setMessage('Type a city name first');
      return;
    }
    setMessage('');
    router.push(`/weather/${encodeURIComponent(city)}`);
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Weather Forecast</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={(value) => {
            setText(value);
            setMessage('');
          }}
          onSubmitEditing={search}
          placeholder="City, e.g. Almaty"
          placeholderTextColor={theme.colors.muted}
          returnKeyType="search"
          autoCorrect={false}
        />
        <Pressable style={styles.button} onPress={search}>
          <Text style={styles.buttonText}>Search</Text>
        </Pressable>
      </View>

      {message !== '' && <Text style={styles.message}>{message}</Text>}

      <RecentList />
    </ScrollView>
  );
}

function makeStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      padding: 20,
      gap: 12,
    },
    title: {
      fontFamily: theme.font.family,
      fontSize: theme.font.title,
      fontWeight: 'bold',
      color: theme.colors.text,
    },
    row: {
      flexDirection: 'row',
      gap: 8,
    },
    input: {
      flex: 1,
      minHeight: 48,
      paddingHorizontal: 14,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.radius,
      backgroundColor: theme.colors.card,
      color: theme.colors.text,
      fontFamily: theme.font.family,
      fontSize: theme.font.body,
    },
    button: {
      minHeight: 48,
      justifyContent: 'center',
      paddingHorizontal: 18,
      borderRadius: theme.radius,
      backgroundColor: theme.colors.primary,
    },
    buttonText: {
      color: theme.colors.onPrimary,
      fontFamily: theme.font.family,
      fontSize: theme.font.body,
      fontWeight: 'bold',
    },
    message: {
      color: theme.colors.error,
      fontFamily: theme.font.family,
      fontSize: theme.font.small,
    },
  });
}
