import React,{useState} from 'react';
import {Text} from 'react-native';
import {signInWithEmailAndPassword} from 'firebase/auth';
import {auth} from '../../firebase/firebase';
import {Page,Field,Btn,Link,ErrorText,message,s} from '../../ui';
export default function Login({navigation}){
 const [email,E]=useState(''),[senha,S]=useState(''),[erro,F]=useState(''),[busy,B]=useState(false);
 async function entrar(){if(!email.trim()||!senha)return F('Digite o e-mail e a senha.');B(true);F('');try{await signInWithEmailAndPassword(auth,email.trim(),senha);}catch(e){F(message(e));}finally{B(false);}}
 return <Page><Text style={s.title}>StudyFlow</Text><Text style={s.sub}>Organize. Estude. Evolua.</Text><Field label="E-mail" value={email} onChangeText={E} autoCapitalize="none" keyboardType="email-address"/><Field label="Senha" value={senha} onChangeText={S} secureTextEntry/><ErrorText value={erro}/><Btn title={busy?'Entrando...':'Entrar'} onPress={entrar} disabled={busy}/><Link title="Não possui uma conta? Cadastre-se" onPress={()=>navigation.navigate('Cadastro')}/></Page>
}
