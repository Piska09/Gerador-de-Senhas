import React from "react";
import { View } from "react-native";
import { StatusBar } from "expo-status-bar";

import styles from "./HomeStyle";
import { Logo } from "../../components/Logo/Logo";
import { Btn } from "../../components/Btn/Btn";

export default function Home() {
  return (
    <View style={styles.appContainer}>

      <View style={styles.logoContainer}>
        <Logo />
      </View>

      <View style={styles.inputContainer}>
        <Btn />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}