import { Image , ScrollView , StyleSheet , Text , View} from "react-native";
import { appStyles } from "./AppStyles";
import userData from "../data.json";
import { useTheme , Icon } from "react-native-paper";
import { AppTheme } from "./Theme";
import { Link, Stack } from 'expo-router';

export default function Index() {
  const theme = useTheme<AppTheme>();
  const styles = appStyles(theme);
  return (
    <>
      {/*Screen Name*/}
      <Stack.Screen options={{title: "Welcome"}}/>
      <View style={{flex:1, alignItems:"center", justifyContent:"center"}}>
        <Link href="/home">GO TO NAVIGATION LIST</Link>
      </View>   
    </>
  );
}

