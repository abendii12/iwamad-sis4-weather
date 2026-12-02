import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Theme, useTheme } from '../src/theme';

export default function NotFoundScreen() {
  const theme = useTheme();
  const styles = makeStyles(theme);

  return (
    <View style={styles.center}>
      <Text style={styles.heading}>Page not found</Text>
      <Link href="/" style={styles.link}>
        Go home
      </Link>
    </View>
  );
}

function makeStyles(theme: Theme) {
  return StyleSheet.create({
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      gap: 12,
    },
    heading: {
      fontFamily: theme.font.family,
      fontSize: theme.font.title,
      fontWeight: 'bold',
      color: theme.colors.text,
    },
    link: {
      fontFamily: theme.font.family,
      fontSize: theme.font.body,
      color: theme.colors.primary,
      textDecorationLine: 'underline',
    },
  });
}
