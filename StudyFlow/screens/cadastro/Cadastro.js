import React,{useState} from 'react';
import {Text} from 'react-native';
import {createUserWithEmailAndPassword,updateProfile} from 'firebase/auth';
import {doc,setDoc} from 'firebase/firestore';
import {auth,db} from '../../firebase/firebase';
import {Page,Field,Btn,Link,ErrorText,message,s} from '../../ui';
export default function Cadastro({navigation}){
 const [nome,N]=useState(''),[email,E]=useState(''),[senha,S]=useState(''),[confirmar,C]=useState(''),[erro,F]=useState(''),[busy,B]=useState(false);
 async function cadastrar(){if(!nome.trim()||!email.trim()||!senha||!confirmar)return F('Preencha todos os campos.');if(senha!==confirmar)return F('As senhas não são iguais.');if(senha.length<6)return F('A senha precisa ter pelo menos 6 caracteres.');B(true);F('');try{const {user}=await createUserWithEmailAndPassword(auth,email.trim(),senha);await setDoc(doc(db,'usuarios',user.uid),{nome:nome.trim(),email:user.email});await updateProfile(user,{displayName:nome.trim()});}catch(e){F(message(e));}finally{B(false);}}
 return <Page><Text style={s.title}>Criar uma conta</Text><Field label="Nome" value={nome} onChangeText={N}/><Field label="E-mail" value={email} onChangeText={E} autoCapitalize="none" keyboardType="email-address"/><Field label="Senha" value={senha} onChangeText={S} secureTextEntry/><Field label="Confirmar senha" value={confirmar} onChangeText={C} secureTextEntry/><ErrorText value={erro}/><Btn title={busy?'Cadastrando...':'Cadastrar'} disabled={busy} onPress={cadastrar}/><Link title="Já possui uma conta? Entrar" onPress={()=>navigation.navigate('Login')}/></Page>
}
