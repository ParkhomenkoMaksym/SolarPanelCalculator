/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StyleSheet, View, Text, ImageBackground } from 'react-native';

const App = () => {
  return (
<ImageBackground
      source={require("./images/SolarPanel.jpg")} // local image
      style={styles.background}
      resizeMode="cover" // or "contain", "stretch", "repeat", "center"
    >
      <View style={styles.overlay}>
        <Text style={styles.text}>Hello, World!</Text>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
    background: {
        flex: 1, // full screen
        justifyContent: "center",
        alignItems: "center",
      },
      overlay: {
        backgroundColor: "rgba(0,0,0,0.4)", // optional overlay
        padding: 20,
        borderRadius: 10,
      },
      text: {
        color: "#fff",
        fontSize: 24,
        fontWeight: "bold",
      },
});

export default App;
