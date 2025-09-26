/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

const App = () => {
  return (
    <View style={styles.view}>
      <Text style={styles.text}>Hello Mykyta!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffcc80',
  },
  text: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
});

export default App;
