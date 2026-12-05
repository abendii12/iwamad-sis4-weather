import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { Theme, useTheme } from '../theme';

export function RecentList() {
  const theme = useTheme();
  const styles = makeStyles(theme);
  const router = useRouter();
  const { recent, remove } = useRecentSearches();

  return (
    <View style={styles.box}>
      <Text style={styles.heading}>Recent searches</Text>
      <Text style={styles.hint}>Tap to search again, long-press to remove</Text>

      {recent.length === 0 && <Text style={styles.hint}>No recent searches yet</Text>}

      {recent.map((city) => (
        <Pressable
          key={city}
          style={({ pressed }) => (pressed ? styles.rowPressed : styles.row)}
          onPress={() => router.push(`/weather/${encodeURIComponent(city)}`)}
          onLongPress={() => remove(city)}
        >
          <Text style={styles.city}>{city}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function makeStyles(theme: Theme) {
  const row = {
    minHeight: 48,
    justifyContent: 'center' as const,
    paddingHorizontal: 14,
    borderRadius: theme.radius,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.card,
  };

  return StyleSheet.create({
    box: {
      marginTop: 12,
      gap: 8,
    },
    heading: {
      fontFamily: theme.font.family,
      fontSize: theme.font.body,
      fontWeight: 'bold',
      color: theme.colors.text,
    },
    hint: {
      fontFamily: theme.font.family,
      fontSize: theme.font.small,
      color: theme.colors.muted,
    },
    row,
    rowPressed: {
      ...row,
      opacity: 0.6,
    },
    city: {
      fontFamily: theme.font.family,
      fontSize: theme.font.body,
      color: theme.colors.text,
    },
  });
}
