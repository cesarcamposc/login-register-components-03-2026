import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

import DateTimePicker from '@react-native-community/datetimepicker';
import FacebookSvg from '../assets/img/facebook.svg'
import GoogleSvg from '../assets/img/google.svg'
import { MaterialIcons } from '@expo/vector-icons';
import RegisterSvg from '../assets/img/registration.svg'
import { SafeAreaView } from 'react-native-safe-area-context'
import TwitterSvg from '../assets/img/twitter.svg'

//import {Roboto_500Regular, useFonts} from '@expo-google-fonts/roboto'

const RegisterScreen = () => {
  // const [fontsLoaded] = useFonts({
  //   Roboto_500Regular,
  // });

  // if(!fontsLoaded){
  //   return null;
  // }
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(false);
    setDate(currentDate);    
  }
  
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <View style={styles.viewHeader}>
          <RegisterSvg
            width={300}
            height={300}
            style={{ transform: [{ rotate: "-5deg" }] }}
          />
          <Text style={styles.title}>Register</Text>
        </View>

        <View style={styles.containerSocials}>
          <Pressable style={styles.buttonSocial}>
            <GoogleSvg width={30} height={30} />
          </Pressable>

          <Pressable style={styles.buttonSocial}>
            <FacebookSvg width={30} height={30} />
          </Pressable>

          <Pressable style={styles.buttonSocial}>
            <TwitterSvg width={30} height={30} />
          </Pressable>
        </View>

        <Text
          style={{
            textAlign: "center",
            marginTop: 15,
            fontSize: 16,
            fontWeight: "700",
          }}
        >
          Or Sign Up With Email for REgistration
        </Text>

        <View style={styles.containerInput}>
          <MaterialIcons
            name="email"
            size={24}
            color="purple"
            style={{ marginRight: 5 }}
          />
          <TextInput
            placeholder="Enter your Email"
            keyboardType="email-address"
            style={styles.input}
          />
        </View>

        <View style={styles.containerInput}>
          <MaterialIcons
            name="account-circle"
            size={24}
            color="purple"
            style={{ marginRight: 5 }}
          />
          <TextInput placeholder="Enter your Full Name" style={styles.input} />
        </View>

        <View style={styles.containerInput}>
          <MaterialIcons
            name="password"
            size={24}
            color="purple"
            style={{ marginRight: 5 }}
          />
          <TextInput
            placeholder="Enter your Password"
            secureTextEntry={true}
            style={styles.input}
          />
        </View>

        <View style={styles.containerInput}>
          <MaterialIcons
            name="password"
            size={24}
            color="purple"
            style={{ marginRight: 5 }}
          />
          <TextInput
            placeholder="Enter your Confirm Password"
            secureTextEntry={true}
            style={styles.input}
          />
        </View>

        <View style={styles.containerInput}>
          <MaterialIcons
            name="date-range"
            size={24}
            color="purple"
            style={{ marginRight: 5 }}
          />
          <Pressable onPress={()=> setShowDatePicker(true)}>
            <TextInput
              placeholder="Enter your Date of Birth"
              editable={false}
              value={date.toLocaleDateString()}
              style={styles.input}
            />
          </Pressable>
        </View>
        
        {showDatePicker && (
          <DateTimePicker
          testID='DateTimePicker'
          value={date}
          mode='date'
          display='calendar'
          onChange={handleDateChange}
          maximumDate={new Date()}
          />
        )}

        <Pressable
          onPress={() => alert("Pressed Register")}
          style={styles.buttonLogin}
        >
          <Text style={styles.buttonText}>Register</Text>
        </Pressable>

        <View style={styles.containerLogin}>
          <Text style={styles.textAccount}>Already have an Account?</Text>
          <Pressable onPress={() => alert("Login")}>
            <Text style={styles.textLogin}> Login</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default RegisterScreen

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
  
  containerLogin: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30
  },
  
  textAccount: {
    fontSize: 16,    
  },
  
  textLogin: {
    fontSize: 16,
    color: 'purple',
    fontWeight: 'bold',
    marginLeft: 5    
  }
  
})