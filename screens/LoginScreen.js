import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'

import FacebookSvg from '../assets/img/facebook.svg'
import GoogleSvg from '../assets/img/google.svg'
import LoginSvg from '../assets/img/login.svg'
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import TwitterSvg from '../assets/img/twitter.svg'

//import {Roboto_500Regular, useFonts} from '@expo-google-fonts/roboto'

const LoginScreen = () => {
  // const [fontsLoaded] = useFonts({
  //   Roboto_500Regular,
  // });

  // if(!fontsLoaded){
  //   return null;
  // }
  
  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={styles.container}>
        <View style={styles.viewHeader}>
          <LoginSvg width={300} height={300} style={{transform: [{rotate: '-5deg'}]}} />
          <Text style={styles.title}>LoginScreen</Text>          
        </View>        
        
        <View style={styles.containerInput}>
            <MaterialIcons 
            name="email" 
            size={24} 
            color="purple" 
            style={{marginRight: 5}} />
            <TextInput 
            placeholder='Enter your Email' 
            keyboardType='email-address' 
            style={styles.input} />
        </View>

        <View style={styles.containerInput}>
            <MaterialIcons name="password" size={24} color="purple" style={{marginRight: 5}} />
            <TextInput placeholder='Enter your Password' secureTextEntry={true} style={styles.input} />
        </View>

        <Pressable onPress={()=>alert('Pressed Login')} style={styles.buttonLogin}>
            <Text style={styles.buttonText}>Login</Text>
        </Pressable>

        <View style={styles.containerSocials}>
          <Pressable style={styles.buttonSocial} onPress={()=> alert('Google')}>
            <GoogleSvg width={30} height={30}/>            
          </Pressable>

          <Pressable style={styles.buttonSocial} onPress={()=> alert('Facebook')}>
            <FacebookSvg width={30} height={30}/>            
          </Pressable>

          <Pressable style={styles.buttonSocial} onPress={()=> alert('Twitter')}>
            <TwitterSvg width={30} height={30}/>            
          </Pressable>          
        </View>

        <View style={styles.containerRegister}>
          <Text style={styles.textAccount}>Don't Have an Account?</Text>
          <Pressable onPress={()=> alert('Register')}>
            <Text style={styles.textRegister}> Sign Up</Text>
          </Pressable>
          
        </View>
        
      </View>
    </SafeAreaView>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },

  title: {
    fontFamily: 'Roboto_500Regular',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  containerInput: {
    width: '90%',
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    marginTop: 20,
    marginHorizontal: 20,
    paddingHorizontal: 10,
  },

  buttonLogin: {
    width: '50%',
    height: 50,
    backgroundColor: 'purple',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 30,
  },
  
  buttonText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
  },

  containerSocials: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 30,
    marginHorizontal: 30,
  },
  
  buttonSocial: {
    borderColor: 'gray',
    borderRadius: 10,
    borderWidth: 5,
    paddingHorizontal: 30,
    paddingVertical: 15,
    marginHorizontal: 10
  },
  
  containerRegister: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30
  },
  
  textAccount: {
    fontSize: 16,    
  },
  
  textRegister: {
    fontSize: 16,
    color: 'purple',
    fontWeight: 'bold',
    marginLeft: 5    
  }
  
})