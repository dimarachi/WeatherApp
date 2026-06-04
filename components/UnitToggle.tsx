import { TouchableOpacity, Text } from "react-native";

export default function UnitToggle({ unit, setUnit }: any) {
  return (
    <TouchableOpacity onPress={() => setUnit(unit === "C" ? "F" : "C")}>
      <Text>Switch to °{unit === "C" ? "F" : "C"}</Text>
    </TouchableOpacity>
  );
}