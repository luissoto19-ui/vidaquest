// Tienda y vestidor: cambia ropa, peinado, accesorios, piel y color de pelo.
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Personaje from '../components/Personaje';
import { Boton, Presionable, Tarjeta, Titulo } from '../components/UI';
import { LOGROS } from '../data/logros';
import { CATEGORIAS, COLORES_PELO, ITEMS, ITEMS_POR_ID, PIELES } from '../data/tienda';
import { useJuego } from '../estado/JuegoContext';
import { COLORES } from '../tema';
import { calcularAnimo } from '../utils/juego';
import { Muestras } from './Bienvenida';
import Mascota from '../components/Mascota';
import PanelMascotas from '../components/PanelMascotas';
import { calcularAnimoMascota } from '../utils/juego';
import Escenario from '../components/Escenario';
import { vibrarExito, vibrarSeleccion } from '../utils/vibrar';

const PESTANAS = ['mascotas', 'peinado', 'camisa', 'pantalon', 'zapatos', 'accesorio', 'fondo', 'colores'];
// Pestañas que no son una categoría de ropa
const INFO_PESTANA = {
  mascotas: { emoji: '🐾', nombre: 'Mascotas' },
  colores: { emoji: '🎨', nombre: 'Colores' },
};

const nombreLogro = (id) => LOGROS.find((l) => l.id === id)?.nombre;

export default function Personalizar() {
  const { estado, comprar, cambiarApariencia } = useJuego();
  const [pestana, setPestana] = useState('camisa');
  const [seleccion, setSeleccion] = useState(null); // prenda que estás "probándote" sin tenerla
  const { apariencia, inventario, monedas } = estado;
  const mascota = estado.mascotaActiva ? estado.mascotas[estado.mascotaActiva] : null;

  // Si estás viendo una prenda que no tienes, el personaje te la muestra puesta.
  const itemVista = seleccion ? ITEMS_POR_ID[seleccion] : null;
  let vista = itemVista ? { ...apariencia, [itemVista.categoria]: itemVista.id } : apariencia;
  if (pestana === 'peinado') vista = { ...vista, accesorio: null };

  const tocar = (item) => {
    if (!item) {
      setSeleccion(null);
      cambiarApariencia('accesorio', null);
      return;
    }
    if (inventario.includes(item.id)) {
      setSeleccion(null);
      if (apariencia[item.categoria] !== item.id) vibrarSeleccion();
      cambiarApariencia(item.categoria, item.id);
    } else {
      setSeleccion(item.id);
    }
  };

  const items = ITEMS.filter((i) => i.categoria === pestana);

  return (
    <View style={{ flex: 1 }}>
      <View style={estilos.cabecera}>
        <Titulo style={{ flex: 1, marginBottom: 0 }}>Personalizar</Titulo>
        <View style={estilos.pildora}>
          <Text style={estilos.pildoraTexto}>🪙 {monedas}</Text>
        </View>
      </View>

      <View style={estilos.escenario}>
        <Escenario id={vista.fondo} />
        <Personaje apariencia={vista} animo={calcularAnimo(estado.barras)} alto={220} />
        {mascota && (
          <View style={estilos.mascota}>
            <Mascota especie={estado.mascotaActiva} animo={calcularAnimoMascota(estado)} accesorio={mascota.accesorio} alto={80} />
          </View>
        )}
      </View>

      {itemVista && (
        <Tarjeta style={estilos.compra}>
          <View style={{ flex: 1 }}>
            <Text style={estilos.compraNombre}>{itemVista.nombre}</Text>
            <Text style={estilos.compraInfo}>
              {itemVista.logro
                ? `🔒 Se gana con el logro "${nombreLogro(itemVista.logro)}"`
                : monedas >= itemVista.precio
                ? `Cuesta ${itemVista.precio} 🪙`
                : `Te faltan ${itemVista.precio - monedas} 🪙. ¡Cumple misiones!`}
            </Text>
          </View>
          {!itemVista.logro && (
            <Boton
              titulo="Comprar"
              deshabilitado={monedas < itemVista.precio}
              onPress={() => {
                vibrarExito();
                comprar(itemVista.id);
                setSeleccion(null);
              }}
              style={{ paddingVertical: 10 }}
            />
          )}
          <Pressable onPress={() => setSeleccion(null)} style={{ padding: 8 }}>
            <Text style={{ fontSize: 18, color: COLORES.textoSuave }}>✕</Text>
          </Pressable>
        </Tarjeta>
      )}

      {/* Todas las pestañas a la vista, en una cuadrícula de 2 filas (nada queda escondido) */}
      <View style={estilos.pestanas}>
        {PESTANAS.map((p) => {
          const info = INFO_PESTANA[p] || CATEGORIAS[p];
          const activa = pestana === p;
          return (
            <Presionable
              key={p}
              style={[estilos.pestana, activa && estilos.pestanaActiva]}
              onPress={() => {
                setPestana(p);
                setSeleccion(null);
              }}
            >
              <Text style={estilos.pestanaEmoji}>{info.emoji}</Text>
              <Text style={[estilos.pestanaTexto, activa && { color: '#fff' }]} numberOfLines={1}>
                {info.nombre}
              </Text>
            </Presionable>
          );
        })}
      </View>

      <ScrollView contentContainerStyle={estilos.rejilla}>
        {pestana === 'mascotas' ? (
          <PanelMascotas />
        ) : pestana === 'colores' ? (
          <Tarjeta style={{ width: '100%' }}>
            <Text style={estilos.etiqueta}>Tono de piel</Text>
            <Muestras colores={PIELES} actual={apariencia.piel} onElegir={(c) => cambiarApariencia('piel', c)} />
            <Text style={estilos.etiqueta}>Color de pelo</Text>
            <Muestras colores={COLORES_PELO} actual={apariencia.colorPelo} onElegir={(c) => cambiarApariencia('colorPelo', c)} />
          </Tarjeta>
        ) : (
          <>
            {pestana === 'accesorio' && (
              <Presionable style={[estilos.item, !apariencia.accesorio && estilos.itemPuesto]} onPress={() => tocar(null)}>
                <Text style={{ fontSize: 34, marginVertical: 22 }}>🚫</Text>
                <Text style={estilos.itemNombre}>Ninguno</Text>
              </Presionable>
            )}
            {items.map((item) => {
              const tiene = inventario.includes(item.id);
              const puesto = apariencia[item.categoria] === item.id;
              return (
                <Presionable
                  key={item.id}
                  style={[estilos.item, puesto && estilos.itemPuesto, seleccion === item.id && estilos.itemViendo]}
                  onPress={() => tocar(item)}
                >
                  {item.categoria === 'fondo' ? (
                    <View style={estilos.miniFondo}>
                      <Escenario id={item.id} />
                    </View>
                  ) : (
                    <Personaje
                      apariencia={{
                        ...apariencia,
                        [item.categoria]: item.id,
                        // en peinados quitamos el accesorio para que la gorra no tape el pelo
                        ...(item.categoria === 'peinado' ? { accesorio: null } : {}),
                      }}
                      alto={90}
                    />
                  )}
                  <Text style={estilos.itemNombre} numberOfLines={1}>
                    {item.nombre}
                  </Text>
                  <Text style={[estilos.itemPrecio, tiene && { color: COLORES.exito }]}>
                    {puesto ? 'Puesto' : tiene ? 'Tuyo' : item.logro ? '🔒 Logro' : `${item.precio} 🪙`}
                  </Text>
                </Presionable>
              );
            })}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  cabecera: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 14 },
  pildora: { backgroundColor: '#fff', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  pildoraTexto: { fontWeight: '800', fontSize: 15, color: COLORES.texto },
  escenario: {
    alignItems: 'center',
    backgroundColor: COLORES.primarioClaro,
    borderRadius: 28,
    marginHorizontal: 18,
    marginTop: 10,
    paddingVertical: 8,
    overflow: 'hidden', // para que el fondo respete las esquinas redondeadas
  },
  miniFondo: { width: 84, height: 90, borderRadius: 12, overflow: 'hidden' },
  mascota: { position: 'absolute', right: 30, bottom: 10 },
  compra: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 18, marginTop: 10, marginBottom: 0, padding: 12 },
  compraNombre: { fontWeight: '800', fontSize: 16, color: COLORES.texto },
  compraInfo: { color: COLORES.textoSuave, fontSize: 13, marginTop: 2 },
  pestanas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    marginTop: 10,
    rowGap: 6,
  },
  pestana: {
    width: '23.5%',
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingVertical: 6,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORES.borde,
  },
  pestanaActiva: { backgroundColor: COLORES.primario, borderColor: COLORES.primario },
  pestanaEmoji: { fontSize: 18 },
  pestanaTexto: { fontSize: 11, fontWeight: '700', color: COLORES.texto, marginTop: 1 },
  rejilla: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, paddingBottom: 30 },
  item: {
    width: '30%',
    margin: '1.66%',
    backgroundColor: '#fff',
    borderRadius: 18,
    alignItems: 'center',
    paddingVertical: 8,
    borderWidth: 2.5,
    borderColor: 'transparent',
  },
  itemPuesto: { borderColor: COLORES.exito },
  itemViendo: { borderColor: COLORES.primario },
  itemNombre: { fontSize: 12, fontWeight: '700', color: COLORES.texto, marginTop: 4, paddingHorizontal: 4 },
  itemPrecio: { fontSize: 12, fontWeight: '800', color: COLORES.primario, marginTop: 2 },
  etiqueta: { fontWeight: '700', color: COLORES.texto, marginBottom: 8, marginTop: 6, fontSize: 15 },
});
