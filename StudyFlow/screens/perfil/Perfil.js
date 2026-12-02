import React,{useEffect,useState} from 'react';
import {Text} from 'react-native';
import {doc,onSnapshot} from 'firebase/firestore';
import {signOut} from 'firebase/auth';
import {auth,db} from '../../firebase/firebase';
import {Page,Btn,Link,ErrorText,message,s} from '../../ui';
export default function Perfil({navigation}){const [nome,N]=useState(''),[erro,E]=useState('');const user=auth.currentUser;useEffect(()=>onSnapshot(doc(db,'usuarios',user.uid),d=>N(d.data()?.nome||user.displayName||''),e=>E(message(e))),[user.uid]);return <Page><Link title="← Voltar" onPress={()=>navigation.goBack()}/><Text style={s.title}>Meu perfil</Text><Text style={s.label}>Nome</Text><Text>{nome}</Text><Text style={s.label}>E-mail</Text><Text>{user.email}</Text><Btn title="Editar perfil" onPress={()=>navigation.navigate('Editar')}/><Btn title="Sair da conta" onPress={()=>signOut(auth).catch(e=>E(message(e)))}/><ErrorText value={erro}/></Page>}
