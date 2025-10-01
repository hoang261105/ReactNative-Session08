import MyFormUI from '@/components/Bai1'
import DarkMModeSwitch from '@/components/Bai2'
import CountApp from '@/components/Bai3'
import Bai4 from '@/components/Bai4'
import TodoList from '@/components/Bai5'
import SettingUI from '@/components/Bai6'
import ShoppingCart from '@/components/Bai7'
import DataMigrationScreen from '@/components/Bai8'
import React from 'react'
import { ScrollView, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function LayoutScreen() {
  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <Text>Bài 1</Text>
          <MyFormUI />
        </View>

        <View>
          <Text>Bài 2</Text>
          <DarkMModeSwitch />
        </View>

        <View>
          <Text>Bài 3</Text>
          <CountApp />
        </View>

        <View>
          <Text>Bài 4</Text>
          <Bai4 />
        </View>

        <View>
          <Text>Bài 5</Text>
          <TodoList />
        </View>

        <View>
          <Text>Bài 6</Text>
          <SettingUI />
        </View>

        <View>
          <Text>Bài 7</Text>
          <ShoppingCart />
        </View>

        <View>
          <Text>Bài 8</Text>
          <DataMigrationScreen />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
