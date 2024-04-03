//depricated code
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React, { useState } from 'react'
import * as Facebook from 'expo-facebook';


export default function FacebookLogin () {

  const [isLoggedin, setLoggedinStatus] = useState(false);
  const [userData, setUserData] = useState(null);
  const [isImageLoading, setImageLoadStatus] = useState(false);

//This facebook code is not working in this project because expo-facebook is depricated in expo sdk 45 and reamoved in expo sdk 46 version
//here we have 46 sdk version in this project so we can't use this here, instead we need to use react-native-fbsdk-next.
 const facebookLogIn = async () => {
    try {
      await Facebook.initializeAsync({
        appId: '3223714121291177'
      });

      const {
        type,
        token,

      } = await Facebook.logInWithReadPermissionsAsync({
        permissions: ['public_profile'],
      });
      if (type === "success") {
        fetch(`https://graph.facebook.com/me?access_token=${token}&fields=id,name,email,picture.height(500)`)                                                 //
          .then(response => response.json())
          .then(data => {
            setLoggedinStatus(true);
            setUserData(data);
          })
          .catch(e => console.log(e))
      } else {

      }

    } catch ({ message }) {
      alert(`Facebook Login error: ${message}`);
    }
  }



// async function logIn() {
//   try {
//     await Facebook.initializeAsync({
//       appId: '3223714121291177',
//     });
//     const { type, token, expirationDate, permissions, declinedPermissions } =
//       await Facebook.logInWithReadPermissionsAsync({
//         permissions: ['public_profile'],
//       });
//     if (type === 'success') {
//       // Get the user's name using Facebook's Graph API
//       const response = await fetch(`https://graph.facebook.com/me?access_token=${token}`);
//       Alert.alert('Logged in!', `Hi ${(await response.json()).name}!`);
//     } else {
//       // type === 'cancel'
//     }
//   } catch ({ message }) {
//     alert(`Facebook Login Error: ${message}`);
//   }

//   console.log("jjjjj");
// }


  logout = () => {
    setLoggedinStatus(false);
    setUserData(null);
    setImageLoadStatus(false);
  }

  return (
    isLoggedin ?
      userData ?
        <View style={styles.container}>
          <Image
            style={{ width: 200, height: 200, borderRadius: 50 }}
            source={{ uri: userData.picture.data.url }}
            onLoadEnd={() => setImageLoadStatus(true)}
          />

          <ActivityIndicator size="large" color="#0000ff" animating={!isImageLoading} style={{ position: 'absolute' }} />
          <Text style={{ fontSize: 22, marginVertical: 10 }}>
            Hi{userData.name}!
          </Text>
          <TouchableOpacity style={styles.logoutbtn} onPress={logout}>
            <Text style={{ color: "#fff" }}>
              Logout
            </Text>
          </TouchableOpacity>

        </View>
        : null
      :
      <View style={styles.container}>
        <Image
          style={{ width: 200, height: 200, borderRadius: 50, marginVertical: 20 }}
          source={require("../../assets/fb.png")}
        />

        <TouchableOpacity style={styles.loginbtn} onPress={facebookLogIn}>
            <Text style={{ color: "#fff" }}>
              Login with Facebook
            </Text>
          </TouchableOpacity>
      </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e9ebee",
    alignItems: "center",
    justifyContent: "center"
  },
  loginbtn: {
    backgroundColor: '#4267b2',
    paddingVertical: 10,
    paddingHorizontal:20,
    borderRadius: 20
  },
  logoutbtn: {
    backgroundColor: 'grey',
    paddingVertical: 10,
    paddingHorizontal:20,
    borderRadius: 20,
    position: 'absolute',
    bottom: 0,
    marginBottom: 200
  }
})



