import { registerRootComponent } from 'expo';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';
import Login from './src/pages/login';

function Index() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Login />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
registerRootComponent(Index);