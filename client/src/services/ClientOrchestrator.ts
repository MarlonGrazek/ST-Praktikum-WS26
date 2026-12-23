import { router } from "expo-router"
import { Alert, Platform } from "react-native";

export function showAlert(message: string) {
    if (Platform.OS === 'web') {
        window.alert(message);
    } else {
        Alert.alert(message);
    }
}

export const handleLogin = (username: string, password: string) => {

    // some logic to check validity

    showAlert(username + " ist mit Passwort \"" + password + "\" erfolgreich eingeloggt");
    router.replace({
        pathname: "/home",
        params: { username: username },
    })
}

export const handleLogout = () => {
    showAlert("Erfolgreich ausgeloggt!");
    router.replace("/");
}