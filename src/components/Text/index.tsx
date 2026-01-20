import React from 'react';
import { Text as RNText, TextStyle } from 'react-native';

interface TextProps {
  text: string | number;
  style?: TextStyle | TextStyle[];
  [key: string]: any;
}

export default function Text({ text, style, ...props }: TextProps) {
  return (
    <RNText style={style} {...props}>
      {text}
    </RNText>
  );
}
