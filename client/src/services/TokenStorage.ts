/*
    Functions for storing tokens and other confidential information.
    Expo Secure Store is used for storing the values.
    For documentation see https://docs.expo.dev/versions/latest/sdk/securestore/
*/

import * as SecureStore from "expo-secure-store";

const accessTokenKeyName = "accessToken";
const defaultSecureStoreOptions = {
    requireAuthentication: false,
};

export async function saveAccessToken(accessToken: string): Promise<void> {
    try {
        await SecureStore.setItemAsync(
            accessTokenKeyName, accessToken, defaultSecureStoreOptions
        );
    } catch (error) {
        throw new Error("The accessToken could not be stored.")
    }
}

export async function getAccessToken(): Promise<string> {
    try {
        const result: string|null =
        await SecureStore.getItemAsync(accessTokenKeyName, defaultSecureStoreOptions);
        if (typeof result === "string") {
            return result;
        } else {
            throw new Error("There is no accessToken stored.");
        }
    } catch (error) {
        throw new Error("The accessToken could not be retrieved.")
    }
}

async function deleteAccessToken(): Promise<void> {
    try {
        await SecureStore.deleteItemAsync(accessTokenKeyName, defaultSecureStoreOptions);
    } catch (error) {
        throw new Error("The accessToken could not be deleted.")
    }
}

export async function wipeLocalKeys(): Promise<void> {
    // currently no error handling
    // ok for now until the CryptoSDK methods are used
    deleteAccessToken();
}
