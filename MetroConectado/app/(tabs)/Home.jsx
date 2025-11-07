import { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import LoadingScreen from '../../components/LoadingScreen';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 300000);
  }, []);

  if (loading) return (<LoadingScreen />);

  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-white text-2xl font-bold">Conteúdo carregado!</Text>
    </View>
  );
}
