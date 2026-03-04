import {Link, useLocalSearchParams} from "expo-router";
import {Button, Image, Text, View} from "react-native";
import { Avatar } from "react-native-paper";

export default function home() {
    const { userName, userEmail, userAvatar } = useLocalSearchParams<{ userName: string, userEmail: string, userAvatar: string}>();
    return (
        <View style={{flex:1, alignItems:"center", justifyContent:"center"}}>
            <Avatar.Image source={{uri: userAvatar }}/>
            <Text>{userName}&apos;s Profile</Text>
            <Text>{userEmail}</Text>
            <Link href="/home" push asChild>
                <Button title="Go to Home Screen"/>
            </Link>
        </View>
    );
}