import React from 'react';
import { Text, View, Pressable, ScrollView } from 'react-native';
import { Case } from './Case';
import { useStore } from './store';

const GameField = () => {
  const { width, height, mines, revealed, status, goToMenu } = useStore();

  const getMineAround = (x, y) => {
    let mineAround = 0;
    const neighbors = [
      [x, y + 1], [x, y - 1], [x + 1, y], [x - 1, y],
      [x + 1, y + 1], [x + 1, y - 1], [x - 1, y + 1], [x - 1, y - 1]
    ];

    neighbors.forEach(([nx, ny]) => {
      if (mines.some(m => m[0] === nx && m[1] === ny)) {
        mineAround++;
      }
    });

    return mineAround;
  };

  const rows = [];
  for (let y = 0; y < height; y++) {
    const row = [];
    for (let x = 0; x < width; x++) {
      const isMine = mines.some(m => m[0] === x && m[1] === y);
      const isRevealed = revealed.some(r => r[0] === x && r[1] === y);
      const value = isMine ? 'x' : getMineAround(x, y);
      row.push(
        <Case
          key={`${x}-${y}`}
          x={x}
          y={y}
          value={value}
          isRevealed={isRevealed}
          isMine={isMine}
        />
      );
    }
    rows.push(
      <View key={y} className="flex-row">
        {row}
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 20 }}>
      <Text className="text-2xl font-bold mb-4">Démineur</Text>

      {status === 'won' && <Text className="text-green-600 text-xl font-bold mb-2">Gagné !</Text>}
      {status === 'lost' && <Text className="text-red-600 text-xl font-bold mb-2">Perdu !</Text>}

      <View className="border border-gray-600 mb-6">
        {rows}
      </View>

      <Pressable
        onPress={goToMenu}
        className="bg-blue-600 px-6 py-2 rounded-lg"
      >
        <Text className="text-white font-bold">Retour au Menu</Text>
      </Pressable>
    </ScrollView>
  );
};

export { GameField };
