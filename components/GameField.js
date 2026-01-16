import { useState, useEffect } from 'react';
import { Text, View } from 'react-native';
import { Case } from './Case';
import { useStore } from './store'

const GameField = ({ caseWidth, caseHeight }) => {
  
  const [caseLines, setCaseLines] = useState([]);
  const [mineCoords, setMineCoords] = useState([]);

  const isGameOver = useStore(state => state.isGameOver)

  const drawCases = () => {
    let initialCaseLines = []
    for (let y = 0; y < caseHeight; y++) {
      let caseLine = []
      for (let x = 0; x < caseWidth; x++) {
        let value = "0"
        if (intersect([x, y], mineCoords)) {
          value = "x"
        } else {
          value = getMineAround(x, y, mineCoords)
        }
        caseLine.push({x: x, y: y, value: value})
      }
      initialCaseLines.push(caseLine)
    }
    setCaseLines(initialCaseLines)
  }

  useEffect(() => {
    setMineCoords(
      generateMines(getMineAmount(caseWidth, caseHeight), caseWidth, caseHeight)
    );
  }, [])

  useEffect(() => {
    drawCases();
  }, [mineCoords])

  return (
    <View style={{display: "flex", justifyContent: "center", alignItems: "center", paddingVertical: 5}}>
      <View>
        <Text style={{paddingBottom: 5}}>Demineur</Text>
      </View>
      <Text>{isGameOver ? "Game Over" : ""}</Text>
      <View style={{flexDirection: 'column'}}>
      {
        caseLines.map((line, lineIndex) =>
        (
          <View key={lineIndex} style={{flexDirection: 'row'}}>
          {
            line.map((casee, caseIndex)=> <Case key={caseIndex} x={casee.x} y={casee.y} value={casee.value} showValue={false}/>)
          }
          </View>
        )
        )
      }
      </View>

    </View>
  );
};

function getMineAround(x, y, mineCoords) {
  let mineAround = 0;

  if (intersect([x, y + 1], mineCoords)) mineAround++;
  if (intersect([x, y - 1], mineCoords)) mineAround++;
  if (intersect([x + 1, y], mineCoords)) mineAround++;
  if (intersect([x - 1, y], mineCoords)) mineAround++;
  if (intersect([x + 1, y + 1], mineCoords)) mineAround++;
  if (intersect([x + 1, y - 1], mineCoords)) mineAround++;
  if (intersect([x - 1, y + 1], mineCoords)) mineAround++;
  if (intersect([x - 1, y - 1], mineCoords)) mineAround++;

  return mineAround;
}

function intersect(coord, coordList) {
  return coordList.some(([mx, my]) => coord[0] == mx && coord[1] == my)
}

function generateMines(mineAmount, caseWidth, caseHeight) {
  let minesCoords = []
  for (let i = 0; i < mineAmount; i++) {
    const coord = randomCoord(caseWidth - 1, caseHeight - 1)
    if (!intersect(coord, minesCoords))
      minesCoords.push(coord)
  }
  return minesCoords;
}

function getMineAmount(caseWidth, caseHeight) {
  const base = caseWidth * caseHeight
  return (base - (base % 2)) / 2
}

function randomCoord(maxX, maxY) {
  return [randomInt(0, maxX), randomInt(0, maxY)]
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export { GameField };
