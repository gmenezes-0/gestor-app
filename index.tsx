import { View, Text, StyleSheet } from 'react-native';

export default function GestorHome() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Painel do Gestor</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});