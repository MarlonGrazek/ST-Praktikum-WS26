/*
    Main file for handling functionalities that go beyond the scope of the UI
*/

import { router } from "expo-router"
import { Alert, Platform } from "react-native";

import { postLogin } from "./WebRequests";
import { LoginResponse, WebErrorMessage } from "./types";
import { debugLoginResponse, debugWebErrorMessage } from "./debugValues";
import { getAccessToken, saveAccessToken, wipeLocalKeys } from "./TokenStorage";


////////////////////////////////////////////////////////////
// if this is true, no web requests will be sent
const BLOCK_WEB_REQUESTS: boolean = true;
////////////////////////////////////////////////////////////

const DEBUG: boolean = true;


export function showAlert(message: string) {
    if (Platform.OS === 'web') {
        window.alert(message);
    } else {
        Alert.alert(message);
    }
}

export const handleLogin = async (username: string, password: string) => {
    let response: LoginResponse | WebErrorMessage;
    if (BLOCK_WEB_REQUESTS) {
        response = debugLoginResponse();
    } else {
        response = await postLogin(username, password, "deviceId");
    }

    if ("accessToken" in response) {
        // case: response is successful LoginResponse
        // weird type guard,
        // see https://www.xjavascript.com/blog/typescript-check-type-of-variable/

        try {
            await saveAccessToken(response.accessToken);
        } catch (error) {
            const failedTokenSave: WebErrorMessage = {
                status: 999,
                message: "The accessToken could not be stored.",
                details: null
            }
            failLogin(failedTokenSave);
            return;
        }

        //////////////////////////////
        // TODO: store Account into Context or similar
        //////////////////////////////

        if (DEBUG) {
            showAlert("accessToken: \"" + await getAccessToken() + "\"")
            showAlert("out from Login: " + JSON.stringify(response));
            showAlert(
                username + " ist mit Passwort \"" + password + "\" erfolgreich eingeloggt"
            );
        }
        router.replace({
            pathname: "/home",
            params: { username: username },
        })
    } else {
        // case: response is unsuccessful WebErrorMessage
        failLogin(response);
    }
}

function failLogin(response: WebErrorMessage): void {
    //////////////////////////////
    // TODO: better display of error in UI
    //////////////////////////////

    showAlert("Error " + response.status + ": " + response.message);
}

export const handleLogout = () => {
    // showAlert("Erfolgreich ausgeloggt!");
    wipeLocalKeys();
    router.replace("/");
}