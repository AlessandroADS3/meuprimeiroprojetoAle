import React from 'react'; // Importa o React para usar JSX
import { Platform, StyleSheet, Text, View } from 'react-native'; // Importa componentes e APIs do React Native
import { Tabs, Redirect } from 'expo-router'; // Importa navegação de abas e redirecionamento do Expo Router
import { Ionicons } from '@expo/vector-icons'; // Importa ícones da biblioteca Ionicons
import { useSafeAreaInsets } from 'react-native-safe-area-context'; // Importa gancho para lidar com áreas seguras do dispositivo
import { useSession } from '../../src/context/SessionContext'; // Importa contexto de sessão para saber se o usuário está logado
import { useTheme } from '../../src/context/ThemeContext'; // Importa contexto de tema para usar cores e estilos definidos

function TabIcon({ name, focused, color, label }: { name: string; focused: boolean; color: string; label: string }) {
  return (
    <View style={styles.tabVisual}> {/* Container visual do ícone e do rótulo */}
      <View style={[styles.iconWrap, focused && styles.iconWrapFocused]}> {/* Caixa do ícone, com estilo especial quando está selecionado */}
        <Ionicons name={name as keyof typeof Ionicons.glyphMap} size={22} color={color} /> {/* Ícone exibido na aba */}
      </View>
      <Text style={[styles.tabLabel, { color }]} numberOfLines={1}> {/* Texto do rótulo da aba */}
        {label}
      </Text>
    </View>
  );
}

export default function TabsLayout() { // Componente principal do layout de abas
  const t = useTheme(); // Usa o tema atual para cores
  const { loggedIn } = useSession(); // Verifica se o usuário está logado
  const insets = useSafeAreaInsets(); // Obtém espaçamento seguro da tela

  if (!loggedIn) {
    return <Redirect href="/LoginScreen" />; // Se não estiver logado, redireciona para a tela de login
  }

  return (
    <Tabs
      screenOptions={() => ({ // Opções de estilo e comportamento para todas as abas
        headerShown: false, // Oculta o cabeçalho da tela
        tabBarShowLabel: false, // Não mostra rótulo padrão da aba
        tabBarStyle: {
          backgroundColor: t.bgCard, // Cor de fundo da barra de abas
          borderTopColor: t.border, // Cor da borda superior da barra
          borderTopWidth: 1, // Espessura da borda superior
          height: 76 + Math.max(insets.bottom, 10), // Altura da barra, incluindo área segura inferior
          paddingBottom: Math.max(insets.bottom, 10), // Espaçamento inferior para área segura
          paddingTop: 8, // Espaçamento superior
          overflow: 'visible', // Permite sombras aparecerem corretamente
          ...(Platform.OS === 'web'
            ? { boxShadow: '0px -8px 24px rgba(4, 10, 24, 0.14)' } // Sombra para web
            : {
                shadowColor: '#000', // Cor da sombra para dispositivos móveis
                shadowOffset: { width: 0, height: -4 },
                shadowOpacity: 0.1,
                shadowRadius: 12,
                elevation: 10,
              }),
        },
        tabBarItemStyle: { paddingTop: 2, paddingBottom: 2, justifyContent: 'center' }, // Estilo dos itens da barra de abas
        tabBarIconStyle: { marginTop: 0 }, // Ajuste do estilo do ícone da aba
        tabBarActiveTintColor: t.primary, // Cor usada quando a aba está ativa
        tabBarInactiveTintColor: t.textMuted, // Cor usada quando a aba está inativa
      })}
    >
      <Tabs.Screen
        name="HomeScreen/index" // Caminho para o componente da aba Home
        options={{
          title: 'Início', // Título da aba
          tabBarIcon: ({ focused, color }) => <TabIcon name="grid" focused={focused} color={color} label="Início" />, // Ícone personalizado da aba
        }}
      />
      <Tabs.Screen
        name="ClientesScreen/index" // Caminho para o componente da aba Clientes
        options={{
          title: 'Clientes',
          tabBarIcon: ({ focused, color }) => <TabIcon name="people" focused={focused} color={color} label="Clientes" />,
        }}
      />
      <Tabs.Screen
        name="OSScreen/index" // Caminho para o componente da aba OS
        options={{
          title: 'OS',
          tabBarIcon: ({ focused, color }) => <TabIcon name="construct" focused={focused} color={color} label="OS" />,
        }}
      />
      <Tabs.Screen
        name="FinanceiroScreen/index" // Caminho para o componente da aba Financeiro
        options={{
          title: 'Financeiro',
          tabBarIcon: ({ focused, color }) => <TabIcon name="wallet" focused={focused} color={color} label="Financeiro" />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({ // Estilos usados no componente TabIcon
  tabVisual: {
    alignItems: 'center', // Centraliza conteúdo horizontalmente
    justifyContent: 'center', // Centraliza conteúdo verticalmente
    minWidth: 68, // Largura mínima do item da aba
  },
  iconWrap: {
    width: 40,
    height: 32,
    borderRadius: 12, // Bordas arredondadas ao redor do ícone
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapFocused: {
    backgroundColor: 'rgba(110, 168, 254, 0.14)', // Fundo especial quando a aba está ativa
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4,
    lineHeight: 12,
    textAlign: 'center', // Texto centralizado abaixo do ícone
  },
});
