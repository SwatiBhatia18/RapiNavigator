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

const SecondScreen = ({navigation}) => {
  const { setTheme, isDarkmode } = useTheme()
  return (
    <Layout>
      <TopNav
        leftContent={
          <Ionicons
            name="chevron-back"
            size={20}
            color={isDarkmode ? themeColor.white : themeColor.dark}
          />
        }
        leftAction={()=> navigation.goBack()}
        middleContent="SecondScreen"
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
          </SectionContent>
        </Section>
      </View>
    </Layout>
  )
}

export default SecondScreen
