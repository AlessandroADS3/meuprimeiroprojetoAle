import React from 'react';
import { Redirect, useRouter } from 'expo-router';
import ForgotPasswordScreen from '../../src/screens/ForgotPasswordScreen';
import { useSession } from '../../src/context/SessionContext';

export default function ForgotPasswordScreenRoute() {
  // Hook de navegação do Expo Router para permitir voltar à tela anterior
  const router = useRouter();

  // Obtém o estado de sessão para saber se o usuário já está autenticado
  const { loggedIn } = useSession();

  // Se o usuário já está logado, não faz sentido mostrar a tela de recuperação
  // de senha. Redireciona para a tela principal do app.
  if (loggedIn) {
    return <Redirect href="/(tabs)/HomeScreen" />;
  }

  // Caso contrário, renderiza a tela de esqueci minha senha e passa a ação
  // de voltar para a navegação do roteador.
  return <ForgotPasswordScreen onBack={() => router.back()} />;
}
