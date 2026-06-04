import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";

export default function AddLocationScreen({ navigation }: any) {

  const [city, setCity] = useState("");

  return (
    <View style={styles.container}>

      <Text>Add New Location</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter city"
        value={city}
        onChangeText={setCity}
      />

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.button}
      >
        <Text>Save</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    borderWidth: 1,
    width: 200,
    margin: 10,
    padding: 8,
  },
  button: {
    backgroundColor: "#ddd",
    padding: 10,
  },
});