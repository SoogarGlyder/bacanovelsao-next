export const GLOSSARY_CATEGORIES = [
  'Karakter',
  'Lokasi',
  'Sistem',
  'Skill',
  'Item',
  'Organisasi',
  'Lainnya',
];

/**
 * Daftar istilah glosarium yang ditampilkan di bagian Glosarium Istilah pada `/wiki`.
 * Seluruh padanan istilah disinkronkan dengan `docs/glossary.md`.
 * Struktur objek:
 * {
 *   id: string,
 *   term: string,
 *   originalTerm: string,
 *   category: 'Karakter' | 'Lokasi' | 'Sistem' | 'Skill' | 'Item' | 'Organisasi' | 'Lainnya',
 *   series: string[],
 *   description: string,
 *   relatedWikiSlug: string | null,
 *   aliases: string[],
 *   sourceHash?: string,
 * }
 */
export const GLOSSARY_DATA = [
  {
    "id": "kirito",
    "term": "Kirito (Kirigaya Kazuto)",
    "originalTerm": "Kirito / Kazuto Kirigaya",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive",
      "ALO",
      "GGO",
      "Alicization"
    ],
    "description": "Protagonis utama Sword Art Online sekaligus mantan beta tester berjuluk \"The Black Swordsman\" dan \"Beater\". Dalam SAO Progressive, ia menaklukkan lantai demi lantai bersama Asuna hingga mencapai lantai delapan, menguasai Meditation beserta mod Awakening, serta memperoleh status Civis Nocte dan pedang Doleful Nocturne di lantai tujuh.",
    "relatedWikiSlug": "kirito",
    "aliases": [
      "Kirito",
      "Kazuto Kirigaya",
      "Kirigaya Kazuto",
      "The Black Swordsman"
    ],
    "sourceHash": "a4fd0577ddcd"
  },
  {
    "id": "asuna",
    "term": "Asuna (Yuuki Asuna)",
    "originalTerm": "Asuna / Asuna Yuuki",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive",
      "ALO",
      "Alicization"
    ],
    "description": "Pendekar rapier berkecepatan tinggi berjuluk \"The Flash\" yang berjuang bersama Kirito sejak lantai pertama Aincrad hingga kelak menjadi wakil ketua Knights of the Blood. Di SAO Progressive, ia menggunakan Chivalric Rapier, melatih Two-Handed Lance serta Meditation via Crystal Bottle of Kales'Oh.",
    "relatedWikiSlug": "asuna",
    "aliases": [
      "Asuna",
      "Asuna Yuuki",
      "Yuuki Asuna",
      "The Flash"
    ],
    "sourceHash": "6b87ec39727e"
  },
  {
    "id": "aincrad",
    "term": "Aincrad",
    "originalTerm": "Aincrad",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kastel layang raksasa dari besi dan batu setinggi 100 lantai yang menjadi latar dunia permainan maut Sword Art Online.",
    "relatedWikiSlug": "aincrad",
    "aliases": [
      "Aincrad",
      "An Incarnating Radius",
      "Kastel Layang Aincrad"
    ]
  },
  {
    "id": "knights-of-the-blood",
    "term": "Knights of the Blood (KoB)",
    "originalTerm": "Knights of the Blood / KoB",
    "category": "Organisasi",
    "series": [
      "SAO"
    ],
    "description": "Guild garis terdepan terkuat di Aincrad berseragam merah-putih yang dipimpin oleh Heathcliff.",
    "relatedWikiSlug": "knights-of-the-blood",
    "aliases": [
      "Knights of the Blood",
      "KoB"
    ]
  },
  {
    "id": "kayaba-akihiko",
    "term": "Kayaba Akihiko",
    "originalTerm": "Akihiko Kayaba",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Ilmuwan jenius pencipta perangkat NerveGear sekaligus perancang dunia virtual Sword Art Online yang memerangkap 10.000 pemain di kastel layang Aincrad.",
    "relatedWikiSlug": "kayaba-akihiko",
    "aliases": [
      "Akihiko Kayaba",
      "Kayaba Akihiko"
    ],
    "sourceHash": "ca334dfdf25e"
  },
  {
    "id": "argo",
    "term": "Argo (Argo si Tikus)",
    "originalTerm": "Argo / Argo the Rat",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pialang Informasi (Information Broker) legendaris sekaligus mantan beta tester berjuluk \"si Tikus\" dengan ciri khas kumis tipis di pipinya. Lincah, ceplas-ceplos, licik namun peduli terhadap Kirito dan Asuna.",
    "relatedWikiSlug": "argo",
    "aliases": [
      "Argo / Argo the Rat",
      "Argo",
      "Argo the Rat",
      "Argo / Argo si Tikus",
      "Argo si Tikus"
    ],
    "sourceHash": "cfb443326180"
  },
  {
    "id": "kizmel",
    "term": "Kizmel",
    "originalTerm": "Kizmel",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Ksatria wanita kaum dark elf dari Brigade Ksatria Pagoda yang menjadi NPC kunci sekaligus rekan seperjuangan Kirito dan Asuna dalam rangkaian campaign quest Perang Elf lintas lantai 3 hingga 9.",
    "relatedWikiSlug": "kizmel",
    "aliases": [
      "Kizmel"
    ],
    "sourceHash": "54c152915d95"
  },
  {
    "id": "nervegear",
    "term": "NerveGear",
    "originalTerm": "NerveGear",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Perangkat keras VR generasi pertama berbasis teknologi full dive buatan Argus yang menghubungkan langsung sinyal saraf pemain ke dunia virtual.",
    "relatedWikiSlug": null,
    "aliases": [
      "NerveGear"
    ]
  },
  {
    "id": "sword-skill",
    "term": "Sword Skill",
    "originalTerm": "sword skill / skill",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sistem teknik serangan berbantuan gerakan (System Assist) di Sword Art Online yang dipicu melalui posisi awal tertentu sesuai kategori senjata.",
    "relatedWikiSlug": null,
    "aliases": [
      "sword skill",
      "skill"
    ]
  },
  {
    "id": "anneal-blade",
    "term": "Anneal Blade",
    "originalTerm": "Anneal Blade / AB",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pedang lurus satu tangan hadiah quest \"Obat Rahasia Hutan\" di Horunka yang menjadi senjata andalan Kirito pada lantai awal Aincrad. Sempat ditempa hingga +8 (4S4D) sebelum patah saat duel di dermaga Kastel Yofel lantai empat.",
    "relatedWikiSlug": null,
    "aliases": [
      "Anneal Blade",
      "AB"
    ],
    "sourceHash": "452de8740173"
  },
  {
    "id": "cor",
    "term": "Cor",
    "originalTerm": "Cor / Col",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Satuan mata uang resmi yang digunakan untuk seluruh transaksi barang, penginapan, dan perlengkapan di dunia Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Cor",
      "Col"
    ]
  },
  {
    "id": "suguha",
    "term": "Suguha",
    "originalTerm": "Suguha",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Adik sepupu/angkat Kirito di dunia nyata (lahir 19 April 2009).",
    "relatedWikiSlug": null,
    "aliases": [
      "Suguha"
    ],
    "sourceHash": "da604ab82df7"
  },
  {
    "id": "klein",
    "term": "Klein",
    "originalTerm": "Klein",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive",
      "ALO",
      "Alicization"
    ],
    "description": "Pendekar pedang lengkung berbandana sekaligus ketua guild Fuurinkazan dan teman pertama Kirito di Aincrad. Ramah, ekspresif, santai, serta sempat kembali bertemu Kirito secara tak terduga di Frieven lantai delapan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Klein"
    ],
    "sourceHash": "0dc5f943e11c"
  },
  {
    "id": "kouichirou",
    "term": "Kouichirou",
    "originalTerm": "Kouichirou",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kakak laki-laki Asuna, pembeli asli NerveGear dan SAO.",
    "relatedWikiSlug": null,
    "aliases": [
      "Kouichirou"
    ],
    "sourceHash": "52c28b1b9c9d"
  },
  {
    "id": "coper",
    "term": "Coper",
    "originalTerm": "Coper",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Mantan beta tester, mencoba melakukan MPK terhadap Kirito di Hutan Horunka dan tewas.",
    "relatedWikiSlug": null,
    "aliases": [
      "Coper"
    ],
    "sourceHash": "1c9fd0d5c90a"
  },
  {
    "id": "bron",
    "term": "Bron",
    "originalTerm": "Bron",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pemain pengguna Flail berambut acak-acakan, pemimpin party 4 orang di Horunka, diduga mantan beta tester.",
    "relatedWikiSlug": null,
    "aliases": [
      "Bron"
    ],
    "sourceHash": "83a3ecd8dd0f"
  },
  {
    "id": "korpis",
    "term": "Korpis",
    "originalTerm": "Korpis",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Rekan party Bron, main tank bertubuh besar berbalut zirah sisik penuh.",
    "relatedWikiSlug": null,
    "aliases": [
      "Korpis"
    ],
    "sourceHash": "7dcd8c44e0e2"
  },
  {
    "id": "amos",
    "term": "Amos",
    "originalTerm": "Amos",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kakek NPC pemilik kebun apel di utara Horunka, pernah memandu pasukan penaklukan ke gua utara.",
    "relatedWikiSlug": null,
    "aliases": [
      "Amos"
    ],
    "sourceHash": "bb1bc8b81514"
  },
  {
    "id": "sugo",
    "term": "Sugo",
    "originalTerm": "Sugo",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Penduduk NPC di Horunka.",
    "relatedWikiSlug": null,
    "aliases": [
      "Sugo"
    ],
    "sourceHash": "64d54139b0f4"
  },
  {
    "id": "diavel",
    "term": "Diavel",
    "originalTerm": "Diavel",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pendekar pedang berambut biru, mengaku \"ksatria\", pemimpin rapat bos lantai satu; karismatik, sopan, berwibawa.",
    "relatedWikiSlug": null,
    "aliases": [
      "Diavel"
    ],
    "sourceHash": "b31469a6560a"
  },
  {
    "id": "kibaou",
    "term": "Kibaou",
    "originalTerm": "Kibaou",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pendekar pedang berambut cokelat jabrik seperti kaktus, ketua guild resmi ALS (Pasukan Pembebasan Aincrad); kasar, temperamental berlogat Kansai, sangat membenci beta tester.",
    "relatedWikiSlug": null,
    "aliases": [
      "Kibaou"
    ],
    "sourceHash": "6dc188706752"
  },
  {
    "id": "agil",
    "term": "Agil",
    "originalTerm": "Agil",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pejuang kapak dua tangan bertubuh besar (tinggi >180 cm), berkepala plontos, bersuara bariton; tenang, logis, tegas.",
    "relatedWikiSlug": null,
    "aliases": [
      "Agil"
    ],
    "sourceHash": "471835a1f52e"
  },
  {
    "id": "kotaro-isuke",
    "term": "Kotaro & Isuke",
    "originalTerm": "Kotaro & Isuke",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Anggota guild Pasukan Ninja Fuma, berbicara gaya kuno/kolosal ala ninja (\"camkan itu!\"), berkecepatan tinggi (agility).",
    "relatedWikiSlug": null,
    "aliases": [
      "Kotaro & Isuke"
    ],
    "sourceHash": "a60cd309a3bd"
  },
  {
    "id": "rufiol",
    "term": "Rufiol",
    "originalTerm": "Rufiol",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pemain garis terdepan berzirah logam penuh dan helm bertanduk tiga; pemilik Anneal Blade yang gagal ditempa empat kali beruntun hingga kembali ke +0.",
    "relatedWikiSlug": null,
    "aliases": [
      "Rufiol"
    ],
    "sourceHash": "b4b16cef0eee"
  },
  {
    "id": "nezha-nezuo",
    "term": "Nezha / Nezuo",
    "originalTerm": "Nezha / Nezuo",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Mantan pandai besi pemain bertubuh pendek-gempal berusia remaja (eks pemilik \"Toko Pandai Besi Nezha\", dipanggil \"Nezuo\" oleh rekan-rekannya; nama asli diambil dari Nataku/Fengshen Yanyi); mengalami FNC (gangguan penglihatan binokular), kini beralih menjadi petarung pelempar chakram (Throwing Weapons / Throwing Knife + Martial Arts); sopan, rendah hati, kini makin percaya diri dan tenang.",
    "relatedWikiSlug": null,
    "aliases": [
      "Nezha / Nezuo",
      "Nezha",
      "Nezuo"
    ],
    "sourceHash": "6a8090db9df1"
  },
  {
    "id": "hokkaiikura-ikura",
    "term": "Hokkaiikura / Ikura",
    "originalTerm": "Hokkaiikura / \"Ikura\"",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Anggota inti ALS pengguna trisula sejak raid party lantai satu (dibaca \"Hokkai Ikura\", dipanggil akrab \"Ikura\" oleh Liten).",
    "relatedWikiSlug": null,
    "aliases": [
      "Hokkaiikura / \"Ikura\"",
      "Hokkaiikura",
      "Ikura",
      "Hokkaiikura / Ikura"
    ],
    "sourceHash": "584fb9963cc8"
  },
  {
    "id": "lind-lin",
    "term": "Lind / Lin",
    "originalTerm": "Lind / \"Lin\"",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pemain pengguna scimitar (Pale Edge) dari party mendiang Diavel saat raid bos lantai satu; ketua guild resmi DKB (Dragon Knights Brigade, 21 anggota per lantai empat, berseragam biru tua), mengecat rambut biru & zirah perak menyerupai Diavel; dipanggil akrab \"Lin\" oleh Hafner; berusaha berwibawa namun kaku dan keras kepala.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lind / \"Lin\"",
      "Lind",
      "Lin"
    ],
    "sourceHash": "f830e2bbd860"
  },
  {
    "id": "orlando",
    "term": "Orlando",
    "originalTerm": "Orlando",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Pemimpin Legend Braves; bertubuh kekar berzirah pita logam gelap & helm bascinet mirip tunas bawang; sempat terjebak skema penipuan upgrade dari Pria Berponco Hitam, namun akhirnya mengakui kesalahan dan melelang perlengkapan bersama seluruh Braves demi mengganti rugi korban serta membela Nezha.",
    "relatedWikiSlug": null,
    "aliases": [
      "Orlando"
    ],
    "sourceHash": "340ab6f9203f"
  },
  {
    "id": "beowulf",
    "term": "Beowulf",
    "originalTerm": "Beowulf",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Anggota Legend Braves bertubuh pendek pengguna pedang dua tangan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Beowulf"
    ],
    "sourceHash": "c2a7ad177991"
  },
  {
    "id": "cuchulainn",
    "term": "Cuchulainn",
    "originalTerm": "Cuchulainn",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Anggota Legend Braves bertubuh kurus pengguna tombak.",
    "relatedWikiSlug": null,
    "aliases": [
      "Cuchulainn"
    ],
    "sourceHash": "c58fe3f8d212"
  },
  {
    "id": "shivata-shiba",
    "term": "Shivata / Shiba",
    "originalTerm": "Shivata / \"Shiba\"",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Pengurus DKB (Dragon Knights Brigade) bertubuh tinggi kurus berparas atletik; pemilik broadsword langka Stout Brand (mantan korban penipuan upgrade Nezha di Taran); panitia pesta hitung mundur bersama Liten (dipanggil akrab \"Shiba\" oleh Liten; dieja dengan huruf V, bukan Shibata).",
    "relatedWikiSlug": null,
    "aliases": [
      "Shivata / \"Shiba\"",
      "Shivata",
      "Shiba"
    ],
    "sourceHash": "1f004c5c046b"
  },
  {
    "id": "pria-berponco-hitam",
    "term": "Pria Berponco Hitam",
    "originalTerm": "Man in the Black Poncho",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Bos komplotan PK Morte & pengajar trik Quick Change kepada Legend Braves; tinggi ramping, berponco hitam mengilap, rambut ikal hitam di pangkal leher, memiliki Hiding & Acrobatics tinggi, menggunakan pisau hitam berat & tirai asap; bersuara dalam, dingin, teatrikal namun hampa emosi (slogan \"It's showtime\", memanggil Kirito \"Si Hitam\" / \"Kawan\").",
    "relatedWikiSlug": null,
    "aliases": [
      "Man in the Black Poncho",
      "Pria Berponco Hitam"
    ],
    "sourceHash": "9c1e1105fe87"
  },
  {
    "id": "gilgamesh",
    "term": "Gilgamesh",
    "originalTerm": "Gilgamesh",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Anggota Legend Braves pengguna palu dan perisai.",
    "relatedWikiSlug": null,
    "aliases": [
      "Gilgamesh"
    ],
    "sourceHash": "fb961cbf7efb"
  },
  {
    "id": "enkidu",
    "term": "Enkidu",
    "originalTerm": "Enkidu",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Anggota Legend Braves berzirah kulit pengguna belati.",
    "relatedWikiSlug": null,
    "aliases": [
      "Enkidu"
    ],
    "sourceHash": "447f485f5248"
  },
  {
    "id": "agatha",
    "term": "Agatha",
    "originalTerm": "Agatha",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Gadis NPC penyakitan dari quest \"Obat Rahasia Hutan\" di lantai satu.",
    "relatedWikiSlug": null,
    "aliases": [
      "Agatha"
    ],
    "sourceHash": "b5c315d17914"
  },
  {
    "id": "tilnel",
    "term": "Tilnel",
    "originalTerm": "Tilnel",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Mendiang adik perempuan Kizmel; ahli ramuan (herbalist) yang gugur disergap Forest Elven Falconer di lantai tiga.",
    "relatedWikiSlug": null,
    "aliases": [
      "Tilnel"
    ],
    "sourceHash": "88f000b3a749"
  },
  {
    "id": "hafner-haf",
    "term": "Hafner / Haf",
    "originalTerm": "Hafner / Haf",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Wakil ketua DKB (Dragon Knights Brigade) pengguna pedang besar; mantan korban penipuan upgrade Nezha.",
    "relatedWikiSlug": null,
    "aliases": [
      "Hafner / Haf",
      "Hafner",
      "Haf"
    ],
    "sourceHash": "690600578ad4"
  },
  {
    "id": "naga",
    "term": "Naga",
    "originalTerm": "Naga",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Anggota DKB (Dragon Knights Brigade) pengguna flail tumpul berantai.",
    "relatedWikiSlug": null,
    "aliases": [
      "Naga"
    ],
    "sourceHash": "343f86b74dca"
  },
  {
    "id": "morte-mamoru",
    "term": "Morte / Mamoru",
    "originalTerm": "Morte / \"Mamoru\"",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Mantan beta tester spesialis duel/PKer yang menyusup rangkap ke DKB (pakai Anneal Blade) & ALS (pakai Harsh Hatchet +6 Heaviness & perisai bundar / jarum lempar beracun via Quick Change), tak pernah melepas tudung rantai logamnya; dipanggil \"Mamoru\" oleh rekannya saat panik terkena tusukan jantung dari Kirito di lantai enam; ceria-teatrikal, sopan licin, suka melontarkan permainan kata & tawa ha-ha-haaa.",
    "relatedWikiSlug": null,
    "aliases": [
      "Morte / \"Mamoru\"",
      "Morte",
      "Mamoru"
    ],
    "sourceHash": "aaf1f01f1322"
  },
  {
    "id": "joe",
    "term": "Joe",
    "originalTerm": "Joe",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Anggota ALS bertubuh pendek-kurus bertopeng kulit hijau lumut pengguna belati (Numb Dagger); bersuara melengking, provokatif, sangat memusuhi beater (memanggil Kibaou \"Kiba\"); orang yang menuduh Kirito di lantai satu–tiga, membawa info bendera guild ke ALS, & suaranya mulai dicurigai Kirito mirip rekan Morte di katakombe lantai lima.",
    "relatedWikiSlug": null,
    "aliases": [
      "Joe"
    ],
    "sourceHash": "48c746a504b0"
  },
  {
    "id": "romolo",
    "term": "Romolo",
    "originalTerm": "Romolo",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Pembuat kapal tua NPC di distrik barat laut Rovia; ketus dan blak-blakan, gemar minuman keras & pipa, tapi bangga pada karyanya; pembuat gondola Tilnel.",
    "relatedWikiSlug": null,
    "aliases": [
      "Romolo"
    ],
    "sourceHash": "6f6448edc32e"
  },
  {
    "id": "eddhu",
    "term": "Eddhu",
    "originalTerm": "Eddhu",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Fallen Elven Foreman bertubuh kekar pembawa palu besar; kepala perajin/mandor pembuatan kapal rahasia kaum Fallen Elf di dungeon tenggelam lantai empat.",
    "relatedWikiSlug": null,
    "aliases": [
      "Eddhu"
    ],
    "sourceHash": "068c0b124956"
  },
  {
    "id": "nltzahh-jenderal-nltzahh",
    "term": "N'ltzahh / Jenderal N'ltzahh",
    "originalTerm": "N'ltzahh / General N'ltzahh",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Fallen Elven General berjubah merah tua & topeng bertanduk dua berkursor nyaris hitam pekat (dibaca \"Noltza\"); formal, dingin, angkuh.",
    "relatedWikiSlug": null,
    "aliases": [
      "N'ltzahh / General N'ltzahh",
      "N'ltzahh",
      "General N'ltzahh",
      "N'ltzahh / Jenderal N'ltzahh",
      "Jenderal N'ltzahh"
    ],
    "sourceHash": "e7b07908b5ac"
  },
  {
    "id": "kysarah",
    "term": "Kysarah (Kysarah sang Penjarah)",
    "originalTerm": "Kysarah (Kysala) / Kysarah the Ransacker",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Ajudan wanita Jenderal N'ltzahh dari kaum Fallen Elf berkursor merah kehitaman. Berambut abu-abu kelabu dengan penutup mata kanan, pengguna katana hitam, skill Tsumuji-guruma, dan sepatu bot pencipta angin puyuh; pernah meloloskan Kirito di Menara Labirin lantai empat karena utang budi kepada Falhari.",
    "relatedWikiSlug": null,
    "aliases": [
      "Kysarah (Kysala) / Kysarah the Ransacker",
      "Kysarah (Kysala)",
      "Kysarah the Ransacker",
      "Kysarah (Kysala) / Kysarah sang Penjarah",
      "Kysarah sang Penjarah"
    ],
    "sourceHash": "3b7b538d85b0"
  },
  {
    "id": "viscount-yofilis-leyshren-zed-yofilis",
    "term": "Viscount Yofilis / Leyshren Zed Yofilis",
    "originalTerm": "Viscount Yofilis / Leyshren Zed Yofilis",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Bangsawan dark elf penguasa Kastel Yofel & ayah dari Cetrann; pernah diselamatkan dan jatuh cinta pada pemuda villi Almarc 272 tahun lalu (yang kemudian dibunuh ayahnya hingga memicu kutukan villi dan tragedi kematian kedua orang tuanya); kisah penyakit tak tahan cahaya ternyata dalih menyembunyikan bekas luka vertikal lama di wajahnya (berkaitan dengan Lavik, yang kini menantangnya duel kehormatan di Menara Labirin lantai empat); ahli rapier pengguna Flashing Penetrator, sepatu bertenun rambut villi, & aura buff 4 status; formal-ningrat, tenang, misterius (gelar viscount dipertahankan demi konteks dialog pelafalan).",
    "relatedWikiSlug": null,
    "aliases": [
      "Viscount Yofilis / Leyshren Zed Yofilis",
      "Viscount Yofilis",
      "Leyshren Zed Yofilis"
    ],
    "sourceHash": "3e014d05028b"
  },
  {
    "id": "liten-licchan",
    "term": "Liten / Licchan",
    "originalTerm": "Liten / \"Licchan\"",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Pemain perempuan berambut bob jingga & bermata topaz, tank rekrutan baru ALS (bergabung 22 Desember) berzirah pelat baja penuh (full steel plate buatan teman pandai besi perempuannya dari infinite bug bijih besi di Marome), helm armet, & gada panjang; panitia bersama pesta hitung mundur bersama Shivata (\"Shiba\"), dipanggil akrab \"Licchan\"; lugas, ramah, tulus.",
    "relatedWikiSlug": null,
    "aliases": [
      "Liten / \"Licchan\"",
      "Liten",
      "Licchan"
    ],
    "sourceHash": "86cb415e7150"
  },
  {
    "id": "okotan-oko",
    "term": "Okotan / Oko",
    "originalTerm": "Okotan / \"Oko\"",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Pria berusia sekitar 30-an berjanggut tipis & rapi, pengguna halberd dua tangan (level 15); ketua tim perekrutan ALS yang merekrut Liten (dipanggil \"Oko\" oleh Hafner); tenang, dewasa, kebapakan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Okotan / \"Oko\"",
      "Okotan",
      "Oko"
    ],
    "sourceHash": "9805a3c6c2a2"
  },
  {
    "id": "wolfgang",
    "term": "Wolfgang",
    "originalTerm": "Wolfgang",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Anggota Bro Squad (tim Agil) level 15 pengguna pedang dua tangan berzirah kulit ketat mirip tentara bayaran veteran.",
    "relatedWikiSlug": null,
    "aliases": [
      "Wolfgang"
    ],
    "sourceHash": "45f598b33dc2"
  },
  {
    "id": "lowbacca",
    "term": "Lowbacca",
    "originalTerm": "Lowbacca",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Anggota Bro Squad (tim Agil) level 15 pengguna kapak dua tangan & zirah logam ringan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lowbacca"
    ],
    "sourceHash": "c369a4748416"
  },
  {
    "id": "naijan",
    "term": "Naijan",
    "originalTerm": "Naijan",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Anggota Bro Squad (tim Agil) level 14 pengguna palu dua tangan & zirah logam berat.",
    "relatedWikiSlug": null,
    "aliases": [
      "Naijan"
    ],
    "sourceHash": "481a71f535b1"
  },
  {
    "id": "melonmask",
    "term": "Melonmask",
    "originalTerm": "Melonmask",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Anggota inti ALS pengguna scimitar yang berdiri di sebelah kiri Kibaou.",
    "relatedWikiSlug": null,
    "aliases": [
      "Melonmask"
    ],
    "sourceHash": "b77d5267fa16"
  },
  {
    "id": "schinkenspeck-schinken",
    "term": "Schinkenspeck / Schinken",
    "originalTerm": "Schinkenspeck / \"Schinken\"",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Anggota inti ALS pengguna tombak pendek (namanya berasal dari ham asap berbumbu khas Austria; dipanggil akrab \"Schinken\" oleh Liten).",
    "relatedWikiSlug": null,
    "aliases": [
      "Schinkenspeck / \"Schinken\"",
      "Schinkenspeck",
      "Schinken",
      "Schinkenspeck / Schinken"
    ],
    "sourceHash": "6a0c53c626d8"
  },
  {
    "id": "cylon",
    "term": "Cylon",
    "originalTerm": "Cylon",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Tuan tanah NPC berjanggut di bangunan terbesar ujung utara Kota Stachion (lantai enam); murid senior yang diam-diam membunuh Pithagrus demi merebut kekuasaan; tewas ditebas Morte di luar Suribus saat event penculikan; gaya bicara formal-sopan namun licik.",
    "relatedWikiSlug": null,
    "aliases": [
      "Cylon"
    ],
    "sourceHash": "bb90e222444b"
  },
  {
    "id": "pithagrus",
    "term": "Pithagrus",
    "originalTerm": "Pithagrus",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Mendiang mantan tuan tanah Stachion (\"raja teka-teki\", terinspirasi matematikawan Yunani Pythagoras); berumur abadi sebelum dibunuh Cylon sepuluh tahun lalu; pembangun Stachion memakai kubus emas (Break & Bind) yang dicabutnya dari penjaga menara lantai enam.",
    "relatedWikiSlug": null,
    "aliases": [
      "Pithagrus"
    ],
    "sourceHash": "be25de8372ea"
  },
  {
    "id": "theano",
    "term": "Theano",
    "originalTerm": "Theano",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Ibu kandung Myia, mantan pelayan/murid rahasia Pithagrus & mantan kekasih Cylon; pendekar rapier veteran berlevel 32 (rambut pirang keemasan dikuncir kuda, mata hijau kelabu, zirah kulit halus, rok hijau tua) yang membawa kubus emas pengurai batu & tumbuhan menuju ruang bos lantai enam; tenang, tegas, penyayang.",
    "relatedWikiSlug": null,
    "aliases": [
      "Theano"
    ],
    "sourceHash": "8ad79a57665b"
  },
  {
    "id": "count-melan-gus-galeyon",
    "term": "Count Melan Gus Galeyon",
    "originalTerm": "Count Melan Gus Galeyon",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Bangsawan dark elf bertubuh besar dan berjanggut gagah penguasa Kastel Galey (lantai enam); pemberi 1 quest utama & 3 sub-quest.",
    "relatedWikiSlug": null,
    "aliases": [
      "Count Melan Gus Galeyon"
    ],
    "sourceHash": "18b18611bc56"
  },
  {
    "id": "selm",
    "term": "Selm",
    "originalTerm": "Selm",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Pahlawan manusia legendaris yang mengalahkan naga racun Shmargor dengan bantuan seorang bijak bangsa elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "Selm"
    ],
    "sourceHash": "a979a32a14c9"
  },
  {
    "id": "gindo-gin",
    "term": "Gindo / Gin",
    "originalTerm": "Gindo / \"Gin\"",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Pemimpin guild Qusack; pria kekar berjanggut pendek pengguna tower shield & tombak pendek; ramah, santai, penengah kelompok (dipanggil akrab \"Gin\" oleh Lazuli & Highston).",
    "relatedWikiSlug": null,
    "aliases": [
      "Gindo / \"Gin\"",
      "Gindo",
      "Gin"
    ],
    "sourceHash": "f2ee876f664f"
  },
  {
    "id": "lazuli",
    "term": "Lazuli",
    "originalTerm": "Lazuli",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Anggota wanita Qusack berambut hijau gelap dikuncir kuda pengguna scimitar besar & buckler kecil; cerdas, ramah, lincah, bersuara agak serak namun nyaring.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lazuli"
    ],
    "sourceHash": "3f61ad182ad2"
  },
  {
    "id": "temuo",
    "term": "Temuo",
    "originalTerm": "Temuo",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Anggota Qusack bertubuh kecil berkepala cepak (mantan pemain liga bisbol remaja) pengguna pedang dua tangan; santai, blak-blakan, pencetus unsur \"sack\" pada nama Qusack.",
    "relatedWikiSlug": null,
    "aliases": [
      "Temuo"
    ],
    "sourceHash": "6773a6976319"
  },
  {
    "id": "highston",
    "term": "Highston",
    "originalTerm": "Highston",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Anggota Qusack bertubuh tinggi kurus berambut panjang keunguan pengguna glaive; tajam, sopan, penggila quest terbesar di kelompoknya.",
    "relatedWikiSlug": null,
    "aliases": [
      "Highston"
    ],
    "sourceHash": "19eb96b10fe3"
  },
  {
    "id": "bouhroum",
    "term": "Bouhroum",
    "originalTerm": "Bouhroum",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Tetua sekaligus juru kisah (anecdotist) dark elf pengajar Meditation & Awakening (versi ritel NPC Meditation era beta); berjubah & bertopi runcing beludru hitam, gemar fricatelle (steik hamburg), tinggal di ruangan rahasia di balik perpustakaan Kastel Galey; eksentrik, bangga diri, ketus-hangat, tertawa \"Ka-hya!\", menegur \"Kaaaaah!\", memanggil Count Galeyon \"si kecil Melan\" (dibaca \"Buu-rum\").",
    "relatedWikiSlug": null,
    "aliases": [
      "Bouhroum"
    ],
    "sourceHash": "3d2095116d70"
  },
  {
    "id": "myia",
    "term": "Myia",
    "originalTerm": "Myia",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Putri NPC berusia ~10 tahun dari Cylon dan Theano (dilafalkan \"Mi-a\", kursor \"MYIA\"); berambut pirang bob & bermata hijau keabu-abuan, berlevel 23, pendekar rapier pendek terlatih pengguna Triangular; tenang, sopan, jauh lebih dewasa dari usianya; membawa pasangan kunci besi beresonansi & mengenakan masker gas kulit peninggalan ayahnya.",
    "relatedWikiSlug": null,
    "aliases": [
      "Myia"
    ],
    "sourceHash": "5872568f1022"
  },
  {
    "id": "terro",
    "term": "Terro",
    "originalTerm": "Terro",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Tukang kebun NPC bertubuh besar di kediaman Cylon (putra Barro); kesulitan berbicara namun patuh, pengemudi kereta kuda saat insiden penculikan Suribus yang mengabarkan kematian Cylon kepada Theano & Myia.",
    "relatedWikiSlug": null,
    "aliases": [
      "Terro"
    ],
    "sourceHash": "676e23527e7d"
  },
  {
    "id": "barro",
    "term": "Barro",
    "originalTerm": "Barro",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Mantan tukang kebun kediaman Pithagrus sepuluh tahun lalu (ayah Terro) yang mundur bersama Theano setelah pembunuhan Pithagrus.",
    "relatedWikiSlug": null,
    "aliases": [
      "Barro"
    ],
    "sourceHash": "9511dbd86ec4"
  },
  {
    "id": "buxum",
    "term": "Buxum",
    "originalTerm": "Buxum",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pemain PK anak buah Pria Berponco Hitam yang menyusup ke Tim F DKB (helm sallet, longsword, berkursor jingga); mencabut kubus emas dari Irrational Cube memakai kunci besi gabungan lalu mengikat seluruh raid dengan Bind, namun kedua lengannya ditebas Kirito dalam mode Awakening hingga melarikan diri.",
    "relatedWikiSlug": null,
    "aliases": [
      "Buxum"
    ],
    "sourceHash": "b676d10b6ae4"
  },
  {
    "id": "min",
    "term": "Min",
    "originalTerm": "Min",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Pemilik kedai NPC bertubuh gempal di Min's Eatery (Lectio, lantai tujuh); bersuara lantang & ramah.",
    "relatedWikiSlug": null,
    "aliases": [
      "Min"
    ],
    "sourceHash": "50d1666c1368"
  },
  {
    "id": "falhari",
    "term": "Falhari",
    "originalTerm": "Falhari",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Pahlawan pendiri Volupta, penakluk Naga Air Zariegha, sekaligus kakek Nirrnir; sejatinya seorang Dominus Nocte yang memburu naga dari lantai satu hingga tujuh lalu menetap menikahi gadis persembahan desa; dibunuh kedua putra kembar manusianya memakai sinar matahari & bilah perak (kisah lima pertarungan pewaris hanyalah karangan mereka).",
    "relatedWikiSlug": null,
    "aliases": [
      "Falhari"
    ],
    "sourceHash": "921641145931"
  },
  {
    "id": "nirrnir",
    "term": "Nirrnir",
    "originalTerm": "Nirrnir / Lady Nirrnir / Miss Nirr",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kepala keluarga Nachtoy (tampak ~12 tahun, kursor \"NIRRNIR\", dilafalkan \"Nir-ner\", cucu Falhari & sejatinya Dominus Nocte / Penguasa Malam abadi berusia >300 tahun); berambut pirang halus, berkulit pucat, bermata merah pekat, bergaun tule hitam; tak pernah meminum darah manusia melainkan sebotol darah naga encer tiap 7 hari; lemah terhadap sinar matahari & perak; sempat sekarat oleh bisa perak Argent Serpent namun sembuh penuh berkat Fire Dragon Blood setelah mengisap darah Kirito (menjadikan Kirito Civis Nocte-nya); penguasa kuasa \"pengerahan\" monster & pemberi quest di Kamar 17; gaya bicara tenang, lugas, ningrat-dewasa tanpa partikel santai.",
    "relatedWikiSlug": null,
    "aliases": [
      "Nirrnir / Lady Nirrnir / Miss Nirr",
      "Nirrnir",
      "Lady Nirrnir",
      "Miss Nirr",
      "Nirrnir / Nona Nirrnir / Nona Nirr",
      "Nona Nirrnir",
      "Nona Nirr"
    ],
    "sourceHash": "eb092c8d4bb2"
  },
  {
    "id": "kio",
    "term": "Kio",
    "originalTerm": "Kio",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Pelayan petarung setia Nona Nirrnir berusia 19 tahun (dilafalkan \"Ki-o\", kakak perempuan Huazo); ayah mereka pendekar pedang tim penangkap monster keluarga Korloy yang gugur saat memburu Amphicyon 13 tahun lalu, lalu keduanya ditampung Nirrnir di keluarga Nachtoy setelah diusir dari asrama Korloy; bergaun hitam-celemek putih berbalut pelindung dada & pelat rok logam, bersenjata estoc; gaya bicara formal-tegas dan amat protektif.",
    "relatedWikiSlug": null,
    "aliases": [
      "Kio"
    ],
    "sourceHash": "d59543e22f78"
  },
  {
    "id": "bardun-korloy-bardun",
    "term": "Bardun Korloy / Bardun",
    "originalTerm": "Bardun Korloy",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Kepala keluarga Korloy (kursor \"BARDUN\"); pria tua tinggi kurus (~180 cm) berambut & janggut putih terpangkas rapi dalam setelan tiga potong cokelat tua, bersuara bariton renyah, bermata kelabu setajam harpun; formal-tenang namun licik, dalang kecurangan pewarnaan lykaon & jebakan Argent Serpent.",
    "relatedWikiSlug": null,
    "aliases": [
      "Bardun Korloy",
      "Bardun Korloy / Bardun",
      "Bardun"
    ],
    "sourceHash": "44f844d3b1a6"
  },
  {
    "id": "schwarzwalder-kirschtorte-walder",
    "term": "Schwarzwälder Kirschtorte / Wälder",
    "originalTerm": "Schwarzwälder Kirschtorte / \"Wälder\"",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Anggota lama ALS yang berperan sebagai tank dan baru naik ke tim utama (namanya berasal dari kue ceri Black Forest Jerman; dipanggil akrab \"Wälder\" oleh Liten).",
    "relatedWikiSlug": null,
    "aliases": [
      "Schwarzwälder Kirschtorte / \"Wälder\"",
      "Schwarzwälder Kirschtorte",
      "Wälder",
      "Schwarzwälder Kirschtorte / Wälder"
    ],
    "sourceHash": "db8c3fc62fcf"
  },
  {
    "id": "lavik-fen-cortassios-lavik",
    "term": "Lavik Fen Cortassios / Lavik",
    "originalTerm": "Lavik / Lavik Fen Cortassios",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Mantan komandan Brigade Ksatria Cendana (kursor \"DARK ELVEN PRISONER\" → \"LAVIK, DARK ELVEN FUGITIVE\"); kakak laki-laki pandai besi Landeren, dipenjara 30 tahun di Istana Pohon Harin; memiliki bekas luka pedang melintang di bawah mata (diduga terkait bekas luka vertikal Viscount Yofilis); pengguna saber (Saber of Santalum Knights) & Slashing Ray; juga lulus ujian fricatelle Bouhroum, memiliki lentera jamur Bonfire Shroom hidup, serta meminta Kirito membawa Viscount Yofilis seorang diri menemuinya di tepi danau Kastel Yofel; gaya bicara ketus, singkat, blak-blakan, sering mendengus lewat hidung.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lavik / Lavik Fen Cortassios",
      "Lavik",
      "Lavik Fen Cortassios",
      "Lavik Fen Cortassios / Lavik"
    ],
    "sourceHash": "ba2bdddd5804"
  },
  {
    "id": "landeren",
    "term": "Landeren",
    "originalTerm": "Landeren",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Nama resmi pandai besi dark elf ketus di perkemahan lantai tiga (penempa Chivalric Rapier milik Asuna); adik laki-laki Lavik.",
    "relatedWikiSlug": null,
    "aliases": [
      "Landeren"
    ],
    "sourceHash": "7cb660f86f93"
  },
  {
    "id": "menon",
    "term": "Menon",
    "originalTerm": "Menon",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Koki sekaligus pemilik kedai NPC bertubuh amat besar (lebih tinggi & lebar daripada Agil) di gang barat daya Volupta; bersuara berat, ramah namun melayani sendiri, meminta pelanggan mengambil hidangan dari konter.",
    "relatedWikiSlug": null,
    "aliases": [
      "Menon"
    ],
    "sourceHash": "7cade3eebe4e"
  },
  {
    "id": "huazo",
    "term": "Huazo",
    "originalTerm": "Huazo",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Adik laki-laki Kio sekaligus prajurit keluarga Nachtoy (tinggi satu kepala di atas Kirito, berambut cokelat gelap cepak, seragam abu-abu gelap berlambang lili hitam, bersenjata pedang ramping antara rapier & longsword); sopan-patuh, agak curiga pada orang luar.",
    "relatedWikiSlug": null,
    "aliases": [
      "Huazo"
    ],
    "sourceHash": "b8c8754ae85e"
  },
  {
    "id": "lunnze",
    "term": "Lunnze",
    "originalTerm": "Lunnze",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Pawang wanita keluarga Nachtoy (kursor \"LUNNZE\") berseragam abu-abu gelap bersenjata cambuk gulung; singkat, tegas, memandu barisan tembok pelindung matahari bagi Nirrnir.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lunnze"
    ],
    "sourceHash": "ab44fbe8e102"
  },
  {
    "id": "menden",
    "term": "Menden",
    "originalTerm": "Menden",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Kepala pelayan keluarga Korloy (kursor \"Menden\") bertubuh pendek-gempal berkumis kecil rapi dalam jas berekor hitam dengan rapier mewah; melengking, angkuh, mudah terpancing emosi.",
    "relatedWikiSlug": null,
    "aliases": [
      "Menden"
    ],
    "sourceHash": "50a76d041bac"
  },
  {
    "id": "cetrann-zi-yofilis-cetrann",
    "term": "Cetrann Zi Yofilis / Cetrann",
    "originalTerm": "Cetrann Zi Yofilis / Cetrann",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Putra sekaligus pewaris Viscount Leyshren Zed Yofilis, penguasa Kastel Yofel (kursor \"CETRANN: HEIR OF YOFEL\"); tampak sebaya Kirito, berambut ikal, berkemeja katun & bersenjata rapier latihan, telapak tangan berkapalan tebal karena latihan keras sebelum fajar; sopan-ningrat namun ramah dan akrab (meminta Kirito memanggilnya cukup \"Cetrann\").",
    "relatedWikiSlug": null,
    "aliases": [
      "Cetrann Zi Yofilis / Cetrann",
      "Cetrann Zi Yofilis",
      "Cetrann"
    ],
    "sourceHash": "d897369e88be"
  },
  {
    "id": "zerra-gotorra",
    "term": "Zerra & Gotorra",
    "originalTerm": "Zerra & Gotorra",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Dua prajurit pengawal pribadi Viscount Yofilis berzirah lengkap dan helm berpenutup wajah di depan ruang kerja lantai lima Kastel Yofel (juga berperan sebagai tank saat pertarungan bos lantai empat).",
    "relatedWikiSlug": null,
    "aliases": [
      "Zerra & Gotorra"
    ],
    "sourceHash": "eb9e95bf77dd"
  },
  {
    "id": "almarc-marc",
    "term": "Almarc / Marc",
    "originalTerm": "Almarc / Marc",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Pemuda roh air (villi) Danau Yofel berkulit amat pucat, berambut biru panjang cemerlang, berkaki bersisik perak; menyelamatkan Viscount Yofilis berusia 11 tahun dari sergapan kelpie, menjadi sahabat & cinta pertama Viscount (saling memanggil \"Marc\" & \"Zed\"), hingga dibunuh ayah Viscount 272 tahun lalu (memicu kutukan villi yang menewaskan sang ayah).",
    "relatedWikiSlug": null,
    "aliases": [
      "Almarc / Marc",
      "Almarc",
      "Marc"
    ],
    "sourceHash": "0e0129dedd05"
  },
  {
    "id": "heathcliff",
    "term": "Heathcliff",
    "originalTerm": "Heathcliff",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Ketua sekaligus \"Komandan\" guild Knights of the Blood berambut panjang kelabu baja, bermata kuningan tajam, dan berjubah merah tua; berpembawaan tenang layaknya cendekiawan, pragmatis, andal di bidang intelijen, serta dijuluki \"Heathcliff sang Ksatria Suci\".",
    "relatedWikiSlug": null,
    "aliases": [
      "Heathcliff",
      "Heathcliff sang Ksatria Suci",
      "Komandan Heathcliff"
    ],
    "sourceHash": "9865ccb7bbd7"
  },
  {
    "id": "keita",
    "term": "Keita",
    "originalTerm": "Keita",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Ketua guild Moonlit Black Cats (pengguna tongkat dua tangan, teman satu klub komputer SMP di dunia nyata); ramah, idealis; bunuh diri melompat dari tepi Aincrad setelah seluruh anggotanya tewas di ruang perangkap.",
    "relatedWikiSlug": null,
    "aliases": [
      "Keita"
    ],
    "sourceHash": "cf01b1897ec3"
  },
  {
    "id": "tetsuo",
    "term": "Tetsuo",
    "originalTerm": "Tetsuo",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Anggota Moonlit Black Cats pengguna gada dan perisai (satu-satunya penyerang depan sebelum Kirito bergabung); tewas di ruang perangkap antikristal.",
    "relatedWikiSlug": null,
    "aliases": [
      "Tetsuo"
    ],
    "sourceHash": "bb1e83078f7f"
  },
  {
    "id": "sachi",
    "term": "Sachi",
    "originalTerm": "Sachi",
    "category": "Karakter",
    "series": [
      "SAO"
    ],
    "description": "Satu-satunya anggota perempuan Moonlit Black Cats berambut hitam sebahu (pengguna tombak panjang dua tangan); pendiam, penakut, amat takut mati; gugur di ruang perangkap antikristal.",
    "relatedWikiSlug": null,
    "aliases": [
      "Sachi"
    ],
    "sourceHash": "7bc9a7484064"
  },
  {
    "id": "sword-art-online",
    "term": "Sword Art Online (SAO)",
    "originalTerm": "Sword Art Online / SAO",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "VRMMORPG pertama di dunia berbasis teknologi full dive NerveGear buatan Argus yang berubah menjadi permainan maut pada hari peluncurannya, 6 November 2022.",
    "relatedWikiSlug": null,
    "aliases": [
      "Sword Art Online / SAO",
      "Sword Art Online",
      "SAO",
      "'Sword Art Online' / SAO"
    ],
    "sourceHash": "893de0f044e4"
  },
  {
    "id": "kota-awal",
    "term": "Kota Awal",
    "originalTerm": "Town of Beginnings",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Lokasi atau organisasi penting dalam latar dunia Aincrad (Town of Beginnings).",
    "relatedWikiSlug": null,
    "aliases": [
      "Town of Beginnings",
      "Kota Awal"
    ],
    "sourceHash": "742e15205210"
  },
  {
    "id": "istana-besi-hitam",
    "term": "Istana Besi Hitam",
    "originalTerm": "Blackiron Palace",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Bangunan di utara alun-alun Kota Awal.",
    "relatedWikiSlug": null,
    "aliases": [
      "Blackiron Palace",
      "\"Istana Besi Hitam\"",
      "Istana Besi Hitam"
    ],
    "sourceHash": "972a5fd400a4"
  },
  {
    "id": "monumen-kehidupan",
    "term": "Monumen Kehidupan",
    "originalTerm": "Monument of Life",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Monumen ukiran nama seluruh pemain di bawah \"Istana Besi Hitam\".",
    "relatedWikiSlug": null,
    "aliases": [
      "Monument of Life",
      "Monumen Kehidupan"
    ],
    "sourceHash": "d4e68eaadb19"
  },
  {
    "id": "argus",
    "term": "Argus",
    "originalTerm": "Argus",
    "category": "Organisasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Perusahaan pembuat SAO.",
    "relatedWikiSlug": null,
    "aliases": [
      "Argus",
      "'Argus'"
    ],
    "sourceHash": "85991fddb834"
  },
  {
    "id": "rct",
    "term": "RCT",
    "originalTerm": "RCT",
    "category": "Organisasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Perusahaan elektronik raksasa tempat ayah Asuna menjabat direktur utama.",
    "relatedWikiSlug": null,
    "aliases": [
      "RCT"
    ],
    "sourceHash": "de3c9ea52688"
  },
  {
    "id": "gerbang-teleportasi",
    "term": "gerbang teleportasi",
    "originalTerm": "teleport gate",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Lokasi atau organisasi penting dalam latar dunia Aincrad (teleport gate).",
    "relatedWikiSlug": null,
    "aliases": [
      "teleport gate",
      "'gerbang teleportasi'",
      "gerbang teleportasi"
    ],
    "sourceHash": "9ca652a13e21"
  },
  {
    "id": "garis-terdepan",
    "term": "garis terdepan",
    "originalTerm": "front line / frontier",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Konteks penaklukan lantai.",
    "relatedWikiSlug": null,
    "aliases": [
      "front line / frontier",
      "front line",
      "frontier",
      "garis terdepan"
    ],
    "sourceHash": "067ac41eb885"
  },
  {
    "id": "kota-horunka",
    "term": "Kota Horunka",
    "originalTerm": "Town / Village of Horunka",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Permukiman arah barat laut dari Kota Awal (lantai satu).",
    "relatedWikiSlug": null,
    "aliases": [
      "Town / Village of Horunka",
      "Town",
      "Village of Horunka",
      "Kota Horunka / Desa Horunka / Horunka",
      "Kota Horunka",
      "Desa Horunka",
      "Horunka"
    ],
    "sourceHash": "18df69dc5a18"
  },
  {
    "id": "hutan-horunka",
    "term": "Hutan Horunka",
    "originalTerm": "Horunka Forest",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Hutan menuju Horunka.",
    "relatedWikiSlug": null,
    "aliases": [
      "Horunka Forest",
      "Hutan Horunka"
    ],
    "sourceHash": "161485d33c3d"
  },
  {
    "id": "gua-horunka",
    "term": "Gua Horunka",
    "originalTerm": "Horunka Cave",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Dungeon gua alami di sebelah utara Horunka menuju Tolbana.",
    "relatedWikiSlug": null,
    "aliases": [
      "Horunka Cave",
      "Gua Horunka"
    ],
    "sourceHash": "fbe7716b19c8"
  },
  {
    "id": "hutan-kabut-bergoyang",
    "term": "Hutan Kabut Bergoyang",
    "originalTerm": "Forest of Wavering Mists",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Hutan di lantai tiga.",
    "relatedWikiSlug": null,
    "aliases": [
      "Forest of Wavering Mists",
      "Hutan Kabut Bergoyang"
    ],
    "sourceHash": "e809dc5fac03"
  },
  {
    "id": "kota-medai",
    "term": "Kota Medai",
    "originalTerm": "Town / Village of Medai",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Permukiman arah timur dari Kota Awal (lantai satu).",
    "relatedWikiSlug": null,
    "aliases": [
      "Town / Village of Medai",
      "Town",
      "Village of Medai",
      "Kota Medai / Desa Medai / Medai",
      "Kota Medai",
      "Desa Medai",
      "Medai"
    ],
    "sourceHash": "d7af38a08e23"
  },
  {
    "id": "kota-tolbana-tolbana",
    "term": "Kota Tolbana / Tolbana",
    "originalTerm": "Town of Tolbana",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kota bagian utara lantai satu dekat Menara Labirin.",
    "relatedWikiSlug": null,
    "aliases": [
      "Town of Tolbana",
      "Kota Tolbana / Tolbana",
      "Kota Tolbana",
      "Tolbana"
    ],
    "sourceHash": "0411a702a8bf"
  },
  {
    "id": "padang-rumput-selatan",
    "term": "Padang Rumput Selatan",
    "originalTerm": "Southern Grassland",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Padang rumput di sekitar Kota Awal (lantai satu).",
    "relatedWikiSlug": null,
    "aliases": [
      "Southern Grassland",
      "Padang Rumput Selatan"
    ],
    "sourceHash": "c86d4a440a31"
  },
  {
    "id": "dataran-rata-dataran-tengah",
    "term": "Dataran Rata / Dataran Tengah",
    "originalTerm": "Rata Plain / Central Plain",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Dataran terbesar di lantai satu (sebutan resmi / era beta).",
    "relatedWikiSlug": null,
    "aliases": [
      "Rata Plain / Central Plain",
      "Rata Plain",
      "Central Plain",
      "Dataran Rata / Dataran Tengah",
      "Dataran Rata",
      "Dataran Tengah"
    ],
    "sourceHash": "a352faebfb0f"
  },
  {
    "id": "dataran-tinggi-dalhari",
    "term": "Dataran Tinggi Dalhari",
    "originalTerm": "Dalhari Plateau",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Tebing curam pemisah bagian utara dan selatan lantai satu.",
    "relatedWikiSlug": null,
    "aliases": [
      "Dalhari Plateau",
      "Dataran Tinggi Dalhari"
    ],
    "sourceHash": "b376fa56131d"
  },
  {
    "id": "kastel-seribu-ular",
    "term": "Kastel Seribu Ular",
    "originalTerm": "Castle of the Thousand Snakes / Castle of a Thousand Serpents",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Menara Labirin lantai sepuluh.",
    "relatedWikiSlug": null,
    "aliases": [
      "Castle of the Thousand Snakes / Castle of a Thousand Serpents",
      "Castle of the Thousand Snakes",
      "Castle of a Thousand Serpents",
      "Kastel Seribu Ular"
    ],
    "sourceHash": "4bb40af3ef60"
  },
  {
    "id": "menara-labirin",
    "term": "Menara Labirin",
    "originalTerm": "Labyrinth Tower",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Menara labirin tiap lantai.",
    "relatedWikiSlug": null,
    "aliases": [
      "Labyrinth Tower",
      "Menara Labirin"
    ],
    "sourceHash": "cde36e3df2b4"
  },
  {
    "id": "area-efek-kode-anti-kriminal",
    "term": "Area Efek Kode Anti-Kriminal",
    "originalTerm": "Anti-Criminal Code Effect Area",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Wilayah perlindungan sistem di dalam kota.",
    "relatedWikiSlug": null,
    "aliases": [
      "Anti-Criminal Code Effect Area",
      "Area Efek Kode Anti-Kriminal"
    ],
    "sourceHash": "382788c64fdb"
  },
  {
    "id": "urbus",
    "term": "Urbus",
    "originalTerm": "Urbus",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kota utama di lantai dua Aincrad (di puncak gunung meja).",
    "relatedWikiSlug": null,
    "aliases": [
      "Urbus"
    ],
    "sourceHash": "aad9a919b595"
  },
  {
    "id": "pasukan-ninja-fuma",
    "term": "Pasukan Ninja Fuma",
    "originalTerm": "Fuma Ninja Force",
    "category": "Organisasi",
    "series": [
      "Progressive"
    ],
    "description": "Guild ninja berkecepatan tinggi sejak masa beta test.",
    "relatedWikiSlug": null,
    "aliases": [
      "Fuma Ninja Force",
      "Pasukan Ninja Fuma"
    ],
    "sourceHash": "89dc738e2ae0"
  },
  {
    "id": "desa-marome-marome",
    "term": "Desa Marome / Marome",
    "originalTerm": "Village of Marome / Marome",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Desa kecil sekitar 3 kilometer di tenggara Urbus (lantai dua).",
    "relatedWikiSlug": null,
    "aliases": [
      "Village of Marome / Marome",
      "Village of Marome",
      "Marome",
      "Desa Marome / Marome",
      "Desa Marome"
    ],
    "sourceHash": "82a8298d9636"
  },
  {
    "id": "legend-braves",
    "term": "Legend Braves",
    "originalTerm": "Legend Braves",
    "category": "Organisasi",
    "series": [
      "Progressive"
    ],
    "description": "Tim/calon guild beranggotakan Orlando, Beowulf, Cuchulainn, Nezha, dkk.",
    "relatedWikiSlug": null,
    "aliases": [
      "Legend Braves"
    ],
    "sourceHash": "affcd84d7a7c"
  },
  {
    "id": "taran",
    "term": "Taran",
    "originalTerm": "Taran",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Desa terakhir di sisi selatan lantai dua dekat Menara Labirin; markas persiapan raid bos lantai dua.",
    "relatedWikiSlug": null,
    "aliases": [
      "Taran"
    ],
    "sourceHash": "fc5f3b3164dd"
  },
  {
    "id": "als-pasukan-pembebasan-aincrad",
    "term": "ALS (Pasukan Pembebasan Aincrad)",
    "originalTerm": "ALS / Aincrad Liberation Squad",
    "category": "Organisasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Guild resmi pimpinan Kibaou berseragam hijau lumut.",
    "relatedWikiSlug": null,
    "aliases": [
      "ALS / Aincrad Liberation Squad",
      "ALS",
      "Aincrad Liberation Squad",
      "ALS (Pasukan Pembebasan Aincrad) / ALS / Pasukan Pembebasan Aincrad",
      "ALS (Pasukan Pembebasan Aincrad)",
      "Pasukan Pembebasan Aincrad"
    ],
    "sourceHash": "1e05fce733ec"
  },
  {
    "id": "dkb-dragon-knights-brigade",
    "term": "DKB (Dragon Knights Brigade)",
    "originalTerm": "DKB / Dragon Knights / Dragon Knights Brigade",
    "category": "Organisasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Guild resmi pimpinan Lind berseragam biru tua penerus mendiang Diavel.",
    "relatedWikiSlug": null,
    "aliases": [
      "DKB / Dragon Knights / Dragon Knights Brigade",
      "DKB",
      "Dragon Knights",
      "Dragon Knights Brigade",
      "DKB (Dragon Knights Brigade) / DKB / Dragon Knights Brigade / Dragon Knights",
      "DKB (Dragon Knights Brigade)"
    ],
    "sourceHash": "b51afc7dcd63"
  },
  {
    "id": "lyusula",
    "term": "Lyusula",
    "originalTerm": "Lyusula",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Negeri/asal-usul kaum dark elf sebelum terputus dari bumi.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lyusula"
    ],
    "sourceHash": "2e8735378f96"
  },
  {
    "id": "tempat-suci",
    "term": "Tempat Suci",
    "originalTerm": "Sanctuary",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Tempat keramat di lantai atas yang diperebutkan kaum dark elf dan forest elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "Sanctuary",
      "Tempat Suci"
    ],
    "sourceHash": "967bb8f18f34"
  },
  {
    "id": "pemisahan-besar-pemisahan",
    "term": "Pemisahan Besar / Pemisahan",
    "originalTerm": "Great Separation / \"Separation\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Peristiwa pemisahan sejarah Lyusula dalam cerita elf, sekaligus istilah pemain untuk insiden pemutusan koneksi pemindahan rumah sakit.",
    "relatedWikiSlug": null,
    "aliases": [
      "Great Separation / \"Separation\"",
      "Great Separation",
      "Separation",
      "Pemisahan Besar / \"Pemisahan\"",
      "Pemisahan Besar",
      "Pemisahan"
    ],
    "sourceHash": "078ab787badc"
  },
  {
    "id": "brigade-ksatria-pagoda",
    "term": "Brigade Ksatria Pagoda",
    "originalTerm": "Pagoda Knights Brigade / Pagoda Royal Knights / Pagoda Knights",
    "category": "Organisasi",
    "series": [
      "Progressive"
    ],
    "description": "Brigade ksatria kerajaan dark elf tempat Kizmel bernaung (dinamai dari pohon pagoda).",
    "relatedWikiSlug": null,
    "aliases": [
      "Pagoda Knights Brigade / Pagoda Royal Knights / Pagoda Knights",
      "Pagoda Knights Brigade",
      "Pagoda Royal Knights",
      "Pagoda Knights",
      "Brigade Ksatria Pagoda / Ksatria Kerajaan Pagoda / Ksatria Pagoda",
      "Brigade Ksatria Pagoda",
      "Ksatria Kerajaan Pagoda",
      "Ksatria Pagoda"
    ],
    "sourceHash": "b1da2e4aba33"
  },
  {
    "id": "ksatria-cendana",
    "term": "Ksatria Cendana",
    "originalTerm": "Sandalwood Knights",
    "category": "Organisasi",
    "series": [
      "Progressive"
    ],
    "description": "Brigade ksatria kerajaan dark elf saingan Ksatria Pagoda.",
    "relatedWikiSlug": null,
    "aliases": [
      "Sandalwood Knights",
      "Ksatria Cendana"
    ],
    "sourceHash": "edf979fa642f"
  },
  {
    "id": "brigade-ksatria-trifoliata",
    "term": "Brigade Ksatria Trifoliata",
    "originalTerm": "Trifoliate Knights Brigade",
    "category": "Organisasi",
    "series": [
      "Progressive"
    ],
    "description": "Brigade pasukan berat dark elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "Trifoliate Knights Brigade",
      "Brigade Ksatria Trifoliata"
    ],
    "sourceHash": "f00cf1a33951"
  },
  {
    "id": "pohon-suci",
    "term": "Pohon Suci",
    "originalTerm": "Holy Tree",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Pohon keramat yang dipuja kaum dark elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "Holy Tree",
      "Pohon Suci"
    ],
    "sourceHash": "c0298b9f64b9"
  },
  {
    "id": "kalesoh-pohon-suci-kalesoh",
    "term": "Kales'Oh / Pohon Suci Kales'Oh",
    "originalTerm": "Kales'Oh / Holy Tree of Kales'Oh",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Negeri/Pohon Suci yang dipuja kaum forest elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "Kales'Oh / Holy Tree of Kales'Oh",
      "Kales'Oh",
      "Holy Tree of Kales'Oh",
      "Kales'Oh / Pohon Suci Kales'Oh",
      "Pohon Suci Kales'Oh"
    ],
    "sourceHash": "ab714545a0ed"
  },
  {
    "id": "zumfut",
    "term": "Zumfut",
    "originalTerm": "Zumfut",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kota utama lantai tiga Aincrad yang dibangun di dalam tiga pohon raksasa mirip baobab.",
    "relatedWikiSlug": null,
    "aliases": [
      "Zumfut"
    ],
    "sourceHash": "24379fc5dd41"
  },
  {
    "id": "pohon-yew",
    "term": "Pohon Yew",
    "originalTerm": "Yew Tree",
    "category": "Organisasi",
    "series": [
      "Progressive"
    ],
    "description": "Pohon raksasa di bagian belakang Zumfut tempat kediaman wali kota & titik awal quest guild.",
    "relatedWikiSlug": null,
    "aliases": [
      "Yew Tree",
      "Pohon Yew"
    ],
    "sourceHash": "a756c7cd61c9"
  },
  {
    "id": "aliansi-sembilan-kerajaan",
    "term": "Aliansi Sembilan Kerajaan",
    "originalTerm": "Alliance of the Nine",
    "category": "Organisasi",
    "series": [
      "Progressive"
    ],
    "description": "Persekutuan sembilan kerajaan manusia purba sebelum Pemisahan Besar.",
    "relatedWikiSlug": null,
    "aliases": [
      "Alliance of the Nine",
      "Aliansi Sembilan Kerajaan"
    ],
    "sourceHash": "285e330d2e6f"
  },
  {
    "id": "pilar-langit",
    "term": "Pilar Langit",
    "originalTerm": "Pillar of the Heavens",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sebutan kaum elf untuk Menara Labirin di setiap lantai Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Pillar of the Heavens",
      "Pilar Langit"
    ],
    "sourceHash": "4040e39cd466"
  },
  {
    "id": "dessel",
    "term": "Dessel",
    "originalTerm": "Dessel",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kota terdekat dari Menara Labirin di lantai tiga Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Dessel"
    ],
    "sourceHash": "19fb312afd4a"
  },
  {
    "id": "lantai-sapi",
    "term": "Lantai Sapi",
    "originalTerm": "\"Cow Floor\"",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Julukan populer pemain untuk lantai dua Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Cow Floor\"",
      "Cow Floor",
      "\"Lantai Sapi\"",
      "Lantai Sapi"
    ],
    "sourceHash": "75c12393c9e2"
  },
  {
    "id": "lantai-hutan-dan-elf",
    "term": "Lantai Hutan dan Elf",
    "originalTerm": "\"Forest and Elf Floor\"",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Julukan populer pemain untuk lantai tiga Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Forest and Elf Floor\"",
      "Forest and Elf Floor",
      "\"Lantai Hutan dan Elf\"",
      "Lantai Hutan dan Elf"
    ],
    "sourceHash": "b99ee870bde9"
  },
  {
    "id": "rovia",
    "term": "Rovia",
    "originalTerm": "Rovia",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kota utama lantai empat Aincrad yang dipenuhi kanal dan gondola.",
    "relatedWikiSlug": null,
    "aliases": [
      "Rovia"
    ],
    "sourceHash": "771aaa8c15ce"
  },
  {
    "id": "guild-pengangkut-air",
    "term": "Guild Pengangkut Air",
    "originalTerm": "Water Carriers Guild",
    "category": "Organisasi",
    "series": [
      "Progressive"
    ],
    "description": "Guild NPC di Rovia yang memonopoli bahan pembuatan kapal.",
    "relatedWikiSlug": null,
    "aliases": [
      "Water Carriers Guild",
      "Guild Pengangkut Air"
    ],
    "sourceHash": "fce0f92531c5"
  },
  {
    "id": "usco",
    "term": "Usco",
    "originalTerm": "Usco",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Desa terapung di tengah danau berbentuk bulan sabit di lantai empat Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Usco"
    ],
    "sourceHash": "9cf7ce62474c"
  },
  {
    "id": "kastel-yofel",
    "term": "Kastel Yofel",
    "originalTerm": "Yofel Castle",
    "category": "Organisasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Benteng pasukan dark elf di tengah danau berkabut (instance) di lantai empat Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Yofel Castle",
      "Kastel Yofel"
    ],
    "sourceHash": "61fc7edfc360"
  },
  {
    "id": "hutan-beruang",
    "term": "Hutan Beruang",
    "originalTerm": "Bear Forest",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Julukan populer pemain untuk hutan di tenggara Rovia.",
    "relatedWikiSlug": null,
    "aliases": [
      "Bear Forest",
      "Hutan Beruang"
    ],
    "sourceHash": "c06c51550b9e"
  },
  {
    "id": "karluin",
    "term": "Karluin",
    "originalTerm": "Karluin",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kota utama lantai lima Aincrad yang dibangun di tengah hamparan reruntuhan luas sisi selatan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Karluin"
    ],
    "sourceHash": "44505060f869"
  },
  {
    "id": "tavern-inn-blink-brink-blink-brink",
    "term": "TAVERN INN BLINK & BRINK / Blink & Brink",
    "originalTerm": "Tavern Inn Blink & Brink",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kedai penginapan/restoran di tepi luar selatan Karluin dengan teras menghadap langsung ke langit dan tepi jurang Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Tavern Inn Blink & Brink",
      "TAVERN INN BLINK & BRINK / Blink & Brink",
      "TAVERN INN BLINK & BRINK",
      "Blink & Brink"
    ],
    "sourceHash": "d42c0b9ac2f1"
  },
  {
    "id": "bro-squad",
    "term": "Bro Squad",
    "originalTerm": "\"Bro Squad\"",
    "category": "Organisasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Julukan Kirito untuk tim independen 4 prajurit senjata dua tangan pimpinan Agil.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Bro Squad\"",
      "Bro Squad"
    ],
    "sourceHash": "4fe00ea6fd4b"
  },
  {
    "id": "shiyaya",
    "term": "Shiyaya",
    "originalTerm": "Shiyaya",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Desa kecil kaum dark elf di sisi utara lantai lima Aincrad berupa peta instance (Non-Code) khusus anggota party dengan pemandian granit besar.",
    "relatedWikiSlug": null,
    "aliases": [
      "Shiyaya"
    ],
    "sourceHash": "aa9a6593b919"
  },
  {
    "id": "mananarena",
    "term": "Mananarena",
    "originalTerm": "Mananarena",
    "category": "Organisasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Desa tambang kuno berdebu di tengah lantai lima Aincrad, dibangun mengelilingi cekungan berbentuk lesung di atas mulut dungeon tambang (markas sementara DKB & ALS).",
    "relatedWikiSlug": null,
    "aliases": [
      "Mananarena"
    ],
    "sourceHash": "276a9808ae02"
  },
  {
    "id": "stachion",
    "term": "Stachion",
    "originalTerm": "Stachion",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kota utama lantai enam Aincrad bertema teka-teki yang dibangun Pithagrus memakai kubus emas; seluruh bangunannya tersusun rapi dari balok-balok batu/kayu (20 cm, luas 600 × 300 m); kutukan teka-tekinya telah patah setelah The Irrational Cube & kubus emas dihancurkan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Stachion"
    ],
    "sourceHash": "84e81bc7c786"
  },
  {
    "id": "pegasus-hoof",
    "term": "Pegasus Hoof",
    "originalTerm": "Pegasus Hoof",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Penginapan mewah berbangunan putih di utara alun-alun Stachion; pintu kamarnya berkunci teka-teki logam cor (tapal kuda / kait 3 bagian).",
    "relatedWikiSlug": null,
    "aliases": [
      "Pegasus Hoof"
    ],
    "sourceHash": "84d53ca016ea"
  },
  {
    "id": "fifteen-numbers",
    "term": "Fifteen Numbers",
    "originalTerm": "Fifteen Numbers",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Penginapan berukuran sedang di timur alun-alun Stachion tempat Kirito & Asuna menginap (pintu kamar berkunci teka-teki lima belas).",
    "relatedWikiSlug": null,
    "aliases": [
      "Fifteen Numbers"
    ],
    "sourceHash": "fb7878bbf271"
  },
  {
    "id": "suribus",
    "term": "Suribus",
    "originalTerm": "Suribus",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kota kedua lantai enam Aincrad bernuansa Eropa selatan dengan sungai besar, jembatan bergaya Ponte Vecchio, dan kuliner \"bungkus panggang\" (bebas kutukan teka-teki).",
    "relatedWikiSlug": null,
    "aliases": [
      "Suribus"
    ],
    "sourceHash": "6d8e344033a5"
  },
  {
    "id": "jade-and-kingfisher",
    "term": "Jade and Kingfisher",
    "originalTerm": "Jade and Kingfisher",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Penginapan 4 lantai di tepi kiri sungai dekat gerbang utara Suribus yang seluruh kamarnya memiliki balkon menghadap sungai.",
    "relatedWikiSlug": null,
    "aliases": [
      "Jade and Kingfisher"
    ],
    "sourceHash": "97cf1e749285"
  },
  {
    "id": "kastel-galey",
    "term": "Kastel Galey",
    "originalTerm": "Castle Galey",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Benteng dark elf terbesar di barat laut lantai enam (peta public, Non-Code); dipahat di cekungan batu bundar (>180 m) mengelilingi pohon roh berumur berabad-abad dengan pemandian air panas kubah bawah tanah.",
    "relatedWikiSlug": null,
    "aliases": [
      "Castle Galey",
      "Kastel Galey"
    ],
    "sourceHash": "cf1c31293ba3"
  },
  {
    "id": "danau-talpha",
    "term": "Danau Talpha",
    "originalTerm": "Lake Talpha",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Danau berbentuk bintang di pusat lantai enam Aincrad (lebar >500 m), titik pertemuan kelima area; dihuni Ophiometus.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lake Talpha",
      "Danau Talpha"
    ],
    "sourceHash": "c14e0dbf7fdf"
  },
  {
    "id": "kuil-kunci",
    "term": "Kuil Kunci",
    "originalTerm": "Key Shrine",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Dungeon kuil di area gua selatan lantai enam tempat penyimpanan Kunci Akik.",
    "relatedWikiSlug": null,
    "aliases": [
      "Key Shrine",
      "Kuil Kunci"
    ],
    "sourceHash": "bfeba0b433ca"
  },
  {
    "id": "ararro",
    "term": "Ararro",
    "originalTerm": "Ararro",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Satu-satunya kota kecil di area kedua (padang tandus barat laut) lantai enam Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ararro"
    ],
    "sourceHash": "a4e443dac843"
  },
  {
    "id": "kota-gua-goskai-goskai",
    "term": "Kota Gua Goskai / Goskai",
    "originalTerm": "Cave City of Goskai / Goskai",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kota terbesar di area keempat (gua selatan) lantai enam Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Cave City of Goskai / Goskai",
      "Cave City of Goskai",
      "Goskai",
      "Kota Gua Goskai / Goskai",
      "Kota Gua Goskai"
    ],
    "sourceHash": "14928c0529d1"
  },
  {
    "id": "qusack",
    "term": "Qusack",
    "originalTerm": "Qusack",
    "category": "Organisasi",
    "series": [
      "Progressive"
    ],
    "description": "Guild beranggotakan 4 orang (Gindo, Lazuli, Temuo, Highston) berlogo huruf Q emas berlatar hitam; berfokus pada penuntasan quest (questing for sacks).",
    "relatedWikiSlug": null,
    "aliases": [
      "Qusack"
    ],
    "sourceHash": "66098df02a26"
  },
  {
    "id": "dungeon-ujian",
    "term": "Dungeon Ujian",
    "originalTerm": "Dungeon of Trials",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Dungeon bawah tanah di bawah kediaman tuan tanah Stachion tempat Theano menyembunyikan kubus emas Pithagrus.",
    "relatedWikiSlug": null,
    "aliases": [
      "Dungeon of Trials",
      "Dungeon Ujian"
    ],
    "sourceHash": "b9649bd046ef"
  },
  {
    "id": "murutsuki",
    "term": "Murutsuki",
    "originalTerm": "Murutsuki",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Desa oasis terakhir di pusat area kelima (gurun tenggara) lantai enam sebelum Menara Labirin; memiliki mata air dikelilingi pohon kurma, unta berpunuk tiga, serta kedai kebab & kari.",
    "relatedWikiSlug": null,
    "aliases": [
      "Murutsuki"
    ],
    "sourceHash": "17ac91a6c6f3"
  },
  {
    "id": "lectio",
    "term": "Lectio",
    "originalTerm": "Lectio",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kota utama lantai tujuh Aincrad bergaya ortodoks rangka kayu terbuka (bukan basis utama lantai tujuh).",
    "relatedWikiSlug": null,
    "aliases": [
      "Lectio"
    ],
    "sourceHash": "6009450d96d4"
  },
  {
    "id": "mins-eatery",
    "term": "MIN'S EATERY",
    "originalTerm": "Min's Eatery",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Kedai makan kecil tersembunyi di barat daya alun-alun Lectio (6 kursi konter, 2 meja); menjual nasi ayam (khao man gai) & nasi kaphrao.",
    "relatedWikiSlug": null,
    "aliases": [
      "Min's Eatery",
      "MIN'S EATERY"
    ],
    "sourceHash": "0beac35e5abf"
  },
  {
    "id": "volupta",
    "term": "Volupta",
    "originalTerm": "Volupta",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kota kasino besar di selatan lantai tujuh Aincrad (2–3× lebih besar dari Lectio) dengan pantai pasir putih berair asin di sisi selatannya.",
    "relatedWikiSlug": null,
    "aliases": [
      "Volupta"
    ],
    "sourceHash": "c30a0313b84d"
  },
  {
    "id": "gerbang-pilihan",
    "term": "Gerbang Pilihan",
    "originalTerm": "Gates of Choice",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Dua gerbang kembar di pintu keluar barat Lectio (patung pria bertongkat di kanan, patung pria bergelas anggur di kiri).",
    "relatedWikiSlug": null,
    "aliases": [
      "Gates of Choice",
      "Gerbang Pilihan"
    ],
    "sourceHash": "ca6bb9d98cdc"
  },
  {
    "id": "jalan-angin-melawan-jalan-angin-searah",
    "term": "Jalan Angin Melawan / Jalan Angin Searah",
    "originalTerm": "Headwind Road / Tailwind Road",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Dua rute dari Gerbang Pilihan: jalur utara penuh monster & medan berat (kanan) vs. jalur selatan mulus berbatu bata menuju Volupta (kiri).",
    "relatedWikiSlug": null,
    "aliases": [
      "Headwind Road / Tailwind Road",
      "Headwind Road",
      "Tailwind Road",
      "Jalan Angin Melawan / Jalan Angin Searah",
      "Jalan Angin Melawan",
      "Jalan Angin Searah"
    ],
    "sourceHash": "79b5bd1e9559"
  },
  {
    "id": "verdia",
    "term": "Verdia",
    "originalTerm": "Verdia",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Nama dataran padang rumput di sepanjang Jalan Angin Searah (lantai tujuh).",
    "relatedWikiSlug": null,
    "aliases": [
      "Verdia"
    ],
    "sourceHash": "a6ae47ef34f5"
  },
  {
    "id": "volupta-grand-casino",
    "term": "Volupta Grand Casino",
    "originalTerm": "Volupta Grand Casino",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Kasino raksasa segi delapan beratap biru kobalt bermenara kerucut di ujung Volupta; buka 24 jam dan memiliki penginapan mewah berbayar chip di lantai atas.",
    "relatedWikiSlug": null,
    "aliases": [
      "Volupta Grand Casino"
    ],
    "sourceHash": "32973530a2e6"
  },
  {
    "id": "pots-n-pots",
    "term": "Pots 'n' Pots",
    "originalTerm": "Pots 'n' Pots",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Kedai makan mungil 4 kursi konter tersembunyi di gang belakang pos wisata barat daya alun-alun air mancur Volupta; menyajikan semur panci di dalam mangkuk roti.",
    "relatedWikiSlug": null,
    "aliases": [
      "Pots 'n' Pots"
    ],
    "sourceHash": "c51da8838522"
  },
  {
    "id": "ambermoon-inn",
    "term": "Ambermoon Inn",
    "originalTerm": "Ambermoon Inn",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Penginapan empat lantai rekomendasi Argo di sisi selatan Volupta dengan jendela panorama menghadap pantai.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ambermoon Inn"
    ],
    "sourceHash": "29338496fe37"
  },
  {
    "id": "battle-arena",
    "term": "Battle Arena",
    "originalTerm": "Battle Arena",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Koloseum pertarungan monster yang menjadi acara utama perjudian di Volupta Grand Casino (kini digelar dua kali sehari: siang & malam).",
    "relatedWikiSlug": null,
    "aliases": [
      "Battle Arena"
    ],
    "sourceHash": "3cc073d884b7"
  },
  {
    "id": "keluarga-nachtoy-keluarga-korloy",
    "term": "keluarga Nachtoy / keluarga Korloy",
    "originalTerm": "Nachtoy / Korloy",
    "category": "Organisasi",
    "series": [
      "Progressive"
    ],
    "description": "Dua keluarga keturunan putra kembar pahlawan Falhari yang mengelola Volupta Grand Casino bersama-sama.",
    "relatedWikiSlug": null,
    "aliases": [
      "Nachtoy / Korloy",
      "Nachtoy",
      "Korloy",
      "keluarga Nachtoy / keluarga Korloy",
      "keluarga Nachtoy",
      "keluarga Korloy"
    ],
    "sourceHash": "69ab09089921"
  },
  {
    "id": "padang-tulang",
    "term": "Padang Tulang",
    "originalTerm": "Field of Bones",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Wilayah di sisi barat lantai tujuh tempat kemunculan Rusty Lykaon.",
    "relatedWikiSlug": null,
    "aliases": [
      "Field of Bones",
      "Padang Tulang"
    ],
    "sourceHash": "c0bde9d04afd"
  },
  {
    "id": "pramio",
    "term": "Pramio",
    "originalTerm": "Pramio",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Kota di sebelah barat Volupta (lantai tujuh).",
    "relatedWikiSlug": null,
    "aliases": [
      "Pramio"
    ],
    "sourceHash": "b4e2beb85b13"
  },
  {
    "id": "hutan-looserock",
    "term": "Hutan Looserock",
    "originalTerm": "Looserock Forest",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Hutan di pusat lantai tujuh tempat tumbuhnya buah narsos sekaligus lokasi benteng kaum dark elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "Looserock Forest",
      "Hutan Looserock"
    ],
    "sourceHash": "b1660c8edd4c"
  },
  {
    "id": "istana-pohon-harin",
    "term": "Istana Pohon Harin",
    "originalTerm": "Harin Tree Palace",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Markas kaum dark elf di pusat Hutan Looserock (lantai tujuh); pohon raksasa berongga berdiameter ≥45 meter dengan gerbang kayu berpola tulang ikan setinggi ~9 meter.",
    "relatedWikiSlug": null,
    "aliases": [
      "Harin Tree Palace",
      "Istana Pohon Harin"
    ],
    "sourceHash": "14c181fc2cef"
  },
  {
    "id": "lyusulian-kalessian",
    "term": "Lyusulian / Kalessian",
    "originalTerm": "Lyusulian / Kalessian",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Sebutan penduduk/bangsa asal Lyusula (dark elf) dan Kales'Oh (forest elf).",
    "relatedWikiSlug": null,
    "aliases": [
      "Lyusulian / Kalessian",
      "Lyusulian",
      "Kalessian"
    ],
    "sourceHash": "6c674f5bf5b6"
  },
  {
    "id": "menons",
    "term": "Menon's",
    "originalTerm": "Menon's",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Kedai makan mungil menyerupai gua milik Menon di gang kumuh barat daya Volupta berlogo daun anggur besi (5 kursi konter, 1 meja 4 orang); menyajikan dolma, moussaka, ouzo, dan kopi.",
    "relatedWikiSlug": null,
    "aliases": [
      "Menon's"
    ],
    "sourceHash": "a419b1840dfd"
  },
  {
    "id": "tulang-naga",
    "term": "Tulang Naga",
    "originalTerm": "Dragon Bone",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Pohon mati raksasa di tengah Padang Tulang (barat laut Volupta); titik pertemuan yang ditunjuk kaum Fallen Elf pada peta Scyia.",
    "relatedWikiSlug": null,
    "aliases": [
      "Dragon Bone",
      "Tulang Naga"
    ],
    "sourceHash": "5422de307422"
  },
  {
    "id": "lembah-terowongan-semut",
    "term": "Lembah Terowongan Semut",
    "originalTerm": "Ant Tunnel Valley",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Kawasan ngarai sempit dan terowongan rumit tiga dimensi penuh jalan buntu di balik Padang Tulang yang dihuni kawanan semut monster; lokasi dugaan markas kaum Fallen Elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ant Tunnel Valley",
      "Lembah Terowongan Semut"
    ],
    "sourceHash": "72a64b8705f9"
  },
  {
    "id": "danau-yofel-pertempuran-danau-yofel",
    "term": "Danau Yofel / Pertempuran Danau Yofel",
    "originalTerm": "Lake Yofel / Battle of Lake Yofel",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Nama resmi danau tempat Kastel Yofel berdiri di lantai empat Aincrad serta sebutan kaum dark elf untuk pertempuran melawan kaum forest elf di atas danau tersebut.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lake Yofel / Battle of Lake Yofel",
      "Lake Yofel",
      "Battle of Lake Yofel",
      "Danau Yofel / Pertempuran Danau Yofel",
      "Danau Yofel",
      "Pertempuran Danau Yofel"
    ],
    "sourceHash": "c2a509aa4097"
  },
  {
    "id": "yole",
    "term": "Yole",
    "originalTerm": "Yole",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Hari raya musim dingin kaum dark elf setara Natal (Yule di Skandinavia); dirayakan dengan jamuan istimewa bersama antara bangsawan dan pelayan serta diiringi legenda orang suci sesat di hutan pada malam Yole.",
    "relatedWikiSlug": null,
    "aliases": [
      "Yole"
    ],
    "sourceHash": "045ef3e2b30c"
  },
  {
    "id": "brigade-ksatria-magnolia-ksatria-perak",
    "term": "Brigade Ksatria Magnolia / ksatria perak",
    "originalTerm": "Magnolia Knights Brigade / silver knights",
    "category": "Organisasi",
    "series": [
      "Progressive"
    ],
    "description": "Brigade ksatria berzirah platina pelayan kaum pendeta yang belum pernah bertempur sungguhan namun bertingkah angkuh seolah membimbing Ksatria Pagoda, Cendana, dan Trifoliata.",
    "relatedWikiSlug": null,
    "aliases": [
      "Magnolia Knights Brigade / silver knights",
      "Magnolia Knights Brigade",
      "silver knights",
      "Brigade Ksatria Magnolia / ksatria perak",
      "Brigade Ksatria Magnolia",
      "ksatria perak"
    ],
    "sourceHash": "e22788ed83d8"
  },
  {
    "id": "penjara-abadi",
    "term": "Penjara Abadi",
    "originalTerm": "Eternal Prison",
    "category": "Lokasi",
    "series": [
      "Progressive"
    ],
    "description": "Julukan penjara bawah tanah Istana Pohon Harin.",
    "relatedWikiSlug": null,
    "aliases": [
      "Eternal Prison",
      "Penjara Abadi"
    ],
    "sourceHash": "c4fae2eb466d"
  },
  {
    "id": "tembok-terlarang-istana-fajar",
    "term": "Tembok Terlarang / Istana Fajar",
    "originalTerm": "Forbidden Wall / Daybreak Palace",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Tembok terlarang & istana tempat pendeta wanita penjaga Pohon Suci hitam bersemayam sebelum Pemisahan Besar.",
    "relatedWikiSlug": null,
    "aliases": [
      "Forbidden Wall / Daybreak Palace",
      "Forbidden Wall",
      "Daybreak Palace",
      "Tembok Terlarang / Istana Fajar",
      "Tembok Terlarang",
      "Istana Fajar"
    ],
    "sourceHash": "cf938aa8327c"
  },
  {
    "id": "sungai-urru",
    "term": "Sungai Urru",
    "originalTerm": "Urru River",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sungai besar di lantai empat Aincrad yang bermuara ke Danau Yofel dan terhubung ke danau kaldera di tengah lantai.",
    "relatedWikiSlug": null,
    "aliases": [
      "Urru River",
      "Sungai Urru"
    ],
    "sourceHash": "dca6be3b0a51"
  },
  {
    "id": "frieven",
    "term": "Frieven",
    "originalTerm": "Frieven",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kota utama lantai delapan Aincrad yang dipahat di dalam gunung batu (tinggi ~50 m, lebar ~30 m) di ujung selatan taman luar; gerbang teleportasi berada di puncaknya dan bagian dalamnya berisi >100 toko/kedai (mayoritas bar) yang terhubung labirin lorong & tangga tak beraturan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Frieven"
    ],
    "sourceHash": "605ffa00641a"
  },
  {
    "id": "surueva",
    "term": "Surueva",
    "originalTerm": "Surueva",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Ibu kota kerajaan kaum forest elf Kales'Oh di lantai delapan Aincrad yang menempati seluruh kawasan taman dalam (sepanjang hampir 6,5 km di dalam danau buatan melingkar).",
    "relatedWikiSlug": null,
    "aliases": [
      "Surueva"
    ],
    "sourceHash": "283bf439edca"
  },
  {
    "id": "fuurinkazan",
    "term": "Fuurinkazan",
    "originalTerm": "Fuurinkazan",
    "category": "Organisasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Guild pimpinan Klein yang beranggotakan teman-temannya dari dunia nyata.",
    "relatedWikiSlug": null,
    "aliases": [
      "Fuurinkazan"
    ],
    "sourceHash": "35afad6bfd7b"
  },
  {
    "id": "moonlit-black-cats",
    "term": "Moonlit Black Cats",
    "originalTerm": "Moonlit Black Cats",
    "category": "Organisasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Mantan guild Kirito yang seluruh anggotanya selain dirinya gugur akibat alarm perangkap peti harta karun setengah tahun sebelumnya.",
    "relatedWikiSlug": null,
    "aliases": [
      "Moonlit Black Cats"
    ],
    "sourceHash": "6cbcc70ecd0e"
  },
  {
    "id": "divine-dragons-alliance",
    "term": "Divine Dragons Alliance",
    "originalTerm": "Divine Dragons Alliance",
    "category": "Organisasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Salah satu guild besar garis terdepan di Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Divine Dragons Alliance"
    ],
    "sourceHash": "8f1afe97c507"
  },
  {
    "id": "hutan-kelana",
    "term": "Hutan Kelana",
    "originalTerm": "Forest of Wandering",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Hutan labirin di lantai 35 Aincrad berpetak persegi yang dapat meneleportasikan pemain secara acak; lokasi pohon cemara raksasa tempat kemunculan Nicholas the Renegade.",
    "relatedWikiSlug": null,
    "aliases": [
      "Forest of Wandering",
      "Hutan Kelana"
    ],
    "sourceHash": "d2de22996db9"
  },
  {
    "id": "full-dive",
    "term": "Full Dive",
    "originalTerm": "full dive",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive",
      "ALO",
      "GGO",
      "Alicization"
    ],
    "description": "Teknologi realitas virtual imersif penuh yang memutus sinyal motorik tubuh fisik dan mengirimkan rangsangan pancaindra langsung ke otak melalui perangkat seperti NerveGear.",
    "relatedWikiSlug": null,
    "aliases": [
      "full dive"
    ],
    "sourceHash": "43f3552c036b"
  },
  {
    "id": "link-start",
    "term": "Link Start",
    "originalTerm": "link start",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive",
      "ALO",
      "GGO"
    ],
    "description": "Perintah suara standar untuk mengaktifkan koneksi full dive pada NerveGear dan memasuki dunia virtual Sword Art Online.",
    "relatedWikiSlug": null,
    "aliases": [
      "link start",
      "\"link start\""
    ],
    "sourceHash": "92342daf79c6"
  },
  {
    "id": "fnc-full-dive-nonconformity",
    "term": "FNC / Full-Dive Nonconformity",
    "originalTerm": "FNC (Full-Dive Nonconformity)",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Ketidaksesuaian full dive pada tes koneksi awal NerveGear.",
    "relatedWikiSlug": null,
    "aliases": [
      "FNC (Full-Dive Nonconformity)",
      "FNC / Full-Dive Nonconformity",
      "FNC",
      "Full-Dive Nonconformity"
    ],
    "sourceHash": "d9339d82696d"
  },
  {
    "id": "agi-artificial-general-intelligence",
    "term": "AGI (artificial general intelligence)",
    "originalTerm": "AGI (Artificial General Intelligence)",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Kecerdasan buatan umum setara manusia.",
    "relatedWikiSlug": null,
    "aliases": [
      "AGI (Artificial General Intelligence)",
      "AGI (artificial general intelligence)"
    ],
    "sourceHash": "b89b1a110544"
  },
  {
    "id": "hp-hit-points",
    "term": "HP (Hit Points)",
    "originalTerm": "HP / HP bar / HP gauge / hit points",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Indikator daya hidup pemain maupun monster di SAO yang ditampilkan dalam bentuk bilah (HP bar/HP gauge). Jika HP pemain mencapai nol di Aincrad, avatarnya hancur dan perangkat NerveGear memicu kematian di dunia nyata.",
    "relatedWikiSlug": null,
    "aliases": [
      "HP / HP bar / HP gauge / hit points",
      "HP",
      "HP bar",
      "HP gauge",
      "hit points"
    ],
    "sourceHash": "fc218b65c2dc"
  },
  {
    "id": "motion-pre-motion-post-motion",
    "term": "Motion (Pre-Motion / Post-Motion)",
    "originalTerm": "motion / first motion / pre-motion / post-motion",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Tahapan gerakan dalam aktivasi Sword Skill: posisi awal pemicu (first motion/pre-motion) sebelum serangan meluncur, serta jeda kaku sesaat setelah serangan berakhir (post-motion) yang menjadi celah serangan balik.",
    "relatedWikiSlug": null,
    "aliases": [
      "motion / first motion / pre-motion / post-motion",
      "motion",
      "first motion",
      "pre-motion",
      "post-motion"
    ],
    "sourceHash": "4188078bb063"
  },
  {
    "id": "experience-points-exp",
    "term": "Experience Points (EXP)",
    "originalTerm": "experience points",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Poin pengalaman yang diperoleh pemain setelah menumbangkan monster atau menyelesaikan quest untuk menaikkan level karakter.",
    "relatedWikiSlug": null,
    "aliases": [
      "experience points"
    ],
    "sourceHash": "adea56c50a65"
  },
  {
    "id": "item-drop-item",
    "term": "Item & Drop Item",
    "originalTerm": "drop item list / item / key item / rare item",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Barang jarahan, perlengkapan, bahan quest (key item), maupun barang langka (rare item) yang diperoleh dari monster, peti harta karun, atau hadiah quest.",
    "relatedWikiSlug": null,
    "aliases": [
      "drop item list / item / key item / rare item",
      "drop item list",
      "item",
      "key item",
      "rare item"
    ],
    "sourceHash": "88ad53490273"
  },
  {
    "id": "stats",
    "term": "Stats",
    "originalTerm": "stats",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Parameter atribut dasar karakter seperti Strength (STR) dan Agility (AGI) yang meningkat setiap kali naik level dan memengaruhi daya serang, kecepatan, serta kapasitas beban perlengkapan.",
    "relatedWikiSlug": null,
    "aliases": [
      "stats"
    ],
    "sourceHash": "10d4f2529036"
  },
  {
    "id": "party",
    "term": "Party",
    "originalTerm": "party",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kelompok kecil pemain (hingga 6 orang) yang berbagi perolehan EXP, informasi HP di jendela status, dan koordinasi taktik seperti Switch.",
    "relatedWikiSlug": null,
    "aliases": [
      "party"
    ],
    "sourceHash": "1d2a1784e8f5"
  },
  {
    "id": "guild-ketua-guild",
    "term": "Guild & Ketua Guild",
    "originalTerm": "guild / guild leader",
    "category": "Organisasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Organisasi resmi pemain di Aincrad yang dipimpin oleh seorang ketua guild dan memiliki sistem inventori bersama, pangkat internal, serta markas.",
    "relatedWikiSlug": null,
    "aliases": [
      "guild / guild leader",
      "guild",
      "guild leader",
      "guild / ketua guild",
      "ketua guild"
    ],
    "sourceHash": "68db3987470b"
  },
  {
    "id": "avatar-dungeon-npc-gm",
    "term": "Avatar, Dungeon, NPC & GM",
    "originalTerm": "server / avatar / level / dungeon / NPC / GM",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Istilah dasar ekosistem MMORPG di SAO: representasi karakter pemain (avatar), labirin pertempuran (dungeon), karakter non-pemain penggerak kota/quest (NPC), dan pengelola gim (Gamemaster/GM).",
    "relatedWikiSlug": null,
    "aliases": [
      "server / avatar / level / dungeon / NPC / GM",
      "server",
      "avatar",
      "level",
      "dungeon",
      "NPC",
      "GM"
    ],
    "sourceHash": "fe751c136299"
  },
  {
    "id": "gamemaster-gm-call",
    "term": "Gamemaster & GM Call",
    "originalTerm": "Gamemaster / GM call",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pengelola sistem resmi gim Sword Art Online beserta fitur panggilan darurat (GM call) yang dinonaktifkan sejak hari pertama insiden Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Gamemaster / GM call",
      "Gamemaster",
      "GM call"
    ],
    "sourceHash": "e8dd8ae4d4ec"
  },
  {
    "id": "beta-test-beta-tester",
    "term": "Beta Test & Beta Tester",
    "originalTerm": "beta test / closed beta / beta tester",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Uji coba terbatas Sword Art Online sebelum peluncuran resmi yang diikuti 1.000 pemain terpilih (beta tester). Pengetahuan mereka tentang lantai awal kerap memicu ketegangan sosial dengan pemain baru.",
    "relatedWikiSlug": null,
    "aliases": [
      "beta test / closed beta / beta tester",
      "beta test",
      "closed beta",
      "beta tester"
    ],
    "sourceHash": "65724668c155"
  },
  {
    "id": "event-event-flag",
    "term": "Event & Event Flag",
    "originalTerm": "event / event battle / event flag",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Peristiwa khusus terprogram di Aincrad, termasuk pertarungan skenario (event battle) dan kondisi pemicu tersembunyi (event flag) yang menentukan percabangan alur quest.",
    "relatedWikiSlug": null,
    "aliases": [
      "event / event battle / event flag",
      "event",
      "event battle",
      "event flag"
    ],
    "sourceHash": "a74cf34f66b2"
  },
  {
    "id": "log-out",
    "term": "Log Out",
    "originalTerm": "log out",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Fungsi keluar dari server gim yang sengaja dihapus oleh Kayaba Akihiko dari menu utama Sword Art Online sejak 6 November 2022.",
    "relatedWikiSlug": null,
    "aliases": [
      "log out"
    ],
    "sourceHash": "af18f26c8e92"
  },
  {
    "id": "bug",
    "term": "Bug",
    "originalTerm": "bug",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Celah atau kesalahan program dalam sistem gim yang sesekali memengaruhi mekanik monster, quest, maupun sumber daya di Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "bug"
    ],
    "sourceHash": "8eab0fc585b3"
  },
  {
    "id": "slime",
    "term": "Slime",
    "originalTerm": "slime",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kategori monster bertubuh lendir semi-cair di dungeon Aincrad yang kerap kebal serangan tebas biasa dan memiliki inti kecil sebagai titik lemahnya.",
    "relatedWikiSlug": null,
    "aliases": [
      "slime"
    ],
    "sourceHash": "130abce158df"
  },
  {
    "id": "inventori-storage",
    "term": "Inventori (Storage)",
    "originalTerm": "storage / inventory",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Ruang penyimpanan virtual milik setiap pemain yang diakses melalui jendela menu utama untuk menyimpan senjata, ramuan, Cor, dan barang jarahan.",
    "relatedWikiSlug": null,
    "aliases": [
      "storage / inventory",
      "storage",
      "inventory",
      "inventori"
    ],
    "sourceHash": "8cf5545cdf15"
  },
  {
    "id": "jendela-menu-utama",
    "term": "Jendela Menu Utama",
    "originalTerm": "menu window / main menu",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Antarmuka holografik yang muncul dengan gerakan dua jari ke bawah untuk mengakses inventori, perlengkapan, peta, daftar teman, pesan, dan pengaturan sistem.",
    "relatedWikiSlug": null,
    "aliases": [
      "menu window / main menu",
      "menu window",
      "main menu",
      "jendela menu / jendela menu utama",
      "jendela menu",
      "jendela menu utama"
    ],
    "sourceHash": "dac3f6f8fc2a"
  },
  {
    "id": "warning-system-announcement-safe-haven",
    "term": "[Warning] / [System Announcement] / [SAFE HAVEN]",
    "originalTerm": "WARNING / SYSTEM ANNOUNCEMENT / SAFE HAVEN",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Notifikasi sistem resmi di layar pemain untuk menandai peringatan bahaya, pengumuman server, maupun status memasuki zona aman kota.",
    "relatedWikiSlug": null,
    "aliases": [
      "WARNING / SYSTEM ANNOUNCEMENT / SAFE HAVEN",
      "WARNING",
      "SYSTEM ANNOUNCEMENT",
      "SAFE HAVEN",
      "[Warning] / [System Announcement] / [SAFE HAVEN]",
      "[Warning]",
      "[System Announcement]",
      "[SAFE HAVEN]"
    ],
    "sourceHash": "8849e2ea7736"
  },
  {
    "id": "cermin-tangan",
    "term": "Cermin Tangan (Hand Mirror)",
    "originalTerm": "HAND MIRROR",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Item khusus pemberian Kayaba Akihiko pada hari pertama insiden SAO yang mengubah tampilan seluruh avatar pemain agar mencerminkan wajah dan postur asli mereka di dunia nyata.",
    "relatedWikiSlug": null,
    "aliases": [
      "HAND MIRROR",
      "\"cermin tangan\"",
      "cermin tangan"
    ],
    "sourceHash": "fa79f36dde7a"
  },
  {
    "id": "pemain-tersebut-tidak-ada",
    "term": "Pemain Tersebut Tidak Ada",
    "originalTerm": "\"That Player Doesn't Exist\"",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Pesan galat sistem saat mengirim pesan ke pemain yang telah mati.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"That Player Doesn't Exist\"",
      "That Player Doesn't Exist",
      "\"Pemain Tersebut Tidak Ada\"",
      "Pemain Tersebut Tidak Ada"
    ],
    "sourceHash": "6a94594fa57e"
  },
  {
    "id": "small-sword",
    "term": "Small Sword",
    "originalTerm": "Small Sword",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pedang pendek bawaan awal Kirito.",
    "relatedWikiSlug": null,
    "aliases": [
      "Small Sword"
    ],
    "sourceHash": "da81311f3837"
  },
  {
    "id": "claw",
    "term": "Claw",
    "originalTerm": "Claw",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Senjata tipe cakar logam di buku-buku jari (senjata utama Argo).",
    "relatedWikiSlug": null,
    "aliases": [
      "Claw"
    ],
    "sourceHash": "6754cb58cf00"
  },
  {
    "id": "flail",
    "term": "Flail",
    "originalTerm": "Flail",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Jenis senjata langka bertipe bandul rantai (senjata Bron).",
    "relatedWikiSlug": null,
    "aliases": [
      "Flail"
    ],
    "sourceHash": "fadab19ccc93"
  },
  {
    "id": "rapier",
    "term": "Rapier",
    "originalTerm": "Rapier",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Rapier untuk kategori skill; rapier untuk bilah pedang.",
    "relatedWikiSlug": null,
    "aliases": [
      "Rapier"
    ],
    "sourceHash": "84f994e40d35"
  },
  {
    "id": "iron-rapier",
    "term": "Iron Rapier",
    "originalTerm": "Iron Rapier",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Rapier dasar belian toko yang sebelumnya dipakai Asuna.",
    "relatedWikiSlug": null,
    "aliases": [
      "Iron Rapier"
    ],
    "sourceHash": "52e1841e9214"
  },
  {
    "id": "wind-fleuret",
    "term": "Wind Fleuret",
    "originalTerm": "Wind Fleuret",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Mantan rapier rare drop milik Asuna (sempat mencapai +5 lalu dilebur menjadi Argentium Ingot untuk menempa Chivalric Rapier).",
    "relatedWikiSlug": null,
    "aliases": [
      "Wind Fleuret"
    ],
    "sourceHash": "e6955b1059ee"
  },
  {
    "id": "obat-rahasia-hutan",
    "term": "Obat Rahasia Hutan",
    "originalTerm": "\"Secret Medicine of the Forest\"",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Nama quest di Horunka.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Secret Medicine of the Forest\"",
      "Secret Medicine of the Forest",
      "\"Obat Rahasia Hutan\"",
      "Obat Rahasia Hutan"
    ],
    "sourceHash": "d49403d7f5ea"
  },
  {
    "id": "bakal-biji-little-nepenthe",
    "term": "Bakal Biji Little Nepenthe",
    "originalTerm": "Little Nepenthe's Ovule",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Item bahan penyelesaian quest.",
    "relatedWikiSlug": null,
    "aliases": [
      "Little Nepenthe's Ovule",
      "\"Bakal Biji Little Nepenthe\"",
      "Bakal Biji Little Nepenthe"
    ],
    "sourceHash": "b3b65a75d5b4"
  },
  {
    "id": "anak-sapi-yang-hilang",
    "term": "Anak Sapi yang Hilang",
    "originalTerm": "\"Lost Calf\"",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Nama quest peternakan di pinggir Horunka (cooldown 6 jam).",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Lost Calf\"",
      "Lost Calf",
      "\"Anak Sapi yang Hilang\"",
      "Anak Sapi yang Hilang"
    ],
    "sourceHash": "8a0f2c3feee5"
  },
  {
    "id": "balas-dendam-sang-sapi",
    "term": "Balas Dendam Sang Sapi",
    "originalTerm": "\"Revenge of the Cow\" / \"Revenge of the Cows\" / \"Cow's Revenge\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Nama baru quest \"Anak Sapi yang Hilang\" pada versi resmi.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Revenge of the Cow\" / \"Revenge of the Cows\" / \"Cow's Revenge\"",
      "Revenge of the Cow",
      "Revenge of the Cows",
      "Cow's Revenge",
      "\"Balas Dendam Sang Sapi\"",
      "Balas Dendam Sang Sapi"
    ],
    "sourceHash": "99e967ccf6bd"
  },
  {
    "id": "moo-ko",
    "term": "Moo-ko",
    "originalTerm": "Moo-ko",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Nama panggilan dari Kirito untuk induk sapi.",
    "relatedWikiSlug": null,
    "aliases": [
      "Moo-ko"
    ],
    "sourceHash": "6c13e507a8e6"
  },
  {
    "id": "minyak-poles-kulit-poles",
    "term": "Minyak Poles / Kulit Poles",
    "originalTerm": "Polishing Oil / Polishing Leather",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Item perawatan/pemoles senjata.",
    "relatedWikiSlug": null,
    "aliases": [
      "Polishing Oil / Polishing Leather",
      "Polishing Oil",
      "Polishing Leather",
      "\"Minyak Poles\" / \"Kulit Poles\"",
      "Minyak Poles",
      "Kulit Poles"
    ],
    "sourceHash": "0366cb017cd2"
  },
  {
    "id": "pembunuh-beruang",
    "term": "Pembunuh Beruang",
    "originalTerm": "\"Bear Killer\"",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Ramuan campuran anggur apel & mead buatan Kakek Amos.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Bear Killer\"",
      "Bear Killer",
      "\"Pembunuh Beruang\"",
      "Pembunuh Beruang"
    ],
    "sourceHash": "e60ff37e0a86"
  },
  {
    "id": "safe-zone-safe-area",
    "term": "Safe Zone / safe area",
    "originalTerm": "Safe Zone / safe area",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Zona aman kota / ruang aman kecil di dalam dungeon.",
    "relatedWikiSlug": null,
    "aliases": [
      "Safe Zone / safe area",
      "Safe Zone",
      "safe area"
    ],
    "sourceHash": "ed0737e934c8"
  },
  {
    "id": "color-cursor",
    "term": "Color Cursor",
    "originalTerm": "Color Cursor",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Indikator poligon berwarna di atas kepala setiap pemain dan NPC di Aincrad: hijau untuk pemain normal, kuning untuk NPC/event mob, serta jingga hingga merah bagi pelaku kejahatan atau PK.",
    "relatedWikiSlug": null,
    "aliases": [
      "Color Cursor"
    ],
    "sourceHash": "42aba19dd9db"
  },
  {
    "id": "pk-mpk",
    "term": "PK & MPK",
    "originalTerm": "PK / MPK",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Player Kill (PK), yakni pembunuhan pemain lain secara langsung hingga kursor berubah jingga/merah, serta Monster Player Kill (MPK) dengan memancing monster untuk membunuh pemain lain tanpa memicu status kriminal sistem.",
    "relatedWikiSlug": null,
    "aliases": [
      "PK / MPK",
      "PK",
      "MPK"
    ],
    "sourceHash": "c1a8635a3ea2"
  },
  {
    "id": "quest-aggro-mob-spawn",
    "term": "Quest, Aggro, Mob & Spawn",
    "originalTerm": "quest / aggro / mob / spawn / spawn point / train",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kumpulan istilah operasional berburu di SAO: misi dari NPC (quest), tingkat perhatian/amarah monster terhadap target (aggro), monster lapangan (mob), titik kemunculannya (spawn point), serta penarikan banyak monster sekaligus (train).",
    "relatedWikiSlug": null,
    "aliases": [
      "quest / aggro / mob / spawn / spawn point / train",
      "quest",
      "aggro",
      "mob",
      "spawn",
      "spawn point",
      "train"
    ],
    "sourceHash": "09fc1ea1059b"
  },
  {
    "id": "system-assist-instance-cooldown-salt-gauge",
    "term": "System Assist, Instance, Cooldown & Salt Gauge",
    "originalTerm": "cooldown timer / instance / trade system / Salt Gauge / System Assist / Fumble",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Mekanik inti sistem SAO mencakup bantuan gerak otomatis (System Assist), peta pribadi khusus party (instance), jeda ulang skill/quest (cooldown timer), jendela barter (trade system), indikator kadar garam tubuh (Salt Gauge), dan kegagalan aksi (Fumble).",
    "relatedWikiSlug": null,
    "aliases": [
      "cooldown timer / instance / trade system / Salt Gauge / System Assist / Fumble",
      "cooldown timer",
      "instance",
      "trade system",
      "Salt Gauge",
      "System Assist",
      "Fumble"
    ],
    "sourceHash": "7502a5a13c9e"
  },
  {
    "id": "floor-boss-field-boss-last-attack-bonus",
    "term": "Floor Boss, Field Boss & Last Attack Bonus",
    "originalTerm": "Field Boss / Floor Boss / last attack bonus / boss raid",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Tingkatan bos di setiap lantai Aincrad: penjaga area terbuka (Field Boss) dan bos puncak Menara Labirin (Floor Boss) yang ditaklukkan melalui serbuan gabungan (boss raid) dengan hadiah langka bagi penebas terakhir (last attack bonus).",
    "relatedWikiSlug": null,
    "aliases": [
      "Field Boss / Floor Boss / last attack bonus / boss raid",
      "Field Boss",
      "Floor Boss",
      "last attack bonus",
      "boss raid"
    ],
    "sourceHash": "429232707169"
  },
  {
    "id": "durability-potion",
    "term": "Durability & Potion",
    "originalTerm": "Durability / hidden durability / starter equipment / potion / stench potion",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Ketahanan senjata/zirah termasuk ketahanan tersembunyi (hidden durability) yang menentukan risiko patah, perlengkapan awal (starter equipment), serta ramuan pemulih HP (potion) dan ramuan penarik monster (stench potion).",
    "relatedWikiSlug": null,
    "aliases": [
      "Durability / hidden durability / starter equipment / potion / stench potion",
      "Durability",
      "hidden durability",
      "starter equipment",
      "potion",
      "stench potion",
      "durability / hidden durability / starter equipment / potion / stench potion",
      "durability"
    ],
    "sourceHash": "97f66ae99b07"
  },
  {
    "id": "sharpness",
    "term": "Sharpness",
    "originalTerm": "Sharpness / Quickness / Accuracy / Heaviness / Durability",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "5 parameter penguatan senjata (kode S/Q/A/H/D, mis. 3S3D).",
    "relatedWikiSlug": null,
    "aliases": [
      "Sharpness / Quickness / Accuracy / Heaviness / Durability",
      "Sharpness",
      "Quickness",
      "Accuracy",
      "Heaviness",
      "Durability"
    ],
    "sourceHash": "904d307c2e8f"
  },
  {
    "id": "solo-player-main-tank-scout-build",
    "term": "Solo Player, Main Tank & Scout Build",
    "originalTerm": "solo player / weapon skill / scout build / main tank / newbie",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Istilah gaya bermain dan peran pemain di SAO: petarung tunggal tanpa party (solo player), penahan serangan utama garis depan (main tank), pengintai cepat (scout build), penguasaan senjata (weapon skill), dan pemain pemula (newbie).",
    "relatedWikiSlug": null,
    "aliases": [
      "solo player / weapon skill / scout build / main tank / newbie",
      "solo player",
      "weapon skill",
      "scout build",
      "main tank",
      "newbie"
    ],
    "sourceHash": "cff2d65ebc21"
  },
  {
    "id": "buff-debuff-stun-combo",
    "term": "Buff, Debuff, Stun & Combo",
    "originalTerm": "buff icon / debuff / purification / stun / damage / overkill / combo / counterattack",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Istilah mekanik pertarungan di SAO meliputi ikon peningkatan status (buff), efek pelemahan/kelumpuhan (debuff/stun), penawar efek negatif (purification), rangkaian serangan beruntun (combo), dan serangan balasan (counterattack).",
    "relatedWikiSlug": null,
    "aliases": [
      "buff icon / debuff / purification / stun / damage / overkill / combo / counterattack",
      "buff icon",
      "debuff",
      "purification",
      "stun",
      "damage",
      "overkill",
      "combo",
      "counterattack"
    ],
    "sourceHash": "9894c4aa4c73"
  },
  {
    "id": "instant-message-quest-log-map-data",
    "term": "Instant Message, Quest Log & Map Data",
    "originalTerm": "friend request / result window / instant message / Quest Log / holo-keyboard / map data / loot / farming / grinding / field / mini-game / agility",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Fitur antarmuka dan aktivitas harian pemain Aincrad, mulai dari pengiriman pesan jarak jauh (instant message), papan ketik hologram (holo-keyboard), pencatat misi (Quest Log), data peta, hingga perburuan bahan/EXP berulang (farming & grinding).",
    "relatedWikiSlug": null,
    "aliases": [
      "friend request / result window / instant message / Quest Log / holo-keyboard / map data / loot / farming / grinding / field / mini-game / agility",
      "friend request",
      "result window",
      "instant message",
      "Quest Log",
      "holo-keyboard",
      "map data",
      "loot",
      "farming",
      "grinding",
      "field",
      "mini-game",
      "agility"
    ],
    "sourceHash": "c10b46cfec63"
  },
  {
    "id": "flavor-modeling",
    "term": "flavor modeling",
    "originalTerm": "flavor modeling",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Sistem simulasi rasa makanan di SAO.",
    "relatedWikiSlug": null,
    "aliases": [
      "flavor modeling"
    ],
    "sourceHash": "9ea570ff5667"
  },
  {
    "id": "mode-pemilihan-target",
    "term": "mode pemilihan target",
    "originalTerm": "target selection mode",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Status UI saat memakai item pada objek lain.",
    "relatedWikiSlug": null,
    "aliases": [
      "target selection mode",
      "\"mode pemilihan target\"",
      "mode pemilihan target"
    ],
    "sourceHash": "b9a0898e819a"
  },
  {
    "id": "raid-raid-party",
    "term": "raid / raid party",
    "originalTerm": "raid / raid party",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Kelompok serbuan bos gabungan (maksimal 8 party / 48 orang).",
    "relatedWikiSlug": null,
    "aliases": [
      "raid / raid party",
      "raid",
      "raid party"
    ],
    "sourceHash": "a483c06089b6"
  },
  {
    "id": "skill-slot-rare-drop",
    "term": "Skill Slot & Rare Drop",
    "originalTerm": "skill slot / rare drop / item drop / strength",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Slot terbatas tempat pemain memasang kategori skill yang aktif dilatih (bertambah seiring kenaikan level), serta jarahan langka dari monster (rare drop).",
    "relatedWikiSlug": null,
    "aliases": [
      "skill slot / rare drop / item drop / strength",
      "skill slot",
      "rare drop",
      "item drop",
      "strength"
    ],
    "sourceHash": "58995b9643de"
  },
  {
    "id": "talwar",
    "term": "talwar",
    "originalTerm": "talwar",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Jenis pedang lengkung besar senjata bos lantai satu.",
    "relatedWikiSlug": null,
    "aliases": [
      "talwar"
    ],
    "sourceHash": "bbedcd298040"
  },
  {
    "id": "switch",
    "term": "Switch",
    "originalTerm": "Switch",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Taktik pertarungan tim khas SAO berupa pergantian posisi serang secara instan antaranggota party untuk menutup jeda post-motion dan memecah fokus monster.",
    "relatedWikiSlug": null,
    "aliases": [
      "Switch"
    ],
    "sourceHash": "4a5eeba457d0"
  },
  {
    "id": "pot",
    "term": "pot",
    "originalTerm": "pot",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Singkatan populer pemain untuk potion penyembuh.",
    "relatedWikiSlug": null,
    "aliases": [
      "pot"
    ],
    "sourceHash": "286913c35d13"
  },
  {
    "id": "tank",
    "term": "tank",
    "originalTerm": "tank / attacker / support / respawn",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Peran tempur & mekanik kemunculan ulang monster.",
    "relatedWikiSlug": null,
    "aliases": [
      "tank / attacker / support / respawn",
      "tank",
      "attacker",
      "support",
      "respawn"
    ],
    "sourceHash": "23338a75fcc0"
  },
  {
    "id": "kode-anti-kriminal",
    "term": "Kode Anti-Kriminal",
    "originalTerm": "anti-crime code",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Sistem perlindungan pemain di dalam area aman kota.",
    "relatedWikiSlug": null,
    "aliases": [
      "anti-crime code",
      "Kode Anti-Kriminal"
    ],
    "sourceHash": "00f9b083f83e"
  },
  {
    "id": "character-sheet",
    "term": "character sheet",
    "originalTerm": "character sheet",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Halaman data/status karakter pemain.",
    "relatedWikiSlug": null,
    "aliases": [
      "character sheet"
    ],
    "sourceHash": "b7c8e6790887"
  },
  {
    "id": "saving-throw",
    "term": "saving throw",
    "originalTerm": "saving throw",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Istilah RPG ujian ketahanan/penyelamatan.",
    "relatedWikiSlug": null,
    "aliases": [
      "saving throw"
    ],
    "sourceHash": "b6d3963ed5a3"
  },
  {
    "id": "kristal-teleportasi",
    "term": "kristal teleportasi",
    "originalTerm": "teleport crystal",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Item kristal mahal untuk pelarian instan.",
    "relatedWikiSlug": null,
    "aliases": [
      "teleport crystal",
      "kristal teleportasi"
    ],
    "sourceHash": "74ae057e9dcf"
  },
  {
    "id": "critical-hit",
    "term": "critical hit",
    "originalTerm": "critical hit / heater shield / buckler",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Istilah pertarungan & jenis perisai.",
    "relatedWikiSlug": null,
    "aliases": [
      "critical hit / heater shield / buckler",
      "critical hit",
      "heater shield",
      "buckler"
    ],
    "sourceHash": "069310f2a912"
  },
  {
    "id": "la-last-attack",
    "term": "LA / Last Attack",
    "originalTerm": "LA / Last Attack",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Serangan pemungkas pada bos (terkait last attack bonus).",
    "relatedWikiSlug": null,
    "aliases": [
      "LA / Last Attack",
      "LA",
      "Last Attack"
    ],
    "sourceHash": "18af74a7b59c"
  },
  {
    "id": "unique-item",
    "term": "unique item",
    "originalTerm": "unique item",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Item unik langka jatuhan bos.",
    "relatedWikiSlug": null,
    "aliases": [
      "unique item"
    ],
    "sourceHash": "9ea3eac66da3"
  },
  {
    "id": "kristal-penyembuh-kristal-pemulih-hp",
    "term": "kristal penyembuh / kristal pemulih HP",
    "originalTerm": "healing crystal",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Item kristal penyembuh instan di lantai-lantai atas.",
    "relatedWikiSlug": null,
    "aliases": [
      "healing crystal",
      "kristal penyembuh / kristal pemulih HP",
      "kristal penyembuh",
      "kristal pemulih HP"
    ],
    "sourceHash": "5e695e2995ed"
  },
  {
    "id": "damage-dealer",
    "term": "damage dealer",
    "originalTerm": "damage dealer / tank build / heal-over-time / pot rotation / Tumble / knockback",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Istilah peran, mekanik, & status pertarungan.",
    "relatedWikiSlug": null,
    "aliases": [
      "damage dealer / tank build / heal-over-time / pot rotation / Tumble / knockback",
      "damage dealer",
      "tank build",
      "heal-over-time",
      "pot rotation",
      "Tumble",
      "knockback"
    ],
    "sourceHash": "b5a2b17712f8"
  },
  {
    "id": "coat-of-midnight",
    "term": "Coat of Midnight",
    "originalTerm": "Coat of Midnight",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Mantel kulit hitam panjang (unique item dari LA bonus Illfang) milik Kirito.",
    "relatedWikiSlug": null,
    "aliases": [
      "Coat of Midnight"
    ],
    "sourceHash": "e8455e430e50"
  },
  {
    "id": "beater",
    "term": "Beater",
    "originalTerm": "Beater",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Gabungan beta tester + cheater; julukan yang diambil Kirito.",
    "relatedWikiSlug": null,
    "aliases": [
      "Beater"
    ],
    "sourceHash": "87257777d0d7"
  },
  {
    "id": "extra-skill",
    "term": "Extra Skill",
    "originalTerm": "Extra Skill",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kategori skill rahasia di luar daftar standar yang hanya dapat dibuka melalui syarat atau quest tersembunyi tertentu, seperti Martial Arts dan Meditation.",
    "relatedWikiSlug": null,
    "aliases": [
      "Extra Skill"
    ],
    "sourceHash": "a170af9638ca"
  },
  {
    "id": "immortal-object",
    "term": "immortal object",
    "originalTerm": "immortal object",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Objek tak dapat dihancurkan oleh sistem.",
    "relatedWikiSlug": null,
    "aliases": [
      "immortal object"
    ],
    "sourceHash": "fd3c4a0e7ebb"
  },
  {
    "id": "vendors-carpet",
    "term": "Vendor's Carpet",
    "originalTerm": "Vendor's Carpet",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Item karpet mahal untuk membuka lapak dagang/jasa di dalam kota.",
    "relatedWikiSlug": null,
    "aliases": [
      "Vendor's Carpet"
    ],
    "sourceHash": "ef7750389d25"
  },
  {
    "id": "iron-hammer",
    "term": "Iron Hammer",
    "originalTerm": "Iron Hammer",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Palu tempa besi tingkat lebih tinggi daripada Bronze Hammer milik NPC Urbus.",
    "relatedWikiSlug": null,
    "aliases": [
      "Iron Hammer"
    ],
    "sourceHash": "df4181e8459e"
  },
  {
    "id": "bronze-hammer",
    "term": "Bronze Hammer",
    "originalTerm": "Bronze Hammer",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Palu tempa perunggu yang digunakan pandai besi NPC di Urbus.",
    "relatedWikiSlug": null,
    "aliases": [
      "Bronze Hammer"
    ],
    "sourceHash": "0ec58213f049"
  },
  {
    "id": "hornet-boots",
    "term": "Hornet Boots",
    "originalTerm": "Hornet Boots",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sepatu bot berhak tajam milik Asuna.",
    "relatedWikiSlug": null,
    "aliases": [
      "Hornet Boots"
    ],
    "sourceHash": "abc97d5b1315"
  },
  {
    "id": "steel-plank",
    "term": "Steel Plank",
    "originalTerm": "Steel Plank",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Material upgrade senjata.",
    "relatedWikiSlug": null,
    "aliases": [
      "Steel Plank"
    ],
    "sourceHash": "b72a9e4825b2"
  },
  {
    "id": "windwasp-needle",
    "term": "Windwasp Needle",
    "originalTerm": "Windwasp Needle",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Material upgrade senjata (drop rate 8%).",
    "relatedWikiSlug": null,
    "aliases": [
      "Windwasp Needle"
    ],
    "sourceHash": "18bb0ada9f5b"
  },
  {
    "id": "drop-rate-upgrade",
    "term": "drop rate / upgrade",
    "originalTerm": "drop rate / upgrade",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Istilah sistem dan mekanik permainan dalam dunia Sword Art Online (drop rate / upgrade).",
    "relatedWikiSlug": null,
    "aliases": [
      "drop rate / upgrade",
      "drop rate",
      "upgrade"
    ],
    "sourceHash": "43d5dfe705c4"
  },
  {
    "id": "player-skill-build",
    "term": "player skill / build",
    "originalTerm": "player skill / build",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Kemampuan teknis pemain & spesialisasi karakter.",
    "relatedWikiSlug": null,
    "aliases": [
      "player skill / build",
      "player skill",
      "build"
    ],
    "sourceHash": "2a05b08516ac"
  },
  {
    "id": "shortcake",
    "term": "shortcake",
    "originalTerm": "shortcake",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kue krim manis khas restoran NPC di Urbus dari susu sapi raksasa.",
    "relatedWikiSlug": null,
    "aliases": [
      "shortcake"
    ],
    "sourceHash": "67d37a19a47a"
  },
  {
    "id": "tremble-shortcake",
    "term": "Tremble Shortcake",
    "originalTerm": "Tremble Shortcake",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kue shortcake krim melimpah khas restoran NPC di Urbus dari susu Trembling Cow; memberi buff keberuntungan 15 menit.",
    "relatedWikiSlug": null,
    "aliases": [
      "Tremble Shortcake"
    ],
    "sourceHash": "af87a37a8626"
  },
  {
    "id": "log-in",
    "term": "log in",
    "originalTerm": "log in",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Masuk ke server gim.",
    "relatedWikiSlug": null,
    "aliases": [
      "log in"
    ],
    "sourceHash": "9c47d140747e"
  },
  {
    "id": "taste-engine",
    "term": "taste engine",
    "originalTerm": "taste engine",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Mesin simulasi rasa dalam gim.",
    "relatedWikiSlug": null,
    "aliases": [
      "taste engine"
    ],
    "sourceHash": "79e84d43e6be"
  },
  {
    "id": "buff",
    "term": "buff",
    "originalTerm": "buff",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Efek peningkatan status sementara.",
    "relatedWikiSlug": null,
    "aliases": [
      "buff"
    ],
    "sourceHash": "a80fb2587f97"
  },
  {
    "id": "guards-rapier",
    "term": "Guard's Rapier",
    "originalTerm": "Guard's Rapier",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Rapier satu tingkat di bawah Wind Fleuret.",
    "relatedWikiSlug": null,
    "aliases": [
      "Guard's Rapier"
    ],
    "sourceHash": "97d7cd484c4b"
  },
  {
    "id": "jendela-trade",
    "term": "Jendela Trade & Menu Pop-Up",
    "originalTerm": "trade window / pop-up menu",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Antarmuka transaksi resmi antar pemain untuk menukar item maupun Cor secara aman tanpa risiko pencurian, serta menu pintas kontekstual pada objek gim.",
    "relatedWikiSlug": null,
    "aliases": [
      "trade window / pop-up menu",
      "trade window",
      "pop-up menu",
      "jendela trade / menu pop-up",
      "jendela trade",
      "menu pop-up"
    ],
    "sourceHash": "1f8e2b9012a5"
  },
  {
    "id": "abandoned",
    "term": "Abandoned",
    "originalTerm": "Abandoned",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Status item yang ditinggalkan di tanah hingga durability-nya menyusut perlahan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Abandoned"
    ],
    "sourceHash": "688bc0af983e"
  },
  {
    "id": "disarm-weapon-snatching",
    "term": "disarm / weapon-snatching",
    "originalTerm": "disarm / weapon-snatching",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Serangan pelucutan senjata & perampasan senjata oleh monster.",
    "relatedWikiSlug": null,
    "aliases": [
      "disarm / weapon-snatching",
      "disarm",
      "weapon-snatching"
    ],
    "sourceHash": "6c99a174c372"
  },
  {
    "id": "enchantment",
    "term": "enchantment",
    "originalTerm": "enchantment / gold / gremlin / scimitar",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Istilah RPG, makhluk penjarah dungeon, & jenis pedang lengkung.",
    "relatedWikiSlug": null,
    "aliases": [
      "enchantment / gold / gremlin / scimitar",
      "enchantment",
      "gold",
      "gremlin",
      "scimitar"
    ],
    "sourceHash": "c1a6fb029844"
  },
  {
    "id": "pale-edge",
    "term": "Pale Edge",
    "originalTerm": "Pale Edge",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Scimitar ber-upgrade tinggi milik Lind (meraih last attack pada Bullbous Bow).",
    "relatedWikiSlug": null,
    "aliases": [
      "Pale Edge"
    ],
    "sourceHash": "478599de42a9"
  },
  {
    "id": "mighty-straps-of-leather",
    "term": "Mighty Straps of Leather",
    "originalTerm": "Mighty Straps of Leather",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Zirah tali kulit penambah strength berpertahanan tinggi dari peti labirin lantai dua (bagian dada terbuka).",
    "relatedWikiSlug": null,
    "aliases": [
      "Mighty Straps of Leather"
    ],
    "sourceHash": "a86c540cc24c"
  },
  {
    "id": "stout-brand",
    "term": "Stout Brand",
    "originalTerm": "Stout Brand",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Broadsword satu tangan langka milik Shivata (daya serang tinggi, pelindung buku jari besar).",
    "relatedWikiSlug": null,
    "aliases": [
      "Stout Brand"
    ],
    "sourceHash": "b72cc1dd27e3"
  },
  {
    "id": "bakpao-taran",
    "term": "Bakpao Taran",
    "originalTerm": "Taran Steamed Bun",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Jajanan bakpao hangat khas Taran berisi krim kustard dan buah asam-manis mirip stroberi.",
    "relatedWikiSlug": null,
    "aliases": [
      "Taran Steamed Bun",
      "\"Bakpao Taran\"",
      "Bakpao Taran"
    ],
    "sourceHash": "9fb1c4aa77a6"
  },
  {
    "id": "skill-mod",
    "term": "skill mod",
    "originalTerm": "skill mod / mod / sub-skill / Snatch",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Modifikasi skill, skill sekunder, & kemampuan perampasan senjata.",
    "relatedWikiSlug": null,
    "aliases": [
      "skill mod / mod / sub-skill / Snatch",
      "skill mod",
      "mod",
      "sub-skill",
      "Snatch"
    ],
    "sourceHash": "0affd8bd7621"
  },
  {
    "id": "chakram",
    "term": "Chakram",
    "originalTerm": "Chakram",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Subkategori senjata lempar melingkar bergagang kulit (~20 cm) yang kembali otomatis seperti bumerang; butuh Throwing Knife + Martial Arts.",
    "relatedWikiSlug": null,
    "aliases": [
      "Chakram"
    ],
    "sourceHash": "e669d73f5b7f"
  },
  {
    "id": "kristal-pemurnian",
    "term": "kristal pemurnian",
    "originalTerm": "purification crystal",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Item kristal penawar debuff di lantai-lantai atas.",
    "relatedWikiSlug": null,
    "aliases": [
      "purification crystal",
      "kristal pemurnian"
    ],
    "sourceHash": "030319fd416f"
  },
  {
    "id": "berserk",
    "term": "berserk",
    "originalTerm": "berserk / nerf / brass knuckles",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Status amukan bos, istilah penyeimbangan gim, & senjata buku jari kuningan.",
    "relatedWikiSlug": null,
    "aliases": [
      "berserk / nerf / brass knuckles",
      "berserk",
      "nerf",
      "brass knuckles"
    ],
    "sourceHash": "5af16120db4e"
  },
  {
    "id": "pker-roleplay",
    "term": "PKer / roleplay",
    "originalTerm": "PKer / roleplay",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pelaku PK (player killer) & bermain peran di MMO.",
    "relatedWikiSlug": null,
    "aliases": [
      "PKer / roleplay",
      "PKer",
      "roleplay"
    ],
    "sourceHash": "583d1b9e3544"
  },
  {
    "id": "quest-karma-baik",
    "term": "quest karma baik",
    "originalTerm": "good karma quest",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Quest untuk memulihkan Color Cursor jingga kembali menjadi hijau.",
    "relatedWikiSlug": null,
    "aliases": [
      "good karma quest",
      "quest karma baik"
    ],
    "sourceHash": "e8d956f12b35"
  },
  {
    "id": "demihuman",
    "term": "demihuman",
    "originalTerm": "demihuman",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Makhluk setengah manusia seperti Kobold dan Taurus.",
    "relatedWikiSlug": null,
    "aliases": [
      "demihuman"
    ],
    "sourceHash": "b6feeb6081ed"
  },
  {
    "id": "character-build",
    "term": "character build",
    "originalTerm": "character build",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Susunan karakter pemain.",
    "relatedWikiSlug": null,
    "aliases": [
      "character build"
    ],
    "sourceHash": "7fe99dcc45fd"
  },
  {
    "id": "event-log",
    "term": "event log",
    "originalTerm": "event log",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Catatan kejadian/log sistem.",
    "relatedWikiSlug": null,
    "aliases": [
      "event log"
    ],
    "sourceHash": "6d4af6d2dab3"
  },
  {
    "id": "spawn-rate",
    "term": "spawn rate",
    "originalTerm": "spawn rate",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Tingkat kemunculan monster.",
    "relatedWikiSlug": null,
    "aliases": [
      "spawn rate"
    ],
    "sourceHash": "c996fb14de14"
  },
  {
    "id": "longsword",
    "term": "longsword",
    "originalTerm": "longsword / saber / kite shield",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Jenis senjata pedang & perisai.",
    "relatedWikiSlug": null,
    "aliases": [
      "longsword / saber / kite shield",
      "longsword",
      "saber",
      "kite shield"
    ],
    "sourceHash": "8a80881b5723"
  },
  {
    "id": "forest-elf",
    "term": "forest elf",
    "originalTerm": "forest elf / dark elf / elf",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Ras elf hutan & elf gelap di lantai tiga ke atas.",
    "relatedWikiSlug": null,
    "aliases": [
      "forest elf / dark elf / elf",
      "forest elf",
      "dark elf",
      "elf"
    ],
    "sourceHash": "8d20a9578766"
  },
  {
    "id": "campaign-quest",
    "term": "campaign quest",
    "originalTerm": "campaign quest",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Quest kampanye besar lintas lantai.",
    "relatedWikiSlug": null,
    "aliases": [
      "campaign quest"
    ],
    "sourceHash": "ddfb56b8c6ff"
  },
  {
    "id": "perang-elf",
    "term": "Perang Elf",
    "originalTerm": "Elf War",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Nama campaign quest konflik dark elf vs. forest elf lintas lantai 3–9.",
    "relatedWikiSlug": null,
    "aliases": [
      "Elf War",
      "Perang Elf"
    ],
    "sourceHash": "3d9c2adf7c46"
  },
  {
    "id": "kunci-giok",
    "term": "Kunci Giok",
    "originalTerm": "\"Jade Key\"",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Nama quest pembuka kampanye elf sekaligus kunci batu hijau pertama menuju Tempat Suci.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Jade Key\"",
      "Jade Key",
      "\"Kunci Giok\"",
      "Kunci Giok"
    ],
    "sourceHash": "dec1601419af"
  },
  {
    "id": "mantra-penenggelam-hutan",
    "term": "Mantra Penenggelam Hutan",
    "originalTerm": "Forest-Sinking charm",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Mantra penyembunyi perkemahan kaum dark elf di Hutan Kabut Bergoyang (charm -> mantra).",
    "relatedWikiSlug": null,
    "aliases": [
      "Forest-Sinking charm",
      "Mantra Penenggelam Hutan"
    ],
    "sourceHash": "3729c2b1244e"
  },
  {
    "id": "glaive",
    "term": "glaive",
    "originalTerm": "glaive",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Senjata tombak berbilah lebar yang dipakai penjaga dark elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "glaive"
    ],
    "sourceHash": "08a1c2a63ceb"
  },
  {
    "id": "event-mob",
    "term": "event mob",
    "originalTerm": "event mob",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Mob khusus terkait event/quest berkursor kuning.",
    "relatedWikiSlug": null,
    "aliases": [
      "event mob"
    ],
    "sourceHash": "86b91d289dfa"
  },
  {
    "id": "membasmi-para-laba-laba",
    "term": "Membasmi Para Laba-Laba",
    "originalTerm": "\"Vanquishing the Spiders\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Bab kedua campaign quest dark elf di lantai tiga.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Vanquishing the Spiders\"",
      "Vanquishing the Spiders",
      "\"Membasmi Para Laba-Laba\"",
      "Membasmi Para Laba-Laba"
    ],
    "sourceHash": "3b82ee36b006"
  },
  {
    "id": "tulis-mistik",
    "term": "Tulis Mistik",
    "originalTerm": "Mystic Scribing",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Sebutan kaum elf untuk jendela menu dan inventori milik pemain.",
    "relatedWikiSlug": null,
    "aliases": [
      "Mystic Scribing",
      "Tulis Mistik"
    ],
    "sourceHash": "fae7af9c79e8"
  },
  {
    "id": "kode-anti-pelecehan",
    "term": "Kode Anti-Pelecehan",
    "originalTerm": "harassment code / anti-harassment code",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Sistem perlindungan terhadap perilaku tidak pantas.",
    "relatedWikiSlug": null,
    "aliases": [
      "harassment code / anti-harassment code",
      "harassment code",
      "anti-harassment code",
      "Kode Anti-Pelecehan"
    ],
    "sourceHash": "323b499e63b6"
  },
  {
    "id": "argentium-ingot",
    "term": "Argentium Ingot",
    "originalTerm": "Argentium Ingot",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Ingot inti perak langka hasil peleburan Wind Fleuret +5 milik Asuna.",
    "relatedWikiSlug": null,
    "aliases": [
      "Argentium Ingot"
    ],
    "sourceHash": "69d8669bfef2"
  },
  {
    "id": "plain-rapier",
    "term": "Plain Rapier",
    "originalTerm": "Plain Rapier",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Rapier pemula tingkat dasar.",
    "relatedWikiSlug": null,
    "aliases": [
      "Plain Rapier"
    ],
    "sourceHash": "b880f90377fc"
  },
  {
    "id": "chivalric-rapier",
    "term": "Chivalric Rapier",
    "originalTerm": "Chivalric Rapier",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Rapier mahakarya milik Asuna buatan pandai besi dark elf (15 kali batas upgrade, setara lantai 5–6; kini di-upgrade ke +7, sisa 8 kesempatan).",
    "relatedWikiSlug": null,
    "aliases": [
      "Chivalric Rapier"
    ],
    "sourceHash": "9d2d8c244dd6"
  },
  {
    "id": "critter",
    "term": "critter",
    "originalTerm": "critter / ooze / leveling / hide rate / taunt skill / hate / monster drop / dropped loot / ingot / mithril / oatmeal",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Istilah gim, makhluk (juga julukan peneliti/fanatik critical hit era beta untuk critter), material, & makanan asing.",
    "relatedWikiSlug": null,
    "aliases": [
      "critter / ooze / leveling / hide rate / taunt skill / hate / monster drop / dropped loot / ingot / mithril / oatmeal",
      "critter",
      "ooze",
      "leveling",
      "hide rate",
      "taunt skill",
      "hate",
      "monster drop",
      "dropped loot",
      "ingot",
      "mithril",
      "oatmeal"
    ],
    "sourceHash": "474d1a31b014"
  },
  {
    "id": "pvp",
    "term": "PvP",
    "originalTerm": "PvP",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Player versus Player.",
    "relatedWikiSlug": null,
    "aliases": [
      "PvP"
    ],
    "sourceHash": "5706b84fbf0f"
  },
  {
    "id": "confusion",
    "term": "Confusion",
    "originalTerm": "Confusion",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Efek status kebingungan dalam RPG.",
    "relatedWikiSlug": null,
    "aliases": [
      "Confusion"
    ],
    "sourceHash": "2e77cb433790"
  },
  {
    "id": "damage-per-second-dps",
    "term": "damage per second / DPS",
    "originalTerm": "damage per second / DPS",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Laju damage per detik.",
    "relatedWikiSlug": null,
    "aliases": [
      "damage per second / DPS",
      "damage per second",
      "DPS"
    ],
    "sourceHash": "fc1361ca4bef"
  },
  {
    "id": "mistmoon-cloak",
    "term": "Mistmoon Cloak",
    "originalTerm": "Mistmoon Cloak",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Jubah bermantra penyembunyi (Hiding 95%) milik Kizmel yang paling ampuh saat senja dan fajar.",
    "relatedWikiSlug": null,
    "aliases": [
      "Mistmoon Cloak"
    ],
    "sourceHash": "820624ccdf43"
  },
  {
    "id": "persembahan-bunga",
    "term": "Persembahan Bunga",
    "originalTerm": "\"The Flower Offering\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Bab ketiga campaign quest dark elf lantai tiga.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"The Flower Offering\"",
      "The Flower Offering",
      "\"Persembahan Bunga\"",
      "Persembahan Bunga"
    ],
    "sourceHash": "e4f42f6a3f5e"
  },
  {
    "id": "perintah-darurat",
    "term": "Perintah Darurat",
    "originalTerm": "\"Emergency Orders\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Bab keempat campaign quest dark elf lantai tiga.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Emergency Orders\"",
      "Emergency Orders",
      "\"Perintah Darurat\"",
      "Perintah Darurat"
    ],
    "sourceHash": "82efd6a2ccf9"
  },
  {
    "id": "prajurit-yang-hilang",
    "term": "Prajurit yang Hilang",
    "originalTerm": "\"The Missing Soldier\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Bab kelima campaign quest dark elf lantai tiga.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"The Missing Soldier\"",
      "The Missing Soldier",
      "\"Prajurit yang Hilang\"",
      "Prajurit yang Hilang"
    ],
    "sourceHash": "99e7b9591769"
  },
  {
    "id": "exp-bar",
    "term": "EXP bar",
    "originalTerm": "EXP bar",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Bilah experience points.",
    "relatedWikiSlug": null,
    "aliases": [
      "EXP bar"
    ],
    "sourceHash": "16a17da58d66"
  },
  {
    "id": "penyusupan",
    "term": "Penyusupan",
    "originalTerm": "\"Infiltration\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Bab keenam campaign quest dark elf di lantai tiga (mencuri surat perintah dari perkemahan forest elf).",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Infiltration\"",
      "Infiltration",
      "\"Penyusupan\"",
      "Penyusupan"
    ],
    "sourceHash": "a0da23da225a"
  },
  {
    "id": "harsh-hatchet",
    "term": "Harsh Hatchet",
    "originalTerm": "Harsh Hatchet",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Kapak satu tangan utama milik Morte (di-upgrade +6 Heaviness, bergagang pasak persegi).",
    "relatedWikiSlug": null,
    "aliases": [
      "Harsh Hatchet"
    ],
    "sourceHash": "f53bbdca790f"
  },
  {
    "id": "mode-tuntas-penuh",
    "term": "mode tuntas penuh",
    "originalTerm": "full-finish mode / half-finish mode / first-strike mode",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Tiga mode sistem duel satu lawan satu di SAO.",
    "relatedWikiSlug": null,
    "aliases": [
      "full-finish mode / half-finish mode / first-strike mode",
      "full-finish mode",
      "half-finish mode",
      "first-strike mode",
      "mode tuntas penuh / mode tuntas separuh / mode pukulan pertama",
      "mode tuntas penuh",
      "mode tuntas separuh",
      "mode pukulan pertama"
    ],
    "sourceHash": "4e35815f7e3b"
  },
  {
    "id": "numb-dagger",
    "term": "Numb Dagger",
    "originalTerm": "Numb Dagger",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Belati melengkung rare drop dari minotaur labirin lantai dua berpeluang menimbulkan stun (senjata Joe).",
    "relatedWikiSlug": null,
    "aliases": [
      "Numb Dagger"
    ],
    "sourceHash": "ae2676b9e3b9"
  },
  {
    "id": "mengumpulkan-kupu-kupu",
    "term": "Mengumpulkan Kupu-Kupu",
    "originalTerm": "\"Butterfly Collection\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Bab ketujuh campaign quest dark elf lantai tiga.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Butterfly Collection\"",
      "Butterfly Collection",
      "\"Mengumpulkan Kupu-Kupu\"",
      "Mengumpulkan Kupu-Kupu"
    ],
    "sourceHash": "e000cf3c6ac8"
  },
  {
    "id": "pohon-roh-barat",
    "term": "Pohon Roh Barat",
    "originalTerm": "\"The Western Spirit Tree\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Bab kedelapan campaign quest dark elf lantai tiga (spirit tree -> pohon roh).",
    "relatedWikiSlug": null,
    "aliases": [
      "\"The Western Spirit Tree\"",
      "The Western Spirit Tree",
      "\"Pohon Roh Barat\"",
      "Pohon Roh Barat"
    ],
    "sourceHash": "5a9cac7b2383"
  },
  {
    "id": "pengejaran",
    "term": "Pengejaran",
    "originalTerm": "\"Pursuit\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Bab kesembilan campaign quest dark elf lantai tiga.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Pursuit\"",
      "Pursuit",
      "\"Pengejaran\"",
      "Pengejaran"
    ],
    "sourceHash": "dd3674b90893"
  },
  {
    "id": "merebut-kembali-kunci",
    "term": "Merebut Kembali Kunci",
    "originalTerm": "\"Retrieving the Key\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Bab kesepuluh sekaligus penutup campaign quest lantai tiga.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Retrieving the Key\"",
      "Retrieving the Key",
      "\"Merebut Kembali Kunci\"",
      "Merebut Kembali Kunci"
    ],
    "sourceHash": "9e04a5ee99ee"
  },
  {
    "id": "flavor-text",
    "term": "flavor text",
    "originalTerm": "flavor text",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Teks deskripsi latar pada item RPG.",
    "relatedWikiSlug": null,
    "aliases": [
      "flavor text"
    ],
    "sourceHash": "bad2b692c034"
  },
  {
    "id": "pop-rate",
    "term": "pop rate",
    "originalTerm": "pop rate",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Tingkat kemunculan monster.",
    "relatedWikiSlug": null,
    "aliases": [
      "pop rate"
    ],
    "sourceHash": "9055020afeea"
  },
  {
    "id": "crystal-bottle-of-kalesoh",
    "term": "Crystal Bottle of Kales'Oh",
    "originalTerm": "Crystal Bottle of Kales'Oh",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Rare item jatuhan Forest Elven Hallowed Knight yang dapat menyimpan proficiency suatu skill (hingga batas 1.000).",
    "relatedWikiSlug": null,
    "aliases": [
      "Crystal Bottle of Kales'Oh"
    ],
    "sourceHash": "1135f9849424"
  },
  {
    "id": "proficiency",
    "term": "proficiency",
    "originalTerm": "proficiency",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Tingkat kemahiran/penguasaan suatu skill.",
    "relatedWikiSlug": null,
    "aliases": [
      "proficiency"
    ],
    "sourceHash": "024ff490e4de"
  },
  {
    "id": "pembuat-kapal-dari-masa-silam",
    "term": "Pembuat Kapal dari Masa Silam",
    "originalTerm": "\"Shipwright of Yore\"",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Quest pertama di lantai empat untuk membuat perahu/gondola sendiri.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Shipwright of Yore\"",
      "Shipwright of Yore",
      "\"Pembuat Kapal dari Masa Silam\"",
      "Pembuat Kapal dari Masa Silam"
    ],
    "sourceHash": "96ccc5d7bbab"
  },
  {
    "id": "noblewood-core",
    "term": "Noblewood Core",
    "originalTerm": "Noblewood Core",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Bahan kayu berkualitas mewah dari pohon besar di hutan tenggara Rovia.",
    "relatedWikiSlug": null,
    "aliases": [
      "Noblewood Core"
    ],
    "sourceHash": "7cef0ecdefd2"
  },
  {
    "id": "completionist",
    "term": "completionist",
    "originalTerm": "completionist / pre-effect / pop",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Istilah RPG & mekanik gim.",
    "relatedWikiSlug": null,
    "aliases": [
      "completionist / pre-effect / pop",
      "completionist",
      "pre-effect",
      "pop"
    ],
    "sourceHash": "630c18a03df2"
  },
  {
    "id": "tilnel-2",
    "term": "Tilnel",
    "originalTerm": "Tilnel (gondola)",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Gondola pribadi dua penumpang putih gading & hijau hutan milik Kirito dan Asuna (dinamai dari mendiang adik Kizmel).",
    "relatedWikiSlug": null,
    "aliases": [
      "Tilnel (gondola)",
      "Tilnel"
    ],
    "sourceHash": "42aa93af0835"
  },
  {
    "id": "legendary-bear-fat",
    "term": "Legendary Bear Fat",
    "originalTerm": "Legendary Bear Fat",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Item lemak kualitas terbaik jatuhan Magnatherium untuk pelapis kedap air kapal.",
    "relatedWikiSlug": null,
    "aliases": [
      "Legendary Bear Fat"
    ],
    "sourceHash": "72c88248242d"
  },
  {
    "id": "fire-bears-horn",
    "term": "Fire-Bear's Horn",
    "originalTerm": "Fire-Bear's Horn / Fire-Bear's Palm / Fire-Bear Claw / Fire-Bear Pelt",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Item material jarahan Magnatherium (tanduknya dipasang sebagai penabrak opsional Tilnel).",
    "relatedWikiSlug": null,
    "aliases": [
      "Fire-Bear's Horn / Fire-Bear's Palm / Fire-Bear Claw / Fire-Bear Pelt",
      "Fire-Bear's Horn",
      "Fire-Bear's Palm",
      "Fire-Bear Claw",
      "Fire-Bear Pelt"
    ],
    "sourceHash": "d3fdeef4be06"
  },
  {
    "id": "immobile-object",
    "term": "Immobile Object",
    "originalTerm": "Immobile Object / sleep log-out / bitt / studded armor / studded leather / plated leather / gratin / mantelpiece",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Istilah sistem, pelayaran, zirah, & asing.",
    "relatedWikiSlug": null,
    "aliases": [
      "Immobile Object / sleep log-out / bitt / studded armor / studded leather / plated leather / gratin / mantelpiece",
      "Immobile Object",
      "sleep log-out",
      "bitt",
      "studded armor",
      "studded leather",
      "plated leather",
      "gratin",
      "mantelpiece"
    ],
    "sourceHash": "e371c37cf8f4"
  },
  {
    "id": "argyros-sheet",
    "term": "Argyro's Sheet",
    "originalTerm": "Argyro's Sheet",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Item kain sutra laba-laba air kelabu keperakan yang menyembunyikan objek di lingkungan perairan (durability turun ~10% per 5 menit).",
    "relatedWikiSlug": null,
    "aliases": [
      "Argyro's Sheet"
    ],
    "sourceHash": "3db277776c6e"
  },
  {
    "id": "great-crab-shell",
    "term": "Great Crab Shell",
    "originalTerm": "Great Crab Shell / Great Crab Leg Meat / Great Crab Claw Meat",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Item material & bahan makanan kelas D jatuhan Scuttle Crab.",
    "relatedWikiSlug": null,
    "aliases": [
      "Great Crab Shell / Great Crab Leg Meat / Great Crab Claw Meat",
      "Great Crab Shell",
      "Great Crab Leg Meat",
      "Great Crab Claw Meat"
    ],
    "sourceHash": "4afce3599eb5"
  },
  {
    "id": "pequod",
    "term": "Pequod",
    "originalTerm": "Pequod",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Gondola cokelat 4 penumpang milik tim Agil (dinamai dari kapal Kapten Ahab).",
    "relatedWikiSlug": null,
    "aliases": [
      "Pequod"
    ],
    "sourceHash": "4bc17bedfbfd"
  },
  {
    "id": "leviathan",
    "term": "Leviathan",
    "originalTerm": "Leviathan",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Gondola induk 10 penumpang berwarna biru berpelengkap gong milik DKB.",
    "relatedWikiSlug": null,
    "aliases": [
      "Leviathan"
    ],
    "sourceHash": "66d22060ef23"
  },
  {
    "id": "unleash",
    "term": "Unleash",
    "originalTerm": "Unleash",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Gondola induk 6 penumpang berwarna hijau lumut milik ALS.",
    "relatedWikiSlug": null,
    "aliases": [
      "Unleash"
    ],
    "sourceHash": "edde11fe05a3"
  },
  {
    "id": "kunci-lapis",
    "term": "Kunci Lapis",
    "originalTerm": "\"Lapis Key\"",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Kunci rahasia kedua berwarna biru laut di dungeon bawah air lantai empat.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Lapis Key\"",
      "Lapis Key",
      "\"Kunci Lapis\"",
      "Kunci Lapis"
    ],
    "sourceHash": "e13da0989a43"
  },
  {
    "id": "tulis-jauh",
    "term": "Tulis Jauh",
    "originalTerm": "Farscribing",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Sebutan kaum elf untuk instant message pemain.",
    "relatedWikiSlug": null,
    "aliases": [
      "Farscribing",
      "Tulis Jauh"
    ],
    "sourceHash": "1753fbff5dfb"
  },
  {
    "id": "sigil-of-lyusula",
    "term": "Sigil of Lyusula",
    "originalTerm": "Sigil of Lyusula",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Cincin perak berukir tanduk & scimitar pemberian Viscount Yofilis (+1 agility, bonus proficiency skill, jaminan perlindungan prajurit Lyusula).",
    "relatedWikiSlug": null,
    "aliases": [
      "Sigil of Lyusula"
    ],
    "sourceHash": "48011c14aa20"
  },
  {
    "id": "benteng-di-atas-danau",
    "term": "Benteng di Atas Danau",
    "originalTerm": "\"Laketop Fortress\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Quest pertahanan Kastel Yofel lanjutan dari \"Pembuat Kapal dari Masa Silam\".",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Laketop Fortress\"",
      "Laketop Fortress",
      "\"Benteng di Atas Danau\"",
      "Benteng di Atas Danau"
    ],
    "sourceHash": "f48f5257b7ea"
  },
  {
    "id": "tangkisan-dua-tangan",
    "term": "tangkisan dua tangan",
    "originalTerm": "two-handed block",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Teknik menahan serangan pada sisi datar bilah dengan bantuan tangan bebas (risiko durability >2× & patah).",
    "relatedWikiSlug": null,
    "aliases": [
      "two-handed block",
      "\"tangkisan dua tangan\"",
      "tangkisan dua tangan"
    ],
    "sourceHash": "f3bb36995610"
  },
  {
    "id": "elven-stout-sword",
    "term": "Elven Stout Sword",
    "originalTerm": "Elven Stout Sword",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Longsword buatan kaum elf jatuhan Forest Elven Inferior Knight lantai empat yang sempat dipakai Kirito menggantikan Anneal Blade +8 sebelum beralih ke Sword of Eventide.",
    "relatedWikiSlug": null,
    "aliases": [
      "Elven Stout Sword"
    ],
    "sourceHash": "c8408c944fa2"
  },
  {
    "id": "fossilwood-branch-fossilwood",
    "term": "Fossilwood Branch / Fossilwood",
    "originalTerm": "Fossilwood Branch / Fossilwood",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Harvesting item berupa ranting kayu membatu dari lantai bawah yang terbakar lama dengan nyala api kehijauan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Fossilwood Branch / Fossilwood",
      "Fossilwood Branch",
      "Fossilwood"
    ],
    "sourceHash": "b3648d59ef9b"
  },
  {
    "id": "duel-pk-dpk-provokasi-pk-ppk",
    "term": "duel PK (DPK) / provokasi PK (PPK)",
    "originalTerm": "duel PK (DPK) / provocation PK (PPK)",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Varian metode PK legal melalui duel dan manipulasi/adu domba antar pemain (melengkapi MPK).",
    "relatedWikiSlug": null,
    "aliases": [
      "duel PK (DPK) / provocation PK (PPK)",
      "duel PK (DPK)",
      "provocation PK (PPK)",
      "duel PK (DPK) / provokasi PK (PPK)",
      "provokasi PK (PPK)"
    ],
    "sourceHash": "afb8b9a33ac5"
  },
  {
    "id": "duel-timer",
    "term": "duel timer",
    "originalTerm": "duel timer / harvesting item / subroutine / Todestrieb / rooibos / shinai",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Istilah gim, teknis, dan kata asing.",
    "relatedWikiSlug": null,
    "aliases": [
      "duel timer / harvesting item / subroutine / Todestrieb / rooibos / shinai",
      "duel timer",
      "harvesting item",
      "subroutine",
      "Todestrieb",
      "rooibos",
      "shinai"
    ],
    "sourceHash": "0fafa03de26d"
  },
  {
    "id": "karl-coin",
    "term": "Karl Coin",
    "originalTerm": "Karl Coin",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Koin relik kuno (tembaga/perak/emas) berlambang dua pohon berdampingan di Karluin; dapat ditukar menjadi Cor di pedagang NPC.",
    "relatedWikiSlug": null,
    "aliases": [
      "Karl Coin"
    ],
    "sourceHash": "e09f8e61b91d"
  },
  {
    "id": "ficklewine",
    "term": "ficklewine",
    "originalTerm": "ficklewine",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Anggur khas Blink & Brink yang jenisnya berubah acak setiap dituang (red, white, rosé, manis, dry, atau sparkling).",
    "relatedWikiSlug": null,
    "aliases": [
      "ficklewine"
    ],
    "sourceHash": "b7e169651c62"
  },
  {
    "id": "tar-blue-blueberry",
    "term": "tar blue-blueberry",
    "originalTerm": "blue-blueberry tart",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Hidangan penutup terbatas di Blink & Brink (30 porsi/hari, 1 per pelanggan, makan di tempat); memberi buff pendeteksi relik selama 1 jam di dalam & bawah Karluin.",
    "relatedWikiSlug": null,
    "aliases": [
      "blue-blueberry tart",
      "tar blue-blueberry"
    ],
    "sourceHash": "1cb29ece45b4"
  },
  {
    "id": "minimap",
    "term": "minimap",
    "originalTerm": "minimap / maintenance / rolling maintenance / cluster / software / hardware",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Istilah UI gim & teknis server.",
    "relatedWikiSlug": null,
    "aliases": [
      "minimap / maintenance / rolling maintenance / cluster / software / hardware",
      "minimap",
      "maintenance",
      "rolling maintenance",
      "cluster",
      "software",
      "hardware"
    ],
    "sourceHash": "320843651b79"
  },
  {
    "id": "sword-of-eventide",
    "term": "Sword of Eventide",
    "originalTerm": "Sword of Eventide",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pedang lurus satu tangan pilihan Kirito dari peti hadiah Viscount Yofilis (+7 AGI, kini di-upgrade ke +3: +2 Accuracy, +1 Durability; menggantikan Elven Stout Sword).",
    "relatedWikiSlug": null,
    "aliases": [
      "Sword of Eventide"
    ],
    "sourceHash": "5253fbdc335c"
  },
  {
    "id": "ring-of-candlelight",
    "term": "Ring of Candlelight",
    "originalTerm": "Ring of Candlelight",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Cincin relik perak berbatu kuning berefek Candlepower yang dipakai Asuna di jari tengah kanan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ring of Candlelight"
    ],
    "sourceHash": "8f639496f7da"
  },
  {
    "id": "jenny-kecil-yang-hilang",
    "term": "Jenny Kecil yang Hilang",
    "originalTerm": "\"Little Lost Jenny\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Quest katakombe lantai lima (mencari hewan peliharaan yang hilang).",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Little Lost Jenny\"",
      "Little Lost Jenny",
      "\"Jenny Kecil yang Hilang\"",
      "Jenny Kecil yang Hilang"
    ],
    "sourceHash": "46c30adc7b56"
  },
  {
    "id": "kolektor-tanpa-selera",
    "term": "Kolektor Tanpa Selera",
    "originalTerm": "\"The Tasteless Collector\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Quest katakombe lantai lima (mencari jenis relik tertentu).",
    "relatedWikiSlug": null,
    "aliases": [
      "\"The Tasteless Collector\"",
      "The Tasteless Collector",
      "\"Kolektor Tanpa Selera\"",
      "Kolektor Tanpa Selera"
    ],
    "sourceHash": "09a5fd05c555"
  },
  {
    "id": "ratapan-tiga-puluh-tahun",
    "term": "Ratapan Tiga Puluh Tahun",
    "originalTerm": "\"Thirty-Year Lament\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Quest katakombe lantai lima (menemukan roh jahat yang bergentayangan).",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Thirty-Year Lament\"",
      "Thirty-Year Lament",
      "\"Ratapan Tiga Puluh Tahun\"",
      "Ratapan Tiga Puluh Tahun"
    ],
    "sourceHash": "cfa13d9babbb"
  },
  {
    "id": "auction-house",
    "term": "auction house",
    "originalTerm": "auction house / waterlogged / spoiler",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Istilah MMO, efek status zirah basah, & kata asing.",
    "relatedWikiSlug": null,
    "aliases": [
      "auction house / waterlogged / spoiler",
      "auction house",
      "waterlogged",
      "spoiler"
    ],
    "sourceHash": "6e6fd10f7fac"
  },
  {
    "id": "astral",
    "term": "Astral",
    "originalTerm": "Astral",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Kategori monster undead tanpa tubuh padat seperti specter dan wraith.",
    "relatedWikiSlug": null,
    "aliases": [
      "Astral"
    ],
    "sourceHash": "30bf3844fe2b"
  },
  {
    "id": "living-dead",
    "term": "Living Dead",
    "originalTerm": "Living Dead",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Kategori monster undead bertubuh fisik nyata seperti ghoul, mumi, dan skeleton yang menghuni reruntuhan serta katakombe Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Living Dead"
    ],
    "sourceHash": "52abaea716ac"
  },
  {
    "id": "safe-room",
    "term": "safe room",
    "originalTerm": "safe room / quest item / party bonus / area boss / sub-dungeon",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Istilah sistem & struktur dungeon gim.",
    "relatedWikiSlug": null,
    "aliases": [
      "safe room / quest item / party bonus / area boss / sub-dungeon",
      "safe room",
      "quest item",
      "party bonus",
      "area boss",
      "sub-dungeon"
    ],
    "sourceHash": "d0036b9cc077"
  },
  {
    "id": "golem",
    "term": "golem",
    "originalTerm": "golem / gargoyle / specter / wraith / wight / undead / ghoul / skeleton / yokai",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Jenis makhluk fantasi & supranatural asing.",
    "relatedWikiSlug": null,
    "aliases": [
      "golem / gargoyle / specter / wraith / wight / undead / ghoul / skeleton / yokai",
      "golem",
      "gargoyle",
      "specter",
      "wraith",
      "wight",
      "undead",
      "ghoul",
      "skeleton",
      "yokai"
    ],
    "sourceHash": "f047928445bd"
  },
  {
    "id": "outside-field",
    "term": "[OUTSIDE FIELD]",
    "originalTerm": "OUTSIDE FIELD",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Peringatan sistem saat meninggalkan Safe Zone / safe haven.",
    "relatedWikiSlug": null,
    "aliases": [
      "OUTSIDE FIELD",
      "[OUTSIDE FIELD]"
    ],
    "sourceHash": "31c38986af06"
  },
  {
    "id": "earrings-of-ripples",
    "term": "Earrings of Ripples",
    "originalTerm": "Earrings of Ripples",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Anting berbentuk kerang kecil hadiah Kastel Yofel milik Asuna (peningkat pendengaran).",
    "relatedWikiSlug": null,
    "aliases": [
      "Earrings of Ripples"
    ],
    "sourceHash": "44058574efbf"
  },
  {
    "id": "prancing-boots",
    "term": "Prancing Boots",
    "originalTerm": "Prancing Boots",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sepatu bot setinggi betis dengan kaus kaki di atas lutut hadiah Kastel Yofel milik Asuna (bonus lompatan ringan & meredam bunyi langkah).",
    "relatedWikiSlug": null,
    "aliases": [
      "Prancing Boots"
    ],
    "sourceHash": "d20fee2aadd0"
  },
  {
    "id": "shrew-tail",
    "term": "Shrew Tail",
    "originalTerm": "Shrew Tail / Balloon Mushroom / Unknown Necklace / Wad of Paper",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Item jarahan Sly Shrewman di katakombe lantai lima.",
    "relatedWikiSlug": null,
    "aliases": [
      "Shrew Tail / Balloon Mushroom / Unknown Necklace / Wad of Paper",
      "Shrew Tail",
      "Balloon Mushroom",
      "Unknown Necklace",
      "Wad of Paper"
    ],
    "sourceHash": "bbef0c3069ec"
  },
  {
    "id": "si-hitam",
    "term": "Si Hitam",
    "originalTerm": "\"Blackie\"",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Panggilan mengejek dari Morte untuk Kirito.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Blackie\"",
      "Blackie",
      "\"Si Hitam\"",
      "Si Hitam"
    ],
    "sourceHash": "84bef29906ab"
  },
  {
    "id": "floater-sandals",
    "term": "Floater Sandals",
    "originalTerm": "Floater Sandals",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sandal khusus yang digunakan Argo untuk berlari di atas permukaan sungai lantai empat.",
    "relatedWikiSlug": null,
    "aliases": [
      "Floater Sandals"
    ],
    "sourceHash": "07267dc0b6a3"
  },
  {
    "id": "agi",
    "term": "AGI",
    "originalTerm": "AGI",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Singkatan kapital populer untuk agility.",
    "relatedWikiSlug": null,
    "aliases": [
      "AGI"
    ],
    "sourceHash": "87c35b46a3d2"
  },
  {
    "id": "non-code",
    "term": "Non-Code",
    "originalTerm": "Non-Code / front-runner / one-piece / tankini",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Istilah wilayah tanpa Kode Anti-Kriminal, julukan pasukan terdepan versi Argo, & jenis baju renang asing.",
    "relatedWikiSlug": null,
    "aliases": [
      "Non-Code / front-runner / one-piece / tankini",
      "Non-Code",
      "front-runner",
      "one-piece",
      "tankini"
    ],
    "sourceHash": "530617fd2278"
  },
  {
    "id": "copper-mail",
    "term": "Copper Mail",
    "originalTerm": "Copper Mail",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Zirah rantai tembaga belian toko yang sempat dipakai Liten di lantai satu.",
    "relatedWikiSlug": null,
    "aliases": [
      "Copper Mail"
    ],
    "sourceHash": "e03590a293fd"
  },
  {
    "id": "bendera-guild",
    "term": "bendera guild",
    "originalTerm": "guild flag",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Drop khusus bos lantai lima yang memberi buff seluruh stats bagi anggota guild dalam radius 15–18 meter.",
    "relatedWikiSlug": null,
    "aliases": [
      "guild flag",
      "bendera guild"
    ],
    "sourceHash": "ba6d5e237a7e"
  },
  {
    "id": "boss-quest",
    "term": "boss quest",
    "originalTerm": "boss quest / infinite bug / glitching / glitch / roll back / ban / dev / honey trap / flag (pemrograman)",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Istilah MMO, bug, & teknis gim.",
    "relatedWikiSlug": null,
    "aliases": [
      "boss quest / infinite bug / glitching / glitch / roll back / ban / dev / honey trap / flag (pemrograman)",
      "boss quest",
      "infinite bug",
      "glitching",
      "glitch",
      "roll back",
      "ban",
      "dev",
      "honey trap",
      "flag (pemrograman)",
      "boss quest / infinite bug / glitching / glitch / roll back / ban / dev / honey trap / flag",
      "flag"
    ],
    "sourceHash": "4fac27655159"
  },
  {
    "id": "cc-crowd-control",
    "term": "CC / crowd control",
    "originalTerm": "CC / crowd control",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Peran pengendali mob musuh lewat debuff.",
    "relatedWikiSlug": null,
    "aliases": [
      "CC / crowd control",
      "CC",
      "crowd control"
    ],
    "sourceHash": "7b1a81c3d0e0"
  },
  {
    "id": "breath",
    "term": "Breath",
    "originalTerm": "Breath",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Jenis serangan napas area luas pada bos/monster.",
    "relatedWikiSlug": null,
    "aliases": [
      "Breath"
    ],
    "sourceHash": "3f6a4b80bf5e"
  },
  {
    "id": "flag-of-valor",
    "term": "Flag of Valor",
    "originalTerm": "Flag of Valor",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Nama resmi bendera guild drop dari Fuscus the Vacant Colossus (tombak perak 3 meter berpanji segitiga putih murni; memberi buff serangan, pertahanan, & ketahanan debuff bagi anggota guild dalam radius 15–18 meter).",
    "relatedWikiSlug": null,
    "aliases": [
      "Flag of Valor"
    ],
    "sourceHash": "4bb2f292611b"
  },
  {
    "id": "iron-mail",
    "term": "Iron Mail",
    "originalTerm": "Iron Mail",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Zirah rantai besi berat milik Shivata yang hancur tergigit mulut Fuscus.",
    "relatedWikiSlug": null,
    "aliases": [
      "Iron Mail"
    ],
    "sourceHash": "a1202cfed521"
  },
  {
    "id": "power-playing",
    "term": "power playing",
    "originalTerm": "power playing",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Gaya bermain agresif dengan level jauh di atas batas aman area.",
    "relatedWikiSlug": null,
    "aliases": [
      "power playing"
    ],
    "sourceHash": "afab210b33bb"
  },
  {
    "id": "sudoker",
    "term": "sudoker",
    "originalTerm": "sudoker",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Julukan era beta test bagi pemain yang kecanduan memecahkan 728 teka-teki sudoku di alun-alun Stachion hingga berhenti menaklukkan gim.",
    "relatedWikiSlug": null,
    "aliases": [
      "sudoker"
    ],
    "sourceHash": "71b97352e5e2"
  },
  {
    "id": "penimbun",
    "term": "penimbun",
    "originalTerm": "hoarder",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Julukan era beta test bagi pemain yang kecanduan mencari koin relik di reruntuhan lantai lima.",
    "relatedWikiSlug": null,
    "aliases": [
      "hoarder",
      "'penimbun'",
      "penimbun"
    ],
    "sourceHash": "f0055426355d"
  },
  {
    "id": "teka-teki-lima-belas",
    "term": "teka-teki lima belas",
    "originalTerm": "fifteen puzzle",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Teka-teki geser 4×4 (angka 0–14) yang dipakai sebagai pengunci pintu kamar penginapan di Stachion.",
    "relatedWikiSlug": null,
    "aliases": [
      "fifteen puzzle",
      "teka-teki lima belas"
    ],
    "sourceHash": "24e141f79d92"
  },
  {
    "id": "kunci-ambar",
    "term": "Kunci Ambar",
    "originalTerm": "Amber Key",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Kunci rahasia ketiga dari lantai lima dalam campaign quest Perang Elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "Amber Key",
      "Kunci Ambar"
    ],
    "sourceHash": "1862ae32ff5f"
  },
  {
    "id": "toughness",
    "term": "Toughness",
    "originalTerm": "Toughness",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Padanan parameter Sharpness khusus senjata tumpul pada sistem upgrade senjata.",
    "relatedWikiSlug": null,
    "aliases": [
      "Toughness"
    ],
    "sourceHash": "b79e0bba4af4"
  },
  {
    "id": "critical-rate-crit",
    "term": "critical rate / crit",
    "originalTerm": "critical rate / crit",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Peluang critical hit & singkatan critical hit.",
    "relatedWikiSlug": null,
    "aliases": [
      "critical rate / crit",
      "critical rate",
      "crit"
    ],
    "sourceHash": "7f1d15f3505c"
  },
  {
    "id": "power-boost",
    "term": "power boost",
    "originalTerm": "power boost",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Teknik mengerahkan gerakan melampaui bantuan sistem selama sword skill demi tambahan damage.",
    "relatedWikiSlug": null,
    "aliases": [
      "power boost",
      "\"power boost\""
    ],
    "sourceHash": "ac0ef81dd199"
  },
  {
    "id": "moo-moo-plank",
    "term": "moo-moo plank",
    "originalTerm": "moo-moo plank",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Lempengan logam bercap sapi dari lantai dua yang mendongkrak peluang sukses upgrade hingga maksimal.",
    "relatedWikiSlug": null,
    "aliases": [
      "moo-moo plank"
    ],
    "sourceHash": "ba1024750f76"
  },
  {
    "id": "taste-emulator",
    "term": "taste emulator",
    "originalTerm": "taste emulator",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Emulator rasa dalam gim.",
    "relatedWikiSlug": null,
    "aliases": [
      "taste emulator"
    ],
    "sourceHash": "7f7db109151a"
  },
  {
    "id": "kutukan-stachion",
    "term": "Kutukan Stachion",
    "originalTerm": "\"Curse of Stachion\"",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Rangkaian quest panjang utama lantai enam untuk mencari kubus emas Pithagrus dan mematahkan kutukan teka-teki Stachion.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Curse of Stachion\"",
      "Curse of Stachion",
      "\"Kutukan Stachion\"",
      "Kutukan Stachion"
    ],
    "sourceHash": "0465571ce425"
  },
  {
    "id": "namnepenths-poison-jar",
    "term": "NAMNEPENTH'S POISON JAR",
    "originalTerm": "NAMNEPENTH'S POISON JAR",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Guci kecil berlambang tengkorak berisi gas racun pelumpuh milik Cylon.",
    "relatedWikiSlug": null,
    "aliases": [
      "NAMNEPENTH'S POISON JAR",
      "\"NAMNEPENTH'S POISON JAR\""
    ],
    "sourceHash": "5db4dbf23873"
  },
  {
    "id": "chillness-chill",
    "term": "Chillness / Chill",
    "originalTerm": "Chillness / Chill",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Debuff penurunan suhu tubuh dari serangan wraith (memicu bersin; pulih dengan kehangatan api/selimut).",
    "relatedWikiSlug": null,
    "aliases": [
      "Chillness / Chill",
      "Chillness",
      "Chill"
    ],
    "sourceHash": "cb5fcce47a04"
  },
  {
    "id": "drowning",
    "term": "Drowning",
    "originalTerm": "Drowning",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Status tenggelam saat kepala berada di bawah air (bergantung kapasitas paru-paru tubuh asli).",
    "relatedWikiSlug": null,
    "aliases": [
      "Drowning"
    ],
    "sourceHash": "9a21e1e6b1ee"
  },
  {
    "id": "toxicity",
    "term": "Toxicity",
    "originalTerm": "Toxicity",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Atribut senjata amat langka yang memungkinkan senjata membawa efek racun/pelumpuh.",
    "relatedWikiSlug": null,
    "aliases": [
      "Toxicity"
    ],
    "sourceHash": "6375dda81b5a"
  },
  {
    "id": "jarum-lempar-throwing-pick",
    "term": "jarum lempar (throwing pick)",
    "originalTerm": "throwing pick",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Senjata lempar tusuk sekali pakai isi 3 per paket (versi beracun milik Morte sepanjang ~10 cm).",
    "relatedWikiSlug": null,
    "aliases": [
      "throwing pick",
      "jarum lempar (throwing pick)"
    ],
    "sourceHash": "79f044846484"
  },
  {
    "id": "damage-pemutusan-anggota-tubuh-part-loss-damage",
    "term": "damage pemutusan anggota tubuh (part-loss damage)",
    "originalTerm": "part-loss damage",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Efek putusnya anggota tubuh lawan (~3 menit hingga pulih).",
    "relatedWikiSlug": null,
    "aliases": [
      "part-loss damage",
      "damage pemutusan anggota tubuh (part-loss damage)"
    ],
    "sourceHash": "00692e860bbd"
  },
  {
    "id": "bungkus-panggang",
    "term": "bungkus panggang",
    "originalTerm": "wrap bake",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Kuliner khas Suribus berupa pai bundar renyah (~20 cm) berisi daging/ikan, sayuran tomat, dan keju.",
    "relatedWikiSlug": null,
    "aliases": [
      "wrap bake",
      "\"bungkus panggang\"",
      "bungkus panggang"
    ],
    "sourceHash": "c2814515b15e"
  },
  {
    "id": "dual-wielding",
    "term": "dual-wielding",
    "originalTerm": "dual-wielding / one-hit kill / estoc / stiletto / reptoid / phantom / spirit / apparition / osechi / gyoza / junk food / roller coaster / fetish",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Istilah gim, jenis senjata tusuk, kategori makhluk astral/monster, & kata asing.",
    "relatedWikiSlug": null,
    "aliases": [
      "dual-wielding / one-hit kill / estoc / stiletto / reptoid / phantom / spirit / apparition / osechi / gyoza / junk food / roller coaster / fetish",
      "dual-wielding",
      "one-hit kill",
      "estoc",
      "stiletto",
      "reptoid",
      "phantom",
      "spirit",
      "apparition",
      "osechi",
      "gyoza",
      "junk food",
      "roller coaster",
      "fetish"
    ],
    "sourceHash": "7fd198798961"
  },
  {
    "id": "kunci-akik",
    "term": "Kunci Akik",
    "originalTerm": "Agate Key",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Kunci rahasia keempat yang dicari di lantai enam dalam campaign quest Perang Elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "Agate Key",
      "Kunci Akik"
    ],
    "sourceHash": "ae03f473f14f"
  },
  {
    "id": "spine-of-shmargor",
    "term": "Spine of Shmargor",
    "originalTerm": "Spine of Shmargor",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Jarum lempar hitam beracun pelumpuh level 2 (3 kali pakai) dari duri naga Shmargor potongan Jenderal N'ltzahh; dipakai Morte.",
    "relatedWikiSlug": null,
    "aliases": [
      "Spine of Shmargor"
    ],
    "sourceHash": "a71bc56f18ad"
  },
  {
    "id": "dirk-of-agony",
    "term": "Dirk of Agony",
    "originalTerm": "Dirk of Agony",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Belati hitam bermata dua berukir lambang es & petir (hadiah quest dari Fallen Elf Commander; bonus ketahanan racun & es serta peluang damage pendarahan) milik rekan Morte.",
    "relatedWikiSlug": null,
    "aliases": [
      "Dirk of Agony"
    ],
    "sourceHash": "94449d1dd9c3"
  },
  {
    "id": "ichthyoid-potato",
    "term": "Ichthyoid Potato",
    "originalTerm": "Ichthyoid Potato",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Item makanan ubi jalar jatuhan Ichthyoid Cultivator di lantai empat yang amat lezat bila dipanggang di api unggun.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ichthyoid Potato"
    ],
    "sourceHash": "2158cdfacf6c"
  },
  {
    "id": "spider-monkey-pelt-fluffy-tail",
    "term": "Spider Monkey Pelt / Fluffy Tail",
    "originalTerm": "Spider Monkey Pelt / Fluffy Tail",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Material jatuhan monster muriqui lantai enam.",
    "relatedWikiSlug": null,
    "aliases": [
      "Spider Monkey Pelt / Fluffy Tail",
      "Spider Monkey Pelt",
      "Fluffy Tail"
    ],
    "sourceHash": "6561f6159241"
  },
  {
    "id": "quest-alignment-recovery",
    "term": "quest \"Alignment Recovery",
    "originalTerm": "\"Alignment Recovery\"",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Quest ujian dari pengembara NPC di alam liar untuk mengembalikan Color Cursor jingga menjadi hijau.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Alignment Recovery\"",
      "Alignment Recovery",
      "quest \"Alignment Recovery\"",
      "quest \"Alignment Recovery"
    ],
    "sourceHash": "e643f5eab6a2"
  },
  {
    "id": "bulan-holly",
    "term": "Bulan Holly",
    "originalTerm": "Month of Holly",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Sebutan kaum elf untuk bulan Desember.",
    "relatedWikiSlug": null,
    "aliases": [
      "Month of Holly",
      "Bulan Holly"
    ],
    "sourceHash": "85a58dd93663"
  },
  {
    "id": "greenleaf-cape",
    "term": "Greenleaf Cape",
    "originalTerm": "Greenleaf Cape",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Jubah bertudung pusaka kerajaan dark elf dari dedaunan Pohon Suci (tersisa ≤10 helai); menangkal debuff Weakness di padang tandus.",
    "relatedWikiSlug": null,
    "aliases": [
      "Greenleaf Cape"
    ],
    "sourceHash": "d5d572b0f970"
  },
  {
    "id": "celusian-fruit",
    "term": "Celusian Fruit",
    "originalTerm": "Celusian Fruit",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Buah kaktus merah bulat (<3 cm) langka di padang tandus lantai enam yang hanya berbuah sekali setahun selama 30 menit.",
    "relatedWikiSlug": null,
    "aliases": [
      "Celusian Fruit"
    ],
    "sourceHash": "4f63fed58e81"
  },
  {
    "id": "droplets-of-villi",
    "term": "Droplets of Villi",
    "originalTerm": "Droplets of Villi",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Mantra cairan biru murni buatan para gadis roh air (villi/undine) untuk berjalan pelan di atas air (hilang jika berlari/melompat).",
    "relatedWikiSlug": null,
    "aliases": [
      "Droplets of Villi"
    ],
    "sourceHash": "6d20c030871c"
  },
  {
    "id": "ooze-jelly",
    "term": "Ooze Jelly",
    "originalTerm": "Ooze Jelly",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Item jatuhan Covetous Ooze.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ooze Jelly"
    ],
    "sourceHash": "f48cd47664ec"
  },
  {
    "id": "weakness",
    "term": "Weakness",
    "originalTerm": "Weakness",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Debuff pelemahan (ikon sosok menunduk) yang memangkas strength & agility; diderita kaum elf di padang tandus.",
    "relatedWikiSlug": null,
    "aliases": [
      "Weakness"
    ],
    "sourceHash": "e4316a95e3f4"
  },
  {
    "id": "skill-lighting",
    "term": "skill-lighting",
    "originalTerm": "skill-lighting",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Teknik memanfaatkan kilatan cahaya sword skill (dengan memperlambat ayunan) untuk menerangi inti slime di kegelapan.",
    "relatedWikiSlug": null,
    "aliases": [
      "skill-lighting"
    ],
    "sourceHash": "a707487c497e"
  },
  {
    "id": "power-leveling",
    "term": "power leveling",
    "originalTerm": "power leveling",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Metode menaikkan level cepat di mana pemain berlevel jauh lebih tinggi menggendong party.",
    "relatedWikiSlug": null,
    "aliases": [
      "power leveling"
    ],
    "sourceHash": "b099b4cc0df8"
  },
  {
    "id": "fr",
    "term": "FR",
    "originalTerm": "FR",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Singkatan Argo untuk front-runner dalam instant message.",
    "relatedWikiSlug": null,
    "aliases": [
      "FR"
    ],
    "sourceHash": "b11ce0be88ab"
  },
  {
    "id": "villi",
    "term": "villi",
    "originalTerm": "villi / undine / ogre / personal space / squat / shogi / go / millipede / NP-hard",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Makhluk mitologi, istilah teknis/komputasi, & kata asing.",
    "relatedWikiSlug": null,
    "aliases": [
      "villi / undine / ogre / personal space / squat / shogi / go / millipede / NP-hard",
      "villi",
      "undine",
      "ogre",
      "personal space",
      "squat",
      "shogi",
      "go",
      "millipede",
      "NP-hard"
    ],
    "sourceHash": "62ecf49e6aed"
  },
  {
    "id": "blelf",
    "term": "blelf",
    "originalTerm": "blelf",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Julukan slang anggota Qusack untuk kaum dark elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "blelf"
    ],
    "sourceHash": "2f9feb8607b6"
  },
  {
    "id": "guardler-guard-killer",
    "term": "Guardler / Guard Killer",
    "originalTerm": "Guardler / Guard Killer",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Julukan era beta bagi pemain yang sengaja menjadi pemain jingga lalu menantang penjaga NPC kota.",
    "relatedWikiSlug": null,
    "aliases": [
      "Guardler / Guard Killer",
      "Guardler",
      "Guard Killer"
    ],
    "sourceHash": "2a65ad0add10"
  },
  {
    "id": "anggur-air-mata-bulan",
    "term": "anggur air mata bulan",
    "originalTerm": "moontear wine",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Minuman anggur keemasan pucat beraroma segar kegemaran kaum dark elf & mendiang Tilnel.",
    "relatedWikiSlug": null,
    "aliases": [
      "moontear wine",
      "anggur air mata bulan"
    ],
    "sourceHash": "d6d2b47f643f"
  },
  {
    "id": "fricatelle",
    "term": "fricatelle",
    "originalTerm": "fricatelle",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Sebutan kaum dark elf untuk steik hamburg.",
    "relatedWikiSlug": null,
    "aliases": [
      "fricatelle"
    ],
    "sourceHash": "bf0fe34b9058"
  },
  {
    "id": "anecdotist",
    "term": "anecdotist",
    "originalTerm": "anecdotist / teri-mayo / perk / extension / Fatigue / game over",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Gelar juru kisah Bouhroum, rasa burger teriyaki-mayones, serta istilah sistem/status gim.",
    "relatedWikiSlug": null,
    "aliases": [
      "anecdotist / teri-mayo / perk / extension / Fatigue / game over",
      "anecdotist",
      "teri-mayo",
      "perk",
      "extension",
      "Fatigue",
      "game over"
    ],
    "sourceHash": "bc104634ba72"
  },
  {
    "id": "cincin-luar",
    "term": "cincin luar",
    "originalTerm": "outer ring",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Sebutan kaum dark elf untuk gunung batu melingkar di sekeliling Kastel Galey.",
    "relatedWikiSlug": null,
    "aliases": [
      "outer ring",
      "cincin luar"
    ],
    "sourceHash": "fa309535bd05"
  },
  {
    "id": "platinum-shield",
    "term": "Platinum Shield",
    "originalTerm": "Platinum Shield",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Perisai legendaris yang konon dipakai pahlawan kuno Selm untuk melindungi diri dari duri beracun naga Shmargor.",
    "relatedWikiSlug": null,
    "aliases": [
      "Platinum Shield"
    ],
    "sourceHash": "d3ff9f62155e"
  },
  {
    "id": "side-quest-romantic",
    "term": "side-quest / romantic",
    "originalTerm": "side-quest / romantic",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Quest sampingan & kata bahasa Inggris yang tertular ke kosakata Kizmel.",
    "relatedWikiSlug": null,
    "aliases": [
      "side-quest / romantic",
      "side-quest",
      "romantic"
    ],
    "sourceHash": "542a472f8078"
  },
  {
    "id": "lance-guard-lance",
    "term": "lance / guard lance",
    "originalTerm": "lance / guard lance",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Jenis senjata tusuk tombak panjang berat (hanya bisa menusuk); digunakan Asuna secara tak terduga di Kastel Galey.",
    "relatedWikiSlug": null,
    "aliases": [
      "lance / guard lance",
      "lance",
      "guard lance"
    ],
    "sourceHash": "7a15bede1559"
  },
  {
    "id": "mob-train",
    "term": "mob train",
    "originalTerm": "mob train / fall damage / ichthyoid",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Istilah MMO penarikan gerombolan monster, damage jatuh dari ketinggian, & ras monster setengah ikan.",
    "relatedWikiSlug": null,
    "aliases": [
      "mob train / fall damage / ichthyoid",
      "mob train",
      "fall damage",
      "ichthyoid"
    ],
    "sourceHash": "9c4f421d97f1"
  },
  {
    "id": "kunci-rubi-kunci-adamantin",
    "term": "Kunci Rubi / Kunci Adamantin",
    "originalTerm": "Ruby Key / Adamantine Key",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Kunci suci kelima (lantai tujuh) dan keenam (lantai delapan) dalam campaign quest Perang Elf (melengkapi Kunci Giok, Kunci Lapis, Kunci Ambar, & Kunci Akik).",
    "relatedWikiSlug": null,
    "aliases": [
      "Ruby Key / Adamantine Key",
      "Ruby Key",
      "Adamantine Key",
      "Kunci Rubi / Kunci Adamantin",
      "Kunci Rubi",
      "Kunci Adamantin"
    ],
    "sourceHash": "79c340b7a2a6"
  },
  {
    "id": "lin-kiba",
    "term": "Lin-Kiba",
    "originalTerm": "Lin-Kiba",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Julukan gabungan jahil dari Argo untuk duet rival Lind & Kibaou dalam instant message.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lin-Kiba"
    ],
    "sourceHash": "1db17d6ae9f8"
  },
  {
    "id": "nodachi",
    "term": "nodachi",
    "originalTerm": "nodachi",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pedang besar Jepang dua tangan.",
    "relatedWikiSlug": null,
    "aliases": [
      "nodachi"
    ],
    "sourceHash": "a4466d1b5a45"
  },
  {
    "id": "oud",
    "term": "oud",
    "originalTerm": "oud / shish kebab / Adana kebab / doner kebab / urfa kebab / re-pop / cornering / ophidian / treant / nepenthes",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Alat musik dawai Arab, aneka hidangan kebab Timur Tengah (kebab tunggal tegak KBBI), istilah mekanik gim, & ras/kategori monster.",
    "relatedWikiSlug": null,
    "aliases": [
      "oud / shish kebab / Adana kebab / doner kebab / urfa kebab / re-pop / cornering / ophidian / treant / nepenthes",
      "oud",
      "shish kebab",
      "Adana kebab",
      "doner kebab",
      "urfa kebab",
      "re-pop",
      "cornering",
      "ophidian",
      "treant",
      "nepenthes"
    ],
    "sourceHash": "60fdde23caab"
  },
  {
    "id": "bind",
    "term": "Bind",
    "originalTerm": "Bind",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Kemampuan pengikat mutlak dari kubus emas Pithagrus yang membekukan & membungkam seluruh ruangan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Bind"
    ],
    "sourceHash": "9ed6e8e29fc8"
  },
  {
    "id": "break",
    "term": "Break",
    "originalTerm": "Break",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Kemampuan pengurai batu & tumbuhan menjadi kubus 20 cm milik kubus emas Pithagrus (pasangan Bind).",
    "relatedWikiSlug": null,
    "aliases": [
      "Break"
    ],
    "sourceHash": "6f900edb29cb"
  },
  {
    "id": "hunger-gauge",
    "term": "hunger gauge",
    "originalTerm": "hunger gauge",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Bilah rasa lapar pemain.",
    "relatedWikiSlug": null,
    "aliases": [
      "hunger gauge"
    ],
    "sourceHash": "8121fe99e324"
  },
  {
    "id": "fortified-breastplate",
    "term": "Fortified Breastplate",
    "originalTerm": "Fortified Breastplate / Skintight Shirt / Trousers of Shadowthread / Spiked Short Boots / Ring of Brawn",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Perlengkapan Kirito per awal lantai tujuh (selain Sword of Eventide +3, Coat of Midnight +6, & Sigil of Lyusula).",
    "relatedWikiSlug": null,
    "aliases": [
      "Fortified Breastplate / Skintight Shirt / Trousers of Shadowthread / Spiked Short Boots / Ring of Brawn",
      "Fortified Breastplate",
      "Skintight Shirt",
      "Trousers of Shadowthread",
      "Spiked Short Boots",
      "Ring of Brawn"
    ],
    "sourceHash": "4cd3cf3062fc"
  },
  {
    "id": "woven-hooded-cape",
    "term": "Woven Hooded Cape",
    "originalTerm": "Woven Hooded Cape / Thinly Made Breastplate / Fencer's Tunic / Pleated Leather Skirt",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Perlengkapan Asuna per awal lantai tujuh (selain Chivalric Rapier +7, Prancing Boots +3, Earrings of Ripples, Ring of Candlelight, & Sigil of Lyusula).",
    "relatedWikiSlug": null,
    "aliases": [
      "Woven Hooded Cape / Thinly Made Breastplate / Fencer's Tunic / Pleated Leather Skirt",
      "Woven Hooded Cape",
      "Thinly Made Breastplate",
      "Fencer's Tunic",
      "Pleated Leather Skirt"
    ],
    "sourceHash": "3038ffebea5f"
  },
  {
    "id": "buat-item-menjadi-objek-heal",
    "term": "BUAT ITEM MENJADI OBJEK / Heal",
    "originalTerm": "ITEM MATERIALIZE / Heal (perintah kristal)",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Tombol UI memunculkan item & perintah suara aktivasi kristal penyembuh.",
    "relatedWikiSlug": null,
    "aliases": [
      "ITEM MATERIALIZE / Heal (perintah kristal)",
      "ITEM MATERIALIZE",
      "Heal (perintah kristal)",
      "\"BUAT ITEM MENJADI OBJEK\" / 'Heal'",
      "BUAT ITEM MENJADI OBJEK",
      "Heal"
    ],
    "sourceHash": "9c994209333d"
  },
  {
    "id": "chip",
    "term": "chip",
    "originalTerm": "chip (kasino)",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Keping taruhan kasino Volupta (1 chip = 100 Cor; 300 chip kemenangan membuka kartu akses VIP pantai).",
    "relatedWikiSlug": null,
    "aliases": [
      "chip (kasino)",
      "chip"
    ],
    "sourceHash": "c3a6db92c781"
  },
  {
    "id": "fb",
    "term": "FB",
    "originalTerm": "FB",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Singkatan santai Kirito untuk Field Boss.",
    "relatedWikiSlug": null,
    "aliases": [
      "FB"
    ],
    "sourceHash": "bb50385368fa"
  },
  {
    "id": "hot-spot",
    "term": "hot spot",
    "originalTerm": "hot spot / partridge / parsnip",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Istilah lokasi strategis/beruntung (salah paham Asuna vs. Argo) serta bahan menu asing.",
    "relatedWikiSlug": null,
    "aliases": [
      "hot spot / partridge / parsnip",
      "hot spot",
      "partridge",
      "parsnip"
    ],
    "sourceHash": "55721ef6b86f"
  },
  {
    "id": "snow-tree-bud",
    "term": "Snow Tree Bud",
    "originalTerm": "Snow Tree Bud",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Item kuncup biru (<2 cm) yang mekar menjadi bunga es berbentuk kepingan salju di dalam air; mendinginkan air & memberi dua buff (regenerasi HP bertahap + ketahanan api) bila dihabiskan sebelum meleleh.",
    "relatedWikiSlug": null,
    "aliases": [
      "Snow Tree Bud"
    ],
    "sourceHash": "3c6aa0ffbbf3"
  },
  {
    "id": "sword-of-volupta",
    "term": "Sword of Volupta",
    "originalTerm": "Sword of Volupta",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Longsword hadiah tertinggi Volupta Grand Casino seharga 100.000 VC (10 juta Cor); bilah perak berhias emas & permata, efek regenerasi HP, pemurnian segala racun, dan critical hit konstan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Sword of Volupta"
    ],
    "sourceHash": "81c909ec13d8"
  },
  {
    "id": "vol-coin-vc",
    "term": "Vol Coin / VC",
    "originalTerm": "Vol Coin / VC",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Nama resmi chip Volupta Grand Casino.",
    "relatedWikiSlug": null,
    "aliases": [
      "Vol Coin / VC",
      "Vol Coin",
      "VC"
    ],
    "sourceHash": "f657d5e3b216"
  },
  {
    "id": "buah-narsos-batu-wurtz",
    "term": "buah narsos / batu wurtz",
    "originalTerm": "narsos fruit / wurtz stone",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Dua bahan pembuatan cairan pemutih pewarna bulu lykaon (20 buah narsos matang dari Hutan Looserock + 50 batu wurtz hitam dari dasar sungai barat Volupta).",
    "relatedWikiSlug": null,
    "aliases": [
      "narsos fruit / wurtz stone",
      "narsos fruit",
      "wurtz stone",
      "buah narsos / batu wurtz",
      "buah narsos",
      "batu wurtz"
    ],
    "sourceHash": "7d48acc3d08d"
  },
  {
    "id": "bartle-test",
    "term": "Bartle Test",
    "originalTerm": "Bartle Test",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pengelompokan 4 tipe gamer (Achiever, Explorer, Socializer, Killer) — ditambah kategori ke-5 rekaan Argo untuk Asuna: Progressor.",
    "relatedWikiSlug": null,
    "aliases": [
      "Bartle Test"
    ],
    "sourceHash": "1759b4e86922"
  },
  {
    "id": "bonfire-shroom",
    "term": "Bonfire Shroom",
    "originalTerm": "Bonfire Shroom",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Jamur berpendar hijau pucat di Hutan Looserock (dinamai dari api unggun Obon) yang menyala berantai saat didekati dan langsung padam bila ada nyala api/cahaya lain di dekatnya.",
    "relatedWikiSlug": null,
    "aliases": [
      "Bonfire Shroom"
    ],
    "sourceHash": "cbfde9efd797"
  },
  {
    "id": "tawanan-istana-pohon",
    "term": "Tawanan Istana Pohon",
    "originalTerm": "\"Prisoners of the Tree Palace\"",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Bab pembuka rangkaian campaign quest \"Kunci Rubi\" (lantai tujuh) di Istana Pohon Harin.",
    "relatedWikiSlug": null,
    "aliases": [
      "\"Prisoners of the Tree Palace\"",
      "Prisoners of the Tree Palace",
      "\"Tawanan Istana Pohon\"",
      "Tawanan Istana Pohon"
    ],
    "sourceHash": "e80711867220"
  },
  {
    "id": "saber-of-santalum-knights",
    "term": "Saber of Santalum Knights",
    "originalTerm": "Saber of Santalum Knights",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Saber berat bergagang perak & bersarung kulit putih milik Lavik (Ksatria Cendana) yang tersimpan berdebu 30 tahun di gudang penjara Istana Pohon Harin.",
    "relatedWikiSlug": null,
    "aliases": [
      "Saber of Santalum Knights"
    ],
    "sourceHash": "a6cb80cc1cbb"
  },
  {
    "id": "minyak-mint-stimulasi-narsos",
    "term": "minyak mint / STIMULASI NARSOS",
    "originalTerm": "mint oil / NARSOS STIMULATION",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Minyak mint pengusir Hematomelibe (1 tetes per 30 detik); buff buah narsos (\"STIMULASI NARSOS: SEDIKIT MENINGKATKAN KETAHANAN TERHADAP KELUMPUHAN DAN STUN.\").",
    "relatedWikiSlug": null,
    "aliases": [
      "mint oil / NARSOS STIMULATION",
      "mint oil",
      "NARSOS STIMULATION",
      "minyak mint / \"STIMULASI NARSOS\"",
      "minyak mint",
      "STIMULASI NARSOS"
    ],
    "sourceHash": "a083c470a341"
  },
  {
    "id": "tattered-burlap-sack",
    "term": "Tattered Burlap Sack",
    "originalTerm": "Tattered Burlap Sack",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Karung goni lusuh perlengkapan penutup kepala dari inventori Kirito yang dipakai menyamar di kandang keluarga Korloy.",
    "relatedWikiSlug": null,
    "aliases": [
      "Tattered Burlap Sack"
    ],
    "sourceHash": "9a6a7da61fb9"
  },
  {
    "id": "rubrabium-flower-dye-rubrabium-dye",
    "term": "RUBRABIUM FLOWER DYE / Rubrabium Dye",
    "originalTerm": "RUBRABIUM FLOWER DYE / Rubrabium Dye",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Pewarna bulu merah beracun beraroma manis-tajam milik keluarga Korloy; memicu efek DoT tersembunyi bila mengenai mata atau luka terbuka.",
    "relatedWikiSlug": null,
    "aliases": [
      "RUBRABIUM FLOWER DYE / Rubrabium Dye",
      "RUBRABIUM FLOWER DYE",
      "Rubrabium Dye",
      "\"RUBRABIUM FLOWER DYE\" / Rubrabium Dye"
    ],
    "sourceHash": "581df330ce64"
  },
  {
    "id": "handler-of-the-korloy-family",
    "term": "HANDLER OF THE KORLOY FAMILY",
    "originalTerm": "HANDLER OF THE KORLOY FAMILY",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Label kursor NPC pawang monster keluarga Korloy (berkemeja merah tua, rompi kulit, bersenjata cambuk pendek).",
    "relatedWikiSlug": null,
    "aliases": [
      "HANDLER OF THE KORLOY FAMILY",
      "\"HANDLER OF THE KORLOY FAMILY\""
    ],
    "sourceHash": "68cebf983b06"
  },
  {
    "id": "out-of-town",
    "term": "[OUT OF TOWN]",
    "originalTerm": "OUT OF TOWN",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Notifikasi grafis sistem saat melewati batas luar tembok kota (melengkapi [OUTSIDE FIELD] & [LEAVING TOWN]).",
    "relatedWikiSlug": null,
    "aliases": [
      "OUT OF TOWN",
      "[OUT OF TOWN]"
    ],
    "sourceHash": "85bd19b74330"
  },
  {
    "id": "dot-damage-over-time",
    "term": "DoT (damage over time)",
    "originalTerm": "DoT (damage over time)",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Efek damage berkelanjutan seiring waktu.",
    "relatedWikiSlug": null,
    "aliases": [
      "DoT (damage over time)"
    ],
    "sourceHash": "a86df06b77ee"
  },
  {
    "id": "ponnecorkle",
    "term": "ponnecorkle",
    "originalTerm": "ponnecorkle",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Hidangan panekuk tipis bangsa elf asal Kales'Oh (disantap kaum forest elf dengan gula & kayu manis, kaum dark elf dengan selai & krim melimpah).",
    "relatedWikiSlug": null,
    "aliases": [
      "ponnecorkle"
    ],
    "sourceHash": "9facd7f56055"
  },
  {
    "id": "dominus-nocte-penguasa-malam",
    "term": "Dominus Nocte / Penguasa Malam",
    "originalTerm": "Dominus Nocte / Lord of the Night",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sebutan kuno bagi ras vampir agung dan abadi di Aincrad; kebal hampir segala racun/obat biasa (termasuk kristal penyembuh/pemurnian), namun lemah terhadap sinar matahari & perak murni.",
    "relatedWikiSlug": null,
    "aliases": [
      "Dominus Nocte / Lord of the Night",
      "Dominus Nocte",
      "Lord of the Night",
      "Dominus Nocte / Penguasa Malam",
      "Penguasa Malam"
    ],
    "sourceHash": "acce34a4eafe"
  },
  {
    "id": "neusian",
    "term": "Neusian",
    "originalTerm": "Neusian",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Istilah kuno bermakna \"Dia yang tidak berpihak pada siapa pun\" (bukan Lyusulian maupun Kalessian); hinaan terberat bagi kaum Fallen Elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "Neusian"
    ],
    "sourceHash": "d84a1286139f"
  },
  {
    "id": "ring-of-purification",
    "term": "Ring of Purification",
    "originalTerm": "Ring of Purification",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Cincin pemurnian pemberian Yang Mulia Ratu kepada Kizmel yang bahkan tidak sanggup menyembuhkan racun bunga lobelia.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ring of Purification"
    ],
    "sourceHash": "5bd18488f94a"
  },
  {
    "id": "bunga-lobelia",
    "term": "bunga lobelia",
    "originalTerm": "lobelia",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Tanaman beracun mematikan (1 tetes cukup membunuh manusia/elf); digunakan Kio untuk menidurkan Nirrnir dalam koma demi memperlambat racun perak.",
    "relatedWikiSlug": null,
    "aliases": [
      "lobelia",
      "bunga lobelia"
    ],
    "sourceHash": "68164789884f"
  },
  {
    "id": "balance-breaker",
    "term": "balance breaker",
    "originalTerm": "balance breaker / splash damage / pocket gopher / glyptodont",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Istilah gim (perusak keseimbangan gim & damage percikan area) serta istilah hewan asing.",
    "relatedWikiSlug": null,
    "aliases": [
      "balance breaker / splash damage / pocket gopher / glyptodont",
      "balance breaker",
      "splash damage",
      "pocket gopher",
      "glyptodont"
    ],
    "sourceHash": "9022faecee3d"
  },
  {
    "id": "sparkling-wine",
    "term": "Sparkling Wine",
    "originalTerm": "Sparkling Wine",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Nama item resmi sampanye hadiah bagi penjudi besar di Volupta Grand Casino.",
    "relatedWikiSlug": null,
    "aliases": [
      "Sparkling Wine",
      "\"Sparkling Wine\""
    ],
    "sourceHash": "675dad3cd462"
  },
  {
    "id": "kerumila-incense-dupa-kerumila",
    "term": "KERUMILA INCENSE / dupa kerumila",
    "originalTerm": "KERUMILA INCENSE",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Dupa dari bunga kerumila kering yang dihaluskan; perkakas pembunuh yang membuat nyala api memancarkan cahaya hijau beracun pelemah target (digunakan keluarga Korloy pada lampu sorot Battle Arena).",
    "relatedWikiSlug": null,
    "aliases": [
      "KERUMILA INCENSE",
      "\"KERUMILA INCENSE\" / dupa kerumila",
      "dupa kerumila"
    ],
    "sourceHash": "d51d9d08e702"
  },
  {
    "id": "doleful-nocturne",
    "term": "Doleful Nocturne",
    "originalTerm": "Doleful Nocturne",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Nama & wujud sejati Sword of Volupta (bilah hitam setengah transparan bagai obsidian, berarti \"nyanyian malam penuh duka\", dahulunya pedang milik Falhari); memberi 3 buff dahsyat namun menyedot experience points penggunanya kecuali dipakai penghuni malam (Dominus/Civis Nocte), dan bila diayunkan dua tangan oleh vampir dapat menembakkan bilah cahaya merah jarak >10 m.",
    "relatedWikiSlug": null,
    "aliases": [
      "Doleful Nocturne"
    ],
    "sourceHash": "2011e809397f"
  },
  {
    "id": "civis-nocte-warga-malam",
    "term": "Civis Nocte / Warga Malam",
    "originalTerm": "Civis Nocte / Citizen of the Night",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Status vampir bawahan bagi manusia yang darahnya diisap oleh Dominus Nocte; lebih lemah daripada Penguasa Malam dan tidak dapat menciptakan pengikut baru, namun kebal penalti Doleful Nocturne dan lemah terhadap sinar matahari serta perak.",
    "relatedWikiSlug": null,
    "aliases": [
      "Civis Nocte / Citizen of the Night",
      "Civis Nocte",
      "Citizen of the Night",
      "Civis Nocte / Warga Malam",
      "Warga Malam"
    ],
    "sourceHash": "28e77ec4462e"
  },
  {
    "id": "fire-dragon-blood",
    "term": "Fire Dragon Blood",
    "originalTerm": "Fire Dragon Blood",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Item darah naga api segar dalam guci hasil jatuhan Aghyellr khusus pemain yang terlibat quest Nirrnir (17 guci diperoleh Kirito, ~10 guci Asuna & Argo); 5 tetes menyembuhkan keracunan perak Nirrnir.",
    "relatedWikiSlug": null,
    "aliases": [
      "Fire Dragon Blood"
    ],
    "sourceHash": "d415ec735b3b"
  },
  {
    "id": "ramuan-darah-naga",
    "term": "ramuan darah naga",
    "originalTerm": "dragon's blood potion",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Ramuan rahasia keluarga Nachtoy buatan Nirrnir dari campuran Fire Dragon Blood, alkohol kuat, dan herba; 1 dosis per minggu mencegah kelemahan vampir (Kirito membawa 30 botol).",
    "relatedWikiSlug": null,
    "aliases": [
      "dragon's blood potion",
      "ramuan darah naga"
    ],
    "sourceHash": "f618c329a331"
  },
  {
    "id": "keracunan-sinar-matahari",
    "term": "keracunan sinar matahari",
    "originalTerm": "\"sun-poisoned\"",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Status negatif vampir akibat pantulan sinar matahari pada siang hari (menurunkan seluruh stats & menimbulkan damage terus-menerus).",
    "relatedWikiSlug": null,
    "aliases": [
      "\"sun-poisoned\"",
      "sun-poisoned",
      "\"keracunan sinar matahari\"",
      "keracunan sinar matahari"
    ],
    "sourceHash": "73fcbf74e1a5"
  },
  {
    "id": "cooldown",
    "term": "cooldown",
    "originalTerm": "cooldown",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Jeda waktu sebelum skill atau perangkat teleportasi dapat digunakan kembali (melengkapi cooldown timer).",
    "relatedWikiSlug": null,
    "aliases": [
      "cooldown"
    ],
    "sourceHash": "9453a17eae68"
  },
  {
    "id": "liberator",
    "term": "Liberator",
    "originalTerm": "Liberator",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Gondola besar 10 penumpang berwarna hijau lumut dan abu-abu gelap milik ALS yang tertambat di dermaga Menara Labirin lantai empat (berbeda kapasitas dengan gondola 6 penumpang Unleash di vol. 3).",
    "relatedWikiSlug": null,
    "aliases": [
      "Liberator"
    ],
    "sourceHash": "d4e9a213f14a"
  },
  {
    "id": "pengerahan",
    "term": "Pengerahan",
    "originalTerm": "Employment",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Kemampuan magis mirip dominasi/pemikat milik penghuni malam (Dominus/Civis Nocte) untuk menundukkan monster; peluang berhasil bergantung selisih kekuatan pengguna dan target.",
    "relatedWikiSlug": null,
    "aliases": [
      "Employment",
      "\"Pengerahan\"",
      "Pengerahan"
    ],
    "sourceHash": "95cf59dc9c76"
  },
  {
    "id": "claw-of-giant-crab",
    "term": "CLAW OF GIANT CRAB",
    "originalTerm": "CLAW OF GIANT CRAB",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Item capit kepiting raksasa sepanjang ~60 cm jatuhan Scuttle Crab dari dungeon saluran air lantai empat yang diberikan Kirito kepada Mor.",
    "relatedWikiSlug": null,
    "aliases": [
      "CLAW OF GIANT CRAB",
      "\"CLAW OF GIANT CRAB\""
    ],
    "sourceHash": "1fb8c6511bce"
  },
  {
    "id": "gold-ring",
    "term": "Gold Ring",
    "originalTerm": "Gold Ring",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Cincin emas yang digunakan Kirito untuk menguji apakah Mor sudah tidak keberatan dengan logam setelah dikerahkan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Gold Ring"
    ],
    "sourceHash": "140d5af76f10"
  },
  {
    "id": "pembekuan-waktu",
    "term": "pembekuan waktu",
    "originalTerm": "clotting of time",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Tabu besar kedua suku elf ketika seorang elf tidak menjalankan peran sosial/derajatnya sehingga waktu hidupnya tidak berputar dan tidak menua.",
    "relatedWikiSlug": null,
    "aliases": [
      "clotting of time",
      "pembekuan waktu"
    ],
    "sourceHash": "fad27a3098c3"
  },
  {
    "id": "anggur-roh",
    "term": "anggur roh",
    "originalTerm": "spirit wine",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Anggur mistis hasil sulingan getah dan kulit kayu Pohon Suci hitam oleh sang pendeta wanita; konon diminum raja pertama Lyusula hingga kebal segala senjata tajam.",
    "relatedWikiSlug": null,
    "aliases": [
      "spirit wine",
      "anggur roh"
    ],
    "sourceHash": "a077483b15c7"
  },
  {
    "id": "bulan-kayu-manis-agustus",
    "term": "Bulan Kayu Manis (Agustus)",
    "originalTerm": "Month of Cinnamon / Hazel / Acacia",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Nama-nama bulan penanggalan Aincrad yang juga dipakai kaum elf sebagai kiasan usia (melengkapi Bulan Holly = Desember).",
    "relatedWikiSlug": null,
    "aliases": [
      "Month of Cinnamon / Hazel / Acacia",
      "Month of Cinnamon",
      "Hazel",
      "Acacia",
      "Bulan Kayu Manis (Agustus) / Bulan Hazel (September) / Bulan Akasia (musim semi)",
      "Bulan Kayu Manis (Agustus)",
      "Bulan Hazel (September)",
      "Bulan Akasia (musim semi)"
    ],
    "sourceHash": "32597ef03bd9"
  },
  {
    "id": "beastman",
    "term": "beastman",
    "originalTerm": "beastman",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Ras manusia binatang.",
    "relatedWikiSlug": null,
    "aliases": [
      "beastman"
    ],
    "sourceHash": "48a24af52fc5"
  },
  {
    "id": "flag-mob",
    "term": "flag mob",
    "originalTerm": "flag mob",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Monster kunci penyelesaian quest.",
    "relatedWikiSlug": null,
    "aliases": [
      "flag mob"
    ],
    "sourceHash": "e6fec4162bae"
  },
  {
    "id": "throwing-pick",
    "term": "Throwing Pick",
    "originalTerm": "Throwing Pick",
    "category": "Item",
    "series": [
      "Progressive"
    ],
    "description": "Nama item jarum/pisau lempar spesifik untuk menghentikan gerak monster.",
    "relatedWikiSlug": null,
    "aliases": [
      "Throwing Pick"
    ],
    "sourceHash": "05205320ef16"
  },
  {
    "id": "area-antikristal",
    "term": "area antikristal",
    "originalTerm": "anti-crystal area",
    "category": "Item",
    "series": [
      "SAO"
    ],
    "description": "Ruangan/zona dungeon tempat kristal teleportasi tidak dapat digunakan.",
    "relatedWikiSlug": null,
    "aliases": [
      "anti-crystal area",
      "area antikristal"
    ],
    "sourceHash": "df8db540a154"
  },
  {
    "id": "self",
    "term": "Self",
    "originalTerm": "Self (tab)",
    "category": "Sistem",
    "series": [
      "Progressive"
    ],
    "description": "Halaman/tab daftar item pribadi pada jendela inventori (berdampingan dengan halaman item bersama rekan dekat/pasangan).",
    "relatedWikiSlug": null,
    "aliases": [
      "Self (tab)",
      "\"Self\"",
      "Self"
    ],
    "sourceHash": "b903c7cfb21f"
  },
  {
    "id": "pemain-merah-pemain-jingga",
    "term": "pemain merah / pemain jingga",
    "originalTerm": "red player / orange player",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Status pemain berdasarkan warna Color Cursor akibat kejahatan atau PK.",
    "relatedWikiSlug": null,
    "aliases": [
      "red player / orange player",
      "red player",
      "orange player",
      "pemain merah / pemain jingga",
      "pemain merah",
      "pemain jingga"
    ],
    "sourceHash": "a3764d94b08c"
  },
  {
    "id": "kristal-penawar-racun",
    "term": "kristal penawar racun",
    "originalTerm": "antidote crystal",
    "category": "Item",
    "series": [
      "SAO"
    ],
    "description": "Item kristal penawar racun instan (melengkapi kristal teleportasi, kristal penyembuh, & kristal pemurnian).",
    "relatedWikiSlug": null,
    "aliases": [
      "antidote crystal",
      "kristal penawar racun"
    ],
    "sourceHash": "3d0279337b03"
  },
  {
    "id": "batu-suci-dari-jiwa-yang-kembali",
    "term": "Batu Suci dari Jiwa yang Kembali",
    "originalTerm": "Divine Stone of Returning Soul",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Item pembangkit langka jatuhan Nicholas the Renegade berwujud batu permata seukuran telur berpendar pelangi; hanya berlaku ±10 detik setelah kematian (diberikan Kirito kepada Klein).",
    "relatedWikiSlug": null,
    "aliases": [
      "Divine Stone of Returning Soul",
      "Batu Suci dari Jiwa yang Kembali"
    ],
    "sourceHash": "656d90336b15"
  },
  {
    "id": "kristal-perekam-pesan",
    "term": "kristal perekam pesan",
    "originalTerm": "recording crystal",
    "category": "Item",
    "series": [
      "SAO"
    ],
    "description": "Item kristal perekam suara yang dapat diaktifkan dengan timer (digunakan Sachi untuk meninggalkan pesan Natal di halaman item bersama).",
    "relatedWikiSlug": null,
    "aliases": [
      "recording crystal",
      "kristal perekam pesan"
    ],
    "sourceHash": "d7523a161845"
  },
  {
    "id": "lizardman-lord",
    "term": "Lizardman Lord",
    "originalTerm": "Lizardman Lord",
    "category": "Lainnya",
    "series": [
      "SAO"
    ],
    "description": "Monster kadal prajurit tangguh berlevel 82 yang dihadapi Kirito di labirin lantai 74 Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lizardman Lord"
    ],
    "sourceHash": "6e4c9777e9ed"
  },
  {
    "id": "frenzy-boar",
    "term": "Frenzy Boar",
    "originalTerm": "Frenzied Boar",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster babi hutan biru level satu.",
    "relatedWikiSlug": null,
    "aliases": [
      "Frenzied Boar",
      "Frenzy Boar"
    ],
    "sourceHash": "b7524f325d2d"
  },
  {
    "id": "fell-crescent",
    "term": "Fell Crescent",
    "originalTerm": "Fell Crescent",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill pedang lengkung.",
    "relatedWikiSlug": null,
    "aliases": [
      "Fell Crescent"
    ],
    "sourceHash": "85ee5c361486"
  },
  {
    "id": "horizontal-square",
    "term": "Horizontal Square",
    "originalTerm": "Horizontal Square",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill 4-serangan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Horizontal Square"
    ],
    "sourceHash": "cd0cafb378d9"
  },
  {
    "id": "reaver",
    "term": "Reaver",
    "originalTerm": "Reaver",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Skill dasar pedang lengkung satu tangan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Reaver"
    ],
    "sourceHash": "26c949da7aea"
  },
  {
    "id": "kobold-swamp-kobold",
    "term": "Kobold / Swamp Kobold",
    "originalTerm": "Kobold / Swamp Kobold",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster di lantai satu.",
    "relatedWikiSlug": null,
    "aliases": [
      "Kobold / Swamp Kobold",
      "Kobold",
      "Swamp Kobold"
    ],
    "sourceHash": "258d491b1995"
  },
  {
    "id": "little-nepenthe",
    "term": "Little Nepenthe",
    "originalTerm": "Little Nepenthe",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster tanaman (varian berbunga & berbuah).",
    "relatedWikiSlug": null,
    "aliases": [
      "Little Nepenthe"
    ],
    "sourceHash": "bd1124e64155"
  },
  {
    "id": "kagachi-the-samurai-lord",
    "term": "Kagachi the Samurai Lord",
    "originalTerm": "Kagachi the Samurai Lord",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Floor Boss lantai sepuluh Aincrad yang menghuni Kastel Seribu Ular dan bertarung menggunakan teknik pedang katana.",
    "relatedWikiSlug": null,
    "aliases": [
      "Kagachi the Samurai Lord"
    ],
    "sourceHash": "e9cf64004f2f"
  },
  {
    "id": "hiding",
    "term": "Hiding",
    "originalTerm": "Hiding",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill menyembunyikan diri.",
    "relatedWikiSlug": null,
    "aliases": [
      "Hiding"
    ],
    "sourceHash": "920bba8764eb"
  },
  {
    "id": "worm",
    "term": "Worm",
    "originalTerm": "Worm",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Monster cacing di luar Horunka.",
    "relatedWikiSlug": null,
    "aliases": [
      "Worm"
    ],
    "sourceHash": "db8d213f2d6c"
  },
  {
    "id": "forest-wasp",
    "term": "Forest Wasp",
    "originalTerm": "Forest Wasp",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Monster tawon raksasa penyembur racun di sisi timur Hutan Horunka.",
    "relatedWikiSlug": null,
    "aliases": [
      "Forest Wasp"
    ],
    "sourceHash": "799c655a42a9"
  },
  {
    "id": "yellow-wasp",
    "term": "Yellow Wasp",
    "originalTerm": "Yellow Wasp",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kerabat level lebih rendah dari Forest Wasp di sekitar Kota Awal.",
    "relatedWikiSlug": null,
    "aliases": [
      "Yellow Wasp"
    ],
    "sourceHash": "09dcb2a892a4"
  },
  {
    "id": "slant",
    "term": "Slant",
    "originalTerm": "Slant",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill tebasan diagonal tunggal pedang lurus satu tangan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Slant"
    ],
    "sourceHash": "3b1c48985aa2"
  },
  {
    "id": "swamp-kobold-rat-hunter-rat-hunter",
    "term": "Swamp Kobold Rat Hunter / Rat Hunter",
    "originalTerm": "Swamp Kobold Rat Hunter / Rat Hunter",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster Kobold kelas terlemah bersenjata tombak tulang.",
    "relatedWikiSlug": null,
    "aliases": [
      "Swamp Kobold Rat Hunter / Rat Hunter",
      "Swamp Kobold Rat Hunter",
      "Rat Hunter"
    ],
    "sourceHash": "6db5979737c5"
  },
  {
    "id": "swamp-kobold-trapper-trapper",
    "term": "Swamp Kobold Trapper / Trapper",
    "originalTerm": "Swamp Kobold Trapper / Trapper",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster Kobold berbahaya bersenjata belati dan kait tali.",
    "relatedWikiSlug": null,
    "aliases": [
      "Swamp Kobold Trapper / Trapper",
      "Swamp Kobold Trapper",
      "Trapper"
    ],
    "sourceHash": "61a2aaafe591"
  },
  {
    "id": "weapon-dropper",
    "term": "Weapon Dropper",
    "originalTerm": "Weapon Dropper",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Serangan khusus Swamp Kobold Trapper untuk melucuti senjata pemain.",
    "relatedWikiSlug": null,
    "aliases": [
      "Weapon Dropper"
    ],
    "sourceHash": "6687a578bd70"
  },
  {
    "id": "illfang-the-kobold-lord",
    "term": "Illfang the Kobold Lord",
    "originalTerm": "Illfang the Kobold Lord",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Floor Boss lantai pertama Aincrad yang bertarung bersama pengawal Ruin Kobold Sentinel dan pada fase terakhirnya beralih ke senjata tak terduga berupa katana nodachi.",
    "relatedWikiSlug": null,
    "aliases": [
      "Illfang the Kobold Lord"
    ],
    "sourceHash": "de1c155688dc"
  },
  {
    "id": "large-whip-spider-whip-spider",
    "term": "Large Whip Spider / Whip Spider",
    "originalTerm": "Large Whip Spider / Whip Spider",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Monster serangga pipih berlengan berduri (Udemushi) di Gua Horunka.",
    "relatedWikiSlug": null,
    "aliases": [
      "Large Whip Spider / Whip Spider",
      "Large Whip Spider",
      "Whip Spider"
    ],
    "sourceHash": "4f8a7b81bdbf"
  },
  {
    "id": "horizontal",
    "term": "Horizontal",
    "originalTerm": "Horizontal",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill tebasan mendatar satu serangan pedang lurus satu tangan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Horizontal"
    ],
    "sourceHash": "93c1f775241d"
  },
  {
    "id": "antrotherium",
    "term": "Antrotherium",
    "originalTerm": "Antrotherium",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Bos beruang raksasa baru di Gua Horunka.",
    "relatedWikiSlug": null,
    "aliases": [
      "Antrotherium"
    ],
    "sourceHash": "0a9698c20258"
  },
  {
    "id": "rage-spike",
    "term": "Rage Spike",
    "originalTerm": "Rage Spike",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill menerjang pedang lurus satu tangan (terbuka di proficiency 50).",
    "relatedWikiSlug": null,
    "aliases": [
      "Rage Spike"
    ],
    "sourceHash": "e6e6214dcde3"
  },
  {
    "id": "cross-hatch",
    "term": "Cross Hatch",
    "originalTerm": "Cross Hatch",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill dasar senjata Claw berbentuk silang X.",
    "relatedWikiSlug": null,
    "aliases": [
      "Cross Hatch"
    ],
    "sourceHash": "57dc0bf641a3"
  },
  {
    "id": "vertical",
    "term": "Vertical",
    "originalTerm": "Vertical",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill tebasan vertikal lurus pedang lurus satu tangan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Vertical"
    ],
    "sourceHash": "44e428207c9a"
  },
  {
    "id": "ruin-kobold-trooper",
    "term": "Ruin Kobold Trooper",
    "originalTerm": "Ruin Kobold Trooper",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster Kobold level 6 bersenjata kapak di Labirin lantai satu.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ruin Kobold Trooper"
    ],
    "sourceHash": "e604dde44a8b"
  },
  {
    "id": "linear",
    "term": "Linear",
    "originalTerm": "Linear",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill tusukan lurus dasar kategori Rapier.",
    "relatedWikiSlug": null,
    "aliases": [
      "Linear"
    ],
    "sourceHash": "e7cd0b2d5be1"
  },
  {
    "id": "blacksmithing",
    "term": "Blacksmithing",
    "originalTerm": "Blacksmithing",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill pandai besi / penempaan senjata.",
    "relatedWikiSlug": null,
    "aliases": [
      "Blacksmithing"
    ],
    "sourceHash": "7a5f80f15bd7"
  },
  {
    "id": "ruin-kobold-sentinel",
    "term": "Ruin Kobold Sentinel",
    "originalTerm": "Ruin Kobold Sentinel",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Monster Kobold berzirah logam & tombak kapak, pengawal Illfang the Kobold Lord.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ruin Kobold Sentinel"
    ],
    "sourceHash": "063f7f8fa0ee"
  },
  {
    "id": "riding",
    "term": "Riding",
    "originalTerm": "Riding",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill menunggang hewan tunggangan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Riding"
    ],
    "sourceHash": "2336e2d716f1"
  },
  {
    "id": "tsumuji-guruma-roda-pusaran",
    "term": "Tsumuji-guruma (\"Roda Pusaran\")",
    "originalTerm": "Tsumuji-guruma (\"Spiral Wheel\")",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill katana area 360 derajat berefek stun milik Illfang.",
    "relatedWikiSlug": null,
    "aliases": [
      "Tsumuji-guruma (\"Spiral Wheel\")",
      "Tsumuji-guruma (\"Roda Pusaran\")"
    ],
    "sourceHash": "d7037aa4c21b"
  },
  {
    "id": "ukifune-kapal-terangkat",
    "term": "Ukifune (\"Kapal Terangkat\")",
    "originalTerm": "Ukifune (\"Rising Ship\")",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill katana tebasan ke atas pembuka combo milik Illfang.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ukifune (\"Rising Ship\")",
      "Ukifune (\"Kapal Terangkat\")"
    ],
    "sourceHash": "51e86b50e4d8"
  },
  {
    "id": "hiougi-kipas-merah-menyala",
    "term": "Hiougi (\"Kipas Merah Menyala\")",
    "originalTerm": "Hiougi (\"Scarlet Fan\")",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill katana combo 3 serangan milik Illfang.",
    "relatedWikiSlug": null,
    "aliases": [
      "Hiougi (\"Scarlet Fan\")",
      "Hiougi (\"Kipas Merah Menyala\")"
    ],
    "sourceHash": "0eca1cab4a23"
  },
  {
    "id": "orochi-elite-guard",
    "term": "Orochi Elite Guard",
    "originalTerm": "Orochi Elite Guard",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster samurai pengguna katana di Kastel Seribu Ular (lantai sepuluh).",
    "relatedWikiSlug": null,
    "aliases": [
      "Orochi Elite Guard"
    ],
    "sourceHash": "b55af3a15b11"
  },
  {
    "id": "tsujikaze-angin-puyuh",
    "term": "Tsujikaze (\"Angin Puyuh\")",
    "originalTerm": "Tsujikaze (\"Cyclone\")",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill katana jarak jauh instan milik Illfang.",
    "relatedWikiSlug": null,
    "aliases": [
      "Tsujikaze (\"Cyclone\")",
      "Tsujikaze (\"Angin Puyuh\")"
    ],
    "sourceHash": "e33260198c79"
  },
  {
    "id": "gengetsu-bulan-semu",
    "term": "Gengetsu (\"Bulan Semu\")",
    "originalTerm": "Gengetsu (\"Phantom Moon\")",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill katana tebasan atas/bawah acak milik Illfang.",
    "relatedWikiSlug": null,
    "aliases": [
      "Gengetsu (\"Phantom Moon\")",
      "Gengetsu (\"Bulan Semu\")"
    ],
    "sourceHash": "f3f76eaef7de"
  },
  {
    "id": "whirlwind",
    "term": "Whirlwind",
    "originalTerm": "Whirlwind",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill kapak dua tangan milik Agil.",
    "relatedWikiSlug": null,
    "aliases": [
      "Whirlwind"
    ],
    "sourceHash": "f71b2ec111f2"
  },
  {
    "id": "howl",
    "term": "Howl",
    "originalTerm": "Howl",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill penarik aggro milik para tank.",
    "relatedWikiSlug": null,
    "aliases": [
      "Howl"
    ],
    "sourceHash": "e28258d52f27"
  },
  {
    "id": "sonic-leap",
    "term": "Sonic Leap",
    "originalTerm": "Sonic Leap",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill serbuan pedang satu tangan yang bisa dibidik menanjak ke udara.",
    "relatedWikiSlug": null,
    "aliases": [
      "Sonic Leap"
    ],
    "sourceHash": "cbc29c6c0347"
  },
  {
    "id": "vertical-arc",
    "term": "Vertical Arc",
    "originalTerm": "Vertical Arc",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill combo 2 serangan berbentuk huruf V milik Kirito.",
    "relatedWikiSlug": null,
    "aliases": [
      "Vertical Arc"
    ],
    "sourceHash": "86560a7ccfd8"
  },
  {
    "id": "trembling-ox",
    "term": "Trembling Ox",
    "originalTerm": "Trembling Ox",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster banteng raksasa lantai dua (tinggi bahu >2,5 meter, jangkauan target luas).",
    "relatedWikiSlug": null,
    "aliases": [
      "Trembling Ox"
    ],
    "sourceHash": "95d3e9e85572"
  },
  {
    "id": "search-pursuit",
    "term": "Search / Pursuit",
    "originalTerm": "Search / Pursuit",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill pencarian dan modifikasi pelacakan jejak kaki.",
    "relatedWikiSlug": null,
    "aliases": [
      "Search / Pursuit",
      "Search",
      "Pursuit"
    ],
    "sourceHash": "7c5ae0589f0b"
  },
  {
    "id": "meditation",
    "term": "Meditation",
    "originalTerm": "Meditation",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Extra Skill meditasi dari lantai enam (pemulihan HP & pengurangan durasi status negatif).",
    "relatedWikiSlug": null,
    "aliases": [
      "Meditation"
    ],
    "sourceHash": "33e3228b0440"
  },
  {
    "id": "martial-arts",
    "term": "Martial Arts",
    "originalTerm": "Martial Arts",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Extra Skill bela diri tangan kosong dari guru NPC lantai dua.",
    "relatedWikiSlug": null,
    "aliases": [
      "Martial Arts"
    ],
    "sourceHash": "a03f6be766b5"
  },
  {
    "id": "katana",
    "term": "Katana",
    "originalTerm": "Katana (skill)",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Kategori skill senjata katana.",
    "relatedWikiSlug": null,
    "aliases": [
      "Katana (skill)",
      "Katana"
    ],
    "sourceHash": "92a3e687cec2"
  },
  {
    "id": "red-spotted-beetle",
    "term": "Red Spotted Beetle",
    "originalTerm": "Red Spotted Beetle",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster di pegunungan berbatu timur Marome (sumber material upgrade pedang satu tangan).",
    "relatedWikiSlug": null,
    "aliases": [
      "Red Spotted Beetle"
    ],
    "sourceHash": "1a2392779143"
  },
  {
    "id": "throwing-knife",
    "term": "Throwing Knife",
    "originalTerm": "Throwing Knife",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill senjata lempar pisau jarak jauh (jumlah pisau terbatas).",
    "relatedWikiSlug": null,
    "aliases": [
      "Throwing Knife"
    ],
    "sourceHash": "3fdd1df858e9"
  },
  {
    "id": "windwasp",
    "term": "Windwasp",
    "originalTerm": "Windwasp",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster tawon terbang hitam bergaris hijau (~45 cm) di zona barat lantai dua; sumber Windwasp Needle.",
    "relatedWikiSlug": null,
    "aliases": [
      "Windwasp"
    ],
    "sourceHash": "a49f625eba5d"
  },
  {
    "id": "jagged-worm",
    "term": "Jagged Worm",
    "originalTerm": "Jagged Worm",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster cacing berbahaya di sisi selatan zona Windwasp (lantai dua).",
    "relatedWikiSlug": null,
    "aliases": [
      "Jagged Worm"
    ],
    "sourceHash": "a0ab327ac7a6"
  },
  {
    "id": "storm-hornet",
    "term": "Storm Hornet",
    "originalTerm": "Storm Hornet",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster tawon terbang varian lebih kuat daripada Windwasp.",
    "relatedWikiSlug": null,
    "aliases": [
      "Storm Hornet"
    ],
    "sourceHash": "52f468275eb1"
  },
  {
    "id": "flash-blow",
    "term": "Flash Blow",
    "originalTerm": "Flash Blow",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill pukulan dasar kategori Martial Arts.",
    "relatedWikiSlug": null,
    "aliases": [
      "Flash Blow"
    ],
    "sourceHash": "8e8e0c8792dd"
  },
  {
    "id": "trembling-cow",
    "term": "Trembling Cow",
    "originalTerm": "Trembling Cow",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Varian betina dari Trembling Ox di lantai dua; ukurannya hampir dua kali lipat pejantannya, nyaris setara bos.",
    "relatedWikiSlug": null,
    "aliases": [
      "Trembling Cow"
    ],
    "sourceHash": "d3f9f56b71b3"
  },
  {
    "id": "eavesdropping",
    "term": "Eavesdropping",
    "originalTerm": "Eavesdropping",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill menguping menembus pintu tertutup yang kedap suara.",
    "relatedWikiSlug": null,
    "aliases": [
      "Eavesdropping"
    ],
    "sourceHash": "9866effc804e"
  },
  {
    "id": "inventory-expansion-expansion",
    "term": "Inventory Expansion / Expansion",
    "originalTerm": "Inventory Expansion / Expansion",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill penambah kapasitas ruang inventori pemain.",
    "relatedWikiSlug": null,
    "aliases": [
      "Inventory Expansion / Expansion",
      "Inventory Expansion",
      "Expansion"
    ],
    "sourceHash": "674b7411326d"
  },
  {
    "id": "quick-change",
    "term": "Quick Change",
    "originalTerm": "Quick Change",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Modifikasi weapon skill untuk mengganti senjata ke cadangan secara instan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Quick Change"
    ],
    "sourceHash": "0fbe61450fb7"
  },
  {
    "id": "robbing",
    "term": "Robbing",
    "originalTerm": "Robbing",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill milik mob penjarah yang langsung menimpa hak kepemilikan item.",
    "relatedWikiSlug": null,
    "aliases": [
      "Robbing"
    ],
    "sourceHash": "c1bc67ca3c92"
  },
  {
    "id": "bullbous-bow",
    "term": "Bullbous Bow",
    "originalTerm": "Bullbous Bow",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Satu-satunya Field Boss di lantai dua; banteng raksasa bertanduk empat setinggi hampir 4 meter berdahi bulat menonjol.",
    "relatedWikiSlug": null,
    "aliases": [
      "Bullbous Bow"
    ],
    "sourceHash": "4daaf411e464"
  },
  {
    "id": "parallel-sting",
    "term": "Parallel Sting",
    "originalTerm": "Parallel Sting",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill dua tusukan kategori Rapier.",
    "relatedWikiSlug": null,
    "aliases": [
      "Parallel Sting"
    ],
    "sourceHash": "6586ba248b7f"
  },
  {
    "id": "lesser-taurus-striker-taurus",
    "term": "Lesser Taurus Striker / Taurus",
    "originalTerm": "Lesser Taurus Striker / Taurus",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster humanoid berkepala banteng bersenjata palu dua tangan di Menara Labirin lantai dua.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lesser Taurus Striker / Taurus",
      "Lesser Taurus Striker",
      "Taurus"
    ],
    "sourceHash": "1585f411a1fd"
  },
  {
    "id": "numbing-impact",
    "term": "Numbing Impact",
    "originalTerm": "Numbing Impact",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Skill serangan melumpuhkan milik monster Taurus dan bos lantai dua.",
    "relatedWikiSlug": null,
    "aliases": [
      "Numbing Impact"
    ],
    "sourceHash": "7c28d7f3b16a"
  },
  {
    "id": "numbing-detonation",
    "term": "Numbing Detonation",
    "originalTerm": "Numbing Detonation",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill khusus milik Floor Boss lantai dua berefek debuff pelumpuh.",
    "relatedWikiSlug": null,
    "aliases": [
      "Numbing Detonation"
    ],
    "sourceHash": "523ce5c523c4"
  },
  {
    "id": "cooking",
    "term": "Cooking",
    "originalTerm": "Cooking",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill memasak makanan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Cooking"
    ],
    "sourceHash": "6a216da09e34"
  },
  {
    "id": "one-handed-sword",
    "term": "One-Handed Sword",
    "originalTerm": "One-Handed Sword",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Kategori skill pedang satu tangan.",
    "relatedWikiSlug": null,
    "aliases": [
      "One-Handed Sword"
    ],
    "sourceHash": "3c672da422b4"
  },
  {
    "id": "one-handed-weapon-crafting",
    "term": "One-Handed Weapon Crafting",
    "originalTerm": "One-Handed Weapon Crafting",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Skill penempaan senjata satu tangan.",
    "relatedWikiSlug": null,
    "aliases": [
      "One-Handed Weapon Crafting"
    ],
    "sourceHash": "805a526baafe"
  },
  {
    "id": "taurus-ringhurler",
    "term": "Taurus Ringhurler",
    "originalTerm": "Taurus Ringhurler",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster Taurus tangguh di labirin lantai dua; sumber senjata lempar jarak jauh eksentrik.",
    "relatedWikiSlug": null,
    "aliases": [
      "Taurus Ringhurler"
    ],
    "sourceHash": "4e3c26fa86de"
  },
  {
    "id": "baran-the-general-taurus-jenderal-baran",
    "term": "Baran the General Taurus / Jenderal Baran",
    "originalTerm": "Baran the General Taurus",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sub-bos / bos pembuka lantai dua Aincrad sebelum kemunculan Asterios the Taurus King; menggunakan versi elit serangan khusus ras Taurus.",
    "relatedWikiSlug": null,
    "aliases": [
      "Baran the General Taurus",
      "Baran the General Taurus / Jenderal Baran",
      "Jenderal Baran"
    ],
    "sourceHash": "711eb210a26d"
  },
  {
    "id": "nato-the-colonel-taurus",
    "term": "Nato the Colonel Taurus",
    "originalTerm": "Nato the Colonel Taurus",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Pengawal setara bos menengah milik Baran the General Taurus.",
    "relatedWikiSlug": null,
    "aliases": [
      "Nato the Colonel Taurus"
    ],
    "sourceHash": "417e00f114af"
  },
  {
    "id": "asterios-the-taurus-king-raja-asterios",
    "term": "Asterios the Taurus King / Raja Asterios",
    "originalTerm": "Asterios the Taurus King",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Floor Boss sejati lantai dua Aincrad; hitam pekat, bertanduk enam, bermahkota platina, 6 lapis HP, & memiliki serangan napas petir pelumpuh.",
    "relatedWikiSlug": null,
    "aliases": [
      "Asterios the Taurus King",
      "Asterios the Taurus King / Raja Asterios",
      "Raja Asterios"
    ],
    "sourceHash": "c4a236570716"
  },
  {
    "id": "taurus-ironguard",
    "term": "Taurus Ironguard",
    "originalTerm": "Taurus Ironguard",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Varian monster Taurus berhelm logam berat di labirin lantai dua.",
    "relatedWikiSlug": null,
    "aliases": [
      "Taurus Ironguard"
    ],
    "sourceHash": "48a6fb460db6"
  },
  {
    "id": "crescent-moon",
    "term": "Crescent Moon",
    "originalTerm": "Crescent Moon",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill tendangan vertikal berputar ke belakang kategori Martial Arts.",
    "relatedWikiSlug": null,
    "aliases": [
      "Crescent Moon"
    ],
    "sourceHash": "56dca5bc41cb"
  },
  {
    "id": "shooting-star",
    "term": "Shooting Star",
    "originalTerm": "Shooting Star",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill serbuan kategori Rapier milik Asuna.",
    "relatedWikiSlug": null,
    "aliases": [
      "Shooting Star"
    ],
    "sourceHash": "0791dc3d60c5"
  },
  {
    "id": "treant-sapling",
    "term": "Treant Sapling",
    "originalTerm": "Treant Sapling",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster pohon muda di Hutan Kabut Bergoyang (lantai tiga); tidak terdeteksi Search saat mematung.",
    "relatedWikiSlug": null,
    "aliases": [
      "Treant Sapling"
    ],
    "sourceHash": "e0f430f6f8e8"
  },
  {
    "id": "elder-treant",
    "term": "Elder Treant",
    "originalTerm": "Elder Treant",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Wujud dewasa yang jauh lebih kuat dari Treant Sapling.",
    "relatedWikiSlug": null,
    "aliases": [
      "Elder Treant"
    ],
    "sourceHash": "9fd7df585f62"
  },
  {
    "id": "forest-elven-hallowed-knight",
    "term": "Forest Elven Hallowed Knight",
    "originalTerm": "Forest Elven Hallowed Knight",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Mob elit ksatria forest elf setara lantai tujuh.",
    "relatedWikiSlug": null,
    "aliases": [
      "Forest Elven Hallowed Knight"
    ],
    "sourceHash": "65a446ee71bd"
  },
  {
    "id": "dark-elven-royal-guard",
    "term": "Dark Elven Royal Guard",
    "originalTerm": "Dark Elven Royal Guard",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Mob elit pengawal kerajaan dark elf setara lantai tujuh.",
    "relatedWikiSlug": null,
    "aliases": [
      "Dark Elven Royal Guard"
    ],
    "sourceHash": "ac740b2de84a"
  },
  {
    "id": "forest-elven-falconer",
    "term": "Forest Elven Falconer",
    "originalTerm": "Forest Elven Falconer",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Mob penjinak elang forest elf lantai tiga yang menyerang dari darat & udara.",
    "relatedWikiSlug": null,
    "aliases": [
      "Forest Elven Falconer"
    ],
    "sourceHash": "41b69ba8a104"
  },
  {
    "id": "dark-elven-wolfhandler",
    "term": "Dark Elven Wolfhandler",
    "originalTerm": "Dark Elven Wolfhandler",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Mob pawang serigala milik pasukan dark elf lantai tiga.",
    "relatedWikiSlug": null,
    "aliases": [
      "Dark Elven Wolfhandler"
    ],
    "sourceHash": "5821695d2baf"
  },
  {
    "id": "thicket-spider",
    "term": "Thicket Spider",
    "originalTerm": "Thicket Spider",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster laba-laba beracun pelompat di Hutan Kabut Bergoyang (lantai tiga).",
    "relatedWikiSlug": null,
    "aliases": [
      "Thicket Spider"
    ],
    "sourceHash": "0f56e96362c8"
  },
  {
    "id": "copse-spider",
    "term": "Copse Spider",
    "originalTerm": "Copse Spider",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Varian monster laba-laba yang lebih besar daripada Thicket Spider di lantai tiga.",
    "relatedWikiSlug": null,
    "aliases": [
      "Copse Spider"
    ],
    "sourceHash": "56d2a2426173"
  },
  {
    "id": "nephila-regina-ratu-nephila",
    "term": "Nephila Regina / Ratu Nephila",
    "originalTerm": "Nephila Regina / Queen Nephila",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Bos ratu laba-laba gua sarang laba-laba lantai tiga (2 lapis HP; menjatuhkan \"Taring Beracun Ratu Laba-Laba\").",
    "relatedWikiSlug": null,
    "aliases": [
      "Nephila Regina / Queen Nephila",
      "Nephila Regina",
      "Queen Nephila",
      "Nephila Regina / Ratu Nephila",
      "Ratu Nephila"
    ],
    "sourceHash": "f4df0b38a2bd"
  },
  {
    "id": "oblique",
    "term": "Oblique",
    "originalTerm": "Oblique",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill tusukan rendah kategori Rapier (jangkauan lebih pendek daripada Linear, daya serang lebih tinggi).",
    "relatedWikiSlug": null,
    "aliases": [
      "Oblique"
    ],
    "sourceHash": "06bcd14314a7"
  },
  {
    "id": "horizontal-arc",
    "term": "Horizontal Arc",
    "originalTerm": "Horizontal Arc",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill tebasan mendatar dua serangan kategori One-Handed Sword.",
    "relatedWikiSlug": null,
    "aliases": [
      "Horizontal Arc"
    ],
    "sourceHash": "90f878cba624"
  },
  {
    "id": "roaring-wolf",
    "term": "Roaring Wolf",
    "originalTerm": "Roaring Wolf",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Monster serigala bersurai kuning di lantai tiga yang melolong memanggil kawanannya saat HP turun setengah.",
    "relatedWikiSlug": null,
    "aliases": [
      "Roaring Wolf"
    ],
    "sourceHash": "69d882315eba"
  },
  {
    "id": "treble-scythe",
    "term": "Treble Scythe",
    "originalTerm": "Treble Scythe",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill saber tingkat tinggi 3 serangan berputar milik ksatria dark elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "Treble Scythe"
    ],
    "sourceHash": "20f49135d727"
  },
  {
    "id": "tailoring",
    "term": "Tailoring",
    "originalTerm": "Tailoring",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill kerajinan menjahit pakaian (sempat diambil lalu dicopot Asuna).",
    "relatedWikiSlug": null,
    "aliases": [
      "Tailoring"
    ],
    "sourceHash": "964bc1c081b5"
  },
  {
    "id": "light-metal-armor",
    "term": "Light Metal Armor",
    "originalTerm": "Light Metal Armor",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill mengenakan zirah logam ringan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Light Metal Armor"
    ],
    "sourceHash": "14050f7e601a"
  },
  {
    "id": "acrobatics",
    "term": "Acrobatics",
    "originalTerm": "Acrobatics",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill kelincahan akrobatik.",
    "relatedWikiSlug": null,
    "aliases": [
      "Acrobatics"
    ],
    "sourceHash": "3b5627fae6e0"
  },
  {
    "id": "weight-limit-expansion",
    "term": "Weight Limit Expansion",
    "originalTerm": "Weight Limit Expansion",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill penambah batas bobot barang bawaan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Weight Limit Expansion"
    ],
    "sourceHash": "50e1c0651359"
  },
  {
    "id": "fishing",
    "term": "Fishing",
    "originalTerm": "Fishing",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill memancing ikan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Fishing"
    ],
    "sourceHash": "b027e978d5f1"
  },
  {
    "id": "spotting-bonus",
    "term": "Spotting Bonus",
    "originalTerm": "Spotting Bonus",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill mod dari Search level 100 untuk mendeteksi target bersembunyi.",
    "relatedWikiSlug": null,
    "aliases": [
      "Spotting Bonus"
    ],
    "sourceHash": "a4ae1c9fa393"
  },
  {
    "id": "search-distance-bonus",
    "term": "Search Distance Bonus",
    "originalTerm": "Search Distance Bonus",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill mod dari Search level 50 untuk memperluas jangkauan pencarian.",
    "relatedWikiSlug": null,
    "aliases": [
      "Search Distance Bonus"
    ],
    "sourceHash": "669d72e410fe"
  },
  {
    "id": "double-cleave",
    "term": "Double Cleave",
    "originalTerm": "Double Cleave",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill kapak satu tangan 2 serangan berputar milik Morte.",
    "relatedWikiSlug": null,
    "aliases": [
      "Double Cleave"
    ],
    "sourceHash": "937042497f6f"
  },
  {
    "id": "sharp-nail",
    "term": "Sharp Nail",
    "originalTerm": "Sharp Nail",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill 3 tebasan vertikal pedang satu tangan milik Kirito.",
    "relatedWikiSlug": null,
    "aliases": [
      "Sharp Nail"
    ],
    "sourceHash": "37e5f1c8dde0"
  },
  {
    "id": "fallen-elf-warrior",
    "term": "Fallen Elf Warrior",
    "originalTerm": "Fallen Elf / Fallen Elf Warrior / Fallen Elf Commander",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Ras elf terbuang berkulit ungu gelap membusuk yang bersekutu dengan kaum forest elf.",
    "relatedWikiSlug": null,
    "aliases": [
      "Fallen Elf / Fallen Elf Warrior / Fallen Elf Commander",
      "Fallen Elf",
      "Fallen Elf Warrior",
      "Fallen Elf Commander",
      "Fallen Elf Warrior / Fallen Elf Commander / Fallen Elf"
    ],
    "sourceHash": "675a71e75250"
  },
  {
    "id": "nerius-the-evil-treant",
    "term": "Nerius the Evil Treant",
    "originalTerm": "Nerius the Evil Treant",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Floor Boss lantai tiga Aincrad; monster pohon raksasa yang memiliki skill racun area luas baru pada versi ritel.",
    "relatedWikiSlug": null,
    "aliases": [
      "Nerius the Evil Treant"
    ],
    "sourceHash": "2653bc1e95e0"
  },
  {
    "id": "sprint",
    "term": "Sprint",
    "originalTerm": "Sprint",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill peningkatan kecepatan berlari milik Asuna.",
    "relatedWikiSlug": null,
    "aliases": [
      "Sprint"
    ],
    "sourceHash": "5681d900757a"
  },
  {
    "id": "swimming",
    "term": "Swimming",
    "originalTerm": "Swimming",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill berenang (mempercepat renang, mengurangi hambatan air, memperpanjang waktu di bawah air).",
    "relatedWikiSlug": null,
    "aliases": [
      "Swimming"
    ],
    "sourceHash": "5c4ad7a4798e"
  },
  {
    "id": "magnatherium",
    "term": "Magnatherium",
    "originalTerm": "Magnatherium",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster raksasa bertanduk mirip beruang penyembur napas api setinggi ~7,5 meter di hutan tenggara Rovia.",
    "relatedWikiSlug": null,
    "aliases": [
      "Magnatherium"
    ],
    "sourceHash": "e83ea74c686e"
  },
  {
    "id": "lumber",
    "term": "Lumber",
    "originalTerm": "Lumber",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill menebang pohon berukuran besar.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lumber"
    ],
    "sourceHash": "4012b54912f3"
  },
  {
    "id": "gaudy-nepenthes",
    "term": "Gaudy Nepenthes",
    "originalTerm": "Gaudy Nepenthes",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster tanaman di hutan tenggara Rovia.",
    "relatedWikiSlug": null,
    "aliases": [
      "Gaudy Nepenthes"
    ],
    "sourceHash": "32c9fe66d920"
  },
  {
    "id": "carpentry",
    "term": "Carpentry",
    "originalTerm": "Carpentry",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill pertukangan kayu (dapat memulihkan durability kapal).",
    "relatedWikiSlug": null,
    "aliases": [
      "Carpentry"
    ],
    "sourceHash": "cb98f6dbe109"
  },
  {
    "id": "scuttle-crab",
    "term": "Scuttle Crab",
    "originalTerm": "Scuttle Crab",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster kepiting raksasa selebar ~4 meter di dungeon tenggelam lantai empat (titik lemah mulut, memiliki napas gelembung).",
    "relatedWikiSlug": null,
    "aliases": [
      "Scuttle Crab"
    ],
    "sourceHash": "e69e3369ef89"
  },
  {
    "id": "streak",
    "term": "Streak",
    "originalTerm": "Streak",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill tebasan diagonal dasar kategori Rapier.",
    "relatedWikiSlug": null,
    "aliases": [
      "Streak"
    ],
    "sourceHash": "474c1e890118"
  },
  {
    "id": "distraction",
    "term": "Distraction",
    "originalTerm": "Distraction",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill mod dari Throwing Knife untuk mengalihkan perhatian musuh.",
    "relatedWikiSlug": null,
    "aliases": [
      "Distraction"
    ],
    "sourceHash": "59baa0f0a348"
  },
  {
    "id": "biceps-archelon-archelon",
    "term": "Biceps Archelon / Archelon",
    "originalTerm": "Biceps Archelon",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Field Boss lantai empat Aincrad di danau kaldera; kura-kura air purba berkepala dua sepanjang ~18 meter.",
    "relatedWikiSlug": null,
    "aliases": [
      "Biceps Archelon",
      "Biceps Archelon / Archelon",
      "Archelon"
    ],
    "sourceHash": "5393a90d4308"
  },
  {
    "id": "water-moon",
    "term": "Water Moon",
    "originalTerm": "Water Moon",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill tendangan memutar kaki kiri kategori Martial Arts.",
    "relatedWikiSlug": null,
    "aliases": [
      "Water Moon"
    ],
    "sourceHash": "e2d598441b9a"
  },
  {
    "id": "flashing-penetrator",
    "term": "Flashing Penetrator",
    "originalTerm": "Flashing Penetrator",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill tusukan teragung kategori Rapier (digunakan Viscount Yofilis).",
    "relatedWikiSlug": null,
    "aliases": [
      "Flashing Penetrator"
    ],
    "sourceHash": "d86eea71c3fd"
  },
  {
    "id": "wythege-the-hippocampus",
    "term": "Wythege the Hippocampus",
    "originalTerm": "Wythege the Hippocampus",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Floor Boss lantai empat Aincrad; setengah kuda bersirip cakar & surai tentakel, setengah ikan (6 lapis HP).",
    "relatedWikiSlug": null,
    "aliases": [
      "Wythege the Hippocampus"
    ],
    "sourceHash": "ee5abf942dec"
  },
  {
    "id": "water-inflow",
    "term": "Water Inflow",
    "originalTerm": "Water Inflow",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Kemampuan khusus Wythege yang mengunci pintu dari dalam dan membanjiri ruang bos dengan air.",
    "relatedWikiSlug": null,
    "aliases": [
      "Water Inflow"
    ],
    "sourceHash": "75222995fcbd"
  },
  {
    "id": "triangular",
    "term": "Triangular",
    "originalTerm": "Triangular",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill combo 3 serangan kategori Rapier (serangan terkuat Asuna per awal lantai lima).",
    "relatedWikiSlug": null,
    "aliases": [
      "Triangular"
    ],
    "sourceHash": "5ffe463f4cb2"
  },
  {
    "id": "appraisal",
    "term": "Appraisal",
    "originalTerm": "Appraisal",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill mengidentifikasi properti item yang belum teridentifikasi.",
    "relatedWikiSlug": null,
    "aliases": [
      "Appraisal"
    ],
    "sourceHash": "9f5bafeb2b21"
  },
  {
    "id": "recitation",
    "term": "Recitation",
    "originalTerm": "Recitation",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill non-tempur (pelafalan/deklamasi).",
    "relatedWikiSlug": null,
    "aliases": [
      "Recitation"
    ],
    "sourceHash": "89e36fbbbd61"
  },
  {
    "id": "mixing",
    "term": "Mixing",
    "originalTerm": "Mixing",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill meramu/pencampuran bahan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Mixing"
    ],
    "sourceHash": "cd495d31a62f"
  },
  {
    "id": "candlepower",
    "term": "Candlepower",
    "originalTerm": "Candlepower",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Efek sihir pada Ring of Candlelight.",
    "relatedWikiSlug": null,
    "aliases": [
      "Candlepower"
    ],
    "sourceHash": "85a2690df4b9"
  },
  {
    "id": "mournful-wraith",
    "term": "Mournful Wraith",
    "originalTerm": "Mournful Wraith",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster tipe astral yang keluar dari sarkofagus di tingkat kedua katakombe lantai lima.",
    "relatedWikiSlug": null,
    "aliases": [
      "Mournful Wraith"
    ],
    "sourceHash": "1483ebf29864"
  },
  {
    "id": "sly-shrewman",
    "term": "Sly Shrewman",
    "originalTerm": "Sly Shrewman",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster penjarah mungil (~45 cm) berkulit kebiruan & bermoncong tikus celurut di tingkat ketiga katakombe lantai lima; memiliki skill Robbing.",
    "relatedWikiSlug": null,
    "aliases": [
      "Sly Shrewman"
    ],
    "sourceHash": "03619269e6b0"
  },
  {
    "id": "moldy-mummy",
    "term": "Moldy Mummy",
    "originalTerm": "Moldy Mummy",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster mumi beracun di tingkat kedua katakombe lantai lima.",
    "relatedWikiSlug": null,
    "aliases": [
      "Moldy Mummy"
    ],
    "sourceHash": "83d1700ea2ac"
  },
  {
    "id": "heavy-armor",
    "term": "Heavy Armor",
    "originalTerm": "Heavy Armor",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill mengenakan zirah logam berat (digunakan Liten).",
    "relatedWikiSlug": null,
    "aliases": [
      "Heavy Armor"
    ],
    "sourceHash": "6dcf2df5835a"
  },
  {
    "id": "throwing-weapons",
    "term": "Throwing Weapons",
    "originalTerm": "Throwing Weapons",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Kategori senjata lempar tempat chakram berada.",
    "relatedWikiSlug": null,
    "aliases": [
      "Throwing Weapons"
    ],
    "sourceHash": "2b3ca897f740"
  },
  {
    "id": "fuscus-the-vacant-colossus-fuscus",
    "term": "Fuscus the Vacant Colossus / Fuscus",
    "originalTerm": "Fuscus the Vacant Colossus",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Floor Boss lantai lima Aincrad (seluruh ruang bos adalah tubuh golem-nya; 6 lapis HP; wajah muncul di langit-langit & lantai mengubah tangga menjadi mulut; pada bilah HP ke-6 berwujud golem humanoid setinggi >9 meter).",
    "relatedWikiSlug": null,
    "aliases": [
      "Fuscus the Vacant Colossus",
      "Fuscus the Vacant Colossus / Fuscus",
      "Fuscus"
    ],
    "sourceHash": "3b2871602a19"
  },
  {
    "id": "snake-samurai",
    "term": "Snake Samurai",
    "originalTerm": "Snake Samurai",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster samurai ular tangguh di labirin lantai sepuluh.",
    "relatedWikiSlug": null,
    "aliases": [
      "Snake Samurai"
    ],
    "sourceHash": "a1a81802ee8b"
  },
  {
    "id": "cascade",
    "term": "Cascade",
    "originalTerm": "Cascade",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill tebasan atas kepala kategori pedang dua tangan milik Hafner.",
    "relatedWikiSlug": null,
    "aliases": [
      "Cascade"
    ],
    "sourceHash": "198b87f07cd6"
  },
  {
    "id": "acute-vault",
    "term": "Acute Vault",
    "originalTerm": "Acute Vault",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill serbuan lompatan udara kategori Claw milik Argo.",
    "relatedWikiSlug": null,
    "aliases": [
      "Acute Vault"
    ],
    "sourceHash": "7baa474ae1e9"
  },
  {
    "id": "threatening-roar",
    "term": "Threatening Roar",
    "originalTerm": "Threatening Roar",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Taunt skill pancingan aggro kategori Shield milik Shivata & Liten.",
    "relatedWikiSlug": null,
    "aliases": [
      "Threatening Roar"
    ],
    "sourceHash": "ddacff72c3e6"
  },
  {
    "id": "shield",
    "term": "Shield",
    "originalTerm": "Shield (skill)",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Kategori skill perisai.",
    "relatedWikiSlug": null,
    "aliases": [
      "Shield (skill)",
      "Shield"
    ],
    "sourceHash": "c0c1be248f03"
  },
  {
    "id": "cataract",
    "term": "Cataract",
    "originalTerm": "Cataract",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill 2 serangan kategori pedang dua tangan milik Hafner.",
    "relatedWikiSlug": null,
    "aliases": [
      "Cataract"
    ],
    "sourceHash": "7a8cd5b03f89"
  },
  {
    "id": "diagonal-sting",
    "term": "Diagonal Sting",
    "originalTerm": "Diagonal Sting",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill tusukan atas-bawah kategori Rapier milik Asuna.",
    "relatedWikiSlug": null,
    "aliases": [
      "Diagonal Sting"
    ],
    "sourceHash": "564ad5976612"
  },
  {
    "id": "wall-running",
    "term": "Wall-Running",
    "originalTerm": "Wall-Running",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill non-sistem berlari menapaki dinding buatan Kirito (3 langkah normal; hingga ~10 langkah dengan Sword of Eventide).",
    "relatedWikiSlug": null,
    "aliases": [
      "Wall-Running"
    ],
    "sourceHash": "d57fb30c3f1c"
  },
  {
    "id": "shortened-skill-delay",
    "term": "Shortened Skill Delay",
    "originalTerm": "Shortened Skill Delay",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill mod pedang satu tangan di proficiency 150 untuk mempersingkat jeda pasca-skill.",
    "relatedWikiSlug": null,
    "aliases": [
      "Shortened Skill Delay"
    ],
    "sourceHash": "b76ad0e9c979"
  },
  {
    "id": "critical-rate-increase",
    "term": "Critical Rate Increase",
    "originalTerm": "Critical Rate Increase",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill mod pedang satu tangan di proficiency 150 untuk meningkatkan peluang critical hit.",
    "relatedWikiSlug": null,
    "aliases": [
      "Critical Rate Increase"
    ],
    "sourceHash": "89e090ad1b85"
  },
  {
    "id": "kuchina-elite-assassin",
    "term": "Kuchina Elite Assassin",
    "originalTerm": "Kuchina Elite Assassin",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster ninja ular tangguh di Kastel Seribu Ular (lantai sepuluh), sejajar dengan Orochi Elite Guard.",
    "relatedWikiSlug": null,
    "aliases": [
      "Kuchina Elite Assassin"
    ],
    "sourceHash": "438635661c17"
  },
  {
    "id": "annoying-wraith",
    "term": "Annoying Wraith",
    "originalTerm": "Annoying Wraith",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster hantu astral wanita di kediaman rahasia Pithagrus (kursor \"ANNOYING WRAITH\"; titik lemah bintil padat di tengah dada & debuff Chillness).",
    "relatedWikiSlug": null,
    "aliases": [
      "Annoying Wraith"
    ],
    "sourceHash": "f01368907694"
  },
  {
    "id": "resentful-wraith",
    "term": "Resentful Wraith",
    "originalTerm": "Resentful Wraith",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Bos hantu astral pria berjubah Romawi di gudang kediaman rahasia Pithagrus dengan berbagai debuff.",
    "relatedWikiSlug": null,
    "aliases": [
      "Resentful Wraith"
    ],
    "sourceHash": "3a90db4c2146"
  },
  {
    "id": "vertical-square",
    "term": "Vertical Square",
    "originalTerm": "Vertical Square",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill 4 serangan vertikal pedang satu tangan pada proficiency 150 (pasangan Horizontal Square).",
    "relatedWikiSlug": null,
    "aliases": [
      "Vertical Square"
    ],
    "sourceHash": "e032f2a190e4"
  },
  {
    "id": "folium",
    "term": "Folium",
    "originalTerm": "Folium",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill tebasan langka kategori Rapier pada proficiency 150 berbentuk huruf l kecil sambung (digunakan Asuna).",
    "relatedWikiSlug": null,
    "aliases": [
      "Folium"
    ],
    "sourceHash": "13c0590ba202"
  },
  {
    "id": "muriqui-snatcher",
    "term": "Muriqui Snatcher",
    "originalTerm": "Muriqui Snatcher / Muriqui Brawler / Muriqui Nut Thrower",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster monyet hutan lantai enam setinggi ~120 cm (kursor \"MURIQUI\"); varian Snatcher memiliki kantong perut & skill Robbing.",
    "relatedWikiSlug": null,
    "aliases": [
      "Muriqui Snatcher / Muriqui Brawler / Muriqui Nut Thrower",
      "Muriqui Snatcher",
      "Muriqui Brawler",
      "Muriqui Nut Thrower"
    ],
    "sourceHash": "db9066b52371"
  },
  {
    "id": "shmargor",
    "term": "Shmargor",
    "originalTerm": "Shmargor",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Naga racun jahat legendaris asal ular pemakan buah Pohon Suci hitam yang kabur ke ujung utara setelah dikalahkan Selm; durinya dipotong Jenderal N'ltzahh.",
    "relatedWikiSlug": null,
    "aliases": [
      "Shmargor"
    ],
    "sourceHash": "8d1189847cf5"
  },
  {
    "id": "ichthyoid-cultivator",
    "term": "Ichthyoid Cultivator",
    "originalTerm": "Ichthyoid Cultivator",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Monster setengah ikan di menara labirin lantai empat yang kabur di 50% HP (penghasil Ichthyoid Potato).",
    "relatedWikiSlug": null,
    "aliases": [
      "Ichthyoid Cultivator"
    ],
    "sourceHash": "383d8b40b341"
  },
  {
    "id": "living-statue",
    "term": "Living Statue",
    "originalTerm": "Living Statue",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster patung hidup di ruang pertama dungeon penghubung lantai enam.",
    "relatedWikiSlug": null,
    "aliases": [
      "Living Statue"
    ],
    "sourceHash": "d38f27d4c513"
  },
  {
    "id": "mongolian-death-worm",
    "term": "Mongolian death worm",
    "originalTerm": "Mongolian death worm",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster cacing gurun di ngarai berpasir barat laut lantai enam.",
    "relatedWikiSlug": null,
    "aliases": [
      "Mongolian death worm"
    ],
    "sourceHash": "b46d4086a92c"
  },
  {
    "id": "ophiometus",
    "term": "Ophiometus",
    "originalTerm": "Ophiometus",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster bintang laut raksasa tak terkalahkan di dasar Danau Talpha yang menjulurkan lengan panjang menyeret perenang ke dasar danau.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ophiometus"
    ],
    "sourceHash": "9706badcbca1"
  },
  {
    "id": "covetous-ooze",
    "term": "Covetous Ooze",
    "originalTerm": "Covetous Ooze",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster slime kuning kecokelatan (~1 m) di gua selatan lantai enam bertentakel pencuri senjata; titik lemah inti bening (~2 cm).",
    "relatedWikiSlug": null,
    "aliases": [
      "Covetous Ooze"
    ],
    "sourceHash": "ddbc635488a0"
  },
  {
    "id": "dark-elven-scout",
    "term": "Dark Elven Scout",
    "originalTerm": "Dark Elven Scout",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "NPC pengawal dark elf laki-laki dingin (kursor 'Dark Elf Scout') yang menjadi anggota ke-5 party faksi dark elf bila Kizmel gugur di lantai tiga.",
    "relatedWikiSlug": null,
    "aliases": [
      "Dark Elven Scout"
    ],
    "sourceHash": "5a39203ea9b7"
  },
  {
    "id": "awakening",
    "term": "Awakening",
    "originalTerm": "Awakening",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill mod pasif dari Meditation pada proficiency 500 (deskripsi: \"Memusatkan konsentrasi hingga batas ekstrem dan membangkitkan kekuatan tersembunyi.\").",
    "relatedWikiSlug": null,
    "aliases": [
      "Awakening"
    ],
    "sourceHash": "404f779348d5"
  },
  {
    "id": "shorten-sword-skill-cooldown-i",
    "term": "Shorten Sword Skill Cooldown I",
    "originalTerm": "Shorten Sword Skill Cooldown I",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill mod One-Handed Sword pada proficiency 50 milik Kirito.",
    "relatedWikiSlug": null,
    "aliases": [
      "Shorten Sword Skill Cooldown I"
    ],
    "sourceHash": "e927bbf28931"
  },
  {
    "id": "increase-critical-hit-chance-i",
    "term": "Increase Critical Hit Chance I",
    "originalTerm": "Increase Critical Hit Chance I / II / III",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Rangkaian skill mod peningkat peluang critical hit pada One-Handed Sword.",
    "relatedWikiSlug": null,
    "aliases": [
      "Increase Critical Hit Chance I / II / III",
      "Increase Critical Hit Chance I",
      "II",
      "III"
    ],
    "sourceHash": "76d716c4a284"
  },
  {
    "id": "relax-equipment-conditions",
    "term": "Relax Equipment Conditions",
    "originalTerm": "Relax Equipment Conditions",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill mod Martial Arts pada proficiency 50 yang memungkinkan aktivasi skill bela diri meski tangan dominan memegang senjata.",
    "relatedWikiSlug": null,
    "aliases": [
      "Relax Equipment Conditions"
    ],
    "sourceHash": "21e379292087"
  },
  {
    "id": "unknown-burglar",
    "term": "UNKNOWN BURGLAR",
    "originalTerm": "UNKNOWN BURGLAR",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Label kursor NPC penyusup bertopeng & bermasker gas yang ternyata pembunuh bayaran kaum Fallen Elf (bersenjata bilah bulan sabit & jarum Spine of Shmargor).",
    "relatedWikiSlug": null,
    "aliases": [
      "UNKNOWN BURGLAR",
      "\"UNKNOWN BURGLAR\""
    ],
    "sourceHash": "6dc1a8ff2ec0"
  },
  {
    "id": "fallen-elven-scout",
    "term": "Fallen Elven Scout",
    "originalTerm": "Fallen Elven Scout",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Mob pengintai kaum Fallen Elf pelempar jarum pelumpuh Spine of Shmargor (kursor \"FALLEN ELVEN SCOUT\").",
    "relatedWikiSlug": null,
    "aliases": [
      "Fallen Elven Scout"
    ],
    "sourceHash": "bd75765e4128"
  },
  {
    "id": "empty-wheel",
    "term": "Empty Wheel",
    "originalTerm": "Empty Wheel",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill perampasan senjata kategori Martial Arts yang terbuka pada proficiency 100 (digunakan Kirito untuk merebut scimitar Fallen Elf).",
    "relatedWikiSlug": null,
    "aliases": [
      "Empty Wheel"
    ],
    "sourceHash": "0b88621d7ccc"
  },
  {
    "id": "two-handed-spear",
    "term": "Two-Handed Spear",
    "originalTerm": "Two-Handed Spear (skill)",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Kategori skill tombak dua tangan (mencakup tombak, halberd, trisula, & glaive).",
    "relatedWikiSlug": null,
    "aliases": [
      "Two-Handed Spear (skill)",
      "Two-Handed Spear"
    ],
    "sourceHash": "107884f12291"
  },
  {
    "id": "lance",
    "term": "Lance",
    "originalTerm": "Lance (skill)",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Kategori skill senjata lance & guard lance yang amat langka digunakan pemain.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lance (skill)",
      "Lance"
    ],
    "sourceHash": "08b1ea4f7d01"
  },
  {
    "id": "curved-blade",
    "term": "Curved Blade",
    "originalTerm": "Curved Blade (skill)",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Kategori skill senjata bilah lengkung.",
    "relatedWikiSlug": null,
    "aliases": [
      "Curved Blade (skill)",
      "Curved Blade"
    ],
    "sourceHash": "1edfb986f20f"
  },
  {
    "id": "tentacle-of-ophiometus",
    "term": "TENTACLE OF OPHIOMETUS",
    "originalTerm": "TENTACLE OF OPHIOMETUS",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Label kursor tentakel bintang laut raksasa Ophiometus di Danau Talpha.",
    "relatedWikiSlug": null,
    "aliases": [
      "TENTACLE OF OPHIOMETUS",
      "\"TENTACLE OF OPHIOMETUS\""
    ],
    "sourceHash": "7802acc9ec0d"
  },
  {
    "id": "basalt-morpha",
    "term": "Basalt Morpha",
    "originalTerm": "Basalt Morpha",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Field Boss kelabang berzirah batu keras di gua area keempat lantai enam (dikalahkan ALS & DKB setelah zirahnya diurai kubus emas Theano).",
    "relatedWikiSlug": null,
    "aliases": [
      "Basalt Morpha"
    ],
    "sourceHash": "76982ff658a8"
  },
  {
    "id": "musical-instrument",
    "term": "Musical Instrument",
    "originalTerm": "Musical Instrument (skill)",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill non-tempur memainkan alat musik.",
    "relatedWikiSlug": null,
    "aliases": [
      "Musical Instrument (skill)",
      "Musical Instrument"
    ],
    "sourceHash": "6731ad52957b"
  },
  {
    "id": "swift-lunge",
    "term": "Swift Lunge",
    "originalTerm": "Swift Lunge",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill tusukan tunggal kategori tombak/tombak-kapak dengan kecepatan tertinggi di gim (digunakan pemimpin ophidian).",
    "relatedWikiSlug": null,
    "aliases": [
      "Swift Lunge"
    ],
    "sourceHash": "09cc47369537"
  },
  {
    "id": "counter-parry",
    "term": "Counter Parry",
    "originalTerm": "Counter Parry",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Teknik tempur tingkat tinggi menepis arah tusukan sword skill lawan pada sudut optimal sambil tetap mendaratkan tebasan balasan (digunakan Kirito dengan Vertical).",
    "relatedWikiSlug": null,
    "aliases": [
      "Counter Parry"
    ],
    "sourceHash": "3fdea512a908"
  },
  {
    "id": "the-irrational-cube-irrational-cube",
    "term": "The Irrational Cube / Irrational Cube",
    "originalTerm": "The Irrational Cube",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Floor Boss lantai enam Aincrad versi ritel (kursor \"THE IRRATIONAL CUBE\"); kubus Rubik emas raksasa 27 petak berangka 1–9 dengan laser bidik & lengan kubus yang zirahnya baru runtuh jika sisi depannya disusun menjadi persegi ajaib (8,3,4 / 1,5,9 / 6,7,2) dari meta-sudoku pintu.",
    "relatedWikiSlug": null,
    "aliases": [
      "The Irrational Cube",
      "The Irrational Cube / Irrational Cube",
      "Irrational Cube"
    ],
    "sourceHash": "39aec1580c99"
  },
  {
    "id": "irritating-cube",
    "term": "Irritating Cube",
    "originalTerm": "Irritating Cube",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Nama dan wujud Floor Boss lantai enam pada era beta test (kubus Rubik raksasa 6 warna klasik).",
    "relatedWikiSlug": null,
    "aliases": [
      "Irritating Cube"
    ],
    "sourceHash": "b8b7d9a1a9dd"
  },
  {
    "id": "two-handed-lance",
    "term": "Two-Handed Lance",
    "originalTerm": "Two-Handed Lance (skill)",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Subkategori skill tombak lance dua tangan yang diduga sedang dilatih Asuna (melengkapi Two-Handed Spear & Lance).",
    "relatedWikiSlug": null,
    "aliases": [
      "Two-Handed Lance (skill)",
      "Two-Handed Lance"
    ],
    "sourceHash": "0569b490ef13"
  },
  {
    "id": "verdian-lancer-beetle-lancer-beetle",
    "term": "Verdian Lancer Beetle / Lancer Beetle",
    "originalTerm": "Verdian Lancer Beetle",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster kumbang terbang zamrud (~50 cm, kursor \"VERDIAN LANCER BEETLE\") bertanduk panjang tajam di Dataran Verdia; titik lemah ganglion di bawah perut.",
    "relatedWikiSlug": null,
    "aliases": [
      "Verdian Lancer Beetle",
      "Verdian Lancer Beetle / Lancer Beetle",
      "Lancer Beetle"
    ],
    "sourceHash": "13862a9d1afe"
  },
  {
    "id": "verdian-poison-wasp",
    "term": "Verdian Poison Wasp",
    "originalTerm": "Verdian Poison Wasp",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster tawon beracun di Dataran Verdia (versi lebih kuat dari tawon lantai dua).",
    "relatedWikiSlug": null,
    "aliases": [
      "Verdian Poison Wasp"
    ],
    "sourceHash": "a65a6c4f36a9"
  },
  {
    "id": "greasy-worm-lizard",
    "term": "Greasy Worm Lizard",
    "originalTerm": "Greasy Worm Lizard",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster bawah tanah Dataran Verdia yang menyerupai persilangan ular, cacing tanah, dan kadal.",
    "relatedWikiSlug": null,
    "aliases": [
      "Greasy Worm Lizard"
    ],
    "sourceHash": "68a44c431487"
  },
  {
    "id": "zariegha",
    "term": "Zariegha",
    "originalTerm": "Zariegha",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Naga Air legendaris yang dikalahkan Pahlawan Falhari.",
    "relatedWikiSlug": null,
    "aliases": [
      "Zariegha"
    ],
    "sourceHash": "c7c57ef7f269"
  },
  {
    "id": "bouncy-slater",
    "term": "Bouncy Slater",
    "originalTerm": "Bouncy Slater",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster kutu bola raksasa (~1 m) bercangkang hitam kebiruan super keras di paruh akhir lantai tujuh; menggulung jadi bola 40 cm dan menyerang dengan pantulan berkecepatan tinggi.",
    "relatedWikiSlug": null,
    "aliases": [
      "Bouncy Slater"
    ],
    "sourceHash": "ba30e8a32142"
  },
  {
    "id": "rusty-lykaon",
    "term": "Rusty Lykaon",
    "originalTerm": "Rusty Lykaon",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster anjing buas berbulu merah gelap berbintik hitam di paruh akhir lantai tujuh (muncul berkelompok 2–3 ekor); kontestan pertandingan pertama malam Battle Arena.",
    "relatedWikiSlug": null,
    "aliases": [
      "Rusty Lykaon"
    ],
    "sourceHash": "e9242ab184b0"
  },
  {
    "id": "taming",
    "term": "Taming",
    "originalTerm": "Taming (skill)",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Extra Skill penjinak monster yang diduga Kirito terkait dengan kuasa \"pengerahan\" milik keturunan Falhari.",
    "relatedWikiSlug": null,
    "aliases": [
      "Taming (skill)",
      "Taming"
    ],
    "sourceHash": "de6af3f7a366"
  },
  {
    "id": "verdian-rock-boar-braising-newt",
    "term": "Verdian Rock Boar / Braising Newt",
    "originalTerm": "Verdian Rock Boar / Braising Newt",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Dua monster tangguh lantai tujuh (terlalu besar / rawan membakar arena bila dimasukkan ke sangkar Battle Arena).",
    "relatedWikiSlug": null,
    "aliases": [
      "Verdian Rock Boar / Braising Newt",
      "Verdian Rock Boar",
      "Braising Newt"
    ],
    "sourceHash": "db1917bd9f3c"
  },
  {
    "id": "hematomelibe",
    "term": "Hematomelibe",
    "originalTerm": "Hematomelibe",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster siput laut pengisap darah tembus pandang (~50 cm, kursor merah muda pucat) di rawa Hutan Looserock; sangat lemah saat sendiri namun datang bergerombol bila mencium darah sesamanya.",
    "relatedWikiSlug": null,
    "aliases": [
      "Hematomelibe"
    ],
    "sourceHash": "61072e4d6f36"
  },
  {
    "id": "lock-picking",
    "term": "Lock-picking",
    "originalTerm": "Lock-picking (skill)",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Skill membongkar kunci.",
    "relatedWikiSlug": null,
    "aliases": [
      "Lock-picking (skill)",
      "Lock-picking"
    ],
    "sourceHash": "886e03f6b11b"
  },
  {
    "id": "slashing-ray",
    "term": "Slashing Ray",
    "originalTerm": "Slashing Ray",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill tingkat elit kategori Curved Blade milik Lavik (tebasan vertikal perak super cepat nan senyap yang membelah palang kunci tanpa suara).",
    "relatedWikiSlug": null,
    "aliases": [
      "Slashing Ray"
    ],
    "sourceHash": "ad5f0336d791"
  },
  {
    "id": "giant-pincer-rat",
    "term": "Giant Pincer Rat",
    "originalTerm": "Giant Pincer Rat",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster tikus raksasa persilangan babi dan kapibara di sekitar Lectio; gerakannya lamban namun gigitan gigi penjepitnya sanggup mematahkan senjata pemain.",
    "relatedWikiSlug": null,
    "aliases": [
      "Giant Pincer Rat"
    ],
    "sourceHash": "a0cbb44fe062"
  },
  {
    "id": "argent-serpent",
    "term": "ARGENT SERPENT",
    "originalTerm": "ARGENT SERPENT",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Monster ular misterius di kandang ke-5 berjeruji kisi besi rapat bawah tanah keluarga Korloy (belum dikenal Kirito dari era beta).",
    "relatedWikiSlug": null,
    "aliases": [
      "ARGENT SERPENT",
      "\"ARGENT SERPENT\""
    ],
    "sourceHash": "42c164f9d221"
  },
  {
    "id": "storm-lykaon",
    "term": "Storm Lykaon",
    "originalTerm": "Storm Lykaon",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Wujud asli lykaon yang dicat merah keluarga Korloy; varian tingkat tinggi berbulu abu-abu perak berbintik hitam dengan kecepatan ≥2× Rusty Lykaon (kursor cukup merah bagi pemain level 22) yang tidak tercantum di daftar peringkat monster keluarga Nachtoy.",
    "relatedWikiSlug": null,
    "aliases": [
      "Storm Lykaon"
    ],
    "sourceHash": "024c2fa460e3"
  },
  {
    "id": "aghyellr-the-igneous-wyrm-aghyellr",
    "term": "Aghyellr the Igneous Wyrm / Aghyellr",
    "originalTerm": "Aghyellr the Igneous Wyrm / Aghyellr",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Floor Boss lantai tujuh Aincrad berwujud naga api raksasa (dilafalkan \"Agiella\", bukan \"Ahjierre\" seperti dugaan Kirito di beta); membutuhkan raid >50 pemain saat beta dan darah segarnya menjadi satu-satunya penawar racun perak Nirrnir.",
    "relatedWikiSlug": null,
    "aliases": [
      "Aghyellr the Igneous Wyrm / Aghyellr",
      "Aghyellr the Igneous Wyrm",
      "Aghyellr"
    ],
    "sourceHash": "f31d94898981"
  },
  {
    "id": "scaly-badger-quad-scissors-crab",
    "term": "Scaly Badger / Quad Scissors Crab",
    "originalTerm": "Scaly Badger / Quad Scissors Crab",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Pertandingan ke-1 malam Battle Arena: luwak bersisik logam keras (Nachtoy, menang) vs. kepiting bercapit raksasa empat buah (Korloy, pengganti Rusty Lykaon).",
    "relatedWikiSlug": null,
    "aliases": [
      "Scaly Badger / Quad Scissors Crab",
      "Scaly Badger",
      "Quad Scissors Crab"
    ],
    "sourceHash": "681f944ed5ba"
  },
  {
    "id": "studded-stag-beetle-squiddy-vine",
    "term": "Studded Stag Beetle / Squiddy Vine",
    "originalTerm": "Studded Stag Beetle / Squiddy Vine",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Pertandingan ke-2 malam Battle Arena: kumbang rusa berpaku perak (Nachtoy) vs. tanaman sepuluh sulur lentur mirip cumi-cumi (Korloy, menang).",
    "relatedWikiSlug": null,
    "aliases": [
      "Studded Stag Beetle / Squiddy Vine",
      "Studded Stag Beetle",
      "Squiddy Vine"
    ],
    "sourceHash": "71a118b07271"
  },
  {
    "id": "lightning-squirrel-rocket-gopher",
    "term": "Lightning Squirrel / Rocket Gopher",
    "originalTerm": "Lightning Squirrel / Rocket Gopher",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Pertandingan ke-3 malam Battle Arena: tupai biru secepat kilat ~40 cm (Nachtoy) vs. tikus tanah penyembur api ekor bak roket (Korloy, menang; plesetan pocket gopher).",
    "relatedWikiSlug": null,
    "aliases": [
      "Lightning Squirrel / Rocket Gopher",
      "Lightning Squirrel",
      "Rocket Gopher"
    ],
    "sourceHash": "bd0fa22d473e"
  },
  {
    "id": "bestial-hand-ferocious-hand",
    "term": "Bestial Hand / Ferocious Hand",
    "originalTerm": "Bestial Hand / Ferocious Hand",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Pertandingan ke-4 malam Battle Arena: krustasea berbentuk tangan manusia raksasa 3× lipat (Nachtoy, spesies dasar berdaya cengkeram kuat, menang) vs. varian warna berkemampuan stun (Korloy).",
    "relatedWikiSlug": null,
    "aliases": [
      "Bestial Hand / Ferocious Hand",
      "Bestial Hand",
      "Ferocious Hand"
    ],
    "sourceHash": "de162290a378"
  },
  {
    "id": "tiny-glyptodont-verdian-bighorn",
    "term": "Tiny Glyptodont / Verdian Bighorn",
    "originalTerm": "Tiny Glyptodont / Verdian Bighorn",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pertandingan ke-5 malam Battle Arena: monster raksasa mirip armadilo purba bertempurung gunung & dahi palu (Nachtoy) vs. monster bertanduk melingkar ~1,8 m bertaring tajam dari Dataran Verdia (Korloy, menang sisa 3% HP).",
    "relatedWikiSlug": null,
    "aliases": [
      "Tiny Glyptodont / Verdian Bighorn",
      "Tiny Glyptodont",
      "Verdian Bighorn"
    ],
    "sourceHash": "e40a693328ec"
  },
  {
    "id": "scyia",
    "term": "Scyia",
    "originalTerm": "Scyia",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster amat langka yang selalu muncul berpasangan di puri dan kastel terbengkalai; kertas hasil pengeringan pasangan Scyia terikat daya mistis sehingga tetesan darah segar di satu lembar muncul pada titik sama di lembar pasangannya (dipakai kaum Fallen Elf & Bardun sebagai peta komunikasi).",
    "relatedWikiSlug": null,
    "aliases": [
      "Scyia"
    ],
    "sourceHash": "05aa74e10164"
  },
  {
    "id": "amphicyon",
    "term": "Amphicyon",
    "originalTerm": "Amphicyon",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster karnivora raksasa purba di pegunungan utara lantai tujuh (dari karnivora punah 20 juta tahun lalu); salah satu monster terkuat lantai tujuh yang menewaskan ayah Kio dan Huazo.",
    "relatedWikiSlug": null,
    "aliases": [
      "Amphicyon"
    ],
    "sourceHash": "b3ebcfcc272e"
  },
  {
    "id": "two-handed-sword",
    "term": "Two-Handed Sword",
    "originalTerm": "Two-Handed Sword (skill)",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Kategori skill pedang dua tangan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Two-Handed Sword (skill)",
      "Two-Handed Sword"
    ],
    "sourceHash": "d1d6f00525e4"
  },
  {
    "id": "daggers",
    "term": "Daggers",
    "originalTerm": "Daggers (skill)",
    "category": "Skill",
    "series": [
      "Progressive"
    ],
    "description": "Kategori skill belati/pisau pendek.",
    "relatedWikiSlug": null,
    "aliases": [
      "Daggers (skill)",
      "Daggers"
    ],
    "sourceHash": "e0c4f09266f3"
  },
  {
    "id": "tiny-lurking-spider",
    "term": "Tiny Lurking Spider",
    "originalTerm": "Tiny Lurking Spider",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster laba-laba hitam kecil (~5 cm) yang dijinakkan Nirrnir sebagai sistem alarm di dekat pintu rahasia puncak Menara Labirin lantai tujuh.",
    "relatedWikiSlug": null,
    "aliases": [
      "Tiny Lurking Spider"
    ],
    "sourceHash": "7562bcdbab23"
  },
  {
    "id": "armor-plated-monitor",
    "term": "Armor-Plated Monitor",
    "originalTerm": "Armor-Plated Monitor",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Monster biasa terkuat di Menara Labirin lantai tujuh berwujud kadal berlapis sisik logam; kebal kecuali terhadap senjata tumpul kuat, titik lemah tepat di bawah kepala.",
    "relatedWikiSlug": null,
    "aliases": [
      "Armor-Plated Monitor"
    ],
    "sourceHash": "adc30e09c434"
  },
  {
    "id": "kelpie",
    "term": "kelpie",
    "originalTerm": "kelpie",
    "category": "Lainnya",
    "series": [
      "Progressive"
    ],
    "description": "Makhluk sihir/kuda air legendaris Danau Yofel berwarna biru murni bersurai & berekor sirip sebening kristal, bersisik halus, berkaki cakar berselaput yang mampu berjalan di atas air (pernah dilihat Kizmel & Tilnel 3 tahun lalu sebelum fajar).",
    "relatedWikiSlug": null,
    "aliases": [
      "kelpie"
    ],
    "sourceHash": "e73bbf35e2dc"
  },
  {
    "id": "morvarch-the-lake-kelpie",
    "term": "Morvarc'h the Lake Kelpie",
    "originalTerm": "Morvarc'h the Lake Kelpie / Mor",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Monster bos langka kelpie Danau Yofel (kursor \"MORVARC'H THE LAKE KELPIE\", dilafalkan \"Mor-vark\", dipanggil \"Mor\" oleh Kirito); seukuran unta, biru kehijauan bersirip layaknya ekor ikan mas koki Ryukin; berhasil ditundukkan Kirito lewat tatapan kuasa Pengerahan & diberi makan daging capit Scuttle Crab.",
    "relatedWikiSlug": null,
    "aliases": [
      "Morvarc'h the Lake Kelpie / Mor",
      "Morvarc'h the Lake Kelpie",
      "Mor",
      "Morvarc'h the Lake Kelpie / Morvarc'h / Mor",
      "Morvarc'h"
    ],
    "sourceHash": "541395296af1"
  },
  {
    "id": "vorpal-strike",
    "term": "Vorpal Strike",
    "originalTerm": "Vorpal Strike",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sword skill serangan tunggal kelas berat pedang satu tangan (proficiency 950; kilat merah darah, jangkauan 2× bilah pedang, kekuatan setara tombak dua tangan).",
    "relatedWikiSlug": null,
    "aliases": [
      "Vorpal Strike"
    ],
    "sourceHash": "df60f6f7b682"
  },
  {
    "id": "nicholas-the-renegade-nicholas",
    "term": "Nicholas the Renegade / Nicholas",
    "originalTerm": "Nicholas the Renegade",
    "category": "Lainnya",
    "series": [
      "SAO"
    ],
    "description": "Flag mob bos Natal legendaris yang muncul pukul 00.00 tanggal 24 Desember (Bulan Holly) di bawah pohon cemara raksasa; dirumorkan membawa item pembangkit.",
    "relatedWikiSlug": null,
    "aliases": [
      "Nicholas the Renegade",
      "Nicholas the Renegade / Nicholas",
      "Nicholas"
    ],
    "sourceHash": "24f2c263206e"
  },
  {
    "id": "battle-healing",
    "term": "Battle Healing",
    "originalTerm": "Battle Healing",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill pasif pemulihan HP otomatis milik Kirito selama bertarung.",
    "relatedWikiSlug": null,
    "aliases": [
      "Battle Healing"
    ],
    "sourceHash": "9ac4a5064995"
  },
  {
    "id": "silica",
    "term": "Silica",
    "originalTerm": "Silica",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive",
      "ALO",
      "Alicization"
    ],
    "description": "Gadis berusia 12 tahun pengguna belati yang memenangkan NerveGear dari undian daring; sempat mengalami perundungan di sekolah dunia nyata sebelum memulai petualangannya di Aincrad lewat penemuan peti harta karun berisi koin perak dan belati bersarung merah di ruang bawah tanah Kota Awal.",
    "relatedWikiSlug": "silica",
    "aliases": [
      "Silica",
      "Ayano Keiko",
      "Keiko Ayano"
    ],
    "sourceHash": "130bdab5a0ba"
  },
  {
    "id": "pina",
    "term": "Pina",
    "originalTerm": "Pina",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Kucing berbulu abu-abu peliharaan Silica di dunia nyata sekaligus nama sementara yang ia berikan kepada kucing abu-abu yang dikejarnya di Kota Awal, yang kelak juga menjadi nama naga berbulu familiar miliknya di Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Pina"
    ],
    "sourceHash": "b7c8cac2530b"
  },
  {
    "id": "lisbeth",
    "term": "Lisbeth (Shinozaki Rika)",
    "originalTerm": "Lisbeth / Shinozaki Rika",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive",
      "ALO",
      "Alicization"
    ],
    "description": "Gadis pengguna gada sekaligus pandai besi terampil di Aincrad yang sempat terpuruk tiga minggu setelah insiden SAO dimulai sebelum bangkit kembali berkat tekad Asuna di tengah hujan.",
    "relatedWikiSlug": "lisbeth",
    "aliases": [
      "Lisbeth / Shinozaki Rika",
      "Lisbeth",
      "Shinozaki Rika",
      "Rika Shinozaki",
      "Liz"
    ],
    "sourceHash": "6818977566f5"
  },
  {
    "id": "alun-alun-gerbang-teleportasi",
    "term": "Alun-Alun Gerbang Teleportasi",
    "originalTerm": "Teleport Gate Plaza",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Alun-alun utama di sekitar gerbang teleportasi Kota Awal tempat seluruh sepuluh ribu pemain dikumpulkan secara paksa pada hari pertama insiden SAO.",
    "relatedWikiSlug": null,
    "aliases": [
      "Teleport Gate Plaza",
      "Alun-Alun Gerbang Teleportasi"
    ],
    "sourceHash": "6ef90940264f"
  },
  {
    "id": "outer-field",
    "term": "Field Luar (Outer Field)",
    "originalTerm": "Outer Field / field",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Area perburuan terbuka di luar gerbang kota Aincrad yang dihuni monster dan berada di luar zona aman, melengkapi peringatan sistem [OUTSIDE FIELD].",
    "relatedWikiSlug": null,
    "aliases": [
      "Outer Field / field",
      "Outer Field",
      "field luar / field",
      "field luar"
    ],
    "sourceHash": "a91abdfb5595"
  },
  {
    "id": "green-worm",
    "term": "Green Worm",
    "originalTerm": "Green Worm",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Salah satu monster paling lemah yang berkeliaran di field luar sekitar Kota Awal pada lantai pertama Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Green Worm"
    ],
    "sourceHash": "948630a8adfe"
  },
  {
    "id": "mito",
    "term": "Mito (Tozawa Misumi)",
    "originalTerm": "Mito / Misumi Tozawa",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Teman sekelas Asuna di Akademi Putri Aeterna sekaligus mantan beta tester pengguna sabit besar (Iron Scythe) yang mengajarkan dasar bertarung SAO kepada Asuna sebelum terpisah akibat insiden Little Nepenthe di Hutan Horunka.",
    "relatedWikiSlug": "mito",
    "aliases": [
      "Mito",
      "Tozawa Misumi",
      "Misumi Tozawa",
      "Mito / Misumi Tozawa",
      "Mito / Tozawa Misumi",
      "Mi-chan"
    ],
    "sourceHash": "c0392a1b5340"
  },
  {
    "id": "yuna",
    "term": "Yuna (Shigemura Yuuna)",
    "originalTerm": "Yuna / \"Yu-chan\" / \"Utachan\" (\"Uta-chan\") / Shigemura Yuuna",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive",
      "Ordinal Scale"
    ],
    "description": "Putri semata wayang Profesor Shigemura sekaligus gadis bard pemain kecapi berjuluk \"Utachan\" (\"Uta-chan\", dari Uta Enchanter) yang menguasai skill Daggers serta Extra Skill langka Chant untuk memberikan buff kepada pemain di sekitarnya.",
    "relatedWikiSlug": "yuna",
    "aliases": [
      "Yuna",
      "Yu-chan",
      "Utachan",
      "Uta-chan",
      "Shigemura Yuuna",
      "Yuuna Shigemura",
      "Uta Enchanter"
    ],
    "sourceHash": "fc662299fc0c"
  },
  {
    "id": "ashley",
    "term": "Ashley (\"Ley\")",
    "originalTerm": "Ashley / \"Ley\"",
    "category": "Karakter",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Penjahit wanita modis bertubuh tinggi (~170 cm) bertopi baret dan bersenjata pedang lengkung ramping yang menjadi pengawal sukarela sekaligus penggemar nyanyian Yuna; akrab dipanggil \"Ley\" oleh Yuna.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ashley",
      "Ley",
      "Ashley / \"Ley\""
    ],
    "sourceHash": "31ad603a10fc"
  },
  {
    "id": "nautilus",
    "term": "Nautilus (Nochizawa Eiji)",
    "originalTerm": "Nautilus / \"Nau\" / Nochizawa Eiji",
    "category": "Karakter",
    "series": [
      "SAO",
      "Ordinal Scale"
    ],
    "description": "Teman masa kecil Yuna sejak TK yang berlatih pedang di Kota Awal selama enam bulan demi menepati janji melindunginya sebelum bergabung ke Tim B Knights of the Blood (pedang satu tangan & perisai), meski tubuhnya kerap membeku menghadapi bahaya ekstrem.",
    "relatedWikiSlug": "nautilus",
    "aliases": [
      "Nautilus",
      "Nau",
      "Nochizawa Eiji",
      "Eiji Nochizawa",
      "Eiji",
      "Ei"
    ],
    "sourceHash": "ad5053140c90"
  },
  {
    "id": "sanza",
    "term": "Sanza",
    "originalTerm": "Sanza",
    "category": "Karakter",
    "series": [
      "SAO"
    ],
    "description": "Anggota baru tim utama Knights of the Blood (Tim B) bertubuh besar pengguna tombak bersilang bergagang kayu; berwatak temperamental dan kecewa berat ketika Nautilus gagal melakukan Switch.",
    "relatedWikiSlug": null,
    "aliases": [
      "Sanza"
    ],
    "sourceHash": "4a33b087fe78"
  },
  {
    "id": "segro-muldar",
    "term": "Segro & Muldar",
    "originalTerm": "Segro & Muldar",
    "category": "Karakter",
    "series": [
      "SAO"
    ],
    "description": "Dua pemain tank perisai besar di Tim B Knights of the Blood di bawah komando Asuna yang mengandalkan skill Threatening Roar.",
    "relatedWikiSlug": null,
    "aliases": [
      "Segro & Muldar",
      "Segro",
      "Muldar"
    ],
    "sourceHash": "5e476eeae401"
  },
  {
    "id": "fultz",
    "term": "Fultz",
    "originalTerm": "Fultz",
    "category": "Karakter",
    "series": [
      "SAO"
    ],
    "description": "Pemain penyerang (attacker) pengguna gada di Tim B Knights of the Blood yang bertarung menjaga sayap kanan bersama Asuna.",
    "relatedWikiSlug": null,
    "aliases": [
      "Fultz"
    ],
    "sourceHash": "09555e37a7dd"
  },
  {
    "id": "godfree",
    "term": "Godfree",
    "originalTerm": "Godfree",
    "category": "Karakter",
    "series": [
      "SAO"
    ],
    "description": "Pengurus guild Knights of the Blood sekaligus pemimpin Tim A pada pasukan utama yang bertarung menggunakan pedang dua tangan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Godfree"
    ],
    "sourceHash": "b44708cc7d50"
  },
  {
    "id": "uzala",
    "term": "Uzala",
    "originalTerm": "Uzala",
    "category": "Karakter",
    "series": [
      "SAO"
    ],
    "description": "Pengurus guild Knights of the Blood pengguna glaive sekaligus pemimpin Tim C yang baru dibentuk ketika markas guild berpindah ke Nolfret.",
    "relatedWikiSlug": null,
    "aliases": [
      "Uzala"
    ],
    "sourceHash": "20b71fe1712b"
  },
  {
    "id": "daizen",
    "term": "Daizen",
    "originalTerm": "Daizen",
    "category": "Karakter",
    "series": [
      "SAO"
    ],
    "description": "Pengurus guild Knights of the Blood berwatak periang yang mengelola seluruh sumber daya dan logistik guild seorang diri sehingga jarang turun ke garis terdepan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Daizen"
    ],
    "sourceHash": "a65ff790cb99"
  },
  {
    "id": "profesor-shigemura-tetsuhiro",
    "term": "Profesor Shigemura Tetsuhiro",
    "originalTerm": "Professor Shigemura Tetsuhiro / Professor Shigemura",
    "category": "Karakter",
    "series": [
      "SAO",
      "Ordinal Scale"
    ],
    "description": "Ayah kandung Shigemura Yuuna sekaligus profesor pembimbing Kayaba Akihiko semasa kuliah; peneliti elektrofisiologi dan Brain-Machine Interface pencipta perangkat AR Augma serta AI YUNA.",
    "relatedWikiSlug": null,
    "aliases": [
      "Profesor Shigemura Tetsuhiro",
      "Profesor Shigemura",
      "Professor Shigemura Tetsuhiro",
      "Professor Shigemura",
      "Shigemura Tetsuhiro"
    ],
    "sourceHash": "34c931209184"
  },
  {
    "id": "yuna-ai",
    "term": "YUNA (AI)",
    "originalTerm": "YUNA",
    "category": "Karakter",
    "series": [
      "SAO",
      "Ordinal Scale"
    ],
    "description": "AI idola Augmented Reality sekaligus data crawler ciptaan Profesor Shigemura Tetsuhiro yang wujudnya direproduksi menyerupai Shigemura Yuuna dalam gaun hitam-ungu futuristik dan rambut putih panjang.",
    "relatedWikiSlug": null,
    "aliases": [
      "YUNA (AI)",
      "AI YUNA"
    ],
    "sourceHash": "8123802faf8e"
  },
  {
    "id": "unknown-marauder",
    "term": "UNKNOWN MARAUDER",
    "originalTerm": "UNKNOWN MARAUDER",
    "category": "Karakter",
    "series": [
      "Progressive"
    ],
    "description": "Label kursor untuk NPC penyergap bertopeng dari kaum Fallen Elf yang muncul di lantai tiga Aincrad, selaras dengan label \"UNKNOWN BURGLAR\".",
    "relatedWikiSlug": null,
    "aliases": [
      "UNKNOWN MARAUDER",
      "\"UNKNOWN MARAUDER\""
    ],
    "sourceHash": "c5d0220965d9"
  },
  {
    "id": "akademi-putri-aeterna",
    "term": "Akademi Putri Aeterna",
    "originalTerm": "Aeterna Girls' Academy / Aeterna",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sekolah menengah putri bergengsi di dunia nyata tempat Yuuki Asuna dan Tozawa Misumi (Mito) bersekolah, dengan peraturan ketat yang melarang siswinya mendekati game center.",
    "relatedWikiSlug": null,
    "aliases": [
      "Akademi Putri Aeterna",
      "Aeterna Girls' Academy",
      "Aeterna"
    ],
    "sourceHash": "3f493103be77"
  },
  {
    "id": "desa-field-luar",
    "term": "Desa Field Luar",
    "originalTerm": "Outside Field Villages",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Sebutan bagi desa-desa kecil di Aincrad yang terletak di luar jangkauan zona perlindungan Kode Anti-Kriminal.",
    "relatedWikiSlug": null,
    "aliases": [
      "Desa Field Luar",
      "\"Desa Field Luar\"",
      "Outside Field Villages"
    ],
    "sourceHash": "c9023147756c"
  },
  {
    "id": "desa-roesel",
    "term": "Desa Roesel",
    "originalTerm": "Roesel Village / Roesel",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Desa Field Luar sunyi di sudut berundak barat daya Hutan Horunka, tepat di pinggiran barat daya lantai satu Aincrad, tempat Mito bertemu Yuna dan Ashley.",
    "relatedWikiSlug": null,
    "aliases": [
      "Desa Roesel",
      "Roesel Village",
      "Roesel"
    ],
    "sourceHash": "a7abb3cf7866"
  },
  {
    "id": "ngarai-dalhari",
    "term": "Ngarai Dalhari",
    "originalTerm": "Dalhari Canyon",
    "category": "Lokasi",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Ngarai yang membentang di tengah Dataran Tinggi Dalhari pada lantai satu Aincrad dan menjadi lokasi kemunculan Field Boss.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ngarai Dalhari",
      "Dalhari Canyon"
    ],
    "sourceHash": "2a941d84ea67"
  },
  {
    "id": "nolfret",
    "term": "Nolfret",
    "originalTerm": "Nolfret",
    "category": "Lokasi",
    "series": [
      "SAO"
    ],
    "description": "Kota utama lantai tiga puluh sembilan Aincrad bernuansa pedesaan beratap merah yang dibuka pada 8 Oktober 2023; dipilih sebagai lokasi markas baru Knights of the Blood karena field sekitarnya kaya material dan monster latihan.",
    "relatedWikiSlug": null,
    "aliases": [
      "Nolfret"
    ],
    "sourceHash": "88056791dd78"
  },
  {
    "id": "giltstein",
    "term": "Giltstein",
    "originalTerm": "Giltstein",
    "category": "Lokasi",
    "series": [
      "SAO"
    ],
    "description": "Kota metropolitan utama lantai dua puluh lima Aincrad yang menjadi lokasi lama markas guild Knights of the Blood sebelum dipindahkan ke Nolfret.",
    "relatedWikiSlug": null,
    "aliases": [
      "Giltstein"
    ],
    "sourceHash": "20569268954e"
  },
  {
    "id": "jaileum",
    "term": "Jaileum",
    "originalTerm": "Jaileum",
    "category": "Lokasi",
    "series": [
      "SAO"
    ],
    "description": "Kota utama lantai empat puluh Aincrad bertema penjara raksasa yang dikelilingi tembok batu setinggi lebih dari dua puluh meter dengan suasana temaram penuh gerbang jeruji besi.",
    "relatedWikiSlug": null,
    "aliases": [
      "Jaileum"
    ],
    "sourceHash": "fe1c5b3bf1bf"
  },
  {
    "id": "divine-division",
    "term": "Divine Division",
    "originalTerm": "Divine Division",
    "category": "Organisasi",
    "series": [
      "SAO"
    ],
    "description": "Guild penaklukan terbesar kedua di garis terdepan Aincrad pada periode lantai empat puluh (entitas berbeda dari Divine Dragons Alliance).",
    "relatedWikiSlug": null,
    "aliases": [
      "Divine Division"
    ],
    "sourceHash": "8ceb7182519b"
  },
  {
    "id": "augma",
    "term": "Augma",
    "originalTerm": "Augma",
    "category": "Sistem",
    "series": [
      "SAO",
      "Ordinal Scale"
    ],
    "description": "Perangkat terminal Augmented Reality (AR) siap pakai (wearable) generasi baru ciptaan Profesor Shigemura Tetsuhiro yang beroperasi tanpa menidurkan kesadaran pengguna seperti FullDive.",
    "relatedWikiSlug": null,
    "aliases": [
      "Augma"
    ],
    "sourceHash": "94afb63df99a"
  },
  {
    "id": "train-hunt-flow-control-aoe",
    "term": "Train Hunt / Flow Control / AoE",
    "originalTerm": "Train Hunt / Flow Control / AoE",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Tiga istilah taktik pertempuran MMO di Aincrad: Train Hunt (mengumpulkan banyak monster untuk dibasmi sekaligus), Flow Control (menggiring arus musuh ke satu titik), dan AoE (Area of Effect / serangan area).",
    "relatedWikiSlug": null,
    "aliases": [
      "Train Hunt",
      "Flow Control",
      "AoE",
      "\"Train Hunt\" / \"Flow Control\" / AoE"
    ],
    "sourceHash": "f9520561d28b"
  },
  {
    "id": "bullying",
    "term": "Bullying",
    "originalTerm": "Bullying",
    "category": "Sistem",
    "series": [
      "SAO"
    ],
    "description": "Algoritma perilaku khusus monster sipir lantai empat puluh (\"menindas yang lemah\") yang mengabaikan hate standar untuk langsung mengincar pemain yang terjatuh atau terkena debuff.",
    "relatedWikiSlug": null,
    "aliases": [
      "Bullying"
    ],
    "sourceHash": "0f07faf9b87e"
  },
  {
    "id": "perlindungan-suara-angin",
    "term": "Perlindungan Suara Angin",
    "originalTerm": "Protection of the Sound of the Wind",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Efek buff berikon not musik kuning yang dipicu oleh Extra Skill Chant milik Yuna untuk meningkatkan pertahanan, ketahanan racun, serta ketahanan terhadap stun.",
    "relatedWikiSlug": null,
    "aliases": [
      "Perlindungan Suara Angin",
      "Protection of the Sound of the Wind"
    ],
    "sourceHash": "e83060612819"
  },
  {
    "id": "str",
    "term": "STR",
    "originalTerm": "STR",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Singkatan kapital dari Strength, yakni atribut kekuatan fisik karakter yang menentukan daya serang serta batas beban perlengkapan di Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "STR",
      "Strength"
    ],
    "sourceHash": "bbd1194e4b46"
  },
  {
    "id": "silencing",
    "term": "Silencing",
    "originalTerm": "Silencing",
    "category": "Sistem",
    "series": [
      "SAO"
    ],
    "description": "Efek debuff pembisu yang melumpuhkan komunikasi suara sekaligus menyegel penggunaan seluruh item kristal karena aktivasi kristal memerlukan perintah suara.",
    "relatedWikiSlug": null,
    "aliases": [
      "Silencing"
    ],
    "sourceHash": "5d5739f5273a"
  },
  {
    "id": "hot",
    "term": "HoT (Heal over Time)",
    "originalTerm": "HoT",
    "category": "Sistem",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Singkatan kapital dari Heal over Time, yakni mekanik pemulihan HP secara bertahap dalam rentang waktu tertentu (kebalikan dari DoT).",
    "relatedWikiSlug": null,
    "aliases": [
      "HoT",
      "Heal over Time"
    ],
    "sourceHash": "9ebe39dfac11"
  },
  {
    "id": "chant",
    "term": "Chant",
    "originalTerm": "Chant (Extra Skill)",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Extra Skill langka milik Yuna yang memungkinkan penggunanya menyalurkan berbagai efek buff—seperti Perlindungan Suara Angin—kepada pemain di sekitar melalui nyanyian.",
    "relatedWikiSlug": "yuna",
    "aliases": [
      "Chant",
      "Chant (Extra Skill)"
    ],
    "sourceHash": "10a6f8f18f2a"
  },
  {
    "id": "party-switch",
    "term": "Party Switch",
    "originalTerm": "Party Switch",
    "category": "Skill",
    "series": [
      "SAO"
    ],
    "description": "Teknik Switch tingkat lanjut yang menukar posisi seluruh anggota satu party (enam orang) secara serentak dengan menciptakan jeda knockback minimal tiga detik.",
    "relatedWikiSlug": null,
    "aliases": [
      "Party Switch"
    ],
    "sourceHash": "77192b3069f0"
  },
  {
    "id": "calling",
    "term": "Calling",
    "originalTerm": "Calling",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Skill lolongan khusus milik monster alfa Dire Wolf Leader untuk memanggil kawanan serigala di sekitarnya.",
    "relatedWikiSlug": null,
    "aliases": [
      "Calling"
    ],
    "sourceHash": "e54c914a1757"
  },
  {
    "id": "mower-feller-pruner",
    "term": "Mower / Feller / Pruner",
    "originalTerm": "Mower / Feller / Pruner",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Tiga sword skill senjata sabit milik Mito: Mower (tebasan mendatar dasar), Feller (tebasan rendah luas berefek debuff pelumpuh gerak), dan Pruner (tebasan miring).",
    "relatedWikiSlug": null,
    "aliases": [
      "Mower / Feller / Pruner",
      "Mower",
      "Feller",
      "Pruner"
    ],
    "sourceHash": "2474062f8798"
  },
  {
    "id": "pheasant-canine",
    "term": "Pheasant / Canine",
    "originalTerm": "Pheasant / Canine",
    "category": "Skill",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Dua sword skill dasar kategori belati (Daggers) milik Yuna berupa tusukan rendah dan tusukan menyodok ke atas.",
    "relatedWikiSlug": null,
    "aliases": [
      "Pheasant / Canine",
      "Pheasant",
      "Canine"
    ],
    "sourceHash": "0bb2f9d3b362"
  },
  {
    "id": "snake-bite",
    "term": "Snake Bite",
    "originalTerm": "Snake Bite",
    "category": "Skill",
    "series": [
      "SAO"
    ],
    "description": "Sword skill dua serangan beruntun kategori pedang satu tangan (One-Handed Sword) yang digunakan Nautilus saat bertempur.",
    "relatedWikiSlug": null,
    "aliases": [
      "Snake Bite"
    ],
    "sourceHash": "2c0f75ee40d0"
  },
  {
    "id": "bronze-sword",
    "term": "Bronze Sword",
    "originalTerm": "Bronze Sword",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Pedang lurus satu tangan yang dijual di toko senjata Desa Horunka lantai satu; memiliki daya serang lebih tinggi tetapi durability lebih rendah dibanding Small Sword.",
    "relatedWikiSlug": null,
    "aliases": [
      "Bronze Sword"
    ],
    "sourceHash": "e31114721c56"
  },
  {
    "id": "iron-scythe",
    "term": "Iron Scythe",
    "originalTerm": "Iron Scythe",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Senjata sabit besar yang hampir seluruh bagiannya terbuat dari logam milik Mito, dibeli sejak hari pertama insiden Sword Art Online.",
    "relatedWikiSlug": null,
    "aliases": [
      "Iron Scythe"
    ],
    "sourceHash": "5ac4c8d48524"
  },
  {
    "id": "wintry-stroke",
    "term": "Wintry Stroke",
    "originalTerm": "Wintry Stroke",
    "category": "Item",
    "series": [
      "SAO"
    ],
    "description": "Rapier andalan Asuna di lantai empat puluh (+2) berbilah putih kebiruan dengan daya serang dan durability tinggi, ditempa ulang dari bahan hasil peleburan Chivalric Rapier.",
    "relatedWikiSlug": null,
    "aliases": [
      "Wintry Stroke"
    ],
    "sourceHash": "ac3bedd9ae16"
  },
  {
    "id": "kristal-koridor",
    "term": "kristal koridor",
    "originalTerm": "Corridor Crystal",
    "category": "Item",
    "series": [
      "SAO"
    ],
    "description": "Item kristal teramat langka di Aincrad yang sanggup meneleportasikan hingga satu raid party penuh beranggotakan 48 orang menuju titik koordinat yang telah ditentukan.",
    "relatedWikiSlug": null,
    "aliases": [
      "kristal koridor",
      "Corridor Crystal"
    ],
    "sourceHash": "39a66d123f19"
  },
  {
    "id": "cough-potion",
    "term": "Cough Potion",
    "originalTerm": "Cough Potion",
    "category": "Item",
    "series": [
      "SAO"
    ],
    "description": "Ramuan penawar khusus di Aincrad yang berfungsi memulihkan status debuff pembisu (Silencing).",
    "relatedWikiSlug": null,
    "aliases": [
      "Cough Potion"
    ],
    "sourceHash": "368071fdaa74"
  },
  {
    "id": "elden-grass-wine",
    "term": "Elden Grass Wine",
    "originalTerm": "Elden Grass Wine (Elden Glass Wine)",
    "category": "Item",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Minuman anggur herbal hijau pucat beraroma bunga segar dan rempah dedaunan yang disajikan di kedai remang gang utara Urbus (lantai dua); namanya memicu salah baca \"Glass\" vs. \"Grass\" oleh Mito.",
    "relatedWikiSlug": null,
    "aliases": [
      "Elden Grass Wine",
      "Elden Glass Wine",
      "Elden Grass Wine (Elden Glass Wine)"
    ],
    "sourceHash": "0ca9a02ef24a"
  },
  {
    "id": "nanana-dan-hacchi",
    "term": "\"Nanana dan Hacchi\" (\"Nanahachi\")",
    "originalTerm": "\"Nanana and Hacchi\" / \"Nanahachi\"",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Serial anime anak-anak lawas di dunia SAO yang mengisahkan kakak beradik memasuki dunia gim video; tontonan favorit Misumi (Mito) semasa kecil sekaligus Yuna.",
    "relatedWikiSlug": null,
    "aliases": [
      "Nanana dan Hacchi",
      "Nanana and Hacchi",
      "Nanahachi",
      "\"Nanana dan Hacchi\" / \"Nanahachi\""
    ],
    "sourceHash": "8b215b897c08"
  },
  {
    "id": "large-nepenthe",
    "term": "Large Nepenthe",
    "originalTerm": "Large Nepenthe",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Varian monster tanaman karnivora yang jauh lebih kuat daripada Little Nepenthe dan menghuni pedalaman barat Hutan Horunka di lantai satu.",
    "relatedWikiSlug": null,
    "aliases": [
      "Large Nepenthe"
    ],
    "sourceHash": "7dc1d312faf9"
  },
  {
    "id": "spry-shrewman",
    "term": "Spry Shrewman",
    "originalTerm": "Spry Shrewman",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Monster manusia tikus bertudung abu-abu berkecepatan tinggi di lantai satu Aincrad, merupakan kerabat lantai awal dari Sly Shrewman.",
    "relatedWikiSlug": null,
    "aliases": [
      "Spry Shrewman"
    ],
    "sourceHash": "0c9b585bfd31"
  },
  {
    "id": "dire-wolf-wily-wolf",
    "term": "Dire Wolf / Wily Wolf",
    "originalTerm": "Dire Wolf / Wily Wolf",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Dua spesies monster serigala pemburu malam hari yang berkeliaran di field sekitar Kota Awal dan Desa Roesel pada lantai satu Aincrad.",
    "relatedWikiSlug": null,
    "aliases": [
      "Dire Wolf / Wily Wolf",
      "Dire Wolf",
      "Wily Wolf"
    ],
    "sourceHash": "cde12c4832e5"
  },
  {
    "id": "dire-wolf-leader",
    "term": "Dire Wolf Leader",
    "originalTerm": "Dire Wolf Leader",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Varian monster bos alfa langka dari Dire Wolf yang mampu melolong dengan skill Calling untuk mengerahkan kawanan serigala.",
    "relatedWikiSlug": null,
    "aliases": [
      "Dire Wolf Leader"
    ],
    "sourceHash": "d562751d5ac2"
  },
  {
    "id": "sand-lacerta",
    "term": "Sand Lacerta",
    "originalTerm": "Sand Lacerta",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Monster kadal besar (~1 meter) berkulit keras dan bertaring racun di lantai satu Aincrad yang memiliki titik lemah di bagian perut saat melompat.",
    "relatedWikiSlug": null,
    "aliases": [
      "Sand Lacerta"
    ],
    "sourceHash": "50f6c8892e9f"
  },
  {
    "id": "rock-scorpion",
    "term": "Rock Scorpion",
    "originalTerm": "Rock Scorpion",
    "category": "Lainnya",
    "series": [
      "SAO",
      "Progressive"
    ],
    "description": "Monster kalajengking tangguh penghuni lantai satu Aincrad yang ikut terseret dalam gelombang mob train menuju Desa Roesel.",
    "relatedWikiSlug": null,
    "aliases": [
      "Rock Scorpion"
    ],
    "sourceHash": "96c150efcfd1"
  },
  {
    "id": "ruthless-warder-chief",
    "term": "Ruthless Warder Chief",
    "originalTerm": "Ruthless Warder Chief",
    "category": "Lainnya",
    "series": [
      "SAO"
    ],
    "description": "Monster bos menengah tingkat 23 Menara Labirin lantai empat puluh bertema penjara; sipir raksasa berkulit merah gelap bertopeng baja bersenjata batang besi berduri.",
    "relatedWikiSlug": null,
    "aliases": [
      "Ruthless Warder Chief",
      "Ruthless Warder Chief / Warder Chief",
      "Warder Chief"
    ],
    "sourceHash": "8b6b2ae3ef28"
  },
  {
    "id": "balloon-roussette",
    "term": "Balloon Roussette",
    "originalTerm": "Balloon Roussette",
    "category": "Lainnya",
    "series": [
      "SAO"
    ],
    "description": "Monster kelelawar malam bertubuh bulat mirip balon di perbukitan timur laut lantai tiga puluh sembilan bertipe deteksi blindsense dengan jarak link luar biasa luas; sasaran farming solo malam hari Kirito.",
    "relatedWikiSlug": null,
    "aliases": [
      "Balloon Roussette"
    ],
    "sourceHash": "8cc6bae1a73f"
  },
  {
    "id": "bracken-the-prison-warden",
    "term": "Bracken the Prison Warden",
    "originalTerm": "Bracken the Prison Warden",
    "category": "Lainnya",
    "series": [
      "SAO"
    ],
    "description": "Floor Boss lantai empat puluh Aincrad bertema penjara yang dihadapi oleh satu raid party pilihan beranggotakan 48 pemain pada 18 Oktober 2023.",
    "relatedWikiSlug": null,
    "aliases": [
      "Bracken the Prison Warden"
    ],
    "sourceHash": "585dad1b257d"
  },
  {
    "id": "feral-warder-chief",
    "term": "Feral Warder Chief",
    "originalTerm": "Feral Warder Chief",
    "category": "Lainnya",
    "series": [
      "SAO"
    ],
    "description": "Bos field dungeon reruntuhan penjara lantai empat puluh setinggi lebih dari dua meter bertopeng baja bersenjata kapak besar dua tangan dengan serangan area ber-debuff kelumpuhan 600 detik dan 20 anak buah Tormentor.",
    "relatedWikiSlug": null,
    "aliases": [
      "Feral Warder Chief",
      "Feral Warder Chief / Warder Chief"
    ],
    "sourceHash": "b629f1dd62fc"
  },
  {
    "id": "tormentor",
    "term": "Tormentor",
    "originalTerm": "Tormentor",
    "category": "Lainnya",
    "series": [
      "SAO"
    ],
    "description": "Monster demihuman pendek-gempal bertudung compang-camping penghuni dungeon lantai empat puluh yang bersenjata tombak pendek hitam atau pisau deba serta mampu menimpakan debuff Silencing.",
    "relatedWikiSlug": null,
    "aliases": [
      "Tormentor"
    ],
    "sourceHash": "246e33ab3bba"
  }
];

/**
 * Daftar istilah internal, catatan gaya tipografi/terjemahan, kata serapan umum non-SAO,
 * serta label tombol UI standar dari file Markdown glosarium yang sengaja dilewati oleh
 * `scripts/check-missing-wiki.mjs` karena tidak ditujukan sebagai entri glosarium pembaca.
 */
export const IGNORED_GLOSSARY_TERMS = [
  "Kawagoe Castle",
  "Sayama",
  "VR / VRMMO / VRMMORPG / MMORPG / MMO / RPG / FPS",
  "interface / man-machine interface",
  "head gear / gear",
  "controller",
  "virtual reality",
  "AI (Artificial Intelligence)",
  "medulla oblongata",
  "microwave",
  "narrow AI / general AI / smart speaker",
  "MATERIALIZE / OPEN / USE",
  "REMOVE ALL CLOTHES / REMOVE ALL UNDERWEAR",
  "cheater / noob / friend message / friend list",
  "limoncello / lemon sour / shochu / mead",
  "katana / shuriken / tatami / shogun",
  "katana / shuriken / tatami / shogun / manga",
  "dwarf / gnome",
  "database / mana points",
  "kendo",
  "Manipulate Storage",
  "Materialize All Items",
  "patch / playstyle / skin / default",
  "bascinet",
  "paladin",
  "minotaur / goblin",
  "black ale / ale / broadsword",
  "great helm / tower shield",
  "paopei",
  "MVP",
  "dryad",
  "phytoncide",
  "halberd",
  "camping / PvPer / chatbot / role-player / save point / dating sim",
  "yukata",
  "screenshot / uppercut / hatchet",
  "cosplay / déjà vu",
  "REMOVE EQUIPMENT",
  "boxers",
  "Muay Thai",
  "panini / sashimi / teriyaki",
  "foreman",
  "UNEQUIP ALL",
  "orc / dullahan / suite / infinity edge pool",
  "MacGuffin / hippogriff / hippocampus",
  "chèvre / poro-poro / rosé / sparkling rosé / dry white / mochi",
  "REMOVE (button)",
  "sparkling red / flute (glass) / rating",
  "SORT / SEND",
  "backspace",
  "armet / polearm / soba",
  "CTF / capture the flag / flag carrier / flag bearer / bearer",
  "dry-aged beef / subwoofer / frenzy / root folder / subfolder",
  "REGISTER (button)",
  "o-kotatsu",
  "bruschetta",
  "tights",
  "gamer",
  "patchouli / peppermint",
  "public / check out / Capisce / queen",
  "honey ale",
  "REPLY (button) / KEY ITEMS (tab)",
  "sallet / pull-down",
  "MESSAGES (tab)",
  "hazel",
  "gakuran / omurice / khao man gai / kaphrao / eatery / doner",
  "DLC / dress code / jackpot / odds / fetch quest / pinball / legging / slater / lykaon",
  "orichalcum / muscat",
  "sangria / Bitter Orange",
  "LEAVING TOWN / EXTINGUISH (button)",
  "aspen / quaking aspen / juniper / skyfish / Melibe viridis",
  "IGNITE (button) / GJ / fugitive / head-mounted display / real-time",
  "sylph / mint",
  "club sandwich / craps",
  "hot dog",
  "dolma / moussaka / ouzo",
  "kashiwa mochi / avant-garde / maple",
  "2D",
  "anise / questline",
  "greatshield / drakon",
  "fruit punch / thong",
  "heir",
  "cole soup / potage / coleslaw / cauliflower / Yule",
  "chiton / scuttle",
  "earl / trout",
  "timer",
  "stand-alone",
  "Psychokinesis",
  "Water Gun",
  "randoseru",
  "Minami-Azabu",
  "AR",
  "data crawler",
  "Brain-Machine Interface",
  "Co-op / game center",
  "Gimlet / Moonlight Cooler / Violet Fizz / Parfait Amour / Martini / Margarita / Tom Collins / Manhattan / cordial / lime cordial",
  "bard / candy sleeve / BPM",
  "lute",
  "overlay / nocturne / mezzo-soprano / encore",
  "blindsense / link / live / enchant",
  "hi-potion / croque monsieur / troubadour / sasumata / deba",
  "speedrun / level up / oolong / knickerbockers",
  "piton / minestrone / sleeping potion / mouse",
  "shinobi",
  "Sixth Sense",
  "Persuasion"
];
