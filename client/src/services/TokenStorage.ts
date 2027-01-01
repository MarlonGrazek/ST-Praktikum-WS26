/*
    Functions for storing tokens and other confidential information.
    Expo Secure Store is used for storing the values.
    For documentation see https://docs.expo.dev/versions/latest/sdk/securestore/
*/

import * as SecureStore from "expo-secure-store";

const accessTokenKeyName = "accessToken";
const refreshTokenKeyName = "refreshToken";
const defaultSecureStoreOptions = {
    requireAuthentication: false,
};

//////////
// save tokens
//////////

async function saveToken(tokenKey: string, token: string): Promise<void> {
    try {
        await SecureStore.setItemAsync(
            tokenKey, token, defaultSecureStoreOptions
        );
    } catch (error) {
        throw new Error(`The ${tokenKey} could not be stored.`)
    }
}

export async function saveAccessToken(accessToken: string): Promise<void> {
    return await saveToken(accessTokenKeyName, accessToken);
}

export async function saveRefreshToken(refreshToken: string): Promise<void> {
    return await saveToken(refreshTokenKeyName, refreshToken);
}

//////////
// retrieve tokens
//////////

async function getToken(tokenKey: string): Promise<string> {
    try {
        const result: string|null =
            await SecureStore.getItemAsync(tokenKey, defaultSecureStoreOptions);
        if (typeof result === "string") {
            return result;
        } else {
            throw new Error(`There is no ${tokenKey} stored.`);
        }
    } catch (error) {
        throw new Error(`The ${tokenKey} could not be retrieved.`);
    }
}

export async function getAccessToken(): Promise<string> {
    return await getToken(accessTokenKeyName);
}

export async function getRefreshToken(): Promise<string> {
    return await getToken(refreshTokenKeyName);
}

//////////
// delete tokens
//////////

async function deleteToken(tokenKey: string): Promise<void> {
    try {
        await SecureStore.deleteItemAsync(tokenKey, defaultSecureStoreOptions);
    } catch (error) {
        throw new Error(`The ${tokenKey} could not be deleted.`)
    }
}

export async function wipeLocalKeys(): Promise<void> {
    // currently no good error handling
    // ok for now until the CryptoSDK methods are used
    const savedTokenKeys: string[] = [accessTokenKeyName, refreshTokenKeyName];
    for (let tokenKey of savedTokenKeys) {
        try {
            deleteToken(tokenKey);
        } catch (error) {
            // this is deliberately empty
            // In case some key storage throws an error during Login, all other keys have to
            // be wiped. When trying to delete a key that could not be saved (yet),
            // the code reaches this block. There is nothing to do here (I think)
        }
    }
}
