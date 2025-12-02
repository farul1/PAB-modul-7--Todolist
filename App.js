import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeBaseProvider, Icon, Text } from "native-base";
import { FontAwesome5, MaterialIcons } from "@expo/vector-icons";
import { AboutScreen, TaskCompletedScreen, TaskScreen } from "./screens";

const Tab = createBottomTabNavigator();

/* ======================================================
   CUSTOM TAB NAVIGATOR
====================================================== */
const TabNavigator = () => {
  const insets = useSafeAreaInsets();

  const getTabIcon = (routeName) => {
    switch (routeName) {
      case "All Task Syafarul":
        return { icon: "tasks", lib: FontAwesome5 };
      case "Completed Syafarul":
        return { icon: "check-circle", lib: MaterialIcons };
      case "About Syafarul":
        return { icon: "info-circle", lib: FontAwesome5 };
      default:
        return { icon: "circle", lib: FontAwesome5 };
    }
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const { icon, lib } = getTabIcon(route.name);

        return {
          /* ICON */
          tabBarIcon: ({ focused, color }) => (
            <Icon
              as={lib}
              name={icon}
              size={6}
              color={focused ? "#0891b2" : color}
            />
          ),

          /* LABEL */
          tabBarLabel: ({ children, focused, color }) => (
            <Text
              color={focused ? "#0891b2" : color}
              fontSize={9}
              fontWeight={focused ? "600" : "400"}
              mb={1}
            >
              {children}
            </Text>
          ),

          /* TABBAR STYLE */
          tabBarStyle: {
            height: 58 + insets.bottom,
            paddingBottom: Math.max(insets.bottom, 8),
            paddingTop: 5,
            borderTopWidth: 0,
            elevation: 10,
            backgroundColor: "white",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.12,
            shadowRadius: 4,
          },

          tabBarActiveTintColor: "#0891b2",
          tabBarInactiveTintColor: "#6b7280",

          /* HEADER STYLE */
          headerStyle: { backgroundColor: "#0891b2" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        };
      }}
    >
      <Tab.Screen name="All Task Syafarul" component={TaskScreen} />
      <Tab.Screen name="Completed Syafarul" component={TaskCompletedScreen} />
      <Tab.Screen name="About Syafarul" component={AboutScreen} />
    </Tab.Navigator>
  );
};

/* ======================================================
   MAIN APP WRAPPER
====================================================== */
const App = () => {
  return (
    <SafeAreaProvider>
      <NativeBaseProvider>
        <NavigationContainer>
          <TabNavigator />
        </NavigationContainer>
      </NativeBaseProvider>
    </SafeAreaProvider>
  );
};

export default App;
