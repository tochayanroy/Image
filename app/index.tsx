import React from 'react'
import { Image, StyleSheet, View } from 'react-native'

const index = () => {
  return (
    <View>
      <Image source={require('../assets/images/icon.png')} style={{ height: 200, width: 200 }} />
      <Image source={{ uri: "https://img.autocarindia.com/Galleries/20250812032243_1%20_31_.jpg?w=500&h=330&q=75&c=1" }} style={{ height: 200, width: 200 }} />
      <Image source={{ uri: "https://cdn.creazilla.com/cliparts/1243520/download-icon-clipart-lg.png" }} style={{ height: 200, width: 200 }} />
      <Image
        source={{ uri: 'https://img.autocarindia.com/Galleries/20250812032243_1%20_31_.jpg?w=500&h=330&q=75&c=1' }}
        style={{ width: 200, height: 200, backgroundColor:'green' }}
        resizeMode="contain"
      />
    </View>
  )
}

export default index

const styles = StyleSheet.create({})