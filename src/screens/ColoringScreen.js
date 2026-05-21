import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, Dimensions,
} from 'react-native';
import Svg, { Circle, Ellipse, Rect, Path } from 'react-native-svg';
import { COLORS } from '../constants/colors';
import BackButton from '../components/BackButton';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SVG_SIZE = Math.min(SCREEN_WIDTH - 32, 340);

const PALETTES = {
  sky:       ['#B3D9FF', '#D4C5F0', '#FFCDD5', '#B8EACD', '#FFF3A3'],
  ground:    ['#B8EACD', '#C5E8C5', '#FFF3A3', '#FFD4A3', '#B3D9FF'],
  sun:       ['#FFF3A3', '#FFD4A3', '#FFB3C6', '#E8C5F0', '#B3D9FF'],
  earOuter:  ['#E8C5F0', '#FFD4A3', '#FFB3C6', '#B3D9FF', '#B8EACD'],
  earInner:  ['#FFCDD5', '#FFB3C6', '#D4C5F0', '#B8EACD', '#FFF3A3'],
  head:      ['#FFB3C6', '#FFD4A3', '#D4C5F0', '#B3D9FF', '#B8EACD'],
  body:      ['#FFD4A3', '#FFB3C6', '#D4C5F0', '#B8EACD', '#FFF3A3'],
  flower1:   ['#FFB3C6', '#D4C5F0', '#FFF3A3', '#B8EACD', '#B3D9FF'],
  flower2:   ['#D4C5F0', '#FFB3C6', '#B8EACD', '#FFF3A3', '#B3D9FF'],
};

const DEFAULT_COLORS = {
  sky:      PALETTES.sky[0],
  ground:   PALETTES.ground[0],
  sun:      PALETTES.sun[0],
  earOuter: PALETTES.earOuter[0],
  earInner: PALETTES.earInner[0],
  head:     PALETTES.head[0],
  body:     PALETTES.body[0],
  flower1:  PALETTES.flower1[0],
  flower2:  PALETTES.flower2[0],
};

export default function ColoringScreen({ onBack }) {
  const [colors, setColors] = useState(DEFAULT_COLORS);

  const cycle = (region) => {
    const palette = PALETTES[region];
    const idx = palette.indexOf(colors[region]);
    setColors((prev) => ({ ...prev, [region]: palette[(idx + 1) % palette.length] }));
  };

  const c = colors;
  const s = SVG_SIZE / 340;

  return (
    <SafeAreaView style={styles.container}>
      <BackButton onPress={onBack} />
      <Text style={styles.title}>Color Time</Text>
      <Text style={styles.subtitle}>Tap any part to change its color!</Text>
      <View style={[styles.svgWrapper, { width: SVG_SIZE, height: SVG_SIZE }]}>
        <Svg width={SVG_SIZE} height={SVG_SIZE} viewBox="0 0 340 340">

          {/* Sky background */}
          <Rect x="0" y="0" width="340" height="215" fill={c.sky} onPress={() => cycle('sky')} />

          {/* Sun */}
          <Circle cx="285" cy="52" r="32" fill={c.sun} onPress={() => cycle('sun')} />

          {/* Ground */}
          <Rect x="0" y="215" width="340" height="125" fill={c.ground} onPress={() => cycle('ground')} />

          {/* Grass blades */}
          <Path d="M 22 215 Q 27 200 32 215" stroke="#8DC98D" strokeWidth="3" fill="none" />
          <Path d="M 38 215 Q 43 197 48 215" stroke="#8DC98D" strokeWidth="3" fill="none" />
          <Path d="M 292 215 Q 297 200 302 215" stroke="#8DC98D" strokeWidth="3" fill="none" />
          <Path d="M 308 215 Q 313 197 318 215" stroke="#8DC98D" strokeWidth="3" fill="none" />

          {/* Left flower */}
          <Circle cx="55" cy="210" r="11" fill={c.flower1} onPress={() => cycle('flower1')} />
          <Circle cx="35" cy="210" r="11" fill={c.flower1} onPress={() => cycle('flower1')} />
          <Circle cx="75" cy="210" r="11" fill={c.flower1} onPress={() => cycle('flower1')} />
          <Circle cx="55" cy="190" r="11" fill={c.flower1} onPress={() => cycle('flower1')} />
          <Circle cx="55" cy="230" r="11" fill={c.flower1} onPress={() => cycle('flower1')} />
          <Circle cx="55" cy="210" r="9"  fill="#FFF3A3"   onPress={() => cycle('flower1')} />

          {/* Right flower */}
          <Circle cx="285" cy="210" r="11" fill={c.flower2} onPress={() => cycle('flower2')} />
          <Circle cx="265" cy="210" r="11" fill={c.flower2} onPress={() => cycle('flower2')} />
          <Circle cx="305" cy="210" r="11" fill={c.flower2} onPress={() => cycle('flower2')} />
          <Circle cx="285" cy="190" r="11" fill={c.flower2} onPress={() => cycle('flower2')} />
          <Circle cx="285" cy="230" r="11" fill={c.flower2} onPress={() => cycle('flower2')} />
          <Circle cx="285" cy="210" r="9"  fill="#FFF3A3"   onPress={() => cycle('flower2')} />

          {/* Bunny left ear outer */}
          <Ellipse cx="148" cy="98" rx="17" ry="40"
            fill={c.earOuter}
            transform="rotate(-10 148 98)"
            onPress={() => cycle('earOuter')}
          />
          {/* Bunny right ear outer */}
          <Ellipse cx="192" cy="98" rx="17" ry="40"
            fill={c.earOuter}
            transform="rotate(10 192 98)"
            onPress={() => cycle('earOuter')}
          />
          {/* Bunny left ear inner */}
          <Ellipse cx="148" cy="98" rx="9" ry="27"
            fill={c.earInner}
            transform="rotate(-10 148 98)"
            onPress={() => cycle('earInner')}
          />
          {/* Bunny right ear inner */}
          <Ellipse cx="192" cy="98" rx="9" ry="27"
            fill={c.earInner}
            transform="rotate(10 192 98)"
            onPress={() => cycle('earInner')}
          />

          {/* Bunny head */}
          <Circle cx="170" cy="158" r="46" fill={c.head} onPress={() => cycle('head')} />

          {/* Eyes */}
          <Circle cx="155" cy="150" r="5.5" fill="#5C4A6E" />
          <Circle cx="185" cy="150" r="5.5" fill="#5C4A6E" />
          <Circle cx="157" cy="148" r="2"   fill="white" />
          <Circle cx="187" cy="148" r="2"   fill="white" />

          {/* Nose */}
          <Ellipse cx="170" cy="165" rx="5" ry="4" fill="#5C4A6E" />

          {/* Cheeks */}
          <Circle cx="147" cy="165" r="12" fill="#FFCDD5" opacity="0.45" />
          <Circle cx="193" cy="165" r="12" fill="#FFCDD5" opacity="0.45" />

          {/* Mouth */}
          <Path d="M 163 170 Q 170 177 177 170" stroke="#5C4A6E" strokeWidth="2.5" fill="none" strokeLinecap="round" />

          {/* Bunny body */}
          <Ellipse cx="170" cy="238" rx="50" ry="42" fill={c.body} onPress={() => cycle('body')} />

          {/* Tail */}
          <Circle cx="210" cy="255" r="14" fill="white" opacity="0.85" />

        </Svg>
      </View>
      <Text style={styles.hint}>Each tap cycles to a new color</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: 14,
  },
  svgWrapper: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  hint: {
    fontSize: 13,
    color: COLORS.textLight,
    marginTop: 14,
    fontStyle: 'italic',
  },
});
