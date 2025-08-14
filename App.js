import { StyleSheet, Text, View, Image } from 'react-native';
import styles from './styles/styles';

const App = () => {
  return(
    <View style={styles.container}>
     <View style={styles.box}>
      <Text style={styles.tittle}>Hola Mundo!</Text>
     </View>
     <View style={styles.boxImage}>
      <Image
      source={require('./assets/camaro.jpg')}
      style={{ width: 300, height: 200,
              position: 'absolute',
              top: 50, // hacia abajo
               left: 30 // hacia la derecha
      }}
      />
      <Text>Hola, soy Fanjul y esta es mi primera app en React Native</Text>
     </View>
    </View>
  )
}

export default App;