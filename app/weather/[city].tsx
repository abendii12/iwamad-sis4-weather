import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useCityWeather } from '../../src/api/useCityWeather';
import { describeWeather } from '../../src/lib/describeWeather';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';
import { Theme, useTheme } from '../../src/theme';

export default function WeatherScreen() {
  const theme = useTheme();
  const styles = makeStyles(theme);
  const { city } = useLocalSearchParams<{ city: string }>();
  const { data, isPending, isError, error, refetch, isRefetching } = useCityWeather(city ?? '');
  const { add } = useRecentSearches();

  useEffect(() => {
    if (data) add(data.city.name);
  }, [data]);

  if (isPending) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: city }} />
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.text}>Loading weather</Text>
      </View>
    );
  }

  if (isError && error.message === 'City not found') {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: city }} />
        <Text style={styles.heading}>City not found</Text>
        <Link href="/" style={styles.link}>
          Back to search
        </Link>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: city }} />
        <Text style={styles.heading}>Could not load the weather</Text>
        <Pressable style={styles.button} onPress={() => refetch()}>
          <Text style={styles.buttonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={() => {
            refetch();
          }}
          tintColor={theme.colors.primary}
        />
      }
    >
      <Stack.Screen options={{ title: data.city.name }} />
      <View style={styles.card}>
        <Text style={styles.heading}>{data.city.name}</Text>
        <Text style={styles.muted}>{data.city.country}</Text>
        <Text style={styles.temperature}>{Math.round(data.current.temperature)}°C</Text>
        <Text style={styles.text}>{describeWeather(data.current.code)}</Text>
        <Text style={styles.text}>Humidity {data.current.humidity}%</Text>
      </View>
      <Text style={styles.muted}>Pull down to refresh</Text>
    </ScrollView>
  );
}

function makeStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      padding: 20,
      gap: 12,
    },
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      gap: 12,
    },
    card: {
      alignItems: 'center',
      padding: 24,
      gap: 6,
      borderRadius: theme.radius,
      backgroundColor: theme.colors.card,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    heading: {
      fontFamily: theme.font.family,
      fontSize: theme.font.title,
      fontWeight: 'bold',
      color: theme.colors.text,
      textAlign: 'center',
    },
    temperature: {
      fontFamily: theme.font.family,
      fontSize: theme.font.huge,
      fontWeight: 'bold',
      color: theme.colors.primary,
    },
    text: {
      fontFamily: theme.font.family,
      fontSize: theme.font.body,
      color: theme.colors.text,
    },
    muted: {
      fontFamily: theme.font.family,
      fontSize: theme.font.small,
      color: theme.colors.muted,
      textAlign: 'center',
    },
    link: {
      fontFamily: theme.font.family,
      fontSize: theme.font.body,
      color: theme.colors.primary,
      textDecorationLine: 'underline',
    },
    button: {
      minHeight: 48,
      justifyContent: 'center',
      paddingHorizontal: 24,
      borderRadius: theme.radius,
      backgroundColor: theme.colors.primary,
    },
    buttonText: {
      color: theme.colors.onPrimary,
      fontFamily: theme.font.family,
      fontSize: theme.font.body,
      fontWeight: 'bold',
    },
  });
}
