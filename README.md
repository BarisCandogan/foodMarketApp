# Food Market App

React Native ile geliştirilmiş, yemek ve market alışverişi için mobil uygulama.

## Özellikler

- **Kullanıcı Girişi**: Redux Persist ile kalıcı oturum yönetimi
- **Ana Navigasyon**: Bottom Tab (Home, Yemek, Market, Profil)
- **Yemek Uygulaması**: Hamburger, pizza, et ürünleri
- **Market Uygulaması**: Peynir, süt, ekmek gibi market ürünleri
- **Sepet Yönetimi**: Ürün kartında miktar kontrolü (- / +), sipariş tamamlama
- **RTK Query**: API veri çekme ve önbellekleme
- **Local Pagination**: 5'er 5'er ürün yükleme
- **Pull to Refresh**: Aşağı çekerek yenileme
- **Environment Variables**: .env ile API yapılandırması
- **Component-Based Architecture**: Yeniden kullanılabilir component'ler (Button, Text, BasketFooter, HomeCart, Empty)
- **Toast Notifications**: Başarı/hata mesajları için Toast kullanımı

## Teknolojiler

| Teknoloji | Versiyon |
|-----------|----------|
| React Native | 0.80.2 |
| TypeScript | 5.0.4 |
| Redux Toolkit | 2.11.2 |
| RTK Query | 2.11.2 |
| Redux Persist | 6.0.0 |
| React Navigation | 7.x |
| React Hook Form | 7.71.1 |
| Yup | 1.7.1 |
| Axios | 1.13.2 |
| AsyncStorage | 2.2.0 |
| react-native-dotenv | 3.4.11 |

## Kurulum

### Gereksinimler

- Node.js >= 18
- React Native CLI
- Android Studio (Android için)
- Xcode (iOS için)

### Adımlar

1. Bağımlılıkları yükleyin:

```bash
npm install
```

2. `.env` dosyası oluşturun:

```bash
echo "API_URL=https://dummyjson.com" > .env
```

3. iOS için CocoaPods:

```bash
cd ios && pod install && cd ..
```

4. Uygulamayı çalıştırın:

```bash
# Metro bundler
npm start

# Android
npm run android

# iOS
npm run ios
```

## Proje Yapısı

```
src/
├── api/
│   ├── services/
│   │   └── product.service.ts   # filterProducts
│   └── request.ts                # Axios instance, RTK Query baseQuery
├── components/
│   ├── BasketFooter/             # Sepet footer (toplam + sipariş butonu)
│   ├── Button/                   # Ortak buton component'i
│   ├── Cart/
│   │   ├── BasketCart/           # Sepet item component
│   │   ├── HomeCart/             # Ana sayfa kart component'i
│   │   └── ProductCart/          # Ürün kartı component
│   ├── Empty/                    # Boş liste mesajı component'i
│   ├── Header/                   # Header component
│   └── Text/                     # Ortak Text component'i
├── constants/
│   ├── Color/
│   │   └── colors.ts             # Renk sabitleri
│   └── Keywords/
│       └── keywords.ts           # Ürün filtreleme anahtar kelimeleri
├── navigation/
│   ├── Bottom/BottomTabNavigator.tsx
│   └── Main/AppNavigator.tsx
├── screens/
│   ├── Basket/                   # Sepet ekranı (ortak)
│   ├── Food/                     # Yemek ekranı
│   ├── Home/                     # Ana sayfa
│   ├── Login/                    # Giriş ekranı
│   ├── Market/                   # Market ekranı
│   └── Profile/                  # Profil ekranı
├── store/
│   ├── Services/
│   │   └── productsApi.ts        # RTK Query API
│   ├── Slices/
│   │   ├── Auth/
│   │   │   └── authSlice.ts      # Auth state
│   │   └── Cart/
│   │       └── cartSlice.ts      # Sepet state (food + market)
│   └── store.ts                  # Redux store
└── types/
    ├── env.d.ts                  # Environment değişken tipleri
    └── models/
        ├── navigation.model.ts   # Navigation tipleri
        └── product.model.ts      # ProductModel, ProductResponse
```

## Mimari

### API Katmanı

```
DummyJSON API (https://dummyjson.com/products)
        ↓
    request.ts (Axios + baseQuery)
        ↓
    productsApi.ts (RTK Query)
        ↓
    product.service.ts (filterProducts)
        ↓
    Screens (Food/Market)
```

#### Neden Interceptor Yok?

Axios interceptor'ları bu projede kullanılmadı çünkü:

- **Token yönetimi yok**: Login local/mock olduğu için JWT token kullanılmıyor
- **Error handling mevcut**: `axiosBaseQuery` içinde hata yönetimi zaten yapılıyor
- **Gereksiz karmaşıklık**: Şu anki ihtiyaçlar için interceptor eklemek kod fazlalığı olur

> **Not**: Token tabanlı auth, otomatik logout (401) veya token refresh gerekirse interceptor eklenebilir.

### RTK Query

```typescript
// 5 dakika cache, refetch kapalı
export const productsApi = createApi({
  baseQuery: axiosBaseQuery(),
  endpoints: builder => ({
    getProducts: builder.query({
      keepUnusedDataFor: 300,
    }),
  }),
});
```

### Local Pagination

```typescript
const PAGE_SIZE = 5;
const [page, setPage] = useState(1);

const displayedProducts = allProducts.slice(0, page * PAGE_SIZE);
const hasMore = displayedProducts.length < allProducts.length;
```

### Neden Global Loader Yok?

Food ve Market ekranlarında global (tam ekran) loader yerine **inline loading indicator** kullanılıyor:

```typescript
// Footer loading indicator
const renderFooter = () => {
  if (isLoading || isFetching) {
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color={colors.tertiary} />
      </View>
    );
  }
  // ...
};

// ListEmptyComponent
<Empty isLoading={isLoading} isFetching={isFetching} isError={isError} />
```

#### Sebepler:

1. **Daha iyi UX**: Kullanıcı mevcut içeriği görmeye devam ederken yeni veriler yüklenir
2. **Local Pagination**: Sayfa sayfa yükleme yapıldığı için her seferinde tam ekran loader göstermek kötü deneyim yaratır
3. **Pull to Refresh**: Aşağı çekerek yenileme zaten kendi loading indicator'ını gösterir
4. **Infinite Scroll**: Listenin sonunda footer'da küçük spinner göstermek daha uygun
5. **İlk yükleme**: Liste boşken `ListEmptyComponent` içinde "Yükleniyor..." metni yeterli

> **Not**: Global loader, modal açılması veya kritik form submit gibi durumlar için daha uygundur. Liste yükleme için inline indicator tercih edilir.

### State Yönetimi

| Slice | Açıklama | Persist | Konum |
|-------|----------|---------|-------|
| authSlice | Kullanıcı oturumu | ✅ | `store/Slices/Auth/` |
| cartSlice | Sepet (food + market) | ✅ | `store/Slices/Cart/` |

```typescript
interface CartState {
  food: CartItem[];
  market: CartItem[];
}

// CartItem = ProductModel & { quantity: number }

dispatch(addToCart({ type: 'food', item: product }));
dispatch(removeFromCart({ type: 'market', id: 123 })); // id: number
dispatch(updateQuantity({ type: 'food', id: 456, quantity: 2 })); // id: number
dispatch(clearCart('food'));
```

### Ürün Filtreleme

```typescript

filterProducts(products, 'food');   // Yemek ürünleri
filterProducts(products, 'market'); // Market ürünleri
```

## Kullanım

1. **Giriş**: Email ve şifre ile giriş yapın
2. **Ana Sayfa**: Yemek veya Market seçin
3. **Ürün Listesi**: Scroll ile daha fazla ürün yükleyin
4. **Pull to Refresh**: Aşağı çekerek yenileyin
5. **Sepet**: Ürün ekleyin, miktarı güncelleyin
6. **Sipariş**: "Siparişi Tamamla" ile bitirin
7. **Profil**: Çıkış yapın

## API

Uygulama [DummyJSON](https://dummyjson.com) API'sini kullanır:

```
GET /products
```

Response:
```json
{
  "products": [
    {
      "id": 1,
      "title": "Product Name",
      "description": "...",
      "price": 9.99,
      "category": "groceries",
      "thumbnail": "https://..."
    }
  ],
  "total": 100,
  "skip": 0,
  "limit": 100
}
```

## Environment Variables

| Değişken | Açıklama | Varsayılan |
|----------|----------|------------|
| API_URL | API base URL | https://dummyjson.com |

## Test

```bash
npm test
```

### Test Kapsamı

- **authSlice.test.ts**: Login/logout testleri

## Component Yapısı

### Ortak Component'ler

- **Button**: Tüm butonlar için ortak component (ikon desteği, özelleştirilebilir renk)
- **Text**: Tüm metinler için ortak component (`text` prop'u ile kullanım)
- **Header**: Navigasyon header'ı (geri butonu, başlık, sağ aksiyon desteği)
- **BasketFooter**: Sepet sayfası footer'ı (toplam fiyat + sipariş butonu)
- **HomeCart**: Ana sayfa kart component'i (ikon, başlık, açıklama)
- **Empty**: Boş liste mesajı component'i (loading, error, empty durumları için)

### Cart Component'leri

- **ProductCart**: Ürün listesi kartı (resim, isim, açıklama, fiyat, sepete ekle/miktar kontrolü)
- **BasketCart**: Sepet item component'i (resim, isim, fiyat, miktar kontrolü, kaldır butonu)
- **HomeCart**: Ana sayfa navigasyon kartları (Yemek/Market)

## Önemli Notlar

- Login olmadan Yemek/Market erişilemez
- Sepet ve oturum verileri kalıcıdır (Redux Persist)
- RTK Query ile 5 dakika cache
- Local pagination ile performans optimizasyonu
- Tüm ürünler yüklendiğinde ✓ ikonu gösterilir
- Cart action'ları `id: number` kullanır (string değil)
- Tip isimleri: `ProductModel`, `ProductResponse` (eski: `CommonProduct`, `CommonResponse`)
- Tüm Text kullanımları ortak `Text` component'i üzerinden yapılır
- Tüm butonlar ortak `Button` component'i kullanır
- Boş liste mesajları ortak `Empty` component'i ile gösterilir
- Basket ekranı root stack'te, Food/Market stack'lerinden `type` parametresi ile navigate edilir
- Toast mesajları için `topOffset` kullanılır (header'dan sonra görünmesi için)

## Lisans

MIT
