import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useStore } from './store';

const Case = function({ x, y, value, isRevealed, isMine }) {
  const revealCell = useStore(state => state.revealCell);
  const status = useStore(state => state.status);

  const handlePress = () => {
    if (status === 'playing') {
      revealCell(x, y);
    }
  };

  let bgColor = "bg-green-500";
  let textColor = "text-black";

  if (isRevealed) {
    if (isMine) {
      bgColor = "bg-red-600";
      textColor = "text-white";
    } else {
      bgColor = "bg-gray-200";
    }
  }

  return (
    <Pressable onPress={handlePress}>
      <View className={`w-12 h-12 border border-gray-400 flex items-center justify-center ${bgColor}`}>
        {isRevealed && (
          <Text className={`${textColor} font-bold`}>
            {isMine ? "X" : (value > 0 ? value : "")}
          </Text>
        )}
      </View>
    </Pressable>
  );
};

export { Case };
