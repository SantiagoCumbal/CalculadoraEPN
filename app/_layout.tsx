import { View, Text} from 'react-native'
import React from 'react'
import { Slot } from 'expo-router'
import { Colores } from '@/constants/theme'
import { StatusBar } from 'expo-status-bar';

const Rootlayout = () => {
  return (
    <View style={{backgroundColor:Colores.background, flex:1}}>
      <Text>Header</Text>
      <Slot/>
      <StatusBar style="light"/>
    </View>
  )
}

export default Rootlayout