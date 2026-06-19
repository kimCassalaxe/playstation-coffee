import { Stack, useRouter, useSegments } from 'expo-router';
import { AuthProvider, useAuth } from '../src/context/AuthContext';
import { useEffect } from 'react';
import { initDatabase } from '../src/database/db';

function RootLayoutNav() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    initDatabase();
  }, []);

  useEffect(() => {
    if (loading) return;

    const inTabsGroup = segments[0] === '(tabs)';
    const first = segments[0] || '';
    // rotas permitidas fora do grupo (tabs) mesmo com user logado
    const allowedOutsideTabs = ['session'];



    if (user && !inTabsGroup) {
      if (!allowedOutsideTabs.includes(first)) {
        router.replace('/(tabs)');
      }
    } else if (!user && inTabsGroup) {

      router.replace('/login');
    }
  }, [user, loading, segments]);

  if (loading) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="login" />
      <Stack.Screen
        name="session"
        options={{
          headerShown: true,
          title: 'Sessão de Jogo',
          headerStyle: { backgroundColor: '#1a1a2e' },
          headerTintColor: '#fff'
        }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}
