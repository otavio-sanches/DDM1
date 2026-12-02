import React from 'react';
import {Text} from 'react-native';
import {Page,Link,s} from '../../ui';
export default function Sobre({navigation}){return <Page><Link title="← Voltar" onPress={()=>navigation.goBack()}/><Text style={s.title}>Sobre o StudyFlow</Text><Text style={s.sub}>Aplicativo escolar para organização de estudos e atividades. Desenvolvido em React Native com Expo, React Navigation e Firebase Authentication e Cloud Firestore.</Text><Text style={s.label}>Versão 1.0</Text><Text>Projeto da disciplina PAM.</Text></Page>}
