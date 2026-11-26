# API Tabanlı E-Ticaret Uygulaması

**Hayrünnisa Sümer** — Mobil Programlama

Expo Router ve JavaScript ile geliştirilen üç ekranlı uygulama. Ürünler DummyJSON REST API üzerinden alınır; sepet Context API ile uygulama belleğinde tutulur. İnternet ürün verileri ve görselleri için gereklidir. Fiyatlar API ile uyumlu olarak dolar cinsindendir.

## Kurulum

```powershell
npm ci
npx expo start --go --clear
```

Expo Go ile QR kodunu okutun. Yerel ağ çalışmazsa `npx expo start --go --tunnel` kullanılabilir. React ve react-dom sürümleri önceki projede kullanılan eşleşen sürümlere sabitlenmiştir. `node_modules` ve `.expo` depoya eklenmez.

## Dosyalar ve özellikler

- `app/_layout.js`: Stack ve ortak SepetProvider.
- `app/index.js`: fetch, async/await, useEffect, useState, FlatList; ilk 20 ürün; API üzerinden arama, hata ve tekrar deneme; sepet adedi.
- `app/urun/[id].js`: useLocalSearchParams, API üzerinden seçili ürün, Fragment, puan, kategori ve indirimli fiyat.
- `components/UrunKarti.js`: props ile ürün görseli, adı, fiyatı ve puanı.
- `context/SepetContext.js`: useContext ve useState; ekleme, find/map ile adet güncelleme, filter ile silme, reduce ile toplam, sepeti boşaltma.
- `app/sepet.js`: adet artırma/azaltma, silme, toplam tutar ve boş sepet görünümü.

İndirimli fiyat yalnızca detayda gösterilir; sepet normal fiyatla hesaplanır. Sepet kalıcı değildir. Ek özellik: onaylı toplu sepet boşaltma ve tek ürün silme onayı. Önceki çalışmadaki sarı, lacivert ve pembe renkler kullanılmıştır.

## Öğrenci görevleri

1. Ürün puanının kartlarda ve detayda gösterilmesi.
2. Sepet butonunda toplam ürün adedinin gösterilmesi.
3. İndirimli fiyatın detayda hesaplanması; sepette normal fiyatın kullanılması.
4. DummyJSON API üzerinden ürün arama.

## Test tablosu

| Test                     | Beklenen sonuç                  | Gerçek sonuç                                              |
| ------------------------ | ------------------------------- | --------------------------------------------------------- |
| İlk açılış               | 20 ürün ve fotoğrafları         | Geçti: 20 ürün göründü.                                   |
| Ürün puanı               | Kart ve detayda puan            | Geçti: örneğin koltuk 3.92.                               |
| Dinamik detay            | Seçilen ürünün bilgileri        | Geçti: koltuk detayları açıldı.                           |
| İndirim                  | İndirimli fiyat gösterilir      | Geçti: $2499.99, %14.4 indirimle $2139.99.                |
| Sepete ekleme            | Ürün sepette görünür            | Geçti: koltuk eklendi.                                    |
| İki farklı ürün          | İki ürün ve doğru toplam        | Geçti: $2499.99 + $299.99 = $2799.98.                     |
| Ana ekran sepet sayacı   | Toplam adet gösterilir          | Boş sepet için 0 görüldü; dolu sayaç ayrıca doğrulanmadı. |
| Adet artırma ve azaltma  | Adet ve toplam değişir          | Görüntüyle doğrulanmadı.                                  |
| Aynı ürünü tekrar ekleme | Tek satırda adet artar          | Görüntüyle doğrulanmadı.                                  |
| Ürün silme               | Onay sonrası seçili ürün kalkar | Geçti: komodin silindi, toplam $2499.99 oldu.             |
| Sepeti boşaltma          | Onay ve boş sepet               | Geçti: toplam adet 0 oldu.                                |
| API arama                | İlgili sonuçlar gelir           | Geçti: Eye aramasında 2 ürün.                             |
| Sonuçsuz arama           | Boş sonuç mesajı                | Görüntüyle doğrulanmadı.                                  |
| İnternet hatası          | Hata ve Tekrar Dene butonu      | Geçti: bağlantı hatası ve buton görüldü.                  |
| Bağlantı geri geldiğinde | Arama sonuçları tekrar gelir    | Geçti: Eye sonuçları yeniden göründü.                     |
| Yükleniyor göstergesi    | İstek sırasında gösterge        | Görüntüyle doğrulanmadı.                                  |

## Hata ve çözüm

İnternet bağlantısı kapatıldığında API isteği başarısız oldu ve ekranda `fetch failed: The Internet connection appears to be offline.` mesajı gösterildi. Uygulama kapanmadı; Tekrar Dene butonu görüntülendi. Bağlantı tekrar sağlandığında arama sonuçları yeniden görüntülendi. Bu, kontrollü bağlantı hatası testidir; kaynak kodda yeni bir hata düzeltmesi yapıldığı anlamına gelmez.

## Ek özellikler

Sepeti tamamen boşaltma ve ürün silme işlemlerinde kullanıcıdan onay alınır. Böylece yanlışlıkla ürün silinmesinin önüne geçilmesi amaçlanır. Sepette her ürünün ayrı toplam tutarı da gösterilir.

## Tasarım

İki sütunlu kart düzeni, büyük ürün fotoğrafları, yıldızlı puanlar ve indirim etiketleri kullanıldı. Önceki projelerin renk paleti korundu: Lemonade `#FAD272`, Sea Paint `#0F4E77`, Succulent `#89A376`, Honey `#E7BD8B`, Cinnapink `#AF6676`.

## Yapay zekâ kullanımı

Proje kodlarının hazırlanması, öğrenci görevlerinin uygulanması, arayüzün yeniden düzenlenmesi ve README hazırlanması için ChatGPT desteği kullanıldı. Uygulamayı Expo Go ile telefonumda çalıştırarak ekran görüntülerini aldım ve görülen sonuçları belgeledim.

## Ekran görüntüleri

![Hafta 8 ShopMarket ekran görüntüleri](Hayrünnisa_Sumer_Hafta8_Ekran_Goruntuleri.jpg)
