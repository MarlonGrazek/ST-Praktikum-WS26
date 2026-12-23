/*
    Functions for handling web requests
*/

import {
    LoginResponse
} from "./types";

// this will change regularly with the test servers
const GLOBAL_HOST = "https://demands-registration-can-offer.trycloudflare.com/api/v1";

export async function postLogin(
    username: string,
    password: string,
    deviceID: string,
): Promise<string> {
    const loginPath = "/auth/login"
    let returnVal = "nothing";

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

        console.log("Status:", response.status);
        console.log("OK:", response.ok);

        if (!response.ok) {
            // TODO: logic for status codes other than 200
            const a = 1;
        }

        const responseText = await response.text();
        console.log("Raw response:", responseText);

        // Only parse JSON if the response is valid JSON
        try {
            const data: LoginResponse = JSON.parse(responseText);
            console.log("Parsed response:", data);
            returnVal = JSON.stringify(data)
        } catch {
            console.log("Response was not valid JSON.");
        }
    } catch (error) {
        console.log(error);
        returnVal = "error"
        // do something else
    }

    return returnVal;
}
