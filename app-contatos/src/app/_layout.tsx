// src/app/_layout.tsx
import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Contatos' }} />
      <Stack.Screen name="add-contact" options={{ title: 'Adicionar Contato' }} />
    </Stack>
  );
}