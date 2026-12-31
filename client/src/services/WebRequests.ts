/*
    Functions for handling web requests
*/

import { getAccessToken } from "./TokenStorage";
import {
    LoginResponse,
    WebErrorMessage,
} from "./types";

/**
 * Something outside of your control went wrong.
 * Please try again later or contact the developers.
 */
const GENERIC_ERROR_MESSAGE: string = "Something outside of your control went wrong. Please try again later or contact the developers.";
const GENERIC_ERROR: WebErrorMessage = {
    status: 999,
    message: GENERIC_ERROR_MESSAGE,
    details: null,
}

// this will change regularly with the test servers
const GLOBAL_HOST = "https://demands-registration-can-offer.trycloudflare.com/api/v1";

/**
 * Generates the http-Header for the logout request (and potentially more)
 */
async function logoutHeader() {
    const accessToken: string = await getAccessToken();
    const auth: string = "Bearer " + accessToken;
    const header = {
        accept: "*/*",
        Authorization: auth,
    };
    return header;
}

/**
 * Generates a WebErrorMessage from a response.
 * 
 * This relies on the assumption, that the http error message actually has
 * the fields "message" and "details".
 * 
 * Returns error code 999 and the generic error text if the response is
 * not an agreed or standard error-code.
 */
async function getWebError(response: Response): Promise<WebErrorMessage> {
    try {
        const status: number = response.status;
        const responseJSON = await JSON.parse(await response.text());
        // ^ this line could fail if the response body is html or similar
        const message: string = responseJSON.message;
        const details: any = responseJSON.details;

        const webError: WebErrorMessage = {
            status: status,
            message: message,
            details: details,
        };
        return webError;
    } catch (error) {
        return GENERIC_ERROR;
    }
}

/**
 * Tries to log the user in.
 * 
 * @returns LoginResponse - a successful response
 * @returns WebErrorMessage - an unsuccessful response or other error
 */
export async function postLogin(
    username: string,
    password: string,
    deviceID: string,
): Promise<LoginResponse | WebErrorMessage> {
    const loginPath = "/auth/login"

    try {
        const response = await fetch(
            GLOBAL_HOST + loginPath, {
                method: "POST",
                headers: {
                    accept: "*/*",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                benutzername: username,
                passwort: password,
                deviceId: deviceID,
            })}
        );

        const responseText: string = await response.text()

        if (response.ok) {
            // Status 200 handling
            const responseData: LoginResponse = JSON.parse(responseText);
            return responseData;
        } else {
            // Error Handling
            return getWebError(response);
        }
    } catch (error) {
        // custom error handling
        // either due to networking problems (fetch failed)
        // or because some response wasn't in JSON format
        return GENERIC_ERROR;
    }
}

/**
 * Tries to log the user out.
 * 
 * @returns string "OK" - a successful response
 * @returns WebErrorMessage - an unsuccessful response or other error
 */
export async function postLogout(): Promise<string | WebErrorMessage> {
    const logoutPath = "/auth/logout";

    try {
        const response = await fetch(
            GLOBAL_HOST + logoutPath, {
                method: "POST",
                headers: await logoutHeader(),
            }
        );

        if (response.ok) {
            return "OK";
        } else {
            return getWebError(response);
        }
    } catch (error) {
        return GENERIC_ERROR;
    }
}
