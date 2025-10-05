import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import FAB from "../components/FAB";

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [stored, setStored] = useState<string | null>(null);
  const [operator, setOperator] = useState<string | null>(null);

  const handleKey = (key: string) => {
    if (/^[0-9.]$/.test(key)) {
      setDisplay((prev) => (prev === "0" && key !== "." ? key : prev + key));
    } else if (["+", "-", "*", "/"].includes(key)) {
      setStored(display);
      setDisplay("0");
      setOperator(key);
    } else if (key === "C") {
      setDisplay("0");
      setStored(null);
      setOperator(null);
    } else if (key === "DEL") {
      setDisplay((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
    } else if (key === "+/-") {
      setDisplay((prev) => (prev.startsWith("-") ? prev.slice(1) : "-" + prev));
    } else if (key === "%") {
      setDisplay((prev) => (parseFloat(prev) / 100).toString());
    } else if (key === "=" && operator && stored !== null) {
      try {
        const result = eval(`${stored}${operator}${display}`);
        setDisplay(result.toString());
        setStored(null);
        setOperator(null);
      } catch {
        setDisplay("Error");
      }
    }
  };

  const rows = [
    ["C", "DEL", "+/-", "/"],
    ["7", "8", "9", "*"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "%", "="],
  ];

  return (
    <View style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display}</Text>
      </View>

      <View style={styles.buttonsContainer}>
        {rows.map((row, i) => (
          <View key={i} style={styles.row}>
            {row.map((b) => (
              <FAB
                key={b}
                label={b}
                onKey={handleKey}
                size={70}
                bg={
                  ["C", "DEL", "+/-"].includes(b)
                    ? "#ff9500"
                    : ["+", "-", "*", "/", "%", "="].includes(b)
                    ? "#1e90ff"
                    : "#2f2f2f"
                }
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "flex-end",
    paddingBottom: 30,
  },
  displayContainer: {
    minHeight: 120,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingHorizontal: 20,
  },
  displayText: {
    color: "#fff",
    fontSize: 64,
    fontWeight: "300",
  },
  buttonsContainer: {
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
});
