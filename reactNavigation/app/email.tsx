import { Link } from "expo-router";
import { Button, Text, View } from "react-native";
import { appStyles } from "./AppStyles";
import { useTheme , Icon } from "react-native-paper";
import { AppTheme } from "./Theme";

export default function email() {
    const theme = useTheme<AppTheme>();
    const styles = appStyles(theme);
    return (
        <View style={styles.container}>
            <Text>Email List Page</Text>
            <Link href="/home" push asChild>
                <Button title="Go to Home Screen"/>
            </Link>
        </View>
    )
}