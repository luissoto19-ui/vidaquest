// Vibraciones suaves (haptics). Reglas que seguimos:
// - Solo UNA vibración por acción del jugador, y al mismo tiempo que lo que se ve.
// - Nunca es el único aviso: siempre va junto con algo en pantalla
//   (mucha gente tiene la vibración apagada).
import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

const disponible = Platform.OS !== 'web';

// Algo salió bien: completar una misión, comprar, adoptar una mascota.
export function vibrarExito() {
  if (!disponible) return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
}

// Elegir algo de una lista: ponerse una prenda que ya tienes, cambiar de pestaña de ropa.
export function vibrarSeleccion() {
  if (!disponible) return;
  Haptics.selectionAsync().catch(() => {});
}
