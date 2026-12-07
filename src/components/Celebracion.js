// Pantalla de celebración cuando subes de nivel. Es un momento raro (unas cuantas
// veces por semana), así que aquí sí vale la pena una animación más llamativa.
import React from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';
import Personaje from './Personaje';
import Escenario from './Escenario';
import { Boton } from './UI';
import { useJuego } from '../estado/JuegoContext';
import { COLORES } from '../tema';

// La tarjeta aparece creciendo un poquito (de 90% a 100%) y de transparente a visible.
// Nunca desde escala 0: nada en la vida real aparece de la nada.
const APARECER = {
  from: { opacity: 0, transform: [{ scale: 0.9 }, { translateY: 12 }] },
  to: { opacity: 1, transform: [{ scale: 1 }, { translateY: 0 }] },
};
const SOLO_APARECER = { from: { opacity: 0 }, to: { opacity: 1 } };

// La estrella "late" despacio mientras la celebración está abierta.
const LATIDO = {
  from: { transform: [{ scale: 1 }] },
  to: { transform: [{ scale: 1.12 }] },
};

export default function Celebracion() {
  const { estado, cerrarCelebracion } = useJuego();
  const sinMovimiento = useReducedMotion();
  const nivel = estado.celebracion;
  if (!nivel) return null;

  return (
    <Modal transparent animationType="fade" visible onRequestClose={cerrarCelebracion} statusBarTranslucent>
      <View style={estilos.fondo}>
        <Animated.View
          style={[
            estilos.tarjeta,
            {
              animationName: sinMovimiento ? SOLO_APARECER : APARECER,
              animationDuration: 280,
              animationTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)',
              animationFillMode: 'both',
            },
          ]}
        >
          <Animated.Text
            style={[
              estilos.estrella,
              !sinMovimiento && {
                animationName: LATIDO,
                animationDuration: 900,
                animationDirection: 'alternate',
                animationIterationCount: 'infinite',
                animationTimingFunction: 'ease-in-out',
              },
            ]}
          >
            ⭐
          </Animated.Text>
          <Text style={estilos.titulo}>¡Subiste de nivel!</Text>
          <Text style={estilos.nivel}>Nivel {nivel}</Text>
          <View style={estilos.escenario}>
            <Escenario id={estado.apariencia.fondo} />
            <Personaje apariencia={estado.apariencia} animo="feliz" alto={200} />
          </View>
          <Text style={estilos.texto}>
            Cada misión que cumples te hace más fuerte en la vida real. ¡Sigue así, {estado.nombre}!
          </Text>
          <Boton titulo="¡Genial! 🎉" onPress={cerrarCelebracion} style={{ alignSelf: 'stretch' }} />
        </Animated.View>
      </View>
    </Modal>
  );
}

const estilos = StyleSheet.create({
  fondo: {
    flex: 1,
    backgroundColor: 'rgba(30, 20, 70, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  tarjeta: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#fff',
    borderRadius: 28,
    padding: 22,
    alignItems: 'center',
  },
  estrella: { fontSize: 44, marginTop: -4 },
  titulo: { fontSize: 24, fontWeight: '900', color: COLORES.texto, marginTop: 4 },
  nivel: { fontSize: 18, fontWeight: '800', color: COLORES.primario, marginBottom: 10 },
  escenario: {
    alignSelf: 'stretch',
    alignItems: 'center',
    borderRadius: 22,
    overflow: 'hidden',
    paddingVertical: 8,
    backgroundColor: COLORES.primarioClaro,
  },
  texto: { textAlign: 'center', color: COLORES.textoSuave, fontSize: 14, lineHeight: 20, marginVertical: 14 },
});
