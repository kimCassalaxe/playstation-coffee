import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ConsoleCard(pro){
  return(
    <TouchableOpacity style={styles.card} onPress={() => pro.handlePress()}>
      <View>
        <Text style={styles.consoleName}>{pro.name}</Text>
        <Text style={styles.consoleType}>{pro.type}</Text>
      </View>
      <View style={[styles.badge, { backgroundColor: pro.getStatusColor() }]}>
      <Text style={styles.badgeText}>{pro.getStatusLabel()}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#16213e', borderRadius: 12, padding: 16, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  consoleName: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  consoleType: { color: '#888', fontSize: 14, marginTop: 4 },
  badge: { borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' }
});