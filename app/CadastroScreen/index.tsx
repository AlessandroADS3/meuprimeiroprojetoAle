import React from 'react'; // Importa o React para usar JSX
import { Redirect, useRouter } from 'expo-router'; // Importa redirect e roteamento do Expo Router
import RegisterScreen from '../../src/screens/RegisterScreen'; // Importa o componente da tela de cadastro
import { useSession } from '../../src/context/SessionContext'; // Importa contexto de sessão para login e estado do intro

export default function CadastroScreenRoute() { // Componente de rota para a tela de cadastro
  const router = useRouter(); // Objeto de navegação para trocar telas
  const { loggedIn, markIntroSeen } = useSession(); // Verifica se o usuário está logado e marca o intro como visto

  if (loggedIn) {
    return <Redirect href="/(tabs)/HomeScreen" />; // Se já estiver logado, envia para a home
  }

  return (
    <RegisterScreen
      onRegister={() => {
        markIntroSeen(); // Marca que o usuário visualizou a introdução
        router.replace('/LoginScreen'); // Vai para a tela de login após cadastro
      }}
      onBack={() => router.back()} // Volta para a tela anterior
    />
  );
}
