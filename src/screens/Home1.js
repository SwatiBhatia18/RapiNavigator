import React from "react"
import { View } from "react-native"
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

const Home = ({navigation}) => {
  const { setTheme, isDarkmode } = useTheme()
  return (
    <Layout>
      <TopNav
        middleContent="Home"
        rightContent={
          <Ionicons
            name={isDarkmode ? "sunny" : "moon"}
            size={20}
            color={isDarkmode ? themeColor.white : themeColor.dark}
          />
        }
        rightAction={() => {
          if (isDarkmode) {
            setTheme("light")
          } else {
            setTheme("dark")
          }
        }}
      />
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Section>
          <SectionContent>
            <Text
              fontWeight="bold"
              style={{
                textAlign: "center",
              }}
            >
              This is a Section
            </Text>
            <Button
              style={{ marginTop: 10 }}
              text="Go to Second Screen"
              status="primary"
              onPress={()=> navigation.navigate('SecondScreen')}
            />
          </SectionContent>
        </Section>
      </View>
    </Layout>
  )
}

export default Home
