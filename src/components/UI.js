// Piezas pequeñas que se repiten en varias pantallas: botones, tarjetas, barras, chips.
import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { AREAS, COLORES, SOMBRA } from '../tema';

// Curva "ease-out" fuerte: arranca rápido y frena suave. La usamos en toda la UI.
export const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

const PressableAnimado = Animated.createAnimatedComponent(Pressable);

// Cualquier cosa que se pueda tocar: al apretar se "hunde" un poquito (escala 0.97)
// en 150 ms. Así se siente físico, como un botón de verdad.
export function Presionable({ style, children, onPressIn, onPressOut, disabled, ...resto }) {
  const [apretado, setApretado] = useState(false);
  return (
    <PressableAnimado
      {...resto}
      disabled={disabled}
      hitSlop={6}
      pressRetentionOffset={12}
      onPressIn={(e) => {
        setApretado(true);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        setApretado(false);
        onPressOut?.(e);
      }}
      style={[
        style,
        {
          transform: [{ scale: apretado && !disabled ? 0.97 : 1 }],
          // la escala al apretar y el cambio de color al activarse se animan solos
          transitionProperty: ['transform', 'backgroundColor', 'borderColor'],
          transitionDuration: 150,
          transitionTimingFunction: 'ease-out',
        },
      ]}
    >
      {children}
    </PressableAnimado>
  );
}

export function Tarjeta({ style, children }) {
  return <View style={[estilos.tarjeta, style]}>{children}</View>;
}

export function Boton({ titulo, onPress, tipo = 'primario', deshabilitado, style }) {
  const secundario = tipo === 'secundario';
  return (
    <Presionable
      onPress={onPress}
      disabled={deshabilitado}
      style={[estilos.boton, secundario && estilos.botonSecundario, deshabilitado && { opacity: 0.4 }, style]}
    >
      <Text style={[estilos.botonTexto, secundario && { color: COLORES.primario }]}>{titulo}</Text>
    </Presionable>
  );
}

export function Chip({ texto, activo, onPress, color = COLORES.primario }) {
  return (
    <Presionable onPress={onPress} style={[estilos.chip, activo && { backgroundColor: color, borderColor: color }]}>
      <Text style={[estilos.chipTexto, activo && { color: '#fff' }]}>{texto}</Text>
    </Presionable>
  );
}

// Recordamos el último valor que se vio en cada barra (por su "id").
// Así, al volver a una pantalla, la barra NO se rellena desde cero cada vez:
// solo se mueve si el valor cambió desde la última vez que la viste.
const ULTIMO_VISTO = {};

// El relleno de color de una barra. Va en posición absoluta y sin hijos, así que
// animar su ancho no obliga a recalcular el resto de la pantalla.
function RellenoAnimado({ valor, color, id }) {
  const destino = Math.min(100, Math.max(0, valor));
  const ancho = useSharedValue(id != null && ULTIMO_VISTO[id] != null ? ULTIMO_VISTO[id] : destino);
  const sinMovimiento = useReducedMotion(); // si la persona pidió "reducir movimiento" en su celular

  useEffect(() => {
    ancho.set(sinMovimiento ? destino : withTiming(destino, { duration: 450, easing: EASE_OUT }));
    if (id != null) ULTIMO_VISTO[id] = destino;
  }, [destino]);

  const estiloAncho = useAnimatedStyle(() => ({ width: `${ancho.get()}%` }));
  return <Animated.View style={[estilos.barraRelleno, { backgroundColor: color }, estiloAncho]} />;
}

export function BarraVida({ area, valor }) {
  const info = AREAS[area];
  return (
    <View style={estilos.barraFila}>
      <Text style={estilos.barraEmoji}>{info.emoji}</Text>
      <View style={{ flex: 1 }}>
        <View style={estilos.barraEncabezado}>
          <Text style={estilos.barraNombre}>{info.nombre}</Text>
          <Text style={[estilos.barraValor, { color: info.color }]}>{Math.round(valor)}/100</Text>
        </View>
        <View style={estilos.barraFondo}>
          <RellenoAnimado valor={valor} color={info.color} id={`barra_${area}`} />
        </View>
      </View>
    </View>
  );
}

export function BarraProgreso({ valor, color = COLORES.primario, alto = 8, id }) {
  return (
    <View style={[estilos.barraFondo, { height: alto }]}>
      <RellenoAnimado valor={valor} color={color} id={id} />
    </View>
  );
}

export function Titulo({ children, style }) {
  return <Text style={[estilos.titulo, style]}>{children}</Text>;
}

export function Subtitulo({ children, style }) {
  return <Text style={[estilos.subtitulo, style]}>{children}</Text>;
}

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: COLORES.tarjeta,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    ...SOMBRA,
  },
  boton: {
    backgroundColor: COLORES.primario,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 16,
    alignItems: 'center',
  },
  botonSecundario: {
    backgroundColor: COLORES.primarioClaro,
  },
  botonTexto: { color: '#fff', fontSize: 16, fontWeight: '700' },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: COLORES.borde,
    backgroundColor: '#fff',
    marginRight: 8,
    marginBottom: 8,
  },
  chipTexto: { color: COLORES.texto, fontSize: 14, fontWeight: '600' },
  barraFila: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  barraEmoji: { fontSize: 24, marginRight: 10 },
  barraEncabezado: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  barraNombre: { fontWeight: '700', color: COLORES.texto, fontSize: 15 },
  barraValor: { fontWeight: '800', fontSize: 14 },
  barraFondo: { height: 12, backgroundColor: '#EEEAF8', borderRadius: 999, overflow: 'hidden' },
  barraRelleno: { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: 999 },
  titulo: { fontSize: 24, fontWeight: '800', color: COLORES.texto, marginBottom: 4 },
  subtitulo: { fontSize: 15, color: COLORES.textoSuave, marginBottom: 14, lineHeight: 21 },
});
