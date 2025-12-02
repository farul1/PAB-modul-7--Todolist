import { registerRootComponent } from "expo";
import { BackHandler } from "react-native";
import App from "./App";

if (!BackHandler.removeEventListener) {
  BackHandler.removeEventListener = () => {};
}

// Register app
registerRootComponent(App);
