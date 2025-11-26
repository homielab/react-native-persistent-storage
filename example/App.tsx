import { PersistentStorage } from '@homielab/react-native-persistent-storage'
import {
  Alert,
  Button,
  StatusBar,
  StyleSheet,
  useColorScheme,
  View
} from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'

function App() {
  const isDarkMode = useColorScheme() === 'dark'

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  )
}

function AppContent() {
  const defaultKey = 'random number'

  return (
    <View style={styles.container}>
      <Button
        title='Set Value'
        onPress={() => {
          const value = Math.random().toString()
          PersistentStorage.setItem(defaultKey, value)
          Alert.alert('Random Number', value)
        }}
      />
      <Button
        title='Get Value'
        onPress={() => {
          const value = PersistentStorage.getItem(defaultKey)
          Alert.alert('Random Number', value || 'undefined')
        }}
      />
      <Button
        title='Remove Value'
        onPress={() => {
          PersistentStorage.removeItem(defaultKey)
          Alert.alert('Success', 'Value removed')
        }}
      />
      <Button
        title='Clear Storage'
        onPress={() => {
          PersistentStorage.clear()
          Alert.alert('Success', 'Storage cleared')
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20
  }
})

export default App
