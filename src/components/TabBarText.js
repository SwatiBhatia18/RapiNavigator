import React from "react"
import { Text, themeColor, useTheme } from "react-native-rapi-ui"

const TabBarText = (props) => {
  const { isDarkmode } = useTheme()
  return (
    <Text
      fontWeight="bold"
      color={
        props.focused
          ? isDarkmode
            ? themeColor.white100
            : themeColor.primary
          : "rgb(143, 155, 179)"
      }
      style={{
        marginBottom: 5,
        fontSize: 10,
      }}
    >
      {props.title}
    </Text>
  )
}

export default TabBarText
