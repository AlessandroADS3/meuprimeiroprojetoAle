import React from 'react'; // Importa o React para usar JSX
import { Redirect, useRouter } from 'expo-router'; // Importa redirecionamento e roteador do Expo Router
import ChangePasswordScreen from '../../src/screens/ChangePasswordScreen'; // Importa o componente da tela de alterar senha
import { useSession } from '../../src/context/SessionContext'; // Importa contexto de sessão para verificar login

export default function ChangePasswordScreenRoute() { // Componente de rota para a tela de alterar senha
  const router = useRouter(); // Objeto de navegação para trocar telas
  const { loggedIn } = useSession(); // Verifica se o usuário está logado

  if (!loggedIn) {
    return <Redirect href="/LoginScreen" />; // Se não estiver logado, redireciona para login
  }

  return <ChangePasswordScreen onBack={() => router.replace('/(tabs)/HomeScreen')} />; // Renderiza a tela de alterar senha com callback de voltar
}
