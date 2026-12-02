# StudyFlow — PAM

## Instalação (Windows / VS Code)
1. Instale Node.js LTS.
2. Abra um terminal na pasta onde deseja criar o projeto:
   npx create-expo-app@latest studyflow --template blank
   cd studyflow
   npx expo install react-dom react-native-web @expo/metro-runtime @react-navigation/native react-native-screens react-native-safe-area-context
   npm install @react-navigation/native-stack firebase
3. Copie App.js, ui.js, firebase/ e screens/ deste ZIP para a pasta studyflow, substituindo App.js.
4. Em https://console.firebase.google.com/ crie um projeto próprio, adicione um aplicativo Web e copie firebaseConfig para firebase/firebase.js.
5. Authentication > Sign-in method > habilite E-mail/senha.
6. Firestore Database > crie o banco. Na aba Rules, cole firestore.rules e publique.
7. Execute npx expo start --web (ou npx expo start para testar com Expo Go).

## Testes manuais
- Criar uma conta, verificar documento usuarios/{uid}.
- Sair, entrar novamente, verificar erro com senha incorreta.
- Criar, editar, concluir e excluir atividades.
- Editar o nome em Perfil; verificar mudança na Home.
- Criar outra conta e confirmar que não vê as atividades da primeira.

O Firebase usa configuração de exemplo a substituir, não o projeto da apostila. O código não foi executado contra um Firebase real. O cadastro abre a Home automaticamente porque o Firebase autentica o usuário ao criar a conta. No navegador a sessão é persistida pelo SDK; em Expo Go, esta versão usa a sessão em memória. A tela Editar altera o nome, não o e-mail ou senha. As regras restringem os dados ao próprio usuário.
