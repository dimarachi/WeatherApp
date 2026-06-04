import { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import WeatherCard from "../components/WeatherCard";
import UnitToggle from "../components/UnitToggle";
import { ImageBackground } from "react-native";

export default function HomeScreen({ navigation }: any) {

  const [unit, setUnit] = useState("C");
  const [temp, setTemp] = useState(0);
  const [condition, setCondition] = useState("Loading...");
  const [city, setCity] = useState("Calgary");

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    try {
      // FREE API (no key needed alternative simulation)
      const data = {
        temp: 20,
        condition: "Cloudy"
      };

      setTemp(data.temp);
      setCondition(data.condition);
    } catch (error) {
      console.log(error);
    }
  };

  const displayTemp =
    unit === "C"
      ? temp
      : Math.round((temp * 9) / 5 + 32);

  return (
    <ImageBackground
    
  source={{
    uri: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368"
  }}
  style={styles.container}
  resizeMode="cover"
>
    <View style={styles.overlay} />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AddLocation")}
      >
        <Text>{city}</Text>
      </TouchableOpacity>

      <WeatherCard
        temp={displayTemp}
        unit={unit}
        condition={condition}
      />

      <UnitToggle unit={unit} setUnit={setUnit} />

    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    position: "absolute",
    top: 60,
    backgroundColor: "#ddd",
    padding: 10,
  },
  overlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: "rgba(0,0,0,0.4)",
},
});