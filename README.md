# 346 · Venice Lagoon Waterline Atlas

Venedik Lagünü’nün su seviyesi, arazi ve ulaşım analizlerini masaüstünde inceleyebilir, aynı noktayı Quest 3 ile insan ölçeğinde gezebilirsin. Ana sayfa, Venedik geometrisini ve taşkın verilerini bu paketten yükler.

## GitHub Pages’e yükleme

1. ZIP’i çıkar. İçindeki tüm dosya ve klasörleri GitHub deponun ana dizinine yükle. `index.html`, `README.md`, `assets/`, `js/` ve `model-lab/` aynı seviyede görünmeli.
2. Deponun **Settings → Pages** bölümünde **Deploy from a branch** seç. Dosyaları yüklediğin dalı (genellikle **main**) ve **/ (root)** klasörünü seçip **Save** düğmesine bas.
3. Yayın tamamlandığında Pages ekranındaki HTTPS bağlantısını aç. Aynı adres bilgisayarda ve Meta Quest Browser’da kullanılır. Derleme veya paket kurulumu gerekmez.

## Atlastan VR’a geçiş

1. Bir yıl ve gelgit koşulu seç. **Plan** görünümünde açık bir noktaya tıklayarak başlangıç konumunu belirle.
2. Quest 3’te el takibini etkinleştir. Meta Quest Browser’da atlası açıp **Enter VR** düğmesine bas. VR, seçilen gözlemci konumunda ve su seviyesinde açılır.
3. VR içinde başınla etrafına bak. Başparmağını aşağıdaki parmaklardan birine değdirip hareket boyunca basılı tut.
4. Başka bir yılı karşılaştırmak için Quest sistem menüsünden VR oturumunu sonlandır. Atlas son gezdiğin noktayı gösterir. Yeni senaryoyu seçip tekrar VR’a gir.

| Başparmakla dokunulan parmak | Hareket |
| --- | --- |
| İşaret parmağı | Bakışın yatay yönünde yürü |
| Serçe parmak | Sağa dön |
| Yüzük parmağı | Sola dön |
| Parmakları ayırma veya çelişen hareketler | Sanal hareketi durdur |

Her iki el kullanılabilir. **Hand navigation · Quest / webcam** bölümünden jestle yürüyüş hızını, dönüş hızını ve parmak temas eşiğini ayarlayabilirsin. Yerel zemin referansı varsa göz yüksekliği başlıktan alınır.

## Masaüstünde

- **Plan**, **Section**, **Elevation** ve **Walk** aynı araziyi gösterir. Kesit yönünü **Drawing controls** altında A–A′ veya B–B′ olarak seç. Kesit konumu, harita üzerindeki kesit çizgisiyle eşleşir.
- **Walk** modunda WASD ile yürü, fareyi sürükleyerek etrafına bak, sağ ve sol ok tuşlarıyla dön. **Space** zıplatır. Birinci ve üçüncü şahıs görünümleri ile hareket hızı sağ panelden seçilir.
- **Environmental analysis** bölümündeki yıl çubukları ve gelgit seçimi atlası günceller. Arazi alanı hektar, etkilenen yol uzunluğu kilometre olarak gösterilir. Gözlemci profili seçili noktadaki zemini ve test su seviyesini karşılaştırır.
- Webcam ile hareket etmek için **Hand navigation · Quest / webcam → Start camera** seç. Kamera görüntüsü cihazda işlenir. İlk kullanımda MediaPipe, WASM ve el modeli internetten yüklenir. Klavye ve yerel Quest el takibi kamera modelini indirmeden çalışır.

## Ölçek ve mimari model laboratuvarı

Venedik arazisinin kaynak birimi metredir. VR’da bir arazi metresi bir takip metresine eşlenir. Kaynak atlastaki uzun vadeli su seviyeleri tasarım senaryolarıdır. Model varsayımları, ölçüm kapsamı ve kaynaklar atlasın sağ panelindedir.

**Hand navigation · Quest / webcam → Open 1:70 model lab** ile önceki Three.js test sahnesine geçilir. Bu sayfada örnek mekânı gezebilir, GLB/glTF dosyası yükleyebilir ve el takibi tanı değerlerini görebilirsin. 1:70 maket metre seçeneği geometriye 70 çarpanı uygular. Tam boy metre cinsinden dışa aktarılmış bir Rhino veya Blender modeli için **1:1 model in metres** seç. Üstteki **Venice Lagoon Atlas** bağlantısı ana atlası açar. Laboratuvar Three.js modüllerini CDN üzerinden yükler.

## Yerel önizleme

Dosyaları çıkardığın klasörde `python -m http.server 8000` komutunu çalıştırıp bilgisayarda `http://localhost:8000/` adresini açabilirsin. Quest için GitHub Pages HTTPS adresini kullan. İsteğe bağlı jest testleri proje kökünde `node --test tests/gestures.test.js` komutuyla çalışır.

## Sokak ve lagün araştırmaları

**Street transects** bölümünde, üç gerçek CAD yol ekseninden çıkarılmış 100 metrelik profillerden birini seç. Mesafe sürgüsü üzerindeki noktayı **Stand here in 3D** ile ziyaret et. Giriş eşiği sürgüsü varsayımsal bir kapı kesitini aynı noktanın zeminine bağlar. **Exposure matrix** hücreleri yıl ve gelgiti birlikte değiştirir. Karşılaştırma yılı seçimi sabit gelgit altında arazi alanı ve yol uzunluğu farkını hesaplar.

**Research library** sekiz kaynaklı okuma içerir. Belediye ölçerinin sıfır kotu ve makalelerdeki deniz seviyesi referansları CAD kotundan ayrıdır. Sonuçlar bir güvenli güzergâh önerisi veya gerçek zamanlı su tahmini değildir.

Walk modunda sokak dokuları, kanala yerleştirilmiş küçük tekneler ve örnek yaya hareketleri görülür. Cephe ayrıntıları ve insanlar temsili görselleştirmelerdir. Yaya figürleri modelde 18 cm’den daha derin sulara girmeyecek biçimde kullanılabilir sokak bölümünde yürür. Bu değer animasyon tercihidir. İsteğe bağlı adım sesleri tarayıcıda üretilir. Masaüstü birinci şahıs görünümünde oturan ve ayakta duran göz yüksekliği karşılaştırılabilir.
