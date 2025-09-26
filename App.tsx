/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Button, ImageBackground } from 'react-native';

const App = () => {
    const [name, setName] = useState('');

    const handlePress = () => {
        alert(`Hello, ${name || 'stranger'}!`);
      };

  return (
<ImageBackground
      source={require("./images/SolarPanel.jpg")} // local image
      style={styles.background}
      resizeMode="cover" // or "contain", "stretch", "repeat", "center"
    >
      <View style={styles.overlay}>
        <Text style={styles.text}>Hello, World!</Text>

        {/* Text Input */}
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          placeholderTextColor="#ccc"
          value={name}
          onChangeText={setName}
        />
        {/* Button */}
        <View style={styles.button}>
          <Button title="Say Hello" onPress={handlePress} />
        </View>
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
        width: '80%',
      },
      text: {
        color: "#fff",
        fontSize: 26,
        fontWeight: "bold",
        textAlign: 'center',
        marginBottom: 20,
      },
      input: {
          backgroundColor: '#fff',
          borderRadius: 5,
          padding: 10,
          marginBottom: 15,
        },
        button: {
          marginTop: 10,
        },
});

export default App;
