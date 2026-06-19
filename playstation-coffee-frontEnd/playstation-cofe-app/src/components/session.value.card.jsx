import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Color from "../../assets/cor/Color";

export default function SessionValueCard(pro){
  return(
    <TouchableOpacity key={pro.d} style={[styles.durationBtn, pro.duration === pro.d && styles.durationBtnActive]} onPress={() => pro.setDuration(pro.d)}>
      <Text style={[styles.durationText, pro.duration === pro.d && styles.durationTextActive]}>{pro.d} min</Text>
      <Text style={[styles.priceText, pro.duration === pro.d && styles.durationTextActive]}>{pro.PRICES} Kz</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
durations: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  durationBtn: { backgroundColor: '#16213e', borderRadius: 8, padding: 16, flex: 1, minWidth: '45%', alignItems: 'center' },
  durationBtnActive: { backgroundColor: Color.accent },
  durationText: { color: '#888', fontSize: 18, fontWeight: 'bold' },
  durationTextActive: { color: '#fff' },
  priceText: { color: '#888', fontSize: 12, marginTop: 4 },
});