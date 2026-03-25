import { ScrollView, TouchableOpacity, View } from "react-native";
import { Avatar, Card, Text } from "react-native-paper";
import { appStyles } from "./AppStyles";
import { useTheme , Icon } from "react-native-paper";
import { AppTheme } from "./Theme";
import userData from "../data.json";
import {Link} from "expo-router";
import Animated, { SlideInDown, SlideInLeft, SlideInRight, SlideInUp } from 'react-native-reanimated';

export default function userList () {
    const theme = useTheme<AppTheme>();
    const styles = appStyles(theme);
    return (
        <ScrollView style={{ backgroundColor: theme.colors.background }}>
        {userData.map((users, index) => (
          <Animated.View style={styles.container} key={index} entering={SlideInDown.duration(500 + index * 200)}>
            <View>
                <Link href={{
                    pathname: "/profile",
                    params: { userName: users.name, userEmail: users.email, userAvatar: users.photo_url }
                }} push asChild>
                <TouchableOpacity style={styles.card}>
                <Avatar.Image
                    source={{ uri:users.photo_url }}
                />
                <View>
                    <Text style={styles.boldText}>{users.name}</Text>
                    <Text style={styles.fontColor}>{users.email}</Text>
                </View>
                </TouchableOpacity>
                </Link>
            </View>
          </Animated.View>
        ))}
      </ScrollView>
    );
}