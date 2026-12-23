/*
    Single Chat Tile to be used in the home screen for the chat list
*/

import { View, Text, StyleSheet } from "react-native";
import { colors, globalStyles } from '@/styles/global';

type ChatParams = {
    name: string; // Display name of chat
    lastSender: string; // Sender of last message to chat
    lastContent: string;
        // {Text} if TextMessage
        // {Poll title} if Poll
        // "Sprachnachricht {duration}" if VoiceMessage
        // {Document name} if PdfFile
    lastMsgDate: Date | null; // Date and Time of last message
}

export default function ChatTile ({
    name,
    lastSender,
    lastContent,
    lastMsgDate,
}: ChatParams) {

    const getDisplayTime = (date: Date|null) => {
        if (!(date instanceof Date)) {
            return "";
        }
        if (date.toLocaleDateString("de-DE") === new Date().toLocaleDateString("de-DE")) {
            return date.toLocaleTimeString("de-DE", {hour: "2-digit", minute: "2-digit"});
        }
        return date.toLocaleDateString("de-DE");
    };

    //TODO: make sure texts aren't too long

    return (
        <View style={styles.chatTileBorder}>
            <View style={{flexDirection: "row", justifyContent: "space-between"}}>
                <Text style={styles.chatTitle}>{name}</Text>
                <Text style={styles.chatTime}>{getDisplayTime(lastMsgDate)}</Text>
            </View>
            <Text style={{marginBottom: 10}}>
                <Text style={styles.chatSender}>{lastSender}: </Text>
                <Text style={styles.chatMessage}>{lastContent}</Text>
            </Text>
        </View>
    )
}

const localColors = {
    lastMessage: "#bbbbbb"
}

const styles = StyleSheet.create({
    chatTileBorder: {
        borderColor: colors.primary,
        borderRadius: 10,
        borderStyle: "solid",
        borderWidth: 1,
        backgroundColor: colors.surface,
        marginTop: 20,
        paddingHorizontal: 20,
    },

    chatTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
        marginTop: 10,
        marginBottom: 0,
    },

    chatSender: {
        fontSize: 16,
        fontWeight: '400',
        color: localColors.lastMessage,
        marginTop: 10,
        marginBottom: 0,
    },

    chatMessage: {
        fontSize: 16,
        fontWeight: '400',
        color: localColors.lastMessage,
        marginTop: 10,
        marginBottom: 0,
    },

    chatTime: {
        fontSize: 14,
        fontWeight: '400',
        color: localColors.lastMessage,
        marginTop: 10,
        marginBottom: 0,
    }
})
