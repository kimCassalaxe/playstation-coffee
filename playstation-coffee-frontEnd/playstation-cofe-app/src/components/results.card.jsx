import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ResultsCard(pro){
  return(
    <View style={[styles.card, { backgroundColor: pro.color }]}>
      <Text style={styles.cardNumber}>{pro.activeSessions}</Text>
      <Text style={styles.cardLabel}>{pro.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { 
    borderRadius: 12, 
    padding: 20, 
    flex: 1, 
    minWidth: '45%', 
    alignItems: 'center' 
  },
  cardNumber: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  cardLabel: { color: '#fff', fontSize: 12, marginTop: 4, textAlign: 'center' }

});