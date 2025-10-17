# Gelir-Gider Takip Uygulaması

Kişisel finans yönetimi için kapsamlı bir web uygulaması.

## Özellikler

- Gelir takibi (maaş, yatırım, yan gelir, vb.)
- Gider yönetimi (market, kira, faturalar, ulaşım, eğlence, vb.)
- Fatura takibi (elektrik, su, doğalgaz, internet, telefon, vb.)
- Kredi/borç takibi
- Ödeme planlama ve takvimi
- Detaylı istatistikler ve grafikler
- Koyu/açık tema desteği

## Teknolojiler

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Supabase](https://supabase.io/) (veritabanı ve kimlik doğrulama)
- [Recharts](https://recharts.org/) (grafikler)

## Kurulum

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

2. Supabase yapılandırmasını yapın:
   - Supabase hesabınızda yeni bir proje oluşturun
   - Supabase proje kimliğinizi ve API anahtarlarınızı alın
   - `.env` dosyasını oluşturun ve aşağıdaki değişkenleri ekleyin:
     ```
     NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
     SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
     ```

3. Supabase tablolarını oluşturun:
   ```sql
   -- Gelirler tablosu
   CREATE TABLE incomes (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     amount DECIMAL NOT NULL,
     category VARCHAR(255) NOT NULL,
     source VARCHAR(255) NOT NULL,
     date DATE NOT NULL,
     isRecurring BOOLEAN DEFAULT false,
     recurringFrequency VARCHAR(50),
     notes TEXT,
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );

   -- Giderler tablosu
   CREATE TABLE expenses (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     amount DECIMAL NOT NULL,
     category VARCHAR(255) NOT NULL,
     subcategory VARCHAR(255),
     paymentMethod VARCHAR(255) NOT NULL,
     date DATE NOT NULL,
     isRecurring BOOLEAN DEFAULT false,
     recurringFrequency VARCHAR(50),
     notes TEXT,
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );

   -- Faturalar tablosu
   CREATE TABLE invoices (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     type VARCHAR(255) NOT NULL,
     amount DECIMAL NOT NULL,
     dueDate DATE NOT NULL,
     status VARCHAR(50) NOT NULL,
     period VARCHAR(255) NOT NULL,
     provider VARCHAR(255) NOT NULL,
     notes TEXT,
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );

   -- Krediler tablosu
   CREATE TABLE credits (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     type VARCHAR(255) NOT NULL,
     principal DECIMAL NOT NULL,
     interestRate DECIMAL NOT NULL,
     monthlyPayment DECIMAL NOT NULL,
     remainingBalance DECIMAL NOT NULL,
     startDate DATE NOT NULL,
     endDate DATE NOT NULL,
     lender VARCHAR(255) NOT NULL,
     notes TEXT,
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );

   -- Ödemeler tablosu
   CREATE TABLE payments (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     relatedType VARCHAR(50) NOT NULL,
     relatedId UUID NOT NULL,
     amount DECIMAL NOT NULL,
     dueDate DATE NOT NULL,
     paidDate DATE,
     status VARCHAR(50) NOT NULL,
     notes TEXT,
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );

   -- Kategoriler tablosu
   CREATE TABLE categories (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     name VARCHAR(255) NOT NULL,
     type VARCHAR(50) NOT NULL,
     icon VARCHAR(255),
     color VARCHAR(50),
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );
   ```

4. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```

5. Uygulamayı [http://localhost:3000](http://localhost:3000) adresinde görüntüleyin.

## Kullanım

Uygulama ilk çalıştırıldığında boş bir dashboard ile başlar. Gelir, gider, fatura ve kredi kayıtları ekleyerek sistemi kullanmaya başlayabilirsiniz.

### Ana Sayfa
Dashboard üzerinde toplam gelir, gider ve kalan borç özetini görebilirsiniz. Ayrıca yaklaşan ödemeleri takip edebilirsiniz.

### Gelirler
- Yeni gelir ekleme
- Mevcut gelirleri listeleme
- Gelir düzenleme ve silme

### Giderler
- Yeni gider ekleme
- Mevcut giderleri listeleme
- Gider düzenleme ve silme

### Faturalar
- Yeni fatura ekleme
- Mevcut faturaları listeleme
- Fatura düzenleme ve silme
- Fatura durumu takibi

### Krediler
- Yeni kredi/borç ekleme
- Mevcut kredileri listeleme
- Kredi düzenleme ve silme
- Kalan borç takibi

### Ödemeler
- Ödeme listesi
- Takvim görünümü
- Ödeme durumu takibi

### Analiz
- Gelir-gider karşılaştırması
- Kategori bazlı harcama analizi
- Aylık trendler
- Tasarruf oranı hesaplama

### Ayarlar
- Kategori yönetimi
- Tema ayarları
- Bildirim tercihleri

## API Endpoints

Uygulama Next.js API Routes kullanır:

### Gelirler
- `GET /api/incomes` - Tüm gelirleri listele
- `GET /api/incomes/:id` - Belirli bir geliri getir
- `POST /api/incomes` - Yeni gelir ekle
- `PUT /api/incomes/:id` - Geliri güncelle
- `DELETE /api/incomes/:id` - Geliri sil
- `GET /api/incomes/summary` - Gelir özetini getir

### Giderler
- `GET /api/expenses` - Tüm giderleri listele
- `GET /api/expenses/:id` - Belirli bir gideri getir
- `POST /api/expenses` - Yeni gider ekle
- `PUT /api/expenses/:id` - Gideri güncelle
- `DELETE /api/expenses/:id` - Gideri sil
- `GET /api/expenses/summary` - Gider özetini getir
- `GET /api/expenses/by-category` - Kategori bazlı gider özetini getir

### Faturalar
- `GET /api/invoices` - Tüm faturaları listele
- `GET /api/invoices/:id` - Belirli bir faturayı getir
- `POST /api/invoices` - Yeni fatura ekle
- `PUT /api/invoices/:id` - Faturayı güncelle
- `DELETE /api/invoices/:id` - Faturayı sil
- `GET /api/invoices/upcoming` - Yaklaşan faturaları getir

### Krediler
- `GET /api/credits` - Tüm kredileri listele
- `GET /api/credits/:id` - Belirli bir krediyi getir
- `POST /api/credits` - Yeni kredi ekle
- `PUT /api/credits/:id` - Krediyi güncelle
- `DELETE /api/credits/:id` - Krediyi sil
- `GET /api/credits/summary` - Kredi özetini getir

### Ödemeler
- `GET /api/payments` - Tüm ödemeleri listele
- `GET /api/payments/:id` - Belirli bir ödemeyi getir
- `POST /api/payments` - Yeni ödeme ekle
- `PUT /api/payments/:id` - Ödemeyi güncelle
- `DELETE /api/payments/:id` - Ödemeyi sil
- `GET /api/payments/upcoming` - Yaklaşan ödemeleri getir
- `GET /api/payments/calendar` - Ödeme takvimini getir

### Kategoriler
- `GET /api/categories` - Tüm kategorileri listele
- `GET /api/categories/:id` - Belirli bir kategoriyi getir
- `POST /api/categories` - Yeni kategori ekle
- `PUT /api/categories/:id` - Kategoriyi güncelle
- `DELETE /api/categories/:id` - Kategoriyi sil

### Analiz
- `GET /api/analytics/overview` - Genel finansal özet
- `GET /api/analytics/trends` - Trend verileri
- `GET /api/analytics/categories` - Kategori bazlı harcama verileri
- `GET /api/analytics/cash-flow` - Nakit akışı verileri

## Geliştirme

### Kod Yapısı
```
src/
├── app/              # Next.js uygulama dizini
│   ├── api/          # API route'ları
│   ├── incomes/      # Gelir sayfaları
│   ├── expenses/     # Gider sayfaları
│   ├── invoices/     # Fatura sayfaları
│   ├── credits/      # Kredi sayfaları
│   ├── payments/     # Ödeme sayfaları
│   ├── analytics/    # Analiz sayfaları
│   └── settings/     # Ayarlar sayfaları
├── components/       # Paylaşılan bileşenler
├── contexts/         # React context'leri
├── services/         # Veri servisleri
├── lib/              # Yardımcı kütüphaneler
└── types/            # TypeScript tip tanımları
```

### Komutlar
```bash
# Geliştirme sunucusu
npm run dev

# Üretim derlemesi
npm run build

# Üretim sunucusu
npm run start

# Kod kalitesi kontrolü
npm run lint
```

## Katkıda Bulunma

1. Repoyu fork'layın
2. Yeni bir özellik dalı oluşturun (`git checkout -b ozellik/yeni-ozellik`)
3. Değişikliklerinizi commit'leyin (`git commit -am 'Yeni özellik ekle'`)
4. Dalınıza push yapın (`git push origin ozellik/yeni-ozellik`)
5. Bir Pull Request oluşturun

## Lisans

Bu proje MIT lisansı altında lisanslanmıştır.