import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { getLoggedInUser } from './storage/authStorage';
import { ThemeProvider, useTheme } from './storage/themeContext';

import LoginScreen    from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen     from './screens/HomeScreen';
import AddTaskScreen  from './screens/AddTaskScreen';
import EditTaskScreen from './screens/EditTaskScreen';
import ProfileScreen  from './screens/ProfileScreen';
import StatsScreen    from './screens/StatsScreen';

const Stack = createStackNavigator();

function AppNavigator() {
  const { theme } = useTheme();
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const user = await getLoggedInUser();
    setInitialRoute(user ? 'Home' : 'Login');
  };

  if (!initialRoute) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.bg }}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{
          headerStyle:      { backgroundColor: theme.headerBg },
          headerTintColor:  theme.headerText,
          headerTitleStyle: { fontWeight: '700' },
          cardStyle:        { backgroundColor: theme.bg },
        }}
      >
        <Stack.Screen name="Login"    component={LoginScreen}    options={{ headerShown: false }} />
        <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Home"     component={HomeScreen}     options={{ headerShown: false }} />
        <Stack.Screen name="AddTask"  component={AddTaskScreen}  options={{ title: '➕ Add Task' }} />
        <Stack.Screen name="EditTask" component={EditTaskScreen} options={{ title: '✏️ Edit Task' }} />
        <Stack.Screen name="Profile"  component={ProfileScreen}  options={{ title: '👤 My Profile' }} />
        <Stack.Screen name="Stats"    component={StatsScreen}    options={{ title: '📊 Statistics' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppNavigator />
    </ThemeProvider>
  );
}