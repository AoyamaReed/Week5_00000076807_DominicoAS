import { ScrollView, TouchableOpacity, View } from "react-native";
import { Avatar, Card, Text } from "react-native-paper";
import { appStyles } from "./AppStyles";
import { useTheme , Icon } from "react-native-paper";
import { AppTheme } from "./Theme";
import userData from "../data.json";
import {Link} from "expo-router";

export default function userList () {
    const theme = useTheme<AppTheme>();
    const styles = appStyles(theme);
    return (
        <ScrollView style={{ backgroundColor: theme.colors.background }}>
        {userData.map((users, index) => (
          <View style={styles.container} key={index}>
            <View>
                <Link href={{
                    pathname: "/profile",
                    params: { userName: users.name, userEmail: users.email, userAvatar: users.photo_url }
                }} push asChild>
                <TouchableOpacity style={styles.card}>
                <Avatar.Image
                    source={{ uri:users.photo_url }}
                    style={styles.avatar}
                />
                <View>
                    <Text style={styles.boldText}>{users.name}</Text>
                    <Text style={styles.fontColor}>{users.email}</Text>
                </View>
                </TouchableOpacity>
                </Link>
            </View>
          </View>
        ))}
      </ScrollView>
    );
}