/*
    Global styles for UI-elements
    template from https://github.com/bradtraversy/macrozone/blob/master/src/styles/global.ts
    some aspects (especially colours) will be changed later
*/

import { StyleSheet } from 'react-native';

export const colors = {
    background: '#1a1a2e',
    header: '#242444',
    surface: '#687db5',
    primary: '#4fc3f7',
    text: '#ffffff',
    textSecondary: '#a0a0b0',
    alert: '#ff5252',
};

export const globalStyles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: 60,
        paddingHorizontal: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
    },

    pageTitle: {
        fontSize: 28,
        fontWeight: "bold",
        color: colors.text,
        textAlign: "center",
        marginTop: 20,
    },

    inputTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.textSecondary,
        marginTop: 10,
        marginBottom: 0,
    },

    button: {
        backgroundColor: colors.primary,
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 24,
    },

    buttonText: {
        color: colors.background,
        fontSize: 16,
        fontWeight: 'bold',
    },

    smallText: {
        color: colors.textSecondary,
        fontSize: 14,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    input: {
        backgroundColor: colors.surface,
        color: colors.text,
        padding: 16,
        borderRadius: 10,
        fontSize: 16,
        marginTop: 10,
        marginBottom: 10,
    },

});
