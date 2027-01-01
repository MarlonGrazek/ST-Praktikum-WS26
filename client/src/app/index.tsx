/*
    Login Page
    Authentication is either via dummy values or request to a test server
    (see ClientOrchestrator.BLOCK_WEB_REQUESTS and debugValues)

    The needed data for further screens (at the moment username) is passed via URL-parameters.
    Storage of the security tokens is called by ClientOrchestrator and handled by
    TokenStorage.
    When it is clear what further data needs to be stored, it will be done in
    ClientOrchestrator.handleLogin(). The URL-parameters can also be removed then.
*/

import { useState } from "react";
import {
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { globalStyles } from '@/styles/global';
import { handleLogin } from "@/services/ClientOrchestrator";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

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
            <TouchableOpacity
                style={globalStyles.button}
                onPress={() => {handleLogin(username, password)}}
            >
                <Text style={globalStyles.buttonText}>Einloggen</Text>
            </TouchableOpacity>
        </View>
    );
};


export default Login;
