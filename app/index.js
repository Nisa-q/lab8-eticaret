import React, { useEffect, useState, useRef } from 'react';

import {
  View,
  Text,
  FlatList,
  TextInput,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import UrunKarti from '../components/UrunKarti';
import { useSepet } from '../context/SepetContext';

export default function AnaSayfa() {
  const router = useRouter();
  const listeRef = useRef(null);
  const { toplamAdet } = useSepet();
  const [arama, setArama] = useState('');
  const [tekrar, setTekrar] = useState(0);

  const [urunler, setUrunler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState('');

  // Arama değişince API'den yeni ürünleri alır.
  useEffect(() => {
    let aktif = true;
    const controller = new AbortController();
    setYukleniyor(true);
    setHata('');
    async function urunleriGetir() {
      try {
        const sorgu = arama.trim();
        const adres = sorgu
          ? `https://dummyjson.com/products/search?q=${encodeURIComponent(sorgu)}`
          : 'https://dummyjson.com/products?limit=20';
        const cevap = await fetch(adres, { signal: controller.signal });
        if (!cevap.ok) throw new Error('Ürünler alınamadı.');
        const veri = await cevap.json();
        if (aktif) setUrunler(veri.products);
      } catch (error) {
        if (aktif) setHata(error.message);
      } finally {
        if (aktif) setYukleniyor(false);
      }
    }
    const zaman = setTimeout(urunleriGetir, arama.trim() ? 300 : 0);
    return () => { aktif = false; clearTimeout(zaman); controller.abort(); };
  }, [arama, tekrar]);

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <View style={styles.ustAlan}>
        <View style={{flex: 1}}>
          <Text style={styles.baslik}>Shop<Text style={{color: '#AF6676'}}>Market</Text></Text>
          <Text style={styles.altBaslik}>Alışverişin keyfini çıkar.</Text>
        </View>
        <Pressable style={styles.sepetButon} onPress={() => router.push('/sepet')} accessibilityLabel={`Sepetim (${toplamAdet})`}>
          <Text style={styles.butonYazi}>🛒 {toplamAdet}</Text>
          <Text style={styles.sepetYazi}>Sepetim</Text>
        </Pressable>
      </View>
      <View style={styles.aramaAlan}>
        <TextInput value={arama} onChangeText={setArama} placeholder="Ürün, kategori veya marka ara..." placeholderTextColor="#526578" style={styles.arama} />
        {arama !== '' && <Pressable onPress={() => setArama('')}><Text style={{color: '#0F4E77'}}>Aramayı Temizle</Text></Pressable>}
      </View>
      {yukleniyor ? (
        <ActivityIndicator
          size="large"
          color="#0F4E77"
          style={styles.yukleme}
        />
      ) : hata ? (
        <View style={styles.mesajAlani}>
          <Text style={styles.hata}>{hata}</Text>

          <Pressable
            style={styles.tekrarButon}
            onPress={() => setTekrar(t => t + 1)}
          >
            <Text style={styles.butonYazi}>
              Tekrar Dene
            </Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          ref={listeRef}
          data={urunler}
          numColumns={2}
          columnWrapperStyle={{gap: 12}}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={<View>
            {!arama.trim() && <View style={styles.banner}>
              <View style={styles.daire} />
              <Text style={styles.bannerEtiket}>ALIŞVERİŞ ZAMANI</Text>
              <Text style={styles.bannerBaslik}>Yeni ürünleri keşfet.</Text>
              <Text style={styles.bannerAlt}>Beğendiğin ürünler bir tık uzağında.</Text>
              <Pressable style={styles.firsat} onPress={() => listeRef.current?.scrollToOffset({offset: 190, animated: true})}><Text style={styles.firsatYazi}>Fırsatları keşfet ↘</Text></Pressable>
            </View>}
            <View style={styles.listeBaslik}><Text style={styles.listeYazi}>{arama.trim() ? 'Arama Sonuçları' : 'Tüm Ürünler'}</Text><Text style={styles.altBaslik}>{urunler.length} ürün</Text></View>
          </View>}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.liste}
          ListEmptyComponent={
            <Text>Gösterilecek ürün bulunamadı.</Text>
          }
          renderItem={({ item }) => (
            <UrunKarti
              urun={item}
              onPress={() =>
                router.push(`/urun/${item.id}`)
              }
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF8' },
  ustAlan: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 12, gap: 12 },
  baslik: { fontSize: 30, fontWeight: 'bold', color: '#0F4E77' },
  altBaslik: { fontSize: 13, color: '#526578', marginTop: 4 },
  sepetButon: { backgroundColor: '#0F4E77', padding: 10, borderRadius: 16, alignItems: 'center' },
  butonYazi: { color: '#FFFFFF', fontWeight: 'bold' },
  sepetYazi: { color: '#FFFFFF', fontSize: 10, marginTop: 3 },
  aramaAlan: { paddingHorizontal: 18, paddingBottom: 12, gap: 8 },
  arama: { backgroundColor: '#FFFFFF', borderColor: '#E7BD8B', borderWidth: 1, borderRadius: 16, padding: 14, color: '#0F4E77' },
  banner: { backgroundColor: '#FAD272', borderRadius: 22, padding: 20, marginBottom: 20, overflow: 'hidden' },
  daire: { position: 'absolute', backgroundColor: '#E7BD8B', width: 180, height: 180, borderRadius: 90, right: -65, top: -55, opacity: 0.7 },
  bannerEtiket: { color: '#0F4E77', fontSize: 11, letterSpacing: 2, fontWeight: 'bold' },
  bannerBaslik: { color: '#0F4E77', fontSize: 26, fontWeight: 'bold', marginTop: 10 },
  bannerAlt: { color: '#0F4E77', marginTop: 8, fontSize: 14 },
  firsat: { backgroundColor: '#AF6676', alignSelf: 'flex-start', padding: 12, borderRadius: 10, marginTop: 16 },
  firsatYazi: { color: '#FFFFFF', fontWeight: 'bold' },
  listeBaslik: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  listeYazi: { color: '#0F4E77', fontSize: 22, fontWeight: 'bold' },
  liste: { paddingHorizontal: 18, paddingBottom: 20 },
  yukleme: { flex: 1, justifyContent: 'center' },
  mesajAlani: { alignItems: 'center', marginTop: 40, padding: 16 },
  hata: { color: '#dc2626', marginBottom: 16, textAlign: 'center' },
  tekrarButon: { backgroundColor: '#0F4E77', padding: 12, borderRadius: 8 },
});
