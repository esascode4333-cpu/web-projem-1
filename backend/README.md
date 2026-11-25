# Kampüs Etkinlikleri API (Sprint 9)

**Öğrenci:** Selim Aydın  
**Öğrenci No:** 2311012055  

Kampüs etkinliklerini yönetmek için **Node.js**, **Express** ve **MongoDB Atlas (Mongoose)** ile geliştirilmiş REST API projesidir. Sprint 9 kapsamında tarih biçimlendirme (`GG-AA-YYYY`), kısmi güncelleme (`PATCH`), silme (`DELETE`), arama/kategori filtreleme, yaklaşan etkinlikler uç noktası ve otomatik API testleri eklenmiştir.

## Kullanılan Teknolojiler

- **Backend:** Node.js, Express
- **Veritabanı:** MongoDB Atlas, Mongoose
- **Test:** Postman Collection Runner, Newman

## Proje Yapısı

```text
backend/
├── requests/
│   └── run-results.json      # Postman Collection Runner test sonuçları (45/45)
└── src/
    ├── controllers/
    │   └── event-controller.js
    ├── data/
    │   └── seed-events.js    # 6 örnek etkinlik (2 geçmiş, 4 gelecek tarihli)
    ├── models/
    │   └── event-model.js
    ├── routes/
    │   └── event-routes.js
    └── utils/
        └── date.js           # GG-AA-YYYY tarih dönüştürme ve todayStart yardımcıları
```

## Kurulum ve Çalıştırma

1. Backend klasörüne geçin ve bağımlılıkları yükleyin:
   ```bash
   cd backend
   npm install
   ```

2. `backend/.env` dosyasını oluşturup MongoDB Atlas bağlantı bilgilerinizi ekleyin (`.env` dosyası güvenlik gereği repoya dahil edilmemiştir):
   ```env
   MONGODB_URI=<mongodb_atlas_baglanti_adresi>
   PORT=3000
   ```

3. Veritabanını başlangıç verileriyle doldurun (6 etkinlik ekler):
   ```bash
   npm run seed
   ```

4. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```
   Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışır.

## API Endpoint'leri

| Metod | Yol | Açıklama | Durum Kodu |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Sunucu ve öğrenci bilgisi durum kontrolü | `200` |
| `GET` | `/events` | Tüm etkinlikleri tarihe göre sıralı listeler (`?category=` ve `?search=` destekler) | `200` |
| `GET` | `/events/upcoming` | Bugün ve sonraki tarihli yaklaşan etkinlikleri sıralı getirir | `200` |
| `GET` | `/events/:id` | ID değerine göre tek bir etkinliği getirir | `200` / `404` |
| `POST` | `/events` | Yeni etkinlik oluşturur | `201` / `400` |
| `PATCH` | `/events/:id` | Mevcut etkinliğin gönderilen alanlarını günceller | `200` / `400` / `404` |
| `DELETE` | `/events/:id` | Belirtilen etkinliği siler | `204` / `404` |

### Arama ve Filtreleme Örnekleri

- Kategoriye göre filtreleme: `GET /events?category=Atölye`
- Başlıkta büyük/küçük harf duyarsız arama: `GET /events?search=atölye`
- Birlikte kullanım: `GET /events?search=atölye&category=Atölye`

### Tarih Biçimi ve Doğrulama Kuralları

- **Tarih Biçimi:** Tüm tarihler API giriş ve çıkışlarında `GG-AA-YYYY` biçimindedir (örnek: `01-12-2026`). Veritabanında `Date` olarak saklanır ve Mongoose getter/setter fonksiyonları ile dönüştürülür.
- **Korumalı Alanlar:** `PATCH` isteklerinde `_id`, `createdAt`, `updatedAt` ve `__v` alanlarının değiştirilmesine izin verilmez (`400 Bad Request`).
- **Hata Yönetimi:** Boş gövde, geçersiz enum/tarih değerleri `400`; geçersiz ObjectId veya bulunamayan kayıtlar `404` döndürür.

## Otomatik Testler (Postman & Newman)

Sunucu açıkken (`npm run dev`) aşağıdaki komutla tüm test paketi terminal üzerinden çalıştırılabilir:

```bash
newman run [https://webdersi.vercel.app/test.json](https://webdersi.vercel.app/test.json)
```

- **Sonuç:** 18 istek, 45/45 test başarılı, 0 hata.
- **Dışa Aktarılan Rapor:** `backend/requests/run-results.json`