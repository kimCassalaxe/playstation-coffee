import { Alert } from "react-native";

export default function SessionAlertCard(pro){
  return(
    Alert.alert('Console em Uso', 'Deseja finalizar a sessão?', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Finalizar', onPress: () => pro.onFinish() }
    ])
  );
}
