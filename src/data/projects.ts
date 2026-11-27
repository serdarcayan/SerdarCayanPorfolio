export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  image: string; // path to image or placeholder
  technologies: string[];
  features: string[];
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  result: string;
  github?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "smart-lab-power-supply",
    number: "01",
    title: "Akıllı Laboratuvar Güç Kaynağı",
    category: "GÜÇ ELEKTRONİĞİ / GÖMÜLÜ SİSTEM",
    description:
      "12 V girişten 0–30 V ayarlanabilir çıkış sağlayan, sayısal kontrollü buck-boost laboratuvar güç kaynağı.",
    image: `${import.meta.env.BASE_URL}brands/ssps.png`,
    technologies: [
      "ATmega328P",
      "AVR programlama",
      "LCD kullanıcı arayüzü",
      "KiCad",
      "PWM",
      "Sabit akım (CC) ve sabit gerilim (CV)",
      "Mikrodenetleyiciden bağımsız koruma",
    ],
    features: [
      "0–30 V aralığında ayarlanabilir çıkış gerilimi",
      "Ayarlanabilir akım sınırı",
      "Sabit akım (CC) ve sabit gerilim (CV) çalışma modları",
      "ATmega328P ile sayısal kontrol",
      "Buck-boost topolojisi",
      "Gerilim, akım ve güç ölçümü",
      "Mikrodenetleyiciden bağımsız termal ve aşırı akım koruması",
      "Çalışma durumunu bildiren uyarı ışıkları",
      "Kaba ve hassas ayar seçenekleri",
    ],
    overview:
      "12 V giriş geriliminden 0–30 V aralığında ayarlanabilir çıkış üreten, sabit akım (CC) ve sabit gerilim (CV) modlarında çalışabilen sayısal kontrollü bir laboratuvar güç kaynağıdır. Gerilim, akım ve güç değerlerini ölçüp ekranda gösterir; azami çıkış gücü 230 W'tır.",
    problem:
      "Sabit çıkışlı güç kaynakları farklı projelerin gerilim ve akım gereksinimlerini karşılamakta yetersiz kalabilir. Geniş ve ayarlanabilir çıkış aralığı sunan, aynı zamanda güvenli biçimde kullanılabilen bir laboratuvar güç kaynağına ihtiyaç vardı.",
    solution:
      "ATmega328P tabanlı bu programlanabilir güç kaynağı, gerilim (V), akım (A) ve gücü (W) ölçerek ekranda gösterir; çalışma durumunu uyarı ışıklarıyla bildirir. Sabit akım (CC) ve sabit gerilim (CV) modlarında çalışır. 12 V giriş gerilimini buck-boost dönüştürücüyle yükseltip düşürerek 0–30 V aralığında ayarlanabilir çıkış sağlar ve azami 230 W çıkış gücü sunar. Mikrodenetleyiciden bağımsız termal ve aşırı akım korumaları ile kaba ve hassas ayar seçenekleri içerir.",
    architecture:
      "Sistem; 12 V girişten 0–30 V çıkış elde edilmesini sağlayan buck-boost güç katmanı, PWM ve ADC geri bildirimiyle kontrolü yürüten ATmega328P katmanı ve LCD ekran ile döner kodlayıcıdan oluşan kullanıcı arayüzü bileşenlerinden oluşur. Termal ve aşırı akım korumaları mikrodenetleyiciden bağımsız çalışır.",
    result:
      "12 V girişle çalışan, 0–30 V aralığında ayarlanabilir çıkış gerilimi, ayarlanabilir akım sınırı ve azami 230 W çıkış gücü sunan; CC/CV modlarına ve mikrodenetleyiciden bağımsız korumalara sahip işlevsel bir laboratuvar güç kaynağı geliştirdim. Bu proje, güç elektroniği ve gömülü kontrol alanındaki uzmanlığımı gösterir.",
    github: "https://github.com/serdarcayan/smart-lab-power-supply",
    featured: true,
  },
  {
    id: "turkishengineering",
    number: "02",
    title: "TurkishEngineering",
    category: "TAM YAPI",
    description:
      "React, Node.js ve PostgreSQL ile geliştirilen tam yığın mühendislik topluluğu platformu.",
    image: `${import.meta.env.BASE_URL}brands/turkish-engineering.png`,
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Sequelize",
    ],
    features: [
      "Kullanıcı kimlik doğrulaması ve profiller",
      "Forum ve tartışma başlıkları",
      "Proje paylaşımı",
      "Duyarlı tasarım",
      "REST API",
    ],
    overview:
      "Türkçe konuşan mühendislerin bilgi paylaşımında bulunabileceği, projeleri tartışabileceği ve iş birliği yapabileceği çevrimiçi bir topluluk platformu.",
    problem:
      "Türkçe konuşan mühendislerin dil engeli olmadan etkileşim kurabileceği yerelleştirilmiş bir platforma ihtiyaç vardı.",
    solution:
      "React ön ucu ve Node.js/Express arka ucu ile tam yığın bir web uygulaması geliştirdim. Veri yönetimi için PostgreSQL ve Sequelize ORM kullandım. Platform kullanıcı profilleri, forumlar ve proje sergileme alanları sunuyor.",
    architecture:
      "Ön yüz: TypeScript ile React SPA. Arka yüz: Express kullanan Node.js REST API. Veritabanı: Sequelize ORM ile PostgreSQL. Kimlik doğrulama: JWT.",
    result:
      "Platform başarıyla yayınlandı ve küçük ama aktif bir kullanıcı kitlesi oluşturdu. Mühendislerin iş birliği yapıp bilgi paylaşabileceği bir alan yarattı.",
    github: "https://serdarcayan.github.io/Turkish-Engineering-Landing-Page/",
    featured: true,
  },
  {
    id: "freq-mobile-app",
    number: "03",
    title: "FREQ Mobile App",
    category: "MOBİL UYGULAMA / SES TEKNOLOJİSİ",
    description:
      "Flutter ve Kotlin ile geliştirilen; Android cihazdaki yerel müzikleri çalan, ekolayzır ve sistem bildirim kontrolleri sunan müzik çalar.",
    image: `${import.meta.env.BASE_URL}brands/freq-mobile-app.png`,
    technologies: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Kotlin",
      "Android Media3 / ExoPlayer",
      "Android MediaSession",
      "SharedPreferences",
    ],
    features: [
      "Android MediaStore üzerinden yerel müzikleri listeleme, arama ve sıralama",
      "Arka planda oynatma, çalma kuyruğu ve önceki/sonraki kontrolleri",
      "Bildirim ve sistem medya kontrolleri",
      "7 bant ekolayzır ve oynatma hızı ayarı",
      "Albüm kapağı ve mini oynatıcı",
      "Kullanıcı tercihleri ile son çalınan parçayı kalıcı saklama",
      "Müzik sesini kesmeyen animasyonlu video arka planı",
    ],
    overview:
      "FREQ, Android cihazlardaki yerel müzik kütüphanesini tarayıp çalan bir müzik uygulamasıdır. Flutter arayüzü, Kotlin tabanlı Android oynatma servisiyle birlikte çalışır.",
    problem:
      "Yerel müzikleri arayıp çalarken oynatma durumu, sistem bildirimleri ve kullanıcı tercihlerinin uygulama ekranları arasında tutarlı kalması gerekiyordu.",
    solution:
      "Flutter ve Riverpod ile müzik kütüphanesi, oynatma kuyruğu ve kullanıcı tercihlerini yöneten bir arayüz geliştirdim. Android tarafında MediaStore ile parça bilgileri alınır; Media3 ExoPlayer oynatımı ve Android medya bildirimleri yerel Kotlin servisi üzerinden yönetilir.",
    architecture:
      "Arayüz ve uygulama durumu: Flutter, Dart ve Riverpod. Yerel medya keşfi ve oynatma: Kotlin, Android MediaStore ve Media3 ExoPlayer. Flutter ile Android arasındaki iletişim MethodChannel üzerinden; bildirim kontrolleri MediaSession ile sağlanır. Kullanıcı tercihleri SharedPreferences içinde saklanır.",
    result:
      "Yerel müzik kütüphanesini arama ve sıralama, arka plan oynatımı, sistem bildirim kontrolleri ve kalıcı tercihlerle bir araya getiren Android müzik çalar geliştirdim.",
    github: "https://github.com/serdarcayan/freq",
    featured: true,
  },
  {
    id: "bomcad",
    number: "02",
    title: "BOMCad – Elektronik Komponent Yönetim Sistemi",
    category: "ELEKTRONİK TASARIM / YAZILIM",
    description:
      "KiCad projelerinden otomatik BOM oluşturan, elektronik komponentleri, stokları ve proje maliyetlerini yöneten çevrimdışı mobil uygulama.",
    image: `${import.meta.env.BASE_URL}brands/BOMCad.png`,
    technologies: [
      "Flutter",
      "Dart",
      "Python",
      "KiCad Integration",
      "KiCad Python BOM Generator",
      "FastAPI",
      "SQLite",
      "Drift ORM",
      "JSON",
      "REST API",
    ],
    features: [
      "KiCad şematiklerinden otomatik BOM oluşturma",
      "Komponentleri özelliklerine göre gruplandırma",
      "Reference, Value ve Footprint bilgilerini çıkarma",
      "Üretici ve Manufacturer Part Number (MPN) desteği",
      "JSON tabanlı BOM dışa ve içe aktarma",
      "Wi-Fi üzerinden yerel cihaz senkronizasyonu",
      "Çevrimdışı çalışma ve yerel veri saklama",
      "Elektronik komponent envanter yönetimi",
      "Stok giriş ve çıkış takibi",
      "Proje bazlı komponent rezervasyonu",
      "Eksik komponentleri otomatik belirleme",
      "Tedarikçi ve satın alma yönetimi",
      "Proje bazlı maliyet hesaplama",
      "Birden fazla projenin ortak stok yönetimi",
      "BOM sürüm karşılaştırma ve geçmiş takibi",
    ],
    overview:
      "BOMCad, KiCad elektronik tasarım projelerinden Bill of Materials (BOM) listelerini otomatik oluşturarak elektronik komponentlerin yönetimini kolaylaştırmak amacıyla geliştirilen çevrimdışı öncelikli bir yazılım sistemidir. Python tabanlı KiCad entegrasyonu ve Flutter tabanlı Android uygulaması aracılığıyla proje komponentlerini, fiziksel stokları, satın alma ihtiyaçlarını ve maliyetleri tek bir sistem üzerinden yönetmeyi hedefler. Bulut sunucusuna ihtiyaç duymadan yerel veri saklama, JSON dosya aktarımı ve Wi-Fi üzerinden cihazlar arası haberleşme desteği sunar.",
    problem:
      "Elektronik projelerde kullanılan komponentlerin takibi, farklı projelerin BOM listelerinin yönetilmesi, mevcut stokların kontrol edilmesi ve eksik parçaların belirlenmesi zaman alıcı süreçlerdir. KiCad tarafından oluşturulan BOM listeleri tek başına fiziksel envanter, ortak stok, satın alma ve proje maliyet yönetimi ihtiyaçlarını karşılamaz. Ayrıca sürekli kullanılabilir bir bulut sunucusuna bağımlı olmayan bir çözüm gereksinimi bulunmaktadır.",
    solution:
      "BOMCad, KiCad ile entegre çalışan Python tabanlı BOM oluşturma altyapısı ve Flutter tabanlı Android uygulamasından oluşur. KiCad şematiklerinden komponent bilgilerini çıkararak standartlaştırılmış JSON formatında BOM üretir. Android uygulaması bu verileri yerel SQLite veritabanına aktararak proje ve komponent yönetimini sağlar. Stok giriş-çıkış işlemleri, proje rezervasyonları, eksik komponent analizi, tedarikçi kayıtları ve maliyet hesaplamaları aynı sistem içerisinde gerçekleştirilir. Wi-Fi üzerinden yerel ağ senkronizasyonu ve doğrudan JSON dosya aktarımı sayesinde internet veya bulut sunucusu gerektirmeden çalışır.",
    architecture:
      "Sistem üç temel katmandan oluşur. İlk katmanda Python tabanlı KiCad entegrasyonu, şematik verilerini işleyerek komponentleri gruplandırır ve BOMCad JSON formatını üretir. İkinci katmanda Flutter ve Dart ile geliştirilen Android uygulaması, kullanıcı arayüzünü ve iş mantığını yönetir. Üçüncü katmanda Drift ORM ve SQLite kullanılarak projeler, komponentler, stok hareketleri, tedarikçiler ve satın alma kayıtları yerel olarak saklanır. Katmanlar arasındaki veri aktarımı JSON ve isteğe bağlı FastAPI tabanlı yerel REST API üzerinden gerçekleştirilir.",
    result:
      "KiCad elektronik tasarım süreçleri ile mobil komponent ve envanter yönetimini bir araya getiren, bulut sunucusuna bağımlı olmayan modüler bir yazılım mimarisi tasarladım. Proje; otomatik BOM oluşturma, JSON tabanlı veri aktarımı, yerel veritabanı, stok yönetimi ve maliyet hesaplama özelliklerini tek bir platformda birleştirmeyi hedefler. Bu çalışma, elektronik tasarım otomasyonu, Python, Flutter ve yerel veri yönetimi alanlarındaki yazılım geliştirme yetkinliklerimi bir araya getirir.",
    github: "",
    featured: true,
  },
  {
    id: "new-projects",
    number: "04",
    title: "Yeni Projeler Çok Yakında",
    category: "YAKINDA",
    description:
      "Yeni projeler üzerinde çalışıyorum. Detaylarını çok yakında burada paylaşacağım.",
    image: "",
    technologies: [],
    features: [],
    overview:
      "Yeni projeler üzerinde çalışıyorum. Duyuruları ve tüm detayları çok yakında bu sayfada paylaşacağım.",
    problem: "",
    solution: "",
    architecture: "",
    result: "",
    featured: true,
  },
];
