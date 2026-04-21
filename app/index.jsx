import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'
import img1 from '../assets/img/book1.jpg'
import {Link} from 'expo-router'
// rnfes
const Home = () => {
  return (
      <View style={styles.container}>
          <Image source={img1} style={styles.img} />
      <Text style={styles.title}>The Number 1</Text>
          <Text style={{ marginTop: 10, marginBottom: 30 }}>
              the number 1
          </Text>
          <View style={styles.card}>
              <Text >Hello this is a card</Text>
          </View>
          <Link href="/about" style={styles.link}>About Page</Link>
          <Link href="/contact" style={styles.link}>Contact Page</Link>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontWeight: 'bold',
        fontSize:18
    },
    img: {
        marginVertical:20,
    },
    card: {
        backgroundColor:'#eee',
        padding:20,
        boorderRadio:5,
        boxShadow: '4px 4px rgba(0,0,0,0.1)',
        marginBottom:30,
    },
    link: {
        marginVertical: 10,
        borderBottomWidth: 1,
        
        
    }

})