import React from 'react';
import { Redirect, useRouter } from 'expo-router';
import IntroScreen from '../../src/screens/IntroScreen';
import { useSession } from '../../src/context/SessionContext';

export default function IntroScreenRoute() {
  // Hook de navegação do Expo Router para controlar mudanças de tela
  const router = useRouter();

  // Estado da sessão que informa se o usuário está logado e registra
  // se a tela de introdução já foi vista.
  const { loggedIn, markIntroSeen } = useSession();

  // Se o usuário já está autenticado, redireciona diretamente para a
  // página principal do aplicativo.
  if (loggedIn) {
    return <Redirect href="/(tabs)/HomeScreen" />;
  }

  // Renderiza a tela de introdução com ações de login, cadastro e pular.
  return (
    <IntroScreen
      onLogin={() => {
        // Marca que o usuário já viu a introdução
        markIntroSeen();
        // Navega para a tela de login
        router.push('/LoginScreen');
      }}
      onRegister={() => {
        markIntroSeen();
        // Navega para a tela de cadastro
        router.push('/CadastroScreen');
      }}
      onSkip={() => {
        markIntroSeen();
        // Substitui a rota atual por login para não permitir voltar à intro
        router.replace('/LoginScreen');
      }}
    />
  );
}
