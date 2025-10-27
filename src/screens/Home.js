import React from "react"
import { Linking, View } from "react-native"
import {
  Layout,
  Section,
  SectionContent,
  Text,
  Button,
  TopNav,
  useTheme,
  themeColor,
} from "react-native-rapi-ui"
import { Ionicons } from "@expo/vector-icons"

const Home = ({ navigation }) => {
  const { setTheme, isDarkmode } = useTheme()
  return (
    <Layout>
      <View
        style={{
          flex: 1,
        //   marginHorizontal: 20,
          justifyContent: "center",
          alignItems: "center",
        //   backgroundColor:"red"
        }}
      >
        <Section>
          <SectionContent>
            <Text
              fontWeight="bold"
              style={{
                textAlign: "center",
              }}
            >
              Components made with Rapi UI
            </Text>
            <Button
              text="Rapi Docs"
              style={{ marginTop: 10 }}
              status="info"
              onPress={() => Linking.openURL("https://rapi-ui.kikiding.space/")}
            />
            <Button
              style={{ marginTop: 10 }}
              text="Go to Second Screen"
              status="primary"
              onPress={() => navigation.navigate("SecondScreen")}
            />
            <Button
              style={{ marginTop: 10 }}
              text={isDarkmode ? "Light Mode" : "Dark Mode"}
              status={isDarkmode ? "success" : "danger"}
              onPress={() => {
                if (isDarkmode) {
                  setTheme("light")
                } else {
                  setTheme("dark")
                }
              }}
            />
          </SectionContent>
        </Section>
      </View>
    </Layout>
  )
}

export default Home
