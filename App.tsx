import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import MarketScreen from './src/screens/marketScreen';
import colors from './src/colors/colors';

const App = () => {
  return (
    <View style={styles.container}>
      <MarketScreen />
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    backgroundColor: colors.bg,
    flex: 1,
  },
});
