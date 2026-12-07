// Fondos (escenarios) que van detrás del personaje. Se dibujan en un lienzo de 300 x 340
// y se recortan para llenar el espacio disponible sin deformarse.
import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { ITEMS_POR_ID } from '../data/tienda';

function Lila() {
  return <Rect width="300" height="340" fill="#E7E0FF" />;
}

function Cuarto() {
  return (
    <G>
      <Rect width="300" height="340" fill="#FDE9CF" />
      {/* ventana */}
      <Rect x="26" y="46" width="78" height="70" rx="6" fill="#A9DDFB" stroke="#FFFFFF" strokeWidth="6" />
      <Rect x="62" y="46" width="6" height="70" fill="#FFFFFF" />
      <Rect x="26" y="78" width="78" height="6" fill="#FFFFFF" />
      {/* cuadro */}
      <Rect x="206" y="56" width="62" height="46" rx="4" fill="#FFFFFF" />
      <Path d="M212 96 L230 74 L244 88 L252 80 L262 96 Z" fill="#7CCB6B" />
      <Circle cx="250" cy="68" r="5" fill="#F5B700" />
      {/* piso y tapete */}
      <Rect y="250" width="300" height="90" fill="#C9925E" />
      <Rect y="250" width="300" height="5" fill="#B07A4A" />
      <Ellipse cx="150" cy="300" rx="110" ry="22" fill="#E86A92" opacity="0.85" />
      {/* planta */}
      <Rect x="250" y="214" width="26" height="36" rx="4" fill="#E07A3E" />
      <Ellipse cx="256" cy="204" rx="9" ry="18" fill="#4CAF63" />
      <Ellipse cx="272" cy="202" rx="9" ry="20" fill="#5CC273" />
    </G>
  );
}

function Parque() {
  return (
    <G>
      <Rect width="300" height="340" fill="#BFE7FF" />
      <Circle cx="248" cy="58" r="26" fill="#FFD54A" />
      <G fill="#FFFFFF">
        <Ellipse cx="70" cy="56" rx="30" ry="12" />
        <Ellipse cx="92" cy="48" rx="20" ry="12" />
        <Ellipse cx="180" cy="92" rx="24" ry="9" />
      </G>
      <Ellipse cx="60" cy="262" rx="140" ry="60" fill="#8ED47D" />
      <Ellipse cx="260" cy="268" rx="130" ry="56" fill="#7CCB6B" />
      <Rect y="262" width="300" height="78" fill="#6BBF5A" />
      {/* árbol */}
      <Rect x="34" y="170" width="16" height="70" rx="4" fill="#8A5A3B" />
      <Circle cx="42" cy="158" r="34" fill="#4CAF63" />
      <Circle cx="22" cy="176" r="20" fill="#4CAF63" />
      <Circle cx="62" cy="178" r="20" fill="#5CC273" />
      {/* flores */}
      {[[230, 290, '#FF5C8A'], [256, 304, '#F5B700'], [212, 312, '#FFFFFF'], [72, 304, '#FF8A3D']].map(([x, y, c], i) => (
        <G key={i}>
          <Circle cx={x} cy={y} r="6" fill={c} />
          <Circle cx={x} cy={y} r="2.5" fill="#FFE27A" />
        </G>
      ))}
    </G>
  );
}

function Playa() {
  return (
    <G>
      <Rect width="300" height="340" fill="#9EDCFF" />
      <Circle cx="70" cy="64" r="28" fill="#FFD54A" />
      <Rect y="176" width="300" height="80" fill="#3FA9E0" />
      <Path d="M0 196 Q25 188 50 196 T100 196 T150 196 T200 196 T250 196 T300 196" stroke="#BFE9FF" strokeWidth="4" fill="none" />
      <Path d="M0 226 Q25 218 50 226 T100 226 T150 226 T200 226 T250 226 T300 226" stroke="#BFE9FF" strokeWidth="4" fill="none" />
      <Path d="M0 252 Q75 238 150 250 T300 246 L300 340 L0 340 Z" fill="#F5D9A0" />
      {/* palmera */}
      <Path d="M252 300 Q246 230 262 168" stroke="#9C6B42" strokeWidth="12" fill="none" strokeLinecap="round" />
      <G fill="#3DAE5C">
        <Path d="M262 168 Q222 150 200 172 Q232 162 262 172 Z" />
        <Path d="M262 168 Q296 146 300 178 Q284 162 262 172 Z" />
        <Path d="M262 166 Q248 128 220 130 Q246 140 260 170 Z" />
        <Path d="M262 166 Q276 128 300 136 Q278 140 264 170 Z" />
      </G>
      <Circle cx="258" cy="176" r="6" fill="#7A4E2D" />
      {/* pelota de playa */}
      <Circle cx="50" cy="300" r="18" fill="#FFFFFF" />
      <Path d="M50 282 A18 18 0 0 1 68 300 L50 300 Z" fill="#E74C3C" />
      <Path d="M50 318 A18 18 0 0 1 32 300 L50 300 Z" fill="#3D8BFF" />
    </G>
  );
}

const VENTANAS = [
  [14, 150], [34, 150], [14, 180], [34, 200], [74, 118], [94, 138], [74, 168], [94, 198],
  [206, 128], [226, 128], [206, 168], [226, 188], [258, 150], [278, 170], [258, 210],
];

function Ciudad() {
  return (
    <G>
      <Rect width="300" height="340" fill="#2B2560" />
      <Circle cx="236" cy="60" r="24" fill="#FFF4C4" />
      <Circle cx="246" cy="52" r="22" fill="#2B2560" />
      {[[40, 40], [110, 70], [160, 30], [190, 96], [70, 100], [280, 110], [20, 120]].map(([x, y], i) => (
        <Circle key={i} cx={x} cy={y} r="2" fill="#FFFFFF" />
      ))}
      <G fill="#3D3678">
        <Rect x="0" y="136" width="56" height="204" />
        <Rect x="62" y="104" width="50" height="236" />
        <Rect x="196" y="116" width="50" height="224" />
        <Rect x="250" y="140" width="50" height="200" />
      </G>
      {VENTANAS.map(([x, y], i) => (
        <Rect key={i} x={x} y={y} width="10" height="12" rx="2" fill="#FFD54A" opacity={i % 3 === 0 ? 0.4 : 0.95} />
      ))}
      <Rect y="278" width="300" height="62" fill="#1F1A48" />
    </G>
  );
}

function Espacio() {
  return (
    <G>
      <Rect width="300" height="340" fill="#140F38" />
      {[[30, 40], [80, 90], [140, 30], [200, 70], [270, 40], [40, 160], [110, 140], [250, 150], [170, 120], [20, 230], [280, 220]].map(
        ([x, y], i) => (
          <Circle key={i} cx={x} cy={y} r={i % 2 ? 1.6 : 2.4} fill="#FFFFFF" opacity={i % 3 ? 0.9 : 0.5} />
        )
      )}
      {/* planeta con anillo */}
      <Circle cx="236" cy="86" r="30" fill="#FF8A5B" />
      <Ellipse cx="236" cy="86" rx="50" ry="10" fill="none" stroke="#FFD54A" strokeWidth="4" />
      <Circle cx="60" cy="70" r="12" fill="#7FD3F7" />
      {/* suelo de la luna */}
      <Ellipse cx="150" cy="330" rx="220" ry="74" fill="#B7B3C9" />
      <Ellipse cx="80" cy="296" rx="18" ry="6" fill="#9A95B0" />
      <Ellipse cx="230" cy="306" rx="24" ry="7" fill="#9A95B0" />
    </G>
  );
}

const DIBUJOS = { lila: Lila, cuarto: Cuarto, parque: Parque, playa: Playa, ciudad: Ciudad, espacio: Espacio };

// Ocupa todo el espacio de su contenedor (que debe tener overflow: 'hidden').
export default function Escenario({ id, style }) {
  const estilo = ITEMS_POR_ID[id]?.estilo || 'lila';
  const Dibujo = DIBUJOS[estilo] || Lila;
  return (
    <Svg style={[StyleSheet.absoluteFill, style]} viewBox="0 0 300 340" preserveAspectRatio="xMidYMid slice">
      <Dibujo />
    </Svg>
  );
}
