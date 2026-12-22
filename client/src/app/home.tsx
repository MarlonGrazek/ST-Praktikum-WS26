/*
    Home Page for Chat List and surrounding functionalities
*/

import {
    Alert,
    Platform,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { globalStyles } from '@/styles/global';
import { router, useLocalSearchParams } from "expo-router";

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
        <View
            style={globalStyles.container}>
            <Text style={globalStyles.pageTitle}>
                Chatübersicht für {username}
            </Text>
            <TouchableOpacity style={globalStyles.button} onPress={handleLogOut}>
                <Text style={globalStyles.buttonText}>Ausloggen (zurück zu Login)</Text>
            </TouchableOpacity>
        </View>
    );
};


export default Home;
