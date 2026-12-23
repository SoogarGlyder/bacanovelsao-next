/**
 * Daftar URL chapter yang sengaja dikecualikan dari halaman /timeline Aincrad
 * (misalnya bab non-Aincrad dari volume campuran seperti "Calibur" di Vol. 8
 * atau "The Day After" / "Rainbow Bridge" / "Sisters' Prayer" di Vol. 22).
 *
 * Format URL: "/<novel_slug>/<chapter_slug>"
 */
export const IGNORED_TIMELINE_URLS = [];

export const TIMELINE_DATA = [
  {
    id: 1,
    date: "6 November 2022",
    event: "Hari Pertama di Aincrad",
    items: [
      {
        serie: "Sword Art Online 001: Aincrad I | Bagian 2",
        title: "Kirito menunjukkan kepada Klein dasar-dasar gim SAO.",
        url: "/aincrad-i/bagian-2",
      },
      {
        serie: "Sword Art Online 001: Aincrad I | Bagian 3",
        title: "Pengenalan 'fitur' tidak bisa log out oleh Kayaba Akihiko. Lalu, Kirito berpisah dengan Klein.",
        url: "/aincrad-i/bagian-3",
      },
      {
        serie: "Sword Art Online 008: Early and Late | Hari Pertama",
        title: "Kirito menjalankan quest pertamanya dan bertemu dengan Coper, seorang beta tester.",
        url: "/early-late/hari-pertama",
      },
    ]
  },
  {
    id: 2,
    date: "7 November 2022",
    event: "Hari Kedua di Aincrad",
    items: [
      {
        serie: "Sword Art Online Progressive: The Next Day | Bagian 1",
        title: "Kirito bertemu Argo, seorang beta tester eksentrik yang menyebut dirinya sebagai makelar informasi.",
        url: "/progressive-the-next-day/bagian-1",
      },
      {
        serie: "Sword Art Online Progressive: The Next Day | Bagian 2",
        title: "Kirito membentuk party dengan Argo untuk menyelesaikan quest bersama.",
        url: "/progressive-the-next-day/bagian-2",
      },
      {
        serie: "Sword Art Online Progressive: The Next Day | Bagian 3",
        title: "Saat Kirito dan Argo menjalankan quest, ada sedikit plot twist yang terjadi.",
        url: "/progressive-the-next-day/bagian-3",
      },
      {
        serie: "Sword Art Online Progressive: The Next Day | Bagian 4",
        title: "Kirito dan Argo berhasil menyelesaikan quest dan akhirnya berpisah.",
        url: "/progressive-the-next-day/bagian-4",
      }
    ]
  },
  {
    id: 3,
    date: "13 November 2022",
    event: "Hari Ketujuh di Aincrad",
    items: [
      {
        serie: "Sword Art Online Progressive: The Seventh Day | Bagian 1",
        title: "Di hari ketujuh, Kirito mulai merasakan tekanan batin yang membuatnya tidak bisa tidur.",
        url: "/progressive-the-seventh-day/bagian-1",
      },
      {
        serie: "Sword Art Online Progressive: The Seventh Day | Bagian 2",
        title: "Mendengar rumor boss baru di gua, Kirito mencari info tentang kelemahannya.",
        url: "/progressive-the-seventh-day/bagian-2",
      },
      {
        serie: "Sword Art Online Progressive: The Seventh Day | Bagian 3",
        title: "Setelah mendapatkan informasi kunci dari NPC, Kirito bergegas ke gua.",
        url: "/progressive-the-seventh-day/bagian-3",
      },
      {
        serie: "Sword Art Online Progressive: The Seventh Day | Bagian 4",
        title: "Memanfaatkan informasi yang diberikan NPC, Kirito mencoba melawan boss gua.",
        url: "/progressive-the-seventh-day/bagian-4",
      },
      {
        serie: "Sword Art Online Progressive: The Seventh Day | Bagian 5",
        title: "Kirito berhasil mengalahkan boss gua dan siap untuk ke kota selanjutnya.",
        url: "/progressive-the-seventh-day/bagian-5",
      }
    ]
  },
  {
    id: 4,
    date: "2 Desember 2022",
    event: "Pertemuan & Rapat Pertama",
    items: [
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 1",
        title: "Hampir sebulan sejak SAO dimulai, Kirito bertemu seorang pendekar anggar berjubah (Asuna) di kedalaman labirin Lantai 1 yang bertarung nekat hingga akhirnya pingsan.",
        url: "/progressive-i/aria-malam-tanpa-bintang-1",
      },
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 2",
        title: "Asuna terbangun di hutan luar labirin setelah ditolong Kirito dan menyerahkan data petanya, lalu Kirito mengajaknya menghadiri rapat strategi boss di Tolbana.",
        url: "/progressive-i/aria-malam-tanpa-bintang-2",
      },
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 3",
        title: "Setibanya di Tolbana, Kirito kembali ditemui Argo yang membawa tawaran 29.800 Cor dari pembeli misterius untuk Anneal Blade miliknya, namun Kirito menolaknya.",
        url: "/progressive-i/aria-malam-tanpa-bintang-3",
      },
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 4",
        title: "Menjelang rapat, Kirito berbagi krim hadiah quest untuk roti hitam yang dimakan Asuna, lalu Asuna mengungkapkan tekadnya agar tidak kalah dari gim ini.",
        url: "/progressive-i/aria-malam-tanpa-bintang-4",
      },
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 5",
        title: "Diavel memimpin rapat strategi boss pertama di Tolbana, namun suasana sempat memanas saat Kibaou menyalahkan para beta tester sebelum dilerai oleh Agil dan Diavel.",
        url: "/progressive-i/aria-malam-tanpa-bintang-5",
      },
    ]
  },
  {
    id: 5,
    date: "3 Desember 2022",
    event: "Persiapan Raid Boss Lantai 1",
    items: [
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 6",
        title: "Ruang boss akhirnya ditemukan dan buku panduan Argo dibagikan gratis. Di rapat kedua, Kirito dan Asuna yang tersisa membentuk party bersama, dan Kirito baru mengetahui nama Asuna.",
        url: "/progressive-i/aria-malam-tanpa-bintang-6",
      },
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 7",
        title: "Asuna meminjam kamar mandi di kamar sewaan Kirito untuk berendam air panas, dan mulai merenungkan makna hal yang 'nyata' di dalam dunia virtual.",
        url: "/progressive-i/aria-malam-tanpa-bintang-7",
      },
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 8",
        title: "Saat Asuna mandi, Argo datang membawa tawaran baru untuk pedang Kirito dan mengungkap bahwa Kibaou adalah pemesannya, sebelum sebuah salah paham membuat Argo masuk ke kamar mandi.",
        url: "/progressive-i/aria-malam-tanpa-bintang-8",
      },
    ]
  },
  {
    id: 6,
    date: "4 Desember 2022",
    event: "Penaklukan Boss Lantai 1",
    items: [
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 9",
        title: "Seluruh 44 anggota raid berkumpul di Tolbana pada pagi hari penaklukan boss. Kibaou memperingatkan Kirito dan Asuna agar tetap di belakang, lalu Diavel memimpin keberangkatan pasukan.",
        url: "/progressive-i/aria-malam-tanpa-bintang-9",
      },
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 10",
        title: "Dalam perjalanan menuju Menara Labirin, Asuna mengobrol bersama Kirito tentang rasanya berpetualang di MMO lain dan kemungkinan panjangnya perjuangan menaklukkan Aincrad.",
        url: "/progressive-i/aria-malam-tanpa-bintang-10",
      },
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 11",
        title: "Pasukan raid mencapai tingkat teratas labirin tanpa korban jiwa, lalu membuka pintu ruang boss dan memulai pertarungan melawan Illfang the Kobold Lord beserta para pengawalnya.",
        url: "/progressive-i/aria-malam-tanpa-bintang-11",
      },
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 12",
        title: "Bertarung bersama Kirito melawan para Kobold Sentinel, Asuna memahami arti bertarung efisien tanpa gerakan sia-sia dan mulai berani mengambil inisiatif Switch.",
        url: "/progressive-i/aria-malam-tanpa-bintang-12",
      },
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 13",
        title: "Di tengah pertarungan, Kirito menyadari dalang di balik tawaran pedangnya adalah Diavel. Pada fase terakhir, senjata Illfang berubah menjadi katana yang tak terduga hingga menewaskan Diavel.",
        url: "/progressive-i/aria-malam-tanpa-bintang-13",
      },
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 14",
        title: "Kirito dan Asuna maju menenangkan pasukan yang panik dan menahan gempuran katana Illfang bersama tim tank Agil, hingga akhirnya Kirito mendaratkan Last Attack untuk menumbangkan boss Lantai 1.",
        url: "/progressive-i/aria-malam-tanpa-bintang-14",
      },
      {
        serie: "Sword Art Online Progressive 001 | Aria Malam Tanpa Bintang - Bagian 15",
        title: "Demi melindungi para beta tester lain dari kemarahan pasukan raid, Kirito memilih menyandang julukan 'Beater' dan naik ke Lantai 2 seorang diri, sebelum berpisah dengan Asuna di teras lantai baru.",
        url: "/progressive-i/aria-malam-tanpa-bintang-15",
      },
      {
        serie: "Sword Art Online Progressive 001 | Interlude",
        title: "Usai mengaktifkan gerbang teleportasi di Urbus, Kirito menolong Argo yang dikejar dua pemain ninja, lalu mengikuti quest tersembunyi Extra Skill Martial Arts yang sekaligus mengungkap asal-usul kumis Argo.",
        url: "/progressive-i/interlude",
      },
    ]
  },
  {
    id: 7,
    date: "8 Desember 2022",
    event: "Penipuan Upgrade di Urbus (Lantai 2)",
    items: [
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 1",
        title: "Di alun-alun Urbus Lantai 2, Kirito menyaksikan keributan akibat kegagalan upgrade senjata +4 sebelum kembali bertemu Asuna dan sepakat berburu bersama.",
        url: "/progressive-i/rondo-pedang-rapuh-1",
      },
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 2",
        title: "Kirito dan Asuna berburu monster di dataran Lantai 2 sekaligus bertaruh siapa yang menang demi mentraktir kue manis di kota.",
        url: "/progressive-i/rondo-pedang-rapuh-2",
      },
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 3",
        title: "Kembali ke Urbus saat lonceng jam tujuh malam berdentang, Kirito mendengar dentingan palu pandai besi dan memutuskan memanfaatkan sisa waktu buff keberuntungan mereka.",
        url: "/progressive-i/rondo-pedang-rapuh-3",
      },
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 4",
        title: "Kirito membawa Asuna menemui pandai besi Nezha untuk meng-upgrade Wind Fleuret miliknya, namun setelah mengantar Asuna ke penginapan, Kirito curiga dan kembali ke alun-alun timur.",
        url: "/progressive-i/rondo-pedang-rapuh-4",
      },
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 5",
        title: "Dengan skill Hiding, Kirito mengawasi Nezha di malam hari hingga berhasil menyelamatkan pedang Asuna yang dikira telah hancur, lalu menerobos ke kamar penginapan Asuna untuk mengembalikannya.",
        url: "/progressive-i/rondo-pedang-rapuh-5",
      },
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 6",
        title: "Kirito menjelaskan bagaimana ia melacak kembali Wind Fleuret tepat sebelum batas waktu habis, membuat semangat Asuna pulih dan siap berburu esok pagi.",
        url: "/progressive-i/rondo-pedang-rapuh-6",
      },
    ]
  },
  {
    id: 8,
    date: "9 – 10 Desember 2022",
    event: "Field Boss Lantai 2 & Rahasia Nezha",
    items: [
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 7",
        title: "Menjelajahi jalur sempit Lantai 2, Kirito dan Asuna menghadapi Field Boss Bullbous Bow demi membuka jalan menuju Menara Labirin lebih dulu dari kelompok Lind.",
        url: "/progressive-i/rondo-pedang-rapuh-7",
      },
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 8",
        title: "Usai bertarung menembus monster kuat dan kembali ke Urbus, Kirito mengajak Asuna memantau pandai besi Nezha lebih dekat untuk memecahkan trik penipuannya.",
        url: "/progressive-i/rondo-pedang-rapuh-8",
      },
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 9",
        title: "Setelah berbincang dengan Argo yang menggoda kebersamaan mereka di Lantai 2, Kirito akhirnya menemukan celah mekanisme penukaran senjata milik Nezha.",
        url: "/progressive-i/rondo-pedang-rapuh-9",
      },
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 10",
        title: "Menyamar memakai great helm, Kirito membongkar langsung trik Nezha sekaligus menawarkan jalan keluar bagi sang pandai besi untuk beralih bertarung sebagai garis depan.",
        url: "/progressive-i/rondo-pedang-rapuh-10",
      },
    ]
  },
  {
    id: 9,
    date: "14 Desember 2022",
    event: "Penaklukan Boss Lantai 2",
    items: [
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 11",
        title: "Pasukan raid beranggotakan 47 pemain berkumpul di depan ruang boss Lantai 2, lalu Lind memimpin seluruh rombongan membuka pintu koloseum.",
        url: "/progressive-i/rondo-pedang-rapuh-11",
      },
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 12",
        title: "Menghadapi serangan debuff dan kekuatan dahsyat Asterios the Taurus King, Kirito dan Asuna melancarkan serangan penutup bersama yang menghancurkan mahkota sang boss.",
        url: "/progressive-i/rondo-pedang-rapuh-12",
      },
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 13",
        title: "Kemenangan tanpa korban jiwa disambut penuh syukur berkat bantuan jarak jauh Nezha, sebelum Orlando dan anggota Legend Braves bersujud mengakui penipuan mereka.",
        url: "/progressive-i/rondo-pedang-rapuh-13",
      },
      {
        serie: "Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 14",
        title: "Setelah membereskan urusan pascaraid bersama party Agil, Kirito dan Asuna melangkah meninggalkan Lantai 2 menuju tantangan baru di Lantai 3.",
        url: "/progressive-i/rondo-pedang-rapuh-14",
      },
    ]
  },
  {
    id: 10,
    date: "14 Desember 2022",
    event: "Pembukaan Perang Elf & Pertemuan Kizmel (Lantai 3)",
    items: [
      {
        serie: "Sword Art Online Progressive 002 | Konserto Hitam dan Putih - Bagian 1",
        title: "Setibanya di hutan Lantai 3, Kirito dan Asuna memicu rangkaian quest Perang Elf dan menyelamatkan Kizmel sang ksatria Dark Elf yang semestinya gugur seperti di masa beta.",
        url: "/progressive-ii/konserto-hitam-putih-1",
      },
      {
        serie: "Sword Art Online Progressive 002 | Konserto Hitam dan Putih - Bagian 2",
        title: "Karena Kizmel tetap hidup, quest Kunci Giok berubah arah dan membawa Kirito serta Asuna ikut bermalam di perkemahan rahasia kaum Dark Elf.",
        url: "/progressive-ii/konserto-hitam-putih-2",
      },
    ]
  },
  {
    id: 11,
    date: "15 Desember 2022",
    event: "Rivalitas Guild DKB & ALS di Lantai 3",
    items: [
      {
        serie: "Sword Art Online Progressive 002 | Konserto Hitam dan Putih - Bagian 3",
        title: "Setelah melewati malam di perkemahan Dark Elf bersama Kizmel, Kirito menyampaikan bahwa ia dan Asuna perlu kembali sejenak ke kota manusia.",
        url: "/progressive-ii/konserto-hitam-putih-3",
      },
      {
        serie: "Sword Art Online Progressive 002 | Konserto Hitam dan Putih - Bagian 4",
        title: "Kirito dan Asuna meninggalkan ngarai berkabut perkemahan Dark Elf menuju kota utama Lantai 3 tanpa menyadari ada pihak luar yang berniat memecah duet mereka.",
        url: "/progressive-ii/konserto-hitam-putih-4",
      },
      {
        serie: "Sword Art Online Progressive 002 | Konserto Hitam dan Putih - Bagian 5",
        title: "Lind dari guild DKB menemui mereka untuk membahas keseimbangan kekuatan dengan kubu rival di garis depan, sebelum Kirito dan Asuna kembali ke markas Dark Elf untuk melanjutkan misi.",
        url: "/progressive-ii/konserto-hitam-putih-5",
      },
    ]
  },
  {
    id: 12,
    date: "16 – 18 Desember 2022",
    event: "Penyusupan Kamp Forest Elf & Intrik Pemain",
    items: [
      {
        serie: "Sword Art Online Progressive 002 | Konserto Hitam dan Putih - Bagian 6",
        title: "Latar sejarah perpecahan kerajaan Forest Elf dan Dark Elf terungkap, sementara Argo menyempatkan diri menggoda Kirito soal tempat menginapnya bersama Asuna.",
        url: "/progressive-ii/konserto-hitam-putih-6",
      },
      {
        serie: "Sword Art Online Progressive 002 | Konserto Hitam dan Putih - Bagian 7",
        title: "Setelah empat hari memetakan hampir seluruh hutan Lantai 3, Kirito menembus Hutan Kabut Bergoyang dan mendapati dua kelompok pemain terlibat bentrok di dekat kamp Forest Elf.",
        url: "/progressive-ii/konserto-hitam-putih-7",
      },
      {
        serie: "Sword Art Online Progressive 002 | Konserto Hitam dan Putih - Bagian 8",
        title: "Di tengah ketegangan antar pemain di bukit perkemahan Forest Elf, Kirito berhasil mengamankan surat perintah komandan musuh untuk diserahkan kepada markas Dark Elf.",
        url: "/progressive-ii/konserto-hitam-putih-8",
      },
    ]
  },
  {
    id: 13,
    date: "19 – 21 Desember 2022",
    event: "Penuntasan Kampanye Elf & Boss Lantai 3",
    items: [
      {
        serie: "Sword Art Online Progressive 002 | Konserto Hitam dan Putih - Bagian 9",
        title: "Kirito dan Asuna mengebut menuntaskan sisa quest kampanye Perang Elf sebelum mengikuti raid Boss Lantai 3 selama 53 menit tanpa korban jiwa, meski sosok Morte tak terlihat.",
        url: "/progressive-ii/konserto-hitam-putih-9",
      },
      {
        serie: "Sword Art Online Progressive 002 | Konserto Hitam dan Putih - Bagian 10",
        title: "Sambil mendaki tangga spiral menuju Lantai 4 dan berdebat kecil soal Last Attack Bonus, Kirito meyakinkan Asuna bahwa mereka akan bertemu lagi dengan Kizmel.",
        url: "/progressive-ii/konserto-hitam-putih-10",
      },
    ]
  },
  {
    id: 14,
    date: "21 Desember 2022",
    event: "Memasuki Lantai 4 & Kota Perairan Rovia",
    items: [
      {
        serie: "Sword Art Online Progressive 003 | Prolog",
        title: "Membuka pintu batu di puncak tangga Lantai 3, Kirito terkejut mendapati Lantai 4 berubah total dari ngarai kering masa beta menjadi arus sungai pegunungan yang deras.",
        url: "/progressive-iii/prolog",
      },
      {
        serie: "Sword Art Online Progressive 003 | Barkarol Buih Air - Bagian 1",
        title: "Sebagai dua pemain pertama yang menginjakkan kaki di Lantai 4, Kirito dan Asuna mengamati labirin sungai baru yang memaksa mereka mencari cara transportasi air.",
        url: "/progressive-iii/barkarol-buih-air-1",
      },
      {
        serie: "Sword Art Online Progressive 003 | Barkarol Buih Air - Bagian 2",
        title: "Setibanya di kota kanal Rovia, Kirito menemukan NPC kakek pembuat perahu dari quest baru pasca-beta dan memintanya membangun perahu untuk mereka.",
        url: "/progressive-iii/barkarol-buih-air-2",
      },
    ]
  },
  {
    id: 15,
    date: "22 Desember 2022",
    event: "Quest Pembuat Kapal & Gondola Lantai 4",
    items: [
      {
        serie: "Sword Art Online Progressive 003 | Barkarol Buih Air - Bagian 3",
        title: "Demi memenuhi syarat quest 'Pembuat Kapal dari Masa Silam' dengan material terbaik pilihan Asuna, Kirito harus berhadapan dengan monster buas raksasa di kawasan mata air.",
        url: "/progressive-iii/barkarol-buih-air-3",
      },
      {
        serie: "Sword Art Online Progressive 003 | Barkarol Buih Air - Bagian 4",
        title: "Setelah pertarungan melelahkan selama 50 menit yang dituntaskan kehebatan Chivalric Rapier +5 milik Asuna, keduanya mengamankan bahan unggulan sembari Kirito bertekad menjaga rekannya.",
        url: "/progressive-iii/barkarol-buih-air-4",
      },
    ]
  },
  {
    id: 16,
    date: "23 Desember 2022",
    event: "Eksplorasi Dungeon Tenggelam Lantai 4",
    items: [
      {
        serie: "Sword Art Online Progressive 003 | Barkarol Buih Air - Bagian 5",
        title: "Melewati tengah malam di dungeon tenggelam pegunungan timur, Kirito dan Asuna menavigasi gondola menghadapi kepiting raksasa hingga kelelahan setibanya di penginapan.",
        url: "/progressive-iii/barkarol-buih-air-5",
      },
    ]
  },
  {
    id: 17,
    date: "24 Desember 2022",
    event: "Reuni dengan Kizmel di Kastel Yofel",
    items: [
      {
        serie: "Sword Art Online Progressive 003 | Barkarol Buih Air - Bagian 6",
        title: "Berlayar bersama armada perahu pemain termasuk Agil dengan gondola Tilnel, Kirito dan Asuna akhirnya bereuni hangat dengan Kizmel di Lantai 4.",
        url: "/progressive-iii/barkarol-buih-air-6",
      },
      {
        serie: "Sword Art Online Progressive 003 | Barkarol Buih Air - Bagian 7",
        title: "Di Kastel Yofel, Kirito dan Asuna melepas rindu dengan Kizmel serta menitipkan gondola Tilnel kepadanya dengan janji akan kembali berlayar bersama suatu hari nanti.",
        url: "/progressive-iii/barkarol-buih-air-7",
      },
    ]
  },
  {
    id: 18,
    date: "25 Desember 2022",
    event: "Pertempuran Kanal & Penaklukan Boss Lantai 4",
    items: [
      {
        serie: "Sword Art Online Progressive 003 | Barkarol Buih Air - Bagian 8",
        title: "Usai bermanuver sengit dengan Tilnel menghindari kapal penabrak musuh, pasukan garis depan dibantu Viscount Yofilis menaklukkan Boss Lantai 4 di ruangan yang terendam banjir.",
        url: "/progressive-iii/barkarol-buih-air-8",
      },
      {
        serie: "Sword Art Online Progressive 003 | Barkarol Buih Air - Bagian 9",
        title: "Sambil menaiki tangga spiral menuju Lantai 5, Kirito dan Asuna berbincang tentang cara kembali mengunjungi Kizmel di Kastel Yofel sebelum melangkah ke lantai berikutnya.",
        url: "/progressive-iii/barkarol-buih-air-9",
      },
    ]
  },
  {
    id: 19,
    date: "28 Desember 2022",
    event: "Reruntuhan Lantai 5 & Ancaman PK",
    items: [
      {
        serie: "Sword Art Online Progressive 004 | Skerzo di Malam Kelam - Bagian 1",
        title: "Saat berlatih tanding di reruntuhan berlumut Lantai 5, Asuna mulai menyadari adanya niat PK dari kelompok pemain misterius dan merasa sedang diawasi dari balik kegelapan.",
        url: "/progressive-iv/skerzo-malam-kelam-1",
      },
      {
        serie: "Sword Art Online Progressive 004 | Skerzo di Malam Kelam - Bagian 2",
        title: "Kembali ke kota reruntuhan Karluin di malam hari, Asuna langsung mengajak Kirito menjarah kuil tua di pinggiran kota untuk memanfaatkan buff mereka.",
        url: "/progressive-iv/skerzo-malam-kelam-2",
      },
    ]
  },
  {
    id: 20,
    date: "29 – 30 Desember 2022",
    event: "Penjelajahan Katakombe Lantai 5",
    items: [
      {
        serie: "Sword Art Online Progressive 004 | Skerzo di Malam Kelam - Bagian 3",
        title: "Setelah meraup jarahan bernilai lebih dari lima ribu Cor dari kuil tepi Karluin, Kirito dan Asuna bersiap memasuki pemakaman bawah tanah pada pagi 29 Desember.",
        url: "/progressive-iv/skerzo-malam-kelam-3",
      },
      {
        serie: "Sword Art Online Progressive 004 | Skerzo di Malam Kelam - Bagian 4",
        title: "Menjelajahi area bawah tanah Lantai 5 yang dipenuhi pemain garis depan, Asuna kemudian berlari keluar penginapan Blink & Brink demi menyusul Kirito yang pergi mendadak.",
        url: "/progressive-iv/skerzo-malam-kelam-4",
      },
      {
        serie: "Sword Art Online Progressive 004 | Skerzo di Malam Kelam - Bagian 5",
        title: "Asuna mengejar Kirito hingga ke dalam dungeon katakombe, tempat Kirito menenangkan rasa takutnya dan menegaskan ikatan mereka sebagai rekan seperjuangan.",
        url: "/progressive-iv/skerzo-malam-kelam-5",
      },
    ]
  },
  {
    id: 21,
    date: "31 Desember 2022",
    event: "Malam Tahun Baru & Penaklukan Boss Lantai 5",
    items: [
      {
        serie: "Sword Art Online Progressive 004 | Skerzo di Malam Kelam - Bagian 6",
        title: "Berendam santai di desa instance Shiyaya pada pagi 31 Desember, Asuna berbincang dengan Argo yang mengungkapkan alasan Kirito tak lagi bertualang sendirian.",
        url: "/progressive-iv/skerzo-malam-kelam-6",
      },
      {
        serie: "Sword Art Online Progressive 004 | Skerzo di Malam Kelam - Bagian 7",
        title: "Di siang menjelang Malam Tahun Baru, Kirito membocorkan kepada Shivata bahwa item drop Boss Lantai 5 adalah bendera guild langka pemberi buff status area.",
        url: "/progressive-iv/skerzo-malam-kelam-7",
      },
      {
        serie: "Sword Art Online Progressive 004 | Skerzo di Malam Kelam - Bagian 8",
        title: "Di desa Mananarena, Kirito dan Asuna merekrut Nezha untuk membentuk pasukan raid dadakan demi mencegah konflik terbuka antara ALS dan DKB memperebutkan bendera guild.",
        url: "/progressive-iv/skerzo-malam-kelam-8",
      },
      {
        serie: "Sword Art Online Progressive 004 | Skerzo di Malam Kelam - Bagian 9",
        title: "Berhasil mengumpulkan Bro Squad milik Agil, Shivata, Liten, Nezha, dan perwakilan kedua guild, pasukan raid kilat tersebut melangkah masuk ke Menara Labirin Lantai 5 pada pukul 16.15.",
        url: "/progressive-iv/skerzo-malam-kelam-9",
      },
      {
        serie: "Sword Art Online Progressive 004 | Skerzo di Malam Kelam - Bagian 10",
        title: "Pasukan raid kecil itu bekerja sama lewat Switch solid menghadapi golem penjaga dan Boss Lantai 5 hingga meraih kemenangan yang turut menyentuh hati Okotan.",
        url: "/progressive-iv/skerzo-malam-kelam-10",
      },
      {
        serie: "Sword Art Online Progressive 004 | Skerzo di Malam Kelam - Bagian 11",
        title: "Duduk kelelahan sendirian di ruang boss Lantai 5 sambil memegang tiang bendera guild perak, Kirito akhirnya melepas beban ketegangannya di pelukan Asuna.",
        url: "/progressive-iv/skerzo-malam-kelam-11",
      },
    ]
  },
  {
    id: 22,
    date: "1 Januari 2023",
    event: "Perayaan Tahun Baru Pertama di Aincrad",
    items: [
      {
        serie: "Sword Art Online Progressive 004 | Skerzo di Malam Kelam - Bagian 12",
        title: "Lebih dari seribu pemain di Karluin menghitung mundur bersama menyambut kembang api Tahun Baru 2023, ditutup momen ringan Kirito dan Asuna di dalam kota.",
        url: "/progressive-iv/skerzo-malam-kelam-12",
      },
    ]
  },
  {
    id: 23,
    date: "17 Oktober 2024",
    event: "Garis Depan Lantai 74",
    items: [
      {
        serie: "Sword Art Online 001: Aincrad I | Prolog",
        title: "Dua tahun sejak tragedi dimulai, garis depan penaklukan kastel melayang Aincrad telah mencapai Lantai 74 dari seratus lantai.",
        url: "/aincrad-i/prolog",
      },
      {
        serie: "Sword Art Online 001: Aincrad I | Bagian 1",
        title: "Bertarung sendirian di kedalaman labirin Lantai 74, Kirito menatap garis HP-nya lalu teringat kembali hari dimulainya Sword Art Online dua tahun silam.",
        url: "/aincrad-i/bagian-1",
      },
    ]
  },
];
