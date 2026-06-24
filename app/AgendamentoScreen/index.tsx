import React from 'react'; // Importa o React para usar JSX
import { Redirect } from 'expo-router'; // Importa redirecionamento de rota do Expo Router
import AgendamentoScreen from '../../src/screens/AgendamentoScreen'; // Importa o componente da tela de agendamento
import { useSession } from '../../src/context/SessionContext'; // Importa contexto de sessão para verificar login

export default function AgendamentoScreenRoute() { // Componente de rota para a tela de agendamento
  const { loggedIn } = useSession(); // Obtém o estado de login do usuário

  if (!loggedIn) {
    return <Redirect href="/LoginScreen" />; // Se não estiver logado, redireciona para login
  }

  return <AgendamentoScreen />; // Se estiver logado, renderiza a tela de agendamento
}
