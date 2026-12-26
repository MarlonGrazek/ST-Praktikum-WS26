/*
    Main file for handling functionalities that go beyond the scope of the UI
*/

import { router } from "expo-router"
import { Alert, Platform } from "react-native";
import { postLogin } from "./WebRequests";
import { LoginResponse, WebErrorMessage } from "./types";
import { debugLoginResponse, debugWebErrorMessage } from "./debugValues";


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
    let response: LoginResponse | WebErrorMessage;
    if (DEBUG) {
        response = debugWebErrorMessage();
    } else {
        response = await postLogin(username, password, "deviceId");
    }

    if ("accessToken" in response) {
        // case: response is successful LoginResponse
        // weird type guard,
        // see https://www.xjavascript.com/blog/typescript-check-type-of-variable/

        //////////////////////////////
        // TODO: store tokens
        //////////////////////////////

        //////////////////////////////
        // TODO: store Account into Context or similar
        //////////////////////////////

        showAlert("out from Login: " + JSON.stringify(response));
        showAlert(username + " ist mit Passwort \"" + password + "\" erfolgreich eingeloggt");
        router.replace({
            pathname: "/home",
            params: { username: username },
        })
    } else {
        // case: response is unsuccessful WebErrorMessage

        //////////////////////////////
        // TODO: better display of error in UI
        //////////////////////////////

        showAlert("Error " + response.status + ": " + response.message);
    }
}

export const handleLogout = () => {
    // showAlert("Erfolgreich ausgeloggt!");
    router.replace("/");
}