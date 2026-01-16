import "./global.css";
import React, { useState } from 'react';
import { View, Text, SafeAreaView, StatusBar } from 'react-native';
import { Menu } from './components/Menu';
import { GameField } from './components/GameField';
import { Settings } from './components/Settings';
import { useStore } from './components/store';

export default function App() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const status = useStore(state => state.status);

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      {isSettingsOpen ? (
        <Settings onClose={() => setIsSettingsOpen(false)} />
      ) : (
        <View className="flex-1">
          {status === 'menu' ? (
            <Menu onOpenSettings={() => setIsSettingsOpen(true)} />
          ) : (
            <GameField />
          )}
        </View>
      )}
    </SafeAreaView>
  );
}
