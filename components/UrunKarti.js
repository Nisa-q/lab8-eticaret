import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

export default function UrunKarti({ urun, onPress }) {
  return (
    <Pressable style={styles.kart} onPress={onPress} accessibilityRole="button">
      <View style={styles.resimAlan}>
        <Image source={{ uri: urun.thumbnail }} style={styles.resim} resizeMode="contain" />
        {urun.discountPercentage > 0 && <View style={styles.indirim}><Text style={styles.indirimYazi}>%{Math.round(urun.discountPercentage)} İndirim</Text></View>}
      </View>
      <Text style={styles.kategori} numberOfLines={1}>{urun.category.toUpperCase()}</Text>
      <Text style={styles.baslik} numberOfLines={2}>{urun.title}</Text>
      <Text style={styles.puan}><Text style={styles.yildiz}>★ </Text>{urun.rating}</Text>
      <View style={styles.alt}><Text style={styles.fiyat}>${urun.price.toFixed(2)}</Text><View style={styles.ok}><Text style={styles.okYazi}>↗</Text></View></View>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  kart: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 18, padding: 10, borderWidth: 1, borderColor: '#E7BD8B', marginBottom: 12, shadowColor: '#0F4E77', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: {width: 0, height: 3}, elevation: 2 },
  resimAlan: { backgroundColor: '#FBF5E9', borderRadius: 13, aspectRatio: 1, justifyContent: 'center', overflow: 'hidden' },
  resim: { width: '100%', height: '100%' },
  indirim: { position: 'absolute', top: 7, left: 7, backgroundColor: '#E7EDDF', paddingHorizontal: 7, paddingVertical: 5, borderRadius: 8 },
  indirimYazi: { color: '#36733A', fontSize: 11, fontWeight: 'bold' },
  kategori: { color: '#526578', fontSize: 11, marginTop: 10 },
  baslik: { color: '#0F4E77', fontSize: 15, fontWeight: 'bold', minHeight: 42, marginTop: 5 },
  puan: { color: '#526578', fontSize: 13, marginTop: 8 },
  yildiz: { color: '#B47717', fontSize: 18 },
  alt: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 7 },
  fiyat: { color: '#AF6676', fontWeight: 'bold', fontSize: 18, flexShrink: 1 },
  ok: { backgroundColor: '#0F4E77', borderRadius: 10, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  okYazi: { color: '#FFFFFF', fontSize: 23 },
});
