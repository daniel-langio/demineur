import React, { useEffect } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useStore } from './store';

const Menu = ({ onOpenSettings }) => {
  const { hasSavedGame, startNewGame, continueGame, checkSavedGame, loadAllSettings } = useStore();

  useEffect(() => {
    checkSavedGame();
    loadAllSettings();
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-gray-100 p-6">
      <Text className="text-4xl font-extrabold text-blue-800 mb-12">MINESWEEPER</Text>

      <Pressable
        onPress={startNewGame}
        className="bg-blue-600 w-full py-4 rounded-xl mb-4 shadow-lg active:bg-blue-700"
      >
        <Text className="text-white text-center text-xl font-bold">Nouvelle Partie</Text>
      </Pressable>

      <Pressable
        onPress={continueGame}
        disabled={!hasSavedGame}
        className={`${hasSavedGame ? 'bg-green-600' : 'bg-gray-400'} w-full py-4 rounded-xl mb-4 shadow-lg active:bg-green-700`}
      >
        <Text className="text-white text-center text-xl font-bold">Continuer</Text>
      </Pressable>

      <Pressable
        onPress={onOpenSettings}
        className="bg-gray-700 w-full py-4 rounded-xl shadow-lg active:bg-gray-800"
      >
        <Text className="text-white text-center text-xl font-bold">Paramètres</Text>
      </Pressable>
    </View>
  );
};

export { Menu };
