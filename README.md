# Kas Atlası

Etkileşimli 3D kas anatomisi haritası. three.js ile çalışır, derleme adımı yoktur.

## GitHub Pages ile yayınlama
1. Bu klasördeki tüm dosyaları yeni bir GitHub deposunun köküne yükle.
2. Depo > Settings > Pages > "Deploy from a branch" > `main` / `(root)` seç.
3. Birkaç dakika sonra `https://<kullanıcı-adın>.github.io/<depo-adı>/` adresinde açılır.

## Ana ekrana ekleme
- iPhone/iPad (Safari): Paylaş > Ana Ekrana Ekle.
- Android (Chrome): Menü > Ana ekrana ekle / Uygulamayı yükle.

İkonlar `icons/` klasöründe, uygulama bilgileri `manifest.webmanifest` içindedir.
Not: Dosyayı doğrudan çift tıklayarak (file://) açmak ES modülleri nedeniyle çalışmaz; bir web sunucusu (GitHub Pages gibi) gerekir.

## 3D model ve lisans
`model/body.glb`, BodyParts3D veritabanındaki gerçek anatomik erkek modelinden (431 kas parçası + iskelet, 43 tıklanabilir grup) üretildi:
sadeleştirildi (~500 bin üçgen), 43 kas grubuna ayrıldı ve meshopt ile sıkıştırıldı.

BodyParts3D, © The Database Center for Life Science, CC BY 4.0
(https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html). Sayfadaki kaynak notu kaldırılmamalıdır.
