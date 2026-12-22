/*
    Home Page for Chat List and surrounding functionalities
*/

import {
    Alert,
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { colors, globalStyles } from '@/styles/global';
import { router, useLocalSearchParams } from "expo-router";
import ChatTile from "@/components/chatTile";

export function showAlert(message: string) {
    if (Platform.OS === 'web') {
        window.alert(message);
    } else {
        Alert.alert(message);
    }
}

const Home = () => {
    const { username } = useLocalSearchParams<{ username: string }>();

    const handleLogOut = () => {
        showAlert("Erfolgreich ausgeloggt!");
        router.replace("/");
    }

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.pageTitle}>
                Chatübersicht für {username}
            </Text>
            <TouchableOpacity style={globalStyles.button} onPress={handleLogOut}>
                <Text style={globalStyles.buttonText}>Ausloggen (zurück zu Login)</Text>
            </TouchableOpacity>
            <ScrollView style={{
                marginBottom: 30,
                marginTop: 15,
            }}>
                <ChatTile
                    name="Chat 1"
                    lastSender="Leon"
                    lastContent="Hallo"
                    lastMsgDate={new Date("2026-12-22T22:08+0100")}
                />
                <ChatTile
                    name="Chat 2"
                    lastSender="Marlon"
                    lastContent="Pull Request approved"
                    lastMsgDate={new Date("2026-12-22T19:20+0100")}
                />
                <ChatTile
                    name="Chat 3"
                    lastSender="Tabea"
                    lastContent="Ich will Ski fahren"
                    lastMsgDate={new Date("2026-12-22T01:51+0100")}
                />
                <ChatTile
                    name="Chat 4"
                    lastSender="Jeremy"
                    lastContent="Meeting morgen um 9"
                    lastMsgDate={new Date("2026-12-21T12:23+0100")}
                />
                <ChatTile
                    name="Chat 5"
                    lastSender="Apollo 13"
                    lastContent="Houston, we've had a problem"
                    lastMsgDate={new Date("1970-04-13T21:08+0100")}
                />
                <ChatTile
                    name="Chat 1"
                    lastSender="Leon"
                    lastContent="Hallo"
                    lastMsgDate={new Date("2026-12-22T22:08+0100")}
                />
                <ChatTile
                    name="Chat 2"
                    lastSender="Marlon"
                    lastContent="Pull Request approved"
                    lastMsgDate={new Date("2026-12-22T19:20+0100")}
                />
                <ChatTile
                    name="Chat 3"
                    lastSender="Tabea"
                    lastContent="Ich will Ski fahren"
                    lastMsgDate={new Date("2026-12-22T01:51+0100")}
                />
                <ChatTile
                    name="Chat 4"
                    lastSender="Jeremy"
                    lastContent="Meeting morgen um 9"
                    lastMsgDate={new Date("2026-12-21T12:23+0100")}
                />
                <ChatTile
                    name="Chat 5"
                    lastSender="Apollo 13"
                    lastContent="Houston, we've had a problem"
                    lastMsgDate={new Date("1970-04-13T21:08+0100")}
                />
            </ScrollView>
        </View>
    );
};


export default Home;
