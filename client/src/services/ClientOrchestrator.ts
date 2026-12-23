/*
    Main file for handling functionalities that go beyond the scope of the UI
*/

import { router } from "expo-router"
import { Alert, Platform } from "react-native";
import { postLogin } from "./WebRequests";
import { LoginResponse } from "./types";


////////////////////////////////////////////////////////////
// if this is true, no web requests will be sent
const DEBUG: boolean = true;
////////////////////////////////////////////////////////////


export function showAlert(message: string) {
    if (Platform.OS === 'web') {
        window.alert(message);
    } else {
        Alert.alert(message);
    }
}

export const handleLogin = async (username: string, password: string) => {

    // some logic to check validity

    let returnedFromLogin: LoginResponse = {
        accessToken: "accessToken",
        refreshToken: "refreshToken",
        account: {
            accountID: "accountID",
            username: username,
            klarname: "klarname",
            accountTyp: "SCHUELER"
        }
    };
    if (!DEBUG) {
        try {
            returnedFromLogin = JSON.parse(await postLogin(username, password, "deviceID"));
        } catch(error) {
            // TODO: add some logic
        }
    }

    // save received tokens with Expo SecureStore

    showAlert("out from Login: " + JSON.stringify(returnedFromLogin));
    showAlert(username + " ist mit Passwort \"" + password + "\" erfolgreich eingeloggt");
    router.replace({
        pathname: "/home",
        params: { username: username },
    })
}

export const handleLogout = () => {
    // showAlert("Erfolgreich ausgeloggt!");
    router.replace("/");
}