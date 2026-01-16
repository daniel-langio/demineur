import { useState, useEffect, useCallback } from 'react';
import { View, Text, Pressable} from 'react-native';
import { useStore } from './store';

const Case = function({x, y, value, showValue}) {
  const [bgColor, setBgColor] = useState("green");
  const [textColor, setTextColor] = useState("black");
  const [valueVisibility, setValueVisibility] = useState(showValue);
  
  const gameOver = useStore(state => state.gameOver)

  const renderValue = useCallback(function () {
    if (value === "x") {
      setBgColor("red")
      setTextColor("white")
      gameOver()
    } else {
      setBgColor("magneta")
    }
    if (valueVisibility === false) setValueVisibility(true)
  }, [value, valueVisibility, gameOver])

  useEffect(() => {
    if (valueVisibility === true) {
      renderValue()
    }
  }, [valueVisibility, renderValue])

  return (
    <Pressable onPress={renderValue}>
      <View style={{
        width: 50,
        height: 50,
        backgroundColor: bgColor,
        borderWidth: 1,
        borderColor: 'gray',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {
          valueVisibility ? <Text style={{color: textColor}}>{value}</Text> : ""          
        }
      </View>
    </ Pressable>
  )
}

export {Case};