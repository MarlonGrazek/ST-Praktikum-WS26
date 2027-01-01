import { LoginResponse, WebErrorMessage } from "./types";

/**
 * @returns LoginResponse for debugging purposes
 */
export function debugLoginResponse(): LoginResponse {
    const debugResponse: LoginResponse = {
        accessToken: "Ich hab ein Ticket, ich darf hier sein",
        refreshToken: "refreshToken",
        account: {
            accountID: "gaaaaaanz lange ID",
            username: "alice",
            klarname: "Alice Bob",
            accountTyp: "SCHUELER",
        },
    };
    return debugResponse;
}

/**
 * @returns WebErrorMessage for debugging purposes
 */
export function debugWebErrorMessage(): WebErrorMessage {
    const debugErrorMessage: WebErrorMessage = {
        status: 403,
        message: "YOU SHALL NOT PASS",
        details: null // Was kommt hier hin?
    };
    return debugErrorMessage;
}
