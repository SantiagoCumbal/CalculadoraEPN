import React, { memo } from "react";
import {
  Pressable,
  PressableProps,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";
import { vibrate } from "./HAPTICS"; // 👈 importa tu módulo (ajusta la ruta si está en otra carpeta)

export interface FABProps
  extends Omit<PressableProps, "onPress" | "children" | "style"> {
  label: string;
  onKey: (label: string) => void;
  size?: number;
  bg?: string;
  color?: string;
  style?: ViewStyle;
}

const FAB = memo(function FAB({
  label,
  onKey,
  size = 64,
  bg = "#2f2f2f",
  color = "#ffffff",
  style,
  ...rest
}: FABProps) {
  return (
    <Pressable
      onPress={() => {
        vibrate("light"); // 👈 vibra cada vez que se presiona
        onKey(label);     // 👈 luego ejecuta la acción normal del botón
      }}
      android_ripple={{ color: "rgba(255,255,255,0.15)", borderless: false }}
      style={[
        styles.base,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: bg },
        style,
      ]}
      {...rest}
    >
      <Text style={[styles.label, { color, fontSize: Math.min(24, size * 0.4) }]}>
        {label}
      </Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    margin: 6,
  },
  label: {
    fontWeight: "600",
  },
});

export default FAB;
