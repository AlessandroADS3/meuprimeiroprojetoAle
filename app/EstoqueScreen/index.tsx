import React from 'react'; // Importa o React para usar JSX
import { Redirect } from 'expo-router'; // Importa redirecionamento do Expo Router
import EstoqueScreen from '../../src/screens/EstoqueScreen'; // Importa o componente da tela de estoque
import { useSession } from '../../src/context/SessionContext'; // Importa contexto de sessão para verificar login

export default function EstoqueScreenRoute() { // Componente de rota para a tela de estoque
  const { loggedIn } = useSession(); // Verifica se o usuário está logado

  if (!loggedIn) {
    return <Redirect href="/LoginScreen" />; // Se não estiver logado, redireciona para a tela de login
  }

  return <EstoqueScreen />; // Renderiza o componente de estoque quando estiver logado
}
