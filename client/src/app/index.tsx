/*
    Login Page
    There is currently no authentication -> connection to server missing

    The needed data for further screens (at the moment username) is passed via URL-parameters.
    Something like Contexts would be good for the future.
*/

import { useState } from "react";
import {
    Alert,
    Platform,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { globalStyles } from '@/styles/global';
import { router } from "expo-router";

export function showAlert(message: string) {
    if (Platform.OS === 'web') {
        window.alert(message);
    } else {
        Alert.alert(message);
    }
}

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {

        // some logic to check validity

        showAlert(username + " ist mit Passwort \"" + password + "\" erfolgreich eingeloggt");
        router.replace({
            pathname: "/home",
            params: { username: username },
        })
    }

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.pageTitle}>Login 🎉🖕</Text>
            <Text style={globalStyles.smallText}>
                Ja, die Emojis sind unverzichtbar für den Erfolg des Projekts... :)
            </Text>
            <Text style={globalStyles.inputTitle}>Benutzername:</Text>
            <TextInput style={globalStyles.input}
                placeholder="Benutzername"
                onChangeText={setUsername}
            />
            <Text style={globalStyles.inputTitle}>Passwort:</Text>
            <TextInput style={globalStyles.input}
                placeholder="Passwort"
                onChangeText={setPassword}
                secureTextEntry={true}  //zeigt nur Punkte bei der Eingabe an
            />
            <TouchableOpacity style={globalStyles.button} onPress={handleLogin}>
                <Text style={globalStyles.buttonText}>Einloggen</Text>
            </TouchableOpacity>
        </View>
    );
};


export default Login;
