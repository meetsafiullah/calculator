import React, { useState } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';

const buttons = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"],
  ["0", "C", "="]
];
const operators = ["*", "-", "+", "/"];

const Index = () => {
  const [currentNumber, setCurrentNumber] = useState("");

  const handlePressButton = (value: string) => {
    if (value === "C") {
      setCurrentNumber("");
    } else if (value === "=") {
      try {
        setCurrentNumber(eval(currentNumber).toString());
      } catch {
        setCurrentNumber("Error");
      }
    } else {
      setCurrentNumber(currentNumber + value);
    }
  };

  const Button = ({ label, onPress, color }: { label: string, onPress: () => void, color?: string }) => {
    const scale = new Animated.Value(1);

    const handlePressIn = () => {
      Animated.spring(scale, {
        toValue: 0.9,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }).start();
    };

    return (
      <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut} onPress={onPress}>
        <Animated.View
          style={{
            transform: [{ scale }],
            backgroundColor: color || 'gray',
            width: 60,
            height: 60,
            borderRadius: 30,
            justifyContent: 'center',
            alignItems: 'center',
            margin: 6,
          }}
        >
          <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>{label}</Text>
        </Animated.View>
      </Pressable>
    );
  };

  return (
    <View style={{
      flex: 1,
      backgroundColor: 'black',
      justifyContent: 'flex-end',
      alignItems: 'center',
      paddingBottom: 40
    }}>

      {/* Display */}
      <View style={{ marginBottom: 30, padding: 20, borderRadius: 10, backgroundColor: 'black ' }}>
        <Text style={{ color: 'white', fontSize: 28, textAlign: 'center' }}>
          {currentNumber || "0"}
        </Text>
      </View>

      {/* Buttons Area */}
      <View style={{ flexDirection: 'row' }}>
        {/* Number Buttons */}
        <View>
          {buttons.map((row, rowIndex) => (
            <View key={rowIndex} style={{ flexDirection: 'row', justifyContent: 'center' }}>
              {row.map((btn, index) => (
                <Button
                  key={index}
                  label={btn}
                  onPress={() => handlePressButton(btn)}
                  color={btn === "=" ? 'orange' : undefined}
                />
              ))}
            </View>
          ))}
        </View>

        {/* Operator Buttons */}
        <View style={{ marginLeft: 10 }}>
          {operators.map((op, index) => (
            <Button
              key={index}
              label={op}
              onPress={() => handlePressButton(op)}
              color="#4b6cb7" // cool grayish-blue
            />
          ))}
        </View>
      </View>
    </View>
  );
};

export default Index;
