/*
    Main file for handling functionalities that go beyond the scope of the UI
*/

import { router } from "expo-router"
import { Alert, Platform } from "react-native";

import { postLogin } from "./WebRequests";
import { LoginResponse, WebErrorMessage } from "./types";
import { debugLoginResponse, debugWebErrorMessage } from "./debugValues";
import {
    getAccessToken,
    getRefreshToken,
    saveAccessToken,
    saveRefreshToken,
    wipeLocalKeys,
} from "./TokenStorage";


////////////////////////////////////////////////////////////
// if this is true, no web requests will be sent
const BLOCK_WEB_REQUESTS: boolean = true;
////////////////////////////////////////////////////////////

const DEBUG: boolean = true;


export function showAlert(title: string, message: string) {
    if (Platform.OS === 'web') {
        window.alert(`${title}: ${message}`);
    } else {
        Alert.alert(title, message);
    }
}

/**
 * This function is only to be called from the Login Screen and no other screen.
 */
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
            // save relevant tokens
            await saveAccessToken(response.accessToken);
            await saveRefreshToken(response.refreshToken);
        } catch (error) {
            const failedTokenSave: WebErrorMessage = {
                status: 999,
                message: "The security tokens could not be stored.",
                details: null
            }
            failLogin(failedTokenSave);
            return;
        }

        //////////////////////////////
        // TODO: store Account into Context or similar
        //////////////////////////////

        if (DEBUG) {
            // Seems to not show more than 3 alerts.
            // If more are called, the oldest one is discarded.
            
            // showAlert("refreshToken", await getRefreshToken());
            // showAlert("accessToken", await getAccessToken())
            showAlert("out from Login", JSON.stringify(response));
            showAlert(
                "Erfolgreicher Login",
                username + " ist mit Passwort \"" + password + "\" eingeloggt"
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

/**
 * This function is only to be called from the Login Screen and no other screen.
 */
function failLogin(response: WebErrorMessage): void {
    wipeLocalKeys();

    //////////////////////////////
    // TODO: better display of error in UI
    //////////////////////////////

    showAlert("Error " + response.status, response.message);
}

export const handleLogout = () => {
    wipeLocalKeys();
    router.replace("/");
}