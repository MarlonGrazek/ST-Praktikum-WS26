/*
    File for type definitions
*/

export type AccountTyp = "SCHUELER" | "LEHRKRAFT" | "ELTERN" | "SCHULADMIN"

export type Account = {
    accountID: string,
    username: string,
    klarname: string,
    accountTyp: AccountTyp,
};

export type LoginResponse = {
    accessToken: string,
    refreshToken: string,
    account: Account,
}

export type WebErrorMessage = {
    status: number,
    message: string,
    details: any // Was kommt hier hin?
}
