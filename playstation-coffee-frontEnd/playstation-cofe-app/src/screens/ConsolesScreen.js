import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export default function ConsolesScreen({ navigation }) {
  const [consoles, setConsoles] = useState([]);

  useEffect(() => {
    loadConsoles();
  }, []);

  const loadConsoles = async () => {
    try {
      const id = await AsyncStorage.getItem('establishmentId');
      const res = await api.get(`/api/consoles/${id}`);
      setConsoles(res.data);
    } catch {
      Alert.alert('Erro', 'Não foi possível carregar os consoles');
    }
  };

  const getStatusColor = (status) => {
    if (status === 'AVAILABLE') return '#2ecc71';
    if (status === 'IN_USE') return '#e94560';
    return '#f39c12';
  };

  const getStatusLabel = (status) => {
    if (status === 'AVAILABLE') return 'Disponível';
    if (status === 'IN_USE') return 'Em Uso';
    return 'Manutenção';
  };

  const handleConsolePress = (item) => {
    if (item.status === 'AVAILABLE') {
      navigation.navigate('Session', { console: item });
    } else if (item.status === 'IN_USE') {
      Alert.alert('Console em Uso', 'Deseja finalizar a sessão?', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Finalizar', onPress: () => finishSession(item) }
      ]);
    }
  };

  const finishSession = async (item) => {
    try {
      const activeSessions = item.Sessions || [];
      if (activeSessions.length > 0) {
        await api.patch(`/api/sessions/${activeSessions[0].id}/finish`);
        loadConsoles();
      }
    } catch {
      Alert.alert('Erro', 'Não foi possível finalizar a sessão');
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={consoles}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => handleConsolePress(item)}>
            <View style={styles.cardLeft}>
              <Text style={styles.consoleName}>{item.name}</Text>
              <Text style={styles.consoleType}>{item.type}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
              <Text style={styles.statusText}>{getStatusLabel(item.status)}</Text>
            </View>
          </TouchableOpacity>
        )}
        refreshing={false}
        onRefresh={loadConsoles}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e', padding: 16 },
  card: { backgroundColor: '#16213e', borderRadius: 12, padding: 16, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardLeft: { flex: 1 },
  consoleName: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  consoleType: { color: '#888', fontSize: 14, marginTop: 4 },
  statusBadge: { borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  statusText: { color: '#fff', fontSize: 12, fontWeight: 'bold' }
});
