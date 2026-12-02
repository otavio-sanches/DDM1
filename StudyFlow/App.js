import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/firebase';
import Login from './screens/login/Login';
import Cadastro from './screens/cadastro/Cadastro';
import Home from './screens/home/Home';
import Perfil from './screens/perfil/Perfil';
import Editar from './screens/editar/Editar';
import Sobre from './screens/sobre/Sobre';
import { ActivityIndicator, View } from 'react-native';
const Stack = createNativeStackNavigator();
export default function App(){
 const [user,setUser]=useState(undefined);
 useEffect(()=>onAuthStateChanged(auth,setUser),[]);
 if(user===undefined) return <View style={{flex:1,justifyContent:'center'}}><ActivityIndicator size="large" color="#5145CD"/></View>;
 return <NavigationContainer><Stack.Navigator screenOptions={{headerShown:false}}>
 {user ? <Stack.Group navigationKey="private"><Stack.Screen name="Home" component={Home}/><Stack.Screen name="Perfil" component={Perfil}/><Stack.Screen name="Editar" component={Editar}/><Stack.Screen name="Sobre" component={Sobre}/></Stack.Group> : <Stack.Group navigationKey="public"><Stack.Screen name="Login" component={Login}/><Stack.Screen name="Cadastro" component={Cadastro}/></Stack.Group>}
 </Stack.Navigator></NavigationContainer>;
}
