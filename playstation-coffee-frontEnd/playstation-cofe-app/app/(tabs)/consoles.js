import { useRouter } from 'expo-router';
import api from '../../src/services/api';
import Color from '../../assets/cor/Color';
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import ConsoleCard from '../../src/components/console.card';
import SessionAlertCard from '../../src/components/session.card';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ConsolesScreen() {
  const [consoles, setConsoles] = useState([]);
  const router = useRouter();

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
    if (status === 'AVAILABLE') return Color.status.available;
    if (status === 'IN_USE') return Color.status.in_use;
    return Color.status.maintenance;
  };

  const getStatusLabel = (status) => {
    if (status === 'AVAILABLE') return 'Disponível';
    if (status === 'IN_USE') return 'Em Uso';
    return 'Manutenção';
  };
  const handleOnFinishSession =  async (item) => {
    try {
      const active = item.Sessions || [];
      if (active.length > 0) {
        Alert.alert('Console em Uso', 'Deseja finalizar a sessão?', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Finalizar', onPress: async () => {
            await api.patch(`/api/sessions/${active[0].id}/finish`);
            loadConsoles();
        }}
      ]); 
      }
    } catch {  Alert.alert('Erro', 'Não foi possível finalizar'); }
  };

  const handlePress = (item) => {
    
    console.log(item.status);
    if (item.status === 'AVAILABLE') {
      router.push({ pathname: '/session', params: { consoleId: item.id, consoleName: item.name, consoleType: item.type } });
    } else if (item.status === 'IN_USE') {
      <SessionAlertCard onFinish={ handleOnFinishSession(item)} />
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={consoles}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          //componente de cartão para cada console, mostrando nome, tipo e status
          <ConsoleCard
            name={item.name}
            type={item.type}
            status={item.status}
            getStatusColor={() => getStatusColor(item.status)}
            getStatusLabel={() => getStatusLabel(item.status)}
            handlePress={() => handlePress(item)}
          />
        )}
        onRefresh={loadConsoles}
        refreshing={false}
      />
    </View>
  ); 
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Color.primary, padding: 16 },
  card: { backgroundColor: Color.secondary, borderRadius: 12, padding: 16, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  
});
