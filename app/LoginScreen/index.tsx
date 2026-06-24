import React from 'react';
import { Redirect, useRouter } from 'expo-router';
import LoginScreen from '../../src/screens/LoginScreen';
import { useSession } from '../../src/context/SessionContext';

export default function LoginScreenRoute() {
  // Hook de navegação do Expo Router para controlar as rotas
  const router = useRouter();

  // Estado de sessão com informações de login e funções de autenticação
  const { loggedIn, login, markIntroSeen } = useSession();

  // Se o usuário já está logado, não mostra a tela de login.
  // Redireciona para a tela principal de abas.
  if (loggedIn) {
    return <Redirect href="/(tabs)/HomeScreen" />;
  }

  // Renderiza o componente de login e fornece callbacks para as ações.
  return (
    <LoginScreen
      onLogin={() => {
        // Marca que a introdução foi vista antes de seguir para o app.
        markIntroSeen();
        // Executa a lógica de login no contexto de sessão.
        login();
        // Substitui a rota atual pela tela principal para não voltar ao login.
        router.replace('/(tabs)/HomeScreen');
      }}
      onBack={() =>
        // Volta para a tela de introdução quando o usuário clica em voltar.
        router.push('/IntroScreen')
      }
      onRegister={() => {
        markIntroSeen();
        // Navega para a tela de cadastro de novos usuários.
        router.push('/CadastroScreen');
      }}
      onForgotPassword={() =>
        // Navega para a tela de recuperação de senha.
        router.push('/ForgotPasswordScreen')
      }
    />
  );
}
