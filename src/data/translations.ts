import { COMPANY_INFO, CONTACTS } from "./company";
import type { MediaAssetKey } from "./media";

export type SupportedLocale = "ms" | "zh";

export interface LocalizedForkliftUnit {
  id: string;
  slug: string;
  tonnageLabel: string;
  tonnageAbove: string;
  title: string;
  summary: string;
  ratedCapacity: string;
  brand: string;
  model: string;
  loadCentre: string;
  fuelType: string;
  rentalTerms: string;
  applications: string[];
  mediaKey: MediaAssetKey;
  whatsappHref: string;
  enquireLabel: string;
}

export interface LocalizedContent {
  code: SupportedLocale;
  htmlLang: string;
  ogLocale: "ms_MY" | "zh_MY";
  homePath: string;
  forkliftPath: string;
  transportPath: string;
  whatsappForkliftHref: string;
  whatsappTransportHref: string;
  whatsappStorageHref: string;
  nav: Array<{ label: string; href: string }>;
  webstoreLabel: string;
  homeMeta: { title: string; description: string };
  forkliftMeta: { title: string; description: string };
  transportMeta: { title: string; description: string };
  hero: {
    h1: string;
    subtitle: string;
    tagline: string;
    primaryCta: string;
    storeCta: string;
    secondaryCta: string;
  };
  stats: Array<{ value: string; label: string; detail: string }>;
  servicesSection: {
    heading: string;
    subtitle: string;
    items: Array<{
      id: string;
      title: string;
      description: string;
      href: string;
      linkLabel: string;
      mediaKey: MediaAssetKey;
      whatsappHref: string;
      whatsappLabel: string;
    }>;
  };
  fleetSection: {
    heading: string;
    subtitle: string;
    viewAllLabel: string;
    specsLabel: string;
  };
  units: LocalizedForkliftUnit[];
  heritageSection: {
    heading: string;
    body: string;
    linkLabel: string;
  };
  coverageSection: {
    heading: string;
    statement: string;
    extendedNote: string;
    primaryHeadline: string;
  };
  contactSection: {
    heading: string;
    body: string;
    ctaLabel: string;
    whatsappTitle: string;
    officeTitle: string;
    emailTitle: string;
  };
  forkliftPage: {
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    h1: string;
    description: string;
    whatsappCta: string;
    callPrefix: string;
    jumpToLabel: string;
    termsBadge: string;
    highlights: Array<{ title: string; body: string }>;
    tableLabels: {
      brand: string;
      model: string;
      capacity: string;
      loadCentre: string;
      fuel: string;
      rental: string;
    };
    applicationsHeading: string;
    selectionNoteLabel: string;
    selectionNote: string;
    faqHeading: string;
    faqs: Array<{ question: string; answer: string }>;
    ctaHeading: string;
    ctaDescription: string;
  };
  transportPage: {
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    h1: string;
    description: string;
    whatsappCta: string;
    callPrefix: string;
    capabilitiesHeading: string;
    capabilitiesIntro: string;
    categories: Array<{ title: string; description: string; note: string }>;
    faqHeading: string;
    faqs: Array<{ question: string; answer: string }>;
    ctaHeading: string;
    ctaDescription: string;
  };
}

function wa(message: string): string {
  return `https://wa.me/${CONTACTS.forklift.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const localizedContent: Record<SupportedLocale, LocalizedContent> = {
  ms: {
    code: "ms",
    htmlLang: "ms-MY",
    ogLocale: "ms_MY",
    homePath: "/ms/",
    forkliftPath: "/ms/forklift-rental/",
    transportPath: "/ms/transportation/",
    whatsappForkliftHref: wa(
      "Salam Elias (Lian Ann Transport), saya ingin bertanya tentang sewa forklift 2T–23T untuk kerja alih mesin atau pindah kilang."
    ),
    whatsappTransportHref: wa(
      "Salam Elias (Lian Ann Transport), saya ingin bertanya tentang perkhidmatan low loader, trailer atau lori kren (TWC)."
    ),
    whatsappStorageHref: wa(
      "Salam Elias (Lian Ann Transport), saya ingin bertanya tentang stor dan gudang mesin industri di Shah Alam."
    ),
    nav: [
      { label: "Utama", href: "/ms/" },
      { label: "Tentang Kami", href: "/about-us/" },
      { label: "Sewa Forklift", href: "/ms/forklift-rental/" },
      { label: "Pengangkutan", href: "/ms/transportation/" },
      { label: "Stor & Gudang", href: "/storage-warehousing/" },
      { label: "Blog", href: "/blog/" },
      { label: "Hubungi", href: "/contact-us/" },
    ],
    webstoreLabel: "Webstore",
    homeMeta: {
      title: `Sewa Forklift (2T–23T) & Alih Mesin Selangor | ${COMPANY_INFO.displayName}`,
      description:
        "Sewa forklift 2T hingga 23T (6T, 8T, 10T, 15T, 18T, 23T), kerja alih mesin kilang, low loader, lori kren & stor di Selangor dan Lembah Klang.",
    },
    forkliftMeta: {
      title: `Sewa Forklift Selangor (2T–23T) Harian, Mingguan & Bulanan | ${COMPANY_INFO.displayName}`,
      description:
        "Sewa forklift 2T–5T, 6T, 8T, 10T, 15T, 18T dan 23T harian, mingguan atau bulanan di Shah Alam, Klang, Subang & seluruh Selangor.",
    },
    transportMeta: {
      title: `Pengangkutan Low Loader, Trailer & Lori Kren Selangor | ${COMPANY_INFO.displayName}`,
      description:
        "Perkhidmatan low loader, trailer & lori kren (TWC) untuk angkut mesin berat dan pindah kilang di Shah Alam, Klang dan Lembah Klang.",
    },
    hero: {
      h1: "Sewa Forklift Berat (2T–23T) & Logistik Industri Selangor",
      subtitle:
        "Forklift 2T hingga 23T untuk kerja alih mesin dan pindah kilang, lengkap dengan low loader, lori kren (TWC) dan stor industri di Shah Alam.",
      tagline: "Lift. Move. Store.",
      primaryCta: "Hubungi Pasukan Kami",
      storeCta: "Lihat Kedai Online",
      secondaryCta: "Terokai Perkhidmatan",
    },
    stats: [
      { value: "100+", label: "Unit Armada", detail: "Sedia untuk tugas industri" },
      { value: "2T–23T", label: "Kapasiti Forklift", detail: "Dari 2T hingga 23T" },
      { value: "Harian, Mingguan & Bulanan", label: "Sewaan Fleksibel", detail: "Sewaan harian, mingguan atau kontrak" },
      { value: "Sejak 1948", label: "Pengalaman Kukuh", detail: "Hampir 80 tahun di Selangor" },
    ],
    servicesSection: {
      heading: "Perkhidmatan Kami",
      subtitle: "Kerja mengangkat, mengangkut dan menyimpan mesin industri di bawah satu bumbung di Shah Alam.",
      items: [
        {
          id: "forklift-rental",
          title: "Sewa Forklift (2T–23T)",
          description:
            "Forklift 2T hingga 23T untuk sewaan harian, mingguan dan bulanan, kerja alih mesin (machinery shifting) dan operasi kilang.",
          href: "/ms/forklift-rental/",
          linkLabel: "Lihat Sewa Forklift",
          mediaKey: "serviceForklift",
          whatsappHref: wa(
            "Salam Elias, saya ingin bertanya tentang sewa forklift 2T–23T untuk alih mesin."
          ),
          whatsappLabel: "WhatsApp",
        },
        {
          id: "transportation",
          title: "Pengangkutan Berat & Low Loader",
          description:
            "Low loader, trailer dan lori kren (TWC) untuk menghantar jentera berat dan peralatan kilang di sekitar Selangor & Lembah Klang.",
          href: "/ms/transportation/",
          linkLabel: "Lihat Pengangkutan",
          mediaKey: "serviceTransport",
          whatsappHref: wa(
            "Salam Elias, saya ingin bertanya tentang pengangkutan low loader atau lori kren."
          ),
          whatsappLabel: "WhatsApp",
        },
        {
          id: "storage-warehousing",
          title: "Stor & Gudang Industri",
          description:
            "Simpanan sementara dan jangka panjang untuk mesin kilang dan barang industri dengan sokongan forklift berat.",
          href: "/storage-warehousing/",
          linkLabel: "Lihat Stor & Gudang",
          mediaKey: "serviceStorage",
          whatsappHref: wa(
            "Salam Elias, saya ingin bertanya tentang stor dan gudang mesin di Shah Alam."
          ),
          whatsappLabel: "WhatsApp",
        },
      ],
    },
    fleetSection: {
      heading: "Armada Forklift Kami (2T–23T)",
      subtitle: "Pilihan forklift dari 2 tan hingga 23 tan untuk sewaan harian, mingguan dan bulanan.",
      viewAllLabel: "Spesifikasi Penuh",
      specsLabel: "Spesifikasi",
    },
    units: [
      {
        id: "2-5-ton",
        slug: "2-5-ton",
        tonnageLabel: "2T–5T",
        tonnageAbove: "Kelas 2T hingga 5T",
        title: "Forklift 2T–5T",
        summary: "Sesuai untuk kerja gudang dalam bangunan, buka kontena dan alih mesin ringan.",
        ratedCapacity: "2,000 – 5,000 kg",
        brand: "TCM & Unit Disahkan",
        model: "Model Kompak & Standard 2T–5T",
        loadCentre: "500 mm – 600 mm",
        fuelType: "Diesel / Elektrik / LPG",
        rentalTerms: "Sewaan Harian, Mingguan & Bulanan",
        applications: [
          "Kerja susun atur gudang dan alih palet dalam kilang",
          "Masuk kontena menggunakan tiang mast rendah (low-clearance)",
          "Alih mesin bengkel ringan dan peralatan komersial",
        ],
        mediaKey: "fleet2t5t",
        whatsappHref: wa("Salam, saya ingin sewa forklift 2T–5T. Boleh bantu semak kekosongan?"),
        enquireLabel: "Tanya 2T–5T",
      },
      {
        id: "6-ton",
        slug: "6-ton",
        tonnageLabel: "6T",
        tonnageAbove: "Kelas 6 Tan",
        title: "Forklift 6 Tan",
        summary: "Untuk alih mesin kilang, peti mesin kayu dan kerja pemindahan sederhana berat.",
        ratedCapacity: "6,000 kg",
        brand: "TCM & Unit Disahkan",
        model: "Siri Heavy-Duty 6 Tan",
        loadCentre: "600 mm",
        fuelType: "Diesel",
        rentalTerms: "Sewaan Harian, Mingguan & Bulanan",
        applications: [
          "Alih barisan mesin pengeluaran kilang",
          "Angkat peti mesin berat dan bahan pembungkusan industri",
          "Operasi pemunggahan di loading bay dan gudang",
        ],
        mediaKey: "fleet6t",
        whatsappHref: wa("Salam, saya ingin sewa forklift 6 tan. Boleh bantu semak kadar sewaan?"),
        enquireLabel: "Tanya 6T",
      },
      {
        id: "8-ton",
        slug: "8-ton",
        tonnageLabel: "8T",
        tonnageAbove: "Kelas 8 Tan",
        title: "Forklift 8 Tan",
        summary: "Untuk pemindahan mesin CNC, acuan industri (mould) dan kerja alih kilang.",
        ratedCapacity: "8,000 kg",
        brand: "TCM (Unit 7T–8T)",
        model: "Siri Yard Berat 7T–8T",
        loadCentre: "600 mm",
        fuelType: "Diesel",
        rentalTerms: "Sewaan Harian, Mingguan & Bulanan",
        applications: [
          "Pemindahan mesin pengeluaran dan pemasangan peralatan kilang",
          "Mengangkat acuan (mould) serta komponen pembuatan berat",
          "Turun naik kargo mesin berat dari trailer dan low loader",
        ],
        mediaKey: "fleet8t",
        whatsappHref: wa("Salam, saya ingin sewa forklift 8 tan untuk kerja alih mesin."),
        enquireLabel: "Tanya 8T",
      },
      {
        id: "10-ton",
        slug: "10-ton",
        tonnageLabel: "10T",
        tonnageAbove: "Kelas 10 Tan",
        title: "Forklift 10 Tan",
        summary: "Untuk pindah kilang besar, mesin CNC berat, transformer dan garpu panjang.",
        ratedCapacity: "10,000 kg",
        brand: "TCM",
        model: "FD100Z / FD100Z8",
        loadCentre: "600 mm",
        fuelType: "Diesel",
        rentalTerms: "Sewaan Harian, Mingguan & Bulanan",
        applications: [
          "Projek pindah kilang penuh dan alih mesin berat",
          "Mesin CNC, mesin suntikan plastik dan transformer elektrik",
          "Kerja guna garpu panjang (sehingga 72 inci) untuk peti lebar",
        ],
        mediaKey: "fleet10t",
        whatsappHref: wa("Salam, saya ingin sewa forklift 10 tan (TCM FD100Z)."),
        enquireLabel: "Tanya 10T",
      },
      {
        id: "15-ton",
        slug: "15-ton",
        tonnageLabel: "15T",
        tonnageAbove: "Kelas 15 Tan",
        title: "Forklift 15 Tan",
        summary: "Untuk jentera loji bersaiz besar, generator berat dan alih mesin berkapasiti tinggi.",
        ratedCapacity: "15,000 kg",
        brand: "TCM",
        model: "FD150S-3",
        loadCentre: "600 mm – 900 mm",
        fuelType: "Diesel",
        rentalTerms: "Sewaan Harian, Mingguan & Bulanan",
        applications: [
          "Pemindahan mesin loji pengeluaran bersaiz besar",
          "Penempatan generator berat, pemampat (compressor) & chiller",
          "Pemunggahan dari low-bed trailer semasa pindah kilang",
        ],
        mediaKey: "fleet15t",
        whatsappHref: wa("Salam, saya ingin sewa forklift 15 tan (FD150S-3)."),
        enquireLabel: "Tanya 15T",
      },
      {
        id: "18-ton",
        slug: "18-ton",
        tonnageLabel: "18T",
        tonnageAbove: "Kelas 18 Tan",
        title: "Forklift 18 Tan",
        summary: "Untuk mesin tekanan berat (press), jarak beban panjang dan pemindahan kilang utama.",
        ratedCapacity: "18,000 kg",
        brand: "Hyster / Komatsu / TCM",
        model: "Hyster H16.00XL / Komatsu FD160E-6",
        loadCentre: "900 mm – 1,200 mm",
        fuelType: "Diesel",
        rentalTerms: "Sewaan Harian, Mingguan & Bulanan",
        applications: [
          "Pemindahan mesin press kilang dan peralatan berat",
          "Beban berpusat panjang di mana forklift 15T tidak mencukupi",
          "Penyelarasan turun naik low loader terus ke lantai kilang",
        ],
        mediaKey: "fleet18t",
        whatsappHref: wa("Salam, saya ingin sewa forklift 18 tan untuk alih mesin berat."),
        enquireLabel: "Tanya 18T",
      },
      {
        id: "23-ton",
        slug: "23-ton",
        tonnageLabel: "23T",
        tonnageAbove: "Kelas 23 Tan",
        title: "Forklift 23 Tan",
        summary: "Kapasiti maksimum 23 tan dalam armada kami untuk loji dan mesin industri paling berat.",
        ratedCapacity: "23,000 kg",
        brand: "TCM",
        model: "FD230-2",
        loadCentre: "900 mm – 1,200 mm",
        fuelType: "Diesel",
        rentalTerms: "Sewaan Harian, Mingguan & Bulanan",
        applications: [
          "Alih mesin loji berat dan pemindahan barisan pengeluaran lengkap",
          "Mesin press ekstra berat, dandang (boiler) dan vesel industri",
          "Pemindahan terus dari low loader ke tapak dalam kilang",
        ],
        mediaKey: "fleet23t",
        whatsappHref: wa("Salam, saya ingin sewa forklift 23 tan (TCM FD230-2)."),
        enquireLabel: "Tanya 23T",
      },
    ],
    heritageSection: {
      heading: "Berkhidmat Untuk Industri Malaysia Sejak 1948",
      body: "Ditubuhkan pada tahun 1948 di Sungai Rasa, Klang, Lian Ann Transport telah berkembang hampir lapan dekad menjadi pakar angkat berat dan logistik industri di Selangor. Dari yard kami di Seksyen 36, Shah Alam, lebih 100 unit jentera kami membantu kilang, syarikat pengangkutan dan kontraktor dengan forklift berat, low loader, lori kren dan stor.",
      linkLabel: "Baca Kisah Kami (Sejak 1948)",
    },
    coverageSection: {
      heading: "Kawasan Liputan",
      statement: "Meliputi Selangor, Lembah Klang dan kawasan perindustrian sekitarnya.",
      extendedNote: "Penghantaran ke Nilai, Seremban dan Negeri Sembilan disediakan mengikut pengesahan projek.",
      primaryHeadline: "Selangor & Lembah Klang",
    },
    contactSection: {
      heading: "Hubungi Kami Terus",
      body: "WhatsApp, telefon atau e-mel pasukan Shah Alam kami untuk pertanyaan sewa forklift, pengangkutan atau stor.",
      ctaLabel: "Hubungi Kami",
      whatsappTitle: "WhatsApp & Mudah Alih",
      officeTitle: "Telefon Pejabat",
      emailTitle: "E-mel",
    },
    forkliftPage: {
      breadcrumbHome: "Utama",
      breadcrumbCurrent: "Sewa Forklift (2T–23T)",
      h1: "Sewa Forklift di Selangor (2T–23T)",
      description:
        "Armada penuh forklift dari 2 tan hingga 23 tan (2T–5T, 6T, 8T, 10T, 15T, 18T & 23T) untuk sewaan harian, mingguan atau bulanan di Selangor dan Lembah Klang.",
      whatsappCta: "Tanya Sewa Forklift di WhatsApp",
      callPrefix: "Atau telefon",
      jumpToLabel: "Pilih Kapasiti:",
      termsBadge: "Sewaan Harian, Mingguan & Bulanan · Pengangkutan Low Loader Disediakan",
      highlights: [
        {
          title: "Sewaan Harian & Mingguan",
          body: "Sesuai untuk kerja alih mesin kilang, buka kontena, pindah tapak dan penyelenggaraan berjadual.",
        },
        {
          title: "Kontrak Sewaan Bulanan",
          body: "Untuk kilang pembuatan, gudang dan yard industri yang memerlukan forklift berterusan.",
        },
        {
          title: "Penghantaran Low Loader Diselaraskan",
          body: "Kami menghantar dan mengambil semula unit forklift sewaan menggunakan low loader kami sendiri.",
        },
      ],
      tableLabels: {
        brand: "Jenama",
        model: "Model",
        capacity: "Kapasiti Angkat",
        loadCentre: "Pusat Beban (Load Centre)",
        fuel: "Bahan Api",
        rental: "Tempoh Sewaan",
      },
      applicationsHeading: "Kegunaan Sesuai",
      selectionNoteLabel: "Nota Pemilihan:",
      selectionNote:
        "Pemilihan forklift muktamad bergantung pada berat sebenar, dimensi beban, pusat beban (load centre), ketinggian angkat dan keadaan tapak.",
      faqHeading: "Soalan Lazim Sewa Forklift",
      faqs: [
        {
          question: "Apakah kapasiti forklift yang disediakan untuk disewa?",
          answer:
            "Kami menyediakan forklift dari 2 tan hingga 23 tan termasuk kelas 2T–5T, 6T, 8T, 10T, 15T, 18T dan 23T daripada armada melebihi 100 unit.",
        },
        {
          question: "Bolehkah saya sewa forklift secara harian, mingguan atau bulanan?",
          answer:
            "Ya. Sewaan harian dan mingguan disediakan untuk kerja alih mesin atau pindah kilang jangka pendek, manakala sewaan bulanan sesuai untuk operasi kilang berterusan.",
        },
        {
          question: "Apakah maklumat yang diperlukan untuk mengesyorkan forklift sesuai?",
          answer:
            "Kongsikan berat beban (tan/kg), saiz dimensi (P × L × T), ketinggian angkat, keadaan permukaan lantai dan alamat tapak. Pasukan kami akan padankan unit yang tepat.",
        },
        {
          question: "Adakah penghantaran forklift ke tapak diuruskan sekali?",
          answer:
            "Ya. Kami mengendalikan low-bed trailer sendiri untuk menghantar dan mengambil semula forklift sewaan mengikut jadual projek anda.",
        },
      ],
      ctaHeading: "Perlukan Forklift 2T–23T di Selangor?",
      ctaDescription:
        "WhatsApp berat mesin, dimensi dan lokasi tapak anda untuk pengesahan unit dan sebut harga.",
    },
    transportPage: {
      breadcrumbHome: "Utama",
      breadcrumbCurrent: "Pengangkutan Berat",
      h1: "Perkhidmatan Pengangkutan Low Loader, Trailer & Lori Kren",
      description:
        "Pengangkutan jalan darat khusus untuk alih mesin berat, peralatan kilang, forklift dan kargo industri di seluruh Selangor dan Lembah Klang.",
      whatsappCta: "Hubungi Pasukan Pengangkutan",
      callPrefix: "Atau telefon",
      capabilitiesHeading: "Keupayaan Pengangkutan Kami",
      capabilitiesIntro:
        "Setiap kerja pemindahan mesin memerlukan padanan trailer, ketinggian clearance dan kapasiti muatan yang betul sebelum penghantaran dijadualkan.",
      categories: [
        {
          title: "Lori Kren / Truck With Crane (TWC)",
          description:
            "Lori kren (angkat sehingga ~6 tan) untuk kilang sempit, bengkel berbumbung rendah atau tapak tanpa kren—menguruskan pemunggahan dan penghantaran dalam satu kenderaan.",
          note: "Saiz dek, jangkauan kren dan had muatan disahkan mengikut kargo sebelum penghantaran.",
        },
        {
          title: "Low Loader & Low-Bed Trailer",
          description:
            "Trailer dek rendah dengan tanjakan hidraulik belakang untuk mesin tinggi, berat atau beroda yang memerlukan jarak lega jalan yang lebih rendah.",
          note: "Kapasiti low-bed dan konfigurasi gandar disahkan oleh pasukan operasi sebelum bergerak.",
        },
        {
          title: "Lori Tail-Lift Hidraulik & Pindah Kilang",
          description:
            "Pengangkutan terus untuk mesin pembuatan dan kerja pindah kilang—disokong dengan tail-lift hidraulik, pallet truck, roller skates dan jek hidraulik.",
          note: "Penilaian laluan dan keperluan pemunggahan disahkan terlebih dahulu.",
        },
        {
          title: "Mobilisasi Forklift & Jentera Tapak",
          description:
            "Penghantaran bersepadu untuk forklift sewaan dan aset kontraktor supaya forklift dan pengangkutannya tiba mengikut satu jadual.",
          note: "Penghantaran dan pengambilan diselaraskan dengan tempoh sewaan forklift anda.",
        },
      ],
      faqHeading: "Soalan Lazim Pengangkutan",
      faqs: [
        {
          question: "Adakah anda menyediakan low loader untuk jentera berat?",
          answer:
            "Ya. Kami menyediakan trailer standard dan low-bed trailer (low loader) untuk pemindahan mesin berat dan peralatan industri di Selangor dan Lembah Klang.",
        },
        {
          question: "Bolehkah pengangkutan digabungkan dengan sewa forklift?",
          answer:
            "Ya. Ramai pelanggan menempah low loader bersama forklift 2T–23T di tapak asal atau destinasi supaya kerja angkat dan angkut diselaraskan di bawah satu pasukan.",
        },
        {
          question: "Apakah butiran yang diperlukan untuk sebut harga pengangkutan?",
          answer:
            "Sila berikan alamat ambil & hantar, berat serta ukuran mesin (P × L × T), tarikh dikehendaki dan sama ada forklift diperlukan untuk turun naik kargo.",
        },
      ],
      ctaHeading: "Rancang Pemindahan Mesin Anda Bersama Satu Pasukan",
      ctaDescription:
        "WhatsApp laluan penghantaran, berat mesin dan tarikh projek kepada pasukan operasi Shah Alam kami.",
    },
  },
  zh: {
    code: "zh",
    htmlLang: "zh-MY",
    ogLocale: "zh_MY",
    homePath: "/zh/",
    forkliftPath: "/zh/forklift-rental/",
    transportPath: "/zh/transportation/",
    whatsappForkliftHref: wa(
      "你好 Elias（Lian Ann Transport），我想询问 2T–23T 叉车出租（移机/搬厂）报价与档期。"
    ),
    whatsappTransportHref: wa(
      "你好 Elias（Lian Ann Transport），我想询问低平板拖车（Low Loader）或吊秤罗里（Lorry Crane / TWC）运输服务。"
    ),
    whatsappStorageHref: wa(
      "你好 Elias（Lian Ann Transport），我想询问莎阿南工厂机器与工业设备仓储服务。"
    ),
    nav: [
      { label: "首页", href: "/zh/" },
      { label: "关于我们", href: "/about-us/" },
      { label: "叉车出租", href: "/zh/forklift-rental/" },
      { label: "重型运输", href: "/zh/transportation/" },
      { label: "仓储服务", href: "/storage-warehousing/" },
      { label: "实用指南", href: "/blog/" },
      { label: "联系我们", href: "/contact-us/" },
    ],
    webstoreLabel: "Webstore",
    homeMeta: {
      title: `雪兰莪重型叉车出租 (2T–23T) 与工厂移机运输 | ${COMPANY_INFO.displayName}`,
      description:
        "1948 年创立于巴生，现设于莎阿南 Seksyen 36。提供 2T 至 23T 叉车出租（6T/8T/10T/15T/18T/23T）、搬厂移机、低平板拖车、吊秤罗里及机械仓储服务。",
    },
    forkliftMeta: {
      title: `雪兰莪 2T–23T 重型叉车出租（日租/周租/月租）| ${COMPANY_INFO.displayName}`,
      description:
        "出租 2T–5T、6T、8T、10T、15T、18T 与 23T 叉车，专精莎阿南、巴生、梳邦、蒲种及巴生谷工厂移机、机器装卸与重型叉车日租、周租及月租。",
    },
    transportMeta: {
      title: `雪兰莪低平板拖车（Low Loader）与吊秤罗里运输 | ${COMPANY_INFO.displayName}`,
      description:
        "提供低平板拖车（Low Loader）、标准拖车与吊秤罗里（TWC）自装自卸服务，专为巴生谷工厂搬迁及重型机械运输调度。",
    },
    hero: {
      h1: "雪兰莪重型叉车出租 (2T–23T) 与工业搬迁物流",
      subtitle:
        "提供 2T 至 23T 重型叉车出租与工厂移机（Machinery Shifting），并配套低平板拖车（Low Loader）、吊秤罗里（TWC）及莎阿南仓储服务。",
      tagline: "Lift. Move. Store.",
      primaryCta: "联系我们团队",
      storeCta: "浏览网上目录",
      secondaryCta: "了解核心服务",
    },
    stats: [
      { value: "100+", label: "车队规模", detail: "随时调派工业作业" },
      { value: "2T–23T", label: "叉车吨位", detail: "涵盖 2 吨至 23 吨" },
      { value: "日租 · 周租 · 月租", label: "弹性租期", detail: "支持短期移机、周租或长期厂租" },
      { value: "1948 年创立", label: "老字号信誉", detail: "深耕雪兰莪近八十年" },
    ],
    servicesSection: {
      heading: "核心服务",
      subtitle: "吊装、运输与仓储一站式协调，由莎阿南总部统一调度。",
      items: [
        {
          id: "forklift-rental",
          title: "重型叉车出租 (2T–23T)",
          description:
            "2T 至 23T 全系列叉车日租、周租与月租，专注工厂移机（Machinery Shifting）、机器定位与厂房搬迁。",
          href: "/zh/forklift-rental/",
          linkLabel: "查看叉车出租",
          mediaKey: "serviceForklift",
          whatsappHref: wa("你好 Elias，我想询问 2T–23T 叉车出租与移机服务。"),
          whatsappLabel: "WhatsApp",
        },
        {
          id: "transportation",
          title: "低平板拖车与吊秤罗里",
          description:
            "低平板拖车（Low Loader）、吊秤罗里（TWC）及工业货车运输，覆盖雪兰莪与巴生谷厂区。",
          href: "/zh/transportation/",
          linkLabel: "查看重型运输",
          mediaKey: "serviceTransport",
          whatsappHref: wa("你好 Elias，我想询问低平板拖车或吊秤罗里运输报价。"),
          whatsappLabel: "WhatsApp",
        },
        {
          id: "storage-warehousing",
          title: "工业机械仓储与停放",
          description:
            "提供机器设备短期及长期仓储停放，现场配备 2T–23T 重型叉车装卸支持。",
          href: "/storage-warehousing/",
          linkLabel: "查看仓储服务",
          mediaKey: "serviceStorage",
          whatsappHref: wa("你好 Elias，我想询问莎阿南厂区机械仓储安排。"),
          whatsappLabel: "WhatsApp",
        },
      ],
    },
    fleetSection: {
      heading: "重型叉车车队 (2T–23T)",
      subtitle: "提供 2 吨至 23 吨叉车，支持按日移机、按周项目及按月驻厂租赁。",
      viewAllLabel: "查看全部规格",
      specsLabel: "查看规格",
    },
    units: [
      {
        id: "2-5-ton",
        slug: "2-5-ton",
        tonnageLabel: "2T–5T",
        tonnageAbove: "2 吨至 5 吨级",
        title: "2T–5T 叉车",
        summary: "适合室内仓库作业、进集装箱拆柜及中小型车间移机。",
        ratedCapacity: "2,000 – 5,000 kg",
        brand: "TCM 及车队认证机型",
        model: "2T–5T 紧凑与标准型（按现场匹配）",
        loadCentre: "500 mm – 600 mm",
        fuelType: "柴油 / 电动 / LPG",
        rentalTerms: "日租 · 周租 · 月租",
        applications: [
          "室内仓库栈板搬运与厂内设备调整",
          "配低门架进入集装箱装卸重货",
          "小型车间机械移位与店屋卸货",
        ],
        mediaKey: "fleet2t5t",
        whatsappHref: wa("你好，我想租用 2T–5T 叉车，请问目前有空车吗？"),
        enquireLabel: "询问 2T–5T",
      },
      {
        id: "6-ton",
        slug: "6-ton",
        tonnageLabel: "6T",
        tonnageAbove: "6 吨级",
        title: "6 吨叉车",
        summary: "适用于工厂生产线移机、木箱机器装卸及中等重量搬运。",
        ratedCapacity: "6,000 kg",
        brand: "TCM 及车队认证机型",
        model: "6 吨重型工业系列",
        loadCentre: "600 mm",
        fuelType: "柴油",
        rentalTerms: "日租 · 周租 · 月租",
        applications: [
          "工厂生产线设备移机与就位",
          "木箱包装机器与大宗工业材料装卸",
          "装卸月台与厂房检修辅助吊装",
        ],
        mediaKey: "fleet6t",
        whatsappHref: wa("你好，我想询问 6 吨叉车出租报价。"),
        enquireLabel: "询问 6T",
      },
      {
        id: "8-ton",
        slug: "8-ton",
        tonnageLabel: "8T",
        tonnageAbove: "8 吨级",
        title: "8 吨叉车",
        summary: "专为 CNC 机器移位、工业模具吊装及较重型厂房搬迁而设。",
        ratedCapacity: "8,000 kg",
        brand: "TCM（含 7T–8T 机型）",
        model: "7T–8T 重型作业系列",
        loadCentre: "600 mm",
        fuelType: "柴油",
        rentalTerms: "日租 · 周租 · 月租",
        applications: [
          "工厂机械移机与生产设备搬迁定位",
          "工业模具与重型制造业零部件吊运",
          "平板车及低平板拖车重箱卸货",
        ],
        mediaKey: "fleet8t",
        whatsappHref: wa("你好，我想租用 8 吨叉车进行机器移机。"),
        enquireLabel: "询问 8T",
      },
      {
        id: "10-ton",
        slug: "10-ton",
        tonnageLabel: "10T",
        tonnageAbove: "10 吨级",
        title: "10 吨叉车",
        summary: "大型搬厂主力车型，适合大型 CNC 机台、注塑机与长叉作业。",
        ratedCapacity: "10,000 kg",
        brand: "TCM",
        model: "FD100Z / FD100Z8",
        loadCentre: "600 mm",
        fuelType: "柴油",
        rentalTerms: "日租 · 周租 · 月租",
        applications: [
          "整厂搬迁与重型机器定位安装",
          "CNC 加工中心、注塑机及变压器移位",
          "可选配长达 72 英寸加长货叉",
        ],
        mediaKey: "fleet10t",
        whatsappHref: wa("你好，我想询问 10 吨叉车（TCM FD100Z）出租。"),
        enquireLabel: "询问 10T",
      },
      {
        id: "15-ton",
        slug: "15-ton",
        tonnageLabel: "15T",
        tonnageAbove: "15 吨级",
        title: "15 吨叉车",
        summary: "面向大型生产设备、重型发电机及高吨位厂房搬运作业。",
        ratedCapacity: "15,000 kg",
        brand: "TCM",
        model: "FD150S-3",
        loadCentre: "600 mm – 900 mm",
        fuelType: "柴油",
        rentalTerms: "日租 · 周租 · 月租",
        applications: [
          "超大型生产设备及工业机组移机",
          "重型发电机组、空压机及冷水机组就位",
          "配合低平板拖车进行重机进厂卸车",
        ],
        mediaKey: "fleet15t",
        whatsappHref: wa("你好，我想询问 15 吨叉车（FD150S-3）出租。"),
        enquireLabel: "询问 15T",
      },
      {
        id: "18-ton",
        slug: "18-ton",
        tonnageLabel: "18T",
        tonnageAbove: "18 吨级",
        title: "18 吨叉车",
        summary: "衔接 15T 与 23T 之间，胜任大重心冲压机与重型工业搬迁。",
        ratedCapacity: "18,000 kg",
        brand: "Hyster / Komatsu / TCM",
        model: "Hyster H16.00XL / Komatsu FD160E-6",
        loadCentre: "900 mm – 1,200 mm",
        fuelType: "柴油",
        rentalTerms: "日租 · 周租 · 月租",
        applications: [
          "重型冲压机及大型厂房主力设备移位",
          "大尺寸、长载荷中心（900–1200mm）机器搬运",
          "低平板拖车直卸并推入室内车间定位",
        ],
        mediaKey: "fleet18t",
        whatsappHref: wa("你好，我想询问 18 吨叉车用于重型移机作业。"),
        enquireLabel: "询问 18T",
      },
      {
        id: "23-ton",
        slug: "23-ton",
        tonnageLabel: "23T",
        tonnageAbove: "23 吨级",
        title: "23 吨叉车",
        summary: "车队最高 23 吨旗舰级重型叉车，专治超重厂房机组与工业容器。",
        ratedCapacity: "23,000 kg",
        brand: "TCM",
        model: "FD230-2",
        loadCentre: "900 mm – 1,200 mm",
        fuelType: "柴油",
        rentalTerms: "日租 · 周租 · 月租",
        applications: [
          "整条重型生产线及核心大型机组搬迁",
          "超重冲床、工业锅炉、变压器及压力容器吊装",
          "配合低平板车直达工地并完成室内定位",
        ],
        mediaKey: "fleet23t",
        whatsappHref: wa("你好，我想询问 23 吨叉车（TCM FD230-2）出租档期。"),
        enquireLabel: "询问 23T",
      },
    ],
    heritageSection: {
      heading: "1948 年创立至今 · 深耕马来西亚工业界",
      body: "Lian Ann Transport 创立于 1948 年巴生 Sungai Rasa，近八十年来一直专注工业重型吊装与机械运输。如今从莎阿南 Seksyen 36 总部调派超过 100 台设备，为厂家、货代与工程承包商提供 2T–23T 叉车、低平板拖车、吊秤罗里及机械仓储一条龙配合。",
      linkLabel: "了解我们的历史（始于 1948 年）",
    },
    coverageSection: {
      heading: "服务覆盖范围",
      statement: "服务雪兰莪、巴生谷及周边工业区。",
      extendedNote: "如有需要，亦可按项目安排前往汝来（Nilai）、芙蓉及森美兰工业区。",
      primaryHeadline: "雪兰莪 & 巴生谷重点工业区",
    },
    contactSection: {
      heading: "直接联系调度团队",
      body: "欢迎通过 WhatsApp、电话或电邮联系我们莎阿南团队，确认叉车、运输或仓储档期。",
      ctaLabel: "联系我们",
      whatsappTitle: "WhatsApp & 专线手机",
      officeTitle: "办公室电话",
      emailTitle: "电子邮箱",
    },
    forkliftPage: {
      breadcrumbHome: "首页",
      breadcrumbCurrent: "叉车出租 (2T–23T)",
      h1: "雪兰莪重型叉车出租 (2T–23T)",
      description:
        "提供 2 吨至 23 吨全系列叉车（2T–5T、6T、8T、10T、15T、18T 与 23T），支持雪兰莪及巴生谷工厂移机、机器装卸、日租、周租与月租。",
      whatsappCta: "WhatsApp 询问叉车出租",
      callPrefix: "或致电",
      jumpToLabel: "快速跳转：",
      termsBadge: "支持日租、周租 & 月租 · 可安排低平板拖车往返派送",
      highlights: [
        {
          title: "按日与按周项目租用",
          body: "适合工厂移机、集装箱拆柜、重机安装与单周或数日厂房检修。",
        },
        {
          title: "按月驻厂长期租赁",
          body: "适合制造厂、物流仓及工业园区长期日常重物装卸需求。",
        },
        {
          title: "自有拖车同步派送",
          body: "自有低平板拖车直接将租用叉车运抵现场并按期收回，省去二次协调。",
        },
      ],
      tableLabels: {
        brand: "品牌",
        model: "型号",
        capacity: "额定载重",
        loadCentre: "载荷中心距",
        fuel: "动力类型",
        rental: "租赁方式",
      },
      applicationsHeading: "适用工况",
      selectionNoteLabel: "选型提示：",
      selectionNote:
        "实际选型需综合机器总重、外形尺寸、载荷中心距（Load Centre）、举升高度及厂房地面通道条件确认。",
      faqHeading: "叉车出租常见问题",
      faqs: [
        {
          question: "你们提供哪些吨位的叉车出租？",
          answer:
            "我们车队拥有 100 多台运营设备，涵盖 2T–5T 紧凑/标准叉车，以及 6T、8T、10T、15T、18T 和 23T 重型柴油叉车。",
        },
        {
          question: "可以按天、按周或按月租用吗？",
          answer:
            "都可以。按日与按周租用适合移机、搬厂与拆柜；按月租赁适合制造业工厂和仓储中心长期作业。",
        },
        {
          question: "询价前需要准备哪些机器资料？",
          answer:
            "请提供机器重量、长宽高尺寸、需要举升的高度、现场地面承重与门高限制，以及作业地点。",
        },
        {
          question: "叉车如何运送到我们的工厂现场？",
          answer:
            "我们自有低平板拖车（Low Loader），可在确认档期后一并安排叉车送场与回程运输。",
        },
      ],
      ctaHeading: "需要 2T–23T 重型叉车支援？",
      ctaDescription: "通过 WhatsApp 发送机器重量、尺寸与工厂地址，我们团队为您迅速配车。",
    },
    transportPage: {
      breadcrumbHome: "首页",
      breadcrumbCurrent: "重型运输",
      h1: "低平板拖车、标准拖车与吊秤罗里 (TWC) 运输",
      description:
        "专营雪兰莪及巴生谷重型机械运输、工厂搬迁运输与叉车往返调度，自有多种吨位拖车与吊秤罗里。",
      whatsappCta: "联系运输调度团队",
      callPrefix: "或致电",
      capabilitiesHeading: "运输车队与能力",
      capabilitiesIntro:
        "大型机械移机运输必须提前核实车身高度、桥载限重与现场装卸空间，由我们调度团队发车前一对一确认。",
      categories: [
        {
          title: "吊秤罗里 (TWC) 自装自卸运输",
          description:
            "自带液压吊臂（吊重可达约 6 吨），特别适合厂内空间紧凑、低顶车间、无行车工地及高原地区，一车搞定吊装与运输。",
          note: "发车前按货物重量与伸臂距离核对车辆承载规格。",
        },
        {
          title: "低平板拖车 (Low Loader / Low-Bed)",
          description:
            "低底盘车板配后置液压爬梯，专为超高、超重或带轮大型机械设计，降低路面净空限制并方便平稳上下车。",
          note: "发车前由调度确认板长、车轴配置与路段限高。",
        },
        {
          title: "液压尾板车与厂房搬迁配套",
          description:
            "针对精密制造机器与整厂搬迁的点对点陆运，配合液压尾板、液压托盘车、坦克车（Roller Skates）与千斤顶作业。",
          note: "出车前预先评估进厂坡道及地面装卸条件。",
        },
        {
          title: "租用叉车与工地机械同步派送",
          description:
            "将重型叉车租赁与低平板拖车运输绑在同一时间表内，确保搬运设备与运输车辆无缝衔接。",
          note: "完全配合您的工厂移机时间表准时送达及收回。",
        },
      ],
      faqHeading: "重型运输常见问题",
      faqs: [
        {
          question: "你们提供低平板拖车（Low Loader）运送大型机器吗？",
          answer:
            "是的。我们自营低平板拖车与标准拖车，长期服务雪兰莪与巴生谷各类工厂机械运输与重货搬迁。",
        },
        {
          question: "拖车运输可以和叉车出租一起安排吗？",
          answer:
            "可以。许多客户会同时预订低平板拖车与出发地/目的地的 2T–23T 叉车，由同一团队统一协调装卸，效率最高。",
        },
        {
          question: "询问运输报价需要提供什么信息？",
          answer:
            "请提供装货与卸货地址、货物重量及长宽高尺寸、预计搬运日期，以及两端是否需要叉车协助装卸。",
        },
      ],
      ctaHeading: "一站式协调您的机器搬迁与运输",
      ctaDescription: "通过 WhatsApp 发送起终点地址、机械重量及日期，让莎阿南团队为您统筹。",
    },
  },
};
