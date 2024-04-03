import { StyleSheet, Text, View, Button, Image,  } from 'react-native'
import { getAuth, FacebookAuthProvider, signInWithCredential,  } from 'firebase/auth';
import React, { useEffect, useState } from 'react'
import 'expo-dev-client';
import { firebase, } from '../../firebase-config';
import { LoginManager, AccessToken, AuthenticationToken, } from 'react-native-fbsdk-next'

const FBLoginNew = () => {
  const [initializing, setIntializing] = useState(true);
  const [user, setUser] = useState();

  function onAuthStateChanged(user) {
    setUser(user);
    console.log("onauthstate" + user);
    if (initializing)
      setIntializing(false);
  }

  useEffect(() => {
    const subscriber = firebase.auth().onAuthStateChanged(onAuthStateChanged);
    console.log("useeffect" + user);
    return subscriber;
  }, [])


  const SignInWithFB = async () => {
    try {
      console.log("1stSign");
      await LoginManager.logInWithPermissions(["public_profile"])                                //.logInWithPermissions(["public_profile", 'email'])
      const data = await AccessToken.getCurrentAccessToken();
      console.log("2ndSign");
      if (!data) {
        console.log("3rdSign");
        return;
      }
      const facebookCredential = FacebookAuthProvider.credential(data.accessToken);
      const auth = getAuth();
      const response = await signInWithCredential(auth, facebookCredential);
      console.log(response);
      // await signInWithCredential(firebase.auth, facebookCredential);
    } catch (error) {
      console.log(error)
      console.log("yes..")
    }

    // jest.spyOn(LoginManager, 'logInWithPermissions').mockImplementation(() => Promise.resolve({ isCancelled: false }))

    // LoginManager.logInWithPermissions(["public_profile"]).then(
    //   function(result) {
    //     if (result.isCancelled) {
    //       console.log("Login cancelled");
    //     } else {
    //       console.log(
    //         "Login success with permissions: " +
    //           result.grantedPermissions.toString()
    //       );
    //     }
    //   },
    //   function(error) {
    //     console.log("Login fail with error: " + error);
    //   }
    // );



    // try {
    //   const result = await LoginManager.logInWithPermissions(
    //     ['public_profile', 'email'],
    //     'limited',
    //     'my_nonce'
    //   );
    //   console.log(result);

    //      result = await AccessToken.getCurrentAccessToken();
    //     console.log(result?.accessToken);
    
    // } catch (error) {
    //   console.log(error);
    // }

  }


  const SignOut = async () => {
    try {
      await firebase.auth().signOut();
    } catch (error) {
      console.log(error);
    }
  }

  if (initializing) return null;


  if (!user) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <Button title="Facebook" onPress={SignInWithFB} />
      </View>
    )
  }


  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Text>signed in with facebook</Text>
      <View style={{ marginTop: 100, alignItems: 'center' }}>
        <Text style={{ fontWeight: 'bold', fontSize: 20 }}>Welcome! {user.displayName}</Text>
        <Text style={{ fontWeight: 'bold', fontSize: 20 }}> {user.email}</Text>
        <Image
          source={{ uri: user.photoURL }}
          style={{ width: 200, height: 200, borderRadius: 100, margin: 20 }}
        />
        <Button title='Sign Out' onPress={SignOut} />
      </View>
    </View>
  )



}
const styles = StyleSheet.create({})

export default FBLoginNew

