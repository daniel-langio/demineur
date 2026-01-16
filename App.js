import { StyleSheet, Text, View } from 'react-native';
import { GameField } from './components/GameField';

export default function App() {
  return (
    <GameField caseHeight={4} caseWidth={4}/>
  );
}

