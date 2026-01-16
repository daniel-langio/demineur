import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { useStore } from './store';

const Settings = ({ onClose }) => {
  const { volume, level, vibration, setSettings } = useStore();

  const levels = ['Easy', 'Medium', 'Hard'];

  return (
    <View className="flex-1 bg-white p-6 pt-12">
      <Text className="text-3xl font-bold text-gray-800 mb-8 text-center">Paramètres</Text>

      <View className="mb-8">
        <Text className="text-lg font-semibold text-gray-700 mb-4">Difficulté</Text>
        <View className="flex-row justify-between">
          {levels.map((l) => (
            <Pressable
              key={l}
              onPress={() => setSettings({ level: l })}
              className={`px-4 py-2 rounded-lg border ${level === l ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-300'}`}
            >
              <Text className={`${level === l ? 'text-white' : 'text-gray-700'} font-medium`}>{l}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View className="mb-8">
        <Text className="text-lg font-semibold text-gray-700 mb-4">Volume: {volume}%</Text>
        <View className="flex-row justify-between items-center bg-gray-100 rounded-lg p-2">
          <Pressable
            onPress={() => setSettings({ volume: Math.max(0, volume - 10) })}
            className="bg-blue-500 w-10 h-10 rounded-full items-center justify-center"
          >
            <Text className="text-white font-bold text-xl">-</Text>
          </Pressable>
          <View className="flex-1 h-2 bg-gray-300 mx-4 rounded-full overflow-hidden">
            <View style={{ width: `${volume}%` }} className="h-full bg-blue-600" />
          </View>
          <Pressable
            onPress={() => setSettings({ volume: Math.min(100, volume + 10) })}
            className="bg-blue-500 w-10 h-10 rounded-full items-center justify-center"
          >
            <Text className="text-white font-bold text-xl">+</Text>
          </Pressable>
        </View>
      </View>

      <View className="mb-8 flex-row justify-between items-center">
        <Text className="text-lg font-semibold text-gray-700">Vibration</Text>
        <Pressable
          onPress={() => setSettings({ vibration: !vibration })}
          className={`w-14 h-8 rounded-full p-1 ${vibration ? 'bg-green-500' : 'bg-gray-400'}`}
        >
          <View className={`w-6 h-6 bg-white rounded-full ${vibration ? 'translate-x-6' : 'translate-x-0'}`} />
        </Pressable>
      </View>

      <View className="mt-auto">
        <Pressable
          onPress={onClose}
          className="bg-blue-600 py-4 rounded-xl active:bg-blue-700"
        >
          <Text className="text-white text-center text-xl font-bold">Sauvegarder et Retour</Text>
        </Pressable>
      </View>
    </View>
  );
};

export { Settings };
