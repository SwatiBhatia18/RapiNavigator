import React from "react"
import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { useTheme, themeColor } from "react-native-rapi-ui"

import Home from "../screens/Home"
import About from "../screens/About"
import Profile from "../screens/Profile"
import SecondScreen from "../screens/SecondScreen"
import TabBarIcon from "../components/TabBarIcon"
import TabBarText from "../components/TabBarText"

const StackNavigator = createNativeStackNavigator()
const TabNavigator = createBottomTabNavigator()

const MainTabs = () => {
  const { isDarkmode } = useTheme()
  return (
    <TabNavigator.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: isDarkmode ? themeColor.dark : themeColor.white,
        },
      }}
    >
      <TabNavigator.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: ({ focused }) => (
            <TabBarText focused={focused} title="Home" />
          ),
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} icon="home" />
          ),
        }}
      />
      <TabNavigator.Screen
        options={{
          tabBarLabel: ({ focused }) => (
            <TabBarText focused={focused} title="About" />
          ),
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} icon="information-circle" />
          ),
        }}
        name="About"
        component={About}
      />
      <TabNavigator.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarLabel: ({ focused }) => (
            <TabBarText focused={focused} title="Profile" />
          ),
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} icon="person" />
          ),
        }}
      />
    </TabNavigator.Navigator>
  )
}

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <StackNavigator.Navigator screenOptions={{ headerShown: false }}>
        <StackNavigator.Screen name="MainTabs" component={MainTabs} />
        <StackNavigator.Screen name="SecondScreen" component={SecondScreen} />
      </StackNavigator.Navigator>
    </NavigationContainer>
  )
}

export default AppNavigator
