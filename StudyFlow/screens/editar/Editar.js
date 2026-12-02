import React,{useEffect,useState} from 'react';
import {Text} from 'react-native';
import {doc,getDoc,setDoc} from 'firebase/firestore';
import {updateProfile} from 'firebase/auth';
import {auth,db} from '../../firebase/firebase';
import {Page,Field,Btn,Link,ErrorText,message,s} from '../../ui';
export default function Editar({navigation}){const user=auth.currentUser;const [nome,N]=useState(user.displayName||''),[erro,E]=useState(''),[busy,B]=useState(false);useEffect(()=>{getDoc(doc(db,'usuarios',user.uid)).then(d=>N(d.data()?.nome||user.displayName||'')).catch(e=>E(message(e)));},[user.uid]);async function salvar(){if(!nome.trim())return E('Digite seu nome.');B(true);try{await setDoc(doc(db,'usuarios',user.uid),{nome:nome.trim(),email:user.email},{merge:true});await updateProfile(user,{displayName:nome.trim()});navigation.goBack();}catch(e){E(message(e));}finally{B(false);}}return <Page><Link title="← Voltar" onPress={()=>navigation.goBack()}/><Text style={s.title}>Editar perfil</Text><Field label="Nome" value={nome} onChangeText={N}/><ErrorText value={erro}/><Btn title="Salvar" onPress={salvar} disabled={busy}/></Page>}
