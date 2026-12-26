/*
    Functions for handling web requests
*/

import {
    LoginResponse,
    WebErrorMessage,
} from "./types";

/**
 * Something outside of your control went wrong.
 * Please try again later or contact the developers.
 */
const GENERIC_ERROR: string = "Something outside of your control went wrong. Please try again later or contact the developers.";

// this will change regularly with the test servers
const GLOBAL_HOST = "https://demands-registration-can-offer.trycloudflare.com/api/v1";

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

            //////////
            // this relies on the assumption, that the http error message actually has
            // the fields "message" and "details"
            //////////

            const status: number = response.status;
            const responseJSON = JSON.parse(responseText)
            // ^ This line in particular could fail,
            // especially if the response body is html or similar
            const message: string = responseJSON.message;
            const details: any = responseJSON.details;

            const webError: WebErrorMessage = {
                status: status,
                message: message,
                details: details,
            }
            return webError;
        }
    } catch (error) {
        // custon error handling
        // either due to networking problems (fetch failed)
        // or because some response wasn't in JSON format
        const customError: WebErrorMessage = {
            status: 999,
            message: GENERIC_ERROR,
            details: null,
        }
        return customError;
    }
}
