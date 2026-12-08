import React from "react";
import { View, Text } from "react-native";

// Title with optional smaller text underneath
export default function Header({ title, subtitle }) {
  return (
    <View>
      <Text>{title}</Text>
      {subtitle ? <Text>{subtitle}</Text> : null}
    </View>
  );
}
