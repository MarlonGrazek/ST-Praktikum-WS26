/*
    Main file for handling functionalities that go beyond the scope of the UI
*/

import { router } from "expo-router"
import { Alert, Platform } from "react-native";

import { postLogin, postLogout } from "./WebRequests";
import { LoginResponse, WebErrorMessage } from "./types";
import { debugLoginResponse, debugWebErrorMessage } from "./debugValues";
import {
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
            await failLogin(failedTokenSave);
            return;
        }

        // potentially store account and other information
        // to be done later when it is clear what is needed

        if (DEBUG) {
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
        await failLogin(response);
    }
}

/**
 * Calls Logout-Web-Request if BLOCK_WEB_REQUESTS is false.
 * 
 * Displays error messages (if any) if in Debug mode.
 */
async function doPostLogout(): Promise<void> {
    if (!BLOCK_WEB_REQUESTS) {
        const logoutResult: string | WebErrorMessage = await postLogout();
        if (DEBUG && typeof logoutResult !== "string") {
            // debug mode and case: WebErrorMessage was returned
            // no display of error to user as the user cannot do something about the error
            showAlert("Error " + logoutResult.status, logoutResult.message);
        }
    }
}

/**
 * This function is only to be called from the Login Screen and no other screen.
 */
async function failLogin(response: WebErrorMessage): Promise<void> {
    await doPostLogout();
    wipeLocalKeys();

    //////////////////////////////
    // TODO: better display of error in UI
    //////////////////////////////

    showAlert("Error " + response.status, response.message);
}

export const handleLogout = async () => {
    await doPostLogout();
    wipeLocalKeys();
    router.replace("/");
}