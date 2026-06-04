import { View, Text, StyleSheet } from "react-native";

export default function WeatherCard({ temp, unit, condition }: any) {
  return (
    <View style={styles.card}>
      <Text style={styles.temp}>{temp}°{unit}</Text>
      <Text>{condition}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
  },
  temp: {
    fontSize: 40,
    fontWeight: 'bold',
  },
});