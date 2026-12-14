/* DATA PROMO KECAK MOTOR - satu-satunya file yang perlu diedit tiap bulan.
   Semua angka diskon = BRUTO (persis Tabel Sales Program, termasuk PPN 11%).
   Halaman otomatis menghitung nilai bersih. gifts stock:false = kuota habis.
   Setelah edit: upload ulang folder deploy ke Netlify.

   "showroom" di bawah diisi SEKALI saja, tidak perlu diubah tiap bulan.
   Selama "address" masih kosong, bagian lokasi tidak tampil di web. */
window.KECAK_DATA = {
  "dealer": "Kecak Motor",
  "waNumber": "6282329180850",
  "lastUpdated": "2026-12-01",
  "periodStart": "2026-12-01",
  "periodEnd": "2026-12-31",
  "monthLabel": "Desember 2026",
  "ppnRate": 0.11,
  "showroom": {
    "name": "Kecak Motor Bike Dealer",
    "address": "Jl. Raya Padang Luwih No. 166, Dalung, Kuta Utara, Badung, Bali",
    "mapUrl": "https://maps.google.com/?cid=3157313993460325647",
    "hours": [
      { "d": "Senin - Sabtu", "h": "08.00 - 18.00" },
      { "d": "Minggu", "h": "09.00 - 14.00" }
    ],
    "note": ""
  },
  "showSegmentAmounts": true,
  "salespeople": {
    "regy": {
      "name": "Regy",
      "wa": "6281816661644"
    },
    "arik": {
      "name": "Arik",
      "wa": "6287862557487"
    },
    "sukreni": {
      "name": "Sukreni",
      "wa": "6281916594711"
    },
    "hesty": {
      "name": "Hesty",
      "wa": "6287860852525"
    },
    "rofik": {
      "name": "Rofik",
      "wa": "6281547627944"
    },
    "wira": {
      "name": "Wira",
      "wa": "6287886406480"
    },
    "richard": {
      "name": "Richard",
      "wa": "6285737370251"
    },
    "diah": {
      "name": "Diah",
      "wa": "6285792032052"
    },
    "suli": {
      "name": "Suli",
      "wa": "6281358268675"
    },
    "tjok-krisna": {
      "name": "Tjok Krisna",
      "wa": "6287860215866"
    },
    "lode": {
      "name": "Lode",
      "wa": "6287761514894"
    },
    "risky": {
      "name": "Risky",
      "wa": "6281337794294"
    },
    "christian": {
      "name": "Christian",
      "wa": "6281314750593"
    }
  },
  "credit": {
    "flatMonthly": 0.022,
    "minDpPct": 0.1,
    "tenors": [
      24,
      36,
      48,
      60
    ]
  },
  "trackEndpoint": "https://script.google.com/macros/s/AKfycbyG7fykH943YJVWT-7hIqA453M4nP3rv2ha2CLezHb5w2GiUMEDodU6luaE-6sxtaQ/exec",
  "segments": [
    {
      "id": "umum",
      "label": "Umum",
      "note": ""
    },
    {
      "id": "hotel",
      "label": "Karyawan Hotel",
      "note": "Wajib tunjukkan ID card karyawan"
    },
    {
      "id": "villa",
      "label": "Karyawan Villa / Guest House",
      "note": "Wajib tunjukkan ID card karyawan"
    },
    {
      "id": "ojol",
      "label": "Driver OJOL",
      "note": "Wajib tunjukkan akun aplikasi aktif"
    },
    {
      "id": "rentbike",
      "label": "Usaha Rent Bike",
      "note": "Wajib bukti usaha rental"
    },
    {
      "id": "kmp",
      "label": "Koperasi Merah Putih",
      "note": "Wajib tunjukkan ID karyawan"
    },
    {
      "id": "sppg",
      "label": "Karyawan SPPG",
      "note": "Wajib tunjukkan ID karyawan"
    },
    {
      "id": "tradein",
      "label": "Tukar Tambah (motor <155cc)",
      "note": "Motor lama matic di bawah 155cc"
    },
    {
      "id": "payday",
      "label": "Karyawan tetap (gaji tetap)",
      "note": "Honda Payday Deals - wajib bukti kerja sektor formal & gaji tetap"
    }
  ],
  "categories": {
    "matic": "Matic",
    "cub": "Cub / Bebek",
    "sport": "Sport",
    "ev": "Motor Listrik"
  },
  "units": {
    "beat-sporty": {
      "name": "Honda BeAT Sporty",
      "category": "matic",
      "variants": [
        {
          "id": "mj2",
          "label": "CBS",
          "otr": 20580000
        },
        {
          "id": "mk2",
          "label": "CBS ISS Deluxe",
          "otr": 21380000,
          "discGross": 555000
        },
        {
          "id": "ml2",
          "label": "DLX Smart Key",
          "otr": 21990000,
          "discGross": 555000
        }
      ],
      "baseDiscGross": 222000,
      "baseNote": "Program Disc Beat Sporty",
      "creditOnly": false,
      "segDiscGross": {
        "hotel": 555000,
        "villa": 555000,
        "kmp": 555000,
        "sppg": 555000
      },
      "gifts": [
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Deluxe Matte Black",
          "hex": "#222225",
          "img": "img/beat-sporty/deluxe-matte-black-deluxe-smart-key.jpg",
          "variant": "Deluxe Smart Key"
        },
        {
          "name": "Deluxe Matte Blue",
          "hex": "#244d9a",
          "img": "img/beat-sporty/deluxe-matte-blue-deluxe-smart-key.jpg",
          "variant": "Deluxe Smart Key"
        },
        {
          "name": "Deluxe Matte Brown",
          "hex": "#674a35",
          "img": "img/beat-sporty/deluxe-matte-brown-deluxe-smart-key.jpg",
          "variant": "Deluxe Smart Key"
        },
        {
          "name": "Infinite Glossy Red Blue",
          "hex": "#c8202c",
          "img": "img/beat-sporty/infinite-glossy-red-blue-cbs-iss.jpg",
          "variant": "CBS-ISS",
          "hex2": "#1f4fa8"
        },
        {
          "name": "Infinite Matte Black",
          "hex": "#222225",
          "img": "img/beat-sporty/infinite-matte-black-cbs-iss.jpg",
          "variant": "CBS-ISS"
        },
        {
          "name": "Jazz Glossy Black",
          "hex": "#1d1d20",
          "img": "img/beat-sporty/jazz-glossy-black-cbs.jpg",
          "variant": "CBS"
        },
        {
          "name": "Jazz Glossy Blue Black",
          "hex": "#1f4fa8",
          "img": "img/beat-sporty/jazz-glossy-blue-black-cbs.jpg",
          "variant": "CBS",
          "hex2": "#1d1d20"
        },
        {
          "name": "Jazz Glossy Red Black",
          "hex": "#c8202c",
          "img": "img/beat-sporty/jazz-glossy-red-black-cbs.jpg",
          "variant": "CBS",
          "hex2": "#1d1d20"
        }
      ],
      "photo": "img/beat-sporty/deluxe-matte-black-deluxe-smart-key.jpg"
    },
    "beat-street": {
      "name": "Honda BeAT Street",
      "category": "matic",
      "variants": [
        {
          "id": "mm2",
          "label": "STD",
          "otr": 21520000
        }
      ],
      "baseDiscGross": 0,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {
        "hotel": 555000,
        "villa": 555000,
        "kmp": 555000,
        "sppg": 555000
      },
      "gifts": [
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Street Glossy Grey",
          "hex": "#8b8e93",
          "img": "img/beat-street/street-glossy-grey.jpg"
        },
        {
          "name": "Street Matte Black",
          "hex": "#222225",
          "img": "img/beat-street/street-matte-black.jpg"
        },
        {
          "name": "Street Matte Brown",
          "hex": "#674a35",
          "img": "img/beat-street/street-matte-brown.jpg"
        }
      ],
      "photo": "img/beat-street/street-glossy-grey.jpg"
    },
    "genio": {
      "name": "Honda Genio",
      "category": "matic",
      "variants": [
        {
          "id": "ly3",
          "label": "CBS",
          "otr": 22140000
        },
        {
          "id": "lyp",
          "label": "CBS SPC Color",
          "otr": 22410000
        },
        {
          "id": "lz3",
          "label": "CBS ISS",
          "otr": 22420000
        }
      ],
      "baseDiscGross": 0,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Fabulous Glossy Grey",
          "hex": "#8b8e93",
          "img": "img/genio/fabulous-glossy-grey.jpg"
        },
        {
          "name": "Fabulous Matte Black",
          "hex": "#222225",
          "img": "img/genio/fabulous-matte-black.jpg"
        },
        {
          "name": "Fabulous Matte Brown",
          "hex": "#674a35",
          "img": "img/genio/fabulous-matte-brown.jpg"
        },
        {
          "name": "Vibrant Black & White",
          "hex": "#1d1d20",
          "img": "img/genio/vibrant-black-white.jpg",
          "hex2": "#f0f0f2"
        },
        {
          "name": "Vibrant Black",
          "hex": "#1d1d20",
          "img": "img/genio/vibrant-black.jpg"
        },
        {
          "name": "Vibrant Blue & White",
          "hex": "#1f4fa8",
          "img": "img/genio/vibrant-blue-white.jpg",
          "hex2": "#f0f0f2"
        }
      ],
      "photo": "img/genio/fabulous-glossy-grey.jpg"
    },
    "scoopy": {
      "name": "Honda Scoopy",
      "category": "matic",
      "variants": [
        {
          "id": "mr0e",
          "label": "Energetic · Step Floor",
          "otr": 25070000
        },
        {
          "id": "mr0c",
          "label": "Energetic · Spion",
          "otr": 25180000
        },
        {
          "id": "mrae",
          "label": "Fashion · Step Floor",
          "otr": 25420000,
          "codes": [
            "mrae",
            "mrbe"
          ]
        },
        {
          "id": "mrbc",
          "label": "Fashion · Spion",
          "otr": 25530000,
          "codes": [
            "mrbc",
            "mrac"
          ]
        },
        {
          "id": "ms0e",
          "label": "Prestige · Step Floor",
          "otr": 26300000,
          "codes": [
            "ms0e",
            "ms1e"
          ]
        },
        {
          "id": "msae",
          "label": "Stylish · Step Floor",
          "otr": 26300000,
          "codes": [
            "msae",
            "msbe"
          ]
        },
        {
          "id": "ms1k",
          "label": "Kuromi Limited Edition",
          "otr": 26690000
        },
        {
          "id": "mrbx",
          "label": "Fashion · Special Color",
          "otr": 27575000
        }
      ],
      "baseDiscGross": 1110000,
      "baseNote": "Sales Support Scoopy - semua tipe",
      "creditOnly": false,
      "segDiscGross": {
        "hotel": 1110000,
        "villa": 1110000,
        "kmp": 1110000,
        "sppg": 1110000
      },
      "gifts": [
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Helm eksklusif Scoopy Kalcer",
          "value": 122100,
          "stock": true,
          "desc": "Khusus varian warna spesial"
        },
        {
          "label": "Jaket Scoopy",
          "value": 277500,
          "stock": true,
          "desc": "Direct gift - selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Fashion Black",
          "hex": "#1d1d20",
          "img": "img/scoopy/fashion-black.jpg"
        },
        {
          "name": "Fashion Cream",
          "hex": "#ecdfc6",
          "img": "img/scoopy/fashion-cream.jpg"
        },
        {
          "name": "Fashion Red",
          "hex": "#c8202c",
          "img": "img/scoopy/fashion-red.jpg"
        },
        {
          "name": "Fashion White",
          "hex": "#f0f0f2",
          "img": "img/scoopy/fashion-white.jpg"
        },
        {
          "name": "Prestige Black",
          "hex": "#1d1d20",
          "img": "img/scoopy/prestige-black.jpg"
        },
        {
          "name": "Prestige Green",
          "hex": "#1d7a4b",
          "img": "img/scoopy/prestige-green.jpg"
        },
        {
          "name": "Prestige White",
          "hex": "#f0f0f2",
          "img": "img/scoopy/prestige-white.jpg"
        },
        {
          "name": "Stylish Beige",
          "hex": "#d6c6a4",
          "img": "img/scoopy/stylish-beige.jpg"
        },
        {
          "name": "Stylish Brown",
          "hex": "#6d4b33",
          "img": "img/scoopy/stylish-brown.jpg"
        },
        {
          "name": "Stylish Grey",
          "hex": "#8b8e93",
          "img": "img/scoopy/stylish-grey.jpg"
        }
      ],
      "photo": "img/scoopy/fashion-black.jpg"
    },
    "vario-125": {
      "name": "Honda Vario 125",
      "category": "matic",
      "variants": [
        {
          "id": "mc1b",
          "label": "CBS · Spion · MC1B",
          "otr": 25610000
        },
        {
          "id": "nd0b",
          "label": "CBS · Spion · ND0B",
          "otr": 26710000
        },
        {
          "id": "md1b",
          "label": "CBS ISS · Spion · MD1B",
          "otr": 27460000
        },
        {
          "id": "ne0b",
          "label": "CBS ISS · Spion · NE0B",
          "otr": 28600000
        },
        {
          "id": "nf0b",
          "label": "STD · Spion",
          "otr": 29000000,
          "discGross": 2164500,
          "discAfter": 666000
        },
        {
          "id": "nf0c",
          "label": "STD · Visor",
          "otr": 29130000,
          "discGross": 1498500,
          "discAfter": 0
        }
      ],
      "baseDiscGross": 0,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {
        "hotel": 555000,
        "villa": 555000,
        "kmp": 555000,
        "sppg": 555000
      },
      "gifts": [
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "discUntil": "2026-12-12",
      "colors": [
        {
          "name": "Advance Blue",
          "hex": "#1f4fa8",
          "img": "img/vario-125/advance-blue.jpg"
        },
        {
          "name": "Advance Matte Black",
          "hex": "#222225",
          "img": "img/vario-125/advance-matte-black.jpg"
        },
        {
          "name": "Advance Matte Red",
          "hex": "#b6252f",
          "img": "img/vario-125/advance-matte-red.jpg"
        },
        {
          "name": "Sporty Black",
          "hex": "#1d1d20",
          "img": "img/vario-125/sporty-black.jpg"
        },
        {
          "name": "Sporty Mint",
          "hex": "#9ad6c4",
          "img": "img/vario-125/sporty-mint.jpg"
        },
        {
          "name": "Sporty Red",
          "hex": "#c8202c",
          "img": "img/vario-125/sporty-red.jpg"
        },
        {
          "name": "Street Black Coral",
          "hex": "#1d1d20",
          "img": "img/vario-125/street-black-coral.jpg",
          "hex2": "#e76a5a"
        },
        {
          "name": "Street Black Purple",
          "hex": "#1d1d20",
          "img": "img/vario-125/street-black-purple.jpg",
          "hex2": "#6b3fa0"
        },
        {
          "name": "Street Black White",
          "hex": "#1d1d20",
          "img": "img/vario-125/street-black-white.jpg",
          "hex2": "#f0f0f2"
        }
      ],
      "photo": "img/vario-125/advance-blue.jpg"
    },
    "vario-160": {
      "name": "Honda Vario 160",
      "category": "matic",
      "variants": [
        {
          "id": "lv1a",
          "label": "CBS · LV1A",
          "otr": 29960000
        },
        {
          "id": "lv1b",
          "label": "CBS · Spion · LV1B",
          "otr": 30010000
        },
        {
          "id": "lvea",
          "label": "CBS · LVEA",
          "otr": 30210000
        },
        {
          "id": "lveb",
          "label": "CBS · Spion · LVEB",
          "otr": 30260000
        },
        {
          "id": "lw1a",
          "label": "ABS",
          "otr": 32990000
        },
        {
          "id": "lw1b",
          "label": "ABS · Spion",
          "otr": 33040000
        }
      ],
      "baseDiscGross": 555000,
      "baseNote": "Program Disc Vario 160",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ]
    },
    "vario-evo-160": {
      "name": "Honda Vario EVO 160",
      "category": "matic",
      "variants": [
        {
          "id": "myab",
          "label": "CBS Spion",
          "otr": 30390000
        },
        {
          "id": "my0b",
          "label": "CBS Nitro Spion",
          "otr": 30640000
        },
        {
          "id": "mz0b",
          "label": "ABS Spion",
          "otr": 33440000
        }
      ],
      "baseDiscGross": 555000,
      "baseNote": "Program Disc Vario 160",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Glossy Blue Lime",
          "hex": "#1f4fa8",
          "img": "img/vario-evo-160/glossy-blue-lime.jpg",
          "hex2": "#bcd430"
        },
        {
          "name": "Glossy White Red",
          "hex": "#f0f0f2",
          "img": "img/vario-evo-160/glossy-white-red.jpg",
          "hex2": "#c8202c"
        },
        {
          "name": "Nitro Glossy Grey Lime",
          "hex": "#8b8e93",
          "img": "img/vario-evo-160/nitro-glossy-grey-lime.jpg",
          "hex2": "#bcd430"
        },
        {
          "name": "Nitro Matte Black Red",
          "hex": "#222225",
          "img": "img/vario-evo-160/nitro-matte-black-red.jpg",
          "hex2": "#b6252f"
        },
        {
          "name": "Ultimate Glossy Purple",
          "hex": "#6b3fa0",
          "img": "img/vario-evo-160/ultimate-glossy-purple.jpg"
        },
        {
          "name": "Ultimate Matte Black",
          "hex": "#222225",
          "img": "img/vario-evo-160/ultimate-matte-black.jpg"
        },
        {
          "name": "Ultimate Matte Red",
          "hex": "#b6252f",
          "img": "img/vario-evo-160/ultimate-matte-red.jpg"
        },
        {
          "name": "Ultimate Matte White",
          "hex": "#d8d8da",
          "img": "img/vario-evo-160/ultimate-matte-white.jpg"
        }
      ],
      "photo": "img/vario-evo-160/glossy-blue-lime.jpg"
    },
    "stylo-160": {
      "name": "Honda Stylo 160",
      "category": "matic",
      "variants": [
        {
          "id": "mf0b",
          "label": "CBS · Step Floor",
          "otr": 31200000
        },
        {
          "id": "mf1d",
          "label": "CBS · Step Floor KC",
          "otr": 31390000
        },
        {
          "id": "mf1x",
          "label": "CBS · Special Color",
          "otr": 33735000
        },
        {
          "id": "mg0b",
          "label": "ABS · Step Floor · MG0B",
          "otr": 34250000
        },
        {
          "id": "mg1d",
          "label": "ABS · Step Floor KC",
          "otr": 34440000
        },
        {
          "id": "mgad",
          "label": "ABS · Step Floor · MGAD",
          "otr": 36040000
        },
        {
          "id": "mg1x",
          "label": "ABS · Special Color",
          "otr": 36785000
        }
      ],
      "baseDiscGross": 0,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {
        "hotel": 555000,
        "villa": 555000,
        "kmp": 555000,
        "sppg": 555000,
        "tradein": 555000
      },
      "gifts": [
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Helm eksklusif Stylo Y2K",
          "value": 122100,
          "stock": true,
          "desc": "Khusus varian warna spesial"
        }
      ],
      "colors": [
        {
          "name": "Glam Beige",
          "hex": "#d6c6a4",
          "img": "img/stylo-160/glam-beige-cbs.jpg",
          "variant": "CBS"
        },
        {
          "name": "Glam Black",
          "hex": "#1d1d20",
          "img": "img/stylo-160/glam-black-cbs.jpg",
          "variant": "CBS"
        },
        {
          "name": "Glam Grey",
          "hex": "#8b8e93",
          "img": "img/stylo-160/glam-grey-cbs.jpg",
          "variant": "CBS"
        },
        {
          "name": "New Burgundy",
          "hex": "#6d1322",
          "img": "img/stylo-160/new-burgundy-abs-special.jpg",
          "variant": "ABS Special"
        },
        {
          "name": "New Glam White",
          "hex": "#f0f0f2",
          "img": "img/stylo-160/new-glam-white-cbs.jpg",
          "variant": "CBS"
        },
        {
          "name": "New Royal Blue",
          "hex": "#1f4fa8",
          "img": "img/stylo-160/new-royal-blue-abs.jpg",
          "variant": "ABS"
        },
        {
          "name": "New Royal Brown",
          "hex": "#6d4b33",
          "img": "img/stylo-160/new-royal-brown-abs.jpg",
          "variant": "ABS"
        },
        {
          "name": "Royal Green",
          "hex": "#1d7a4b",
          "img": "img/stylo-160/royal-green-abs.jpg",
          "variant": "ABS"
        },
        {
          "name": "Royal Violet",
          "hex": "#7a4ea8",
          "img": "img/stylo-160/royal-violet-abs.jpg",
          "variant": "ABS"
        }
      ],
      "photo": "img/stylo-160/glam-beige-cbs.jpg"
    },
    "pcx-160": {
      "name": "Honda PCX 160",
      "category": "matic",
      "variants": [
        {
          "id": "mt1",
          "label": "CBS",
          "otr": 36060000
        },
        {
          "id": "mv1",
          "label": "ABS",
          "otr": 39760000
        },
        {
          "id": "mw1",
          "label": "ABS RoadSync",
          "otr": 43220000
        }
      ],
      "baseDiscGross": 3330000,
      "baseNote": "Super Deals PCX 160",
      "creditOnly": false,
      "segDiscGross": {
        "hotel": 4440000,
        "villa": 4440000,
        "kmp": 4440000,
        "sppg": 4440000,
        "tradein": 3330000,
        "payday": 4440000
      },
      "gifts": [
        {
          "label": "Gratis Servis + Oli (paket KPB)",
          "value": 317000,
          "stock": true,
          "desc": "Free Supermatic & oli SPX2 di servis berkala"
        },
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Exceptional Black",
          "hex": "#1d1d20",
          "img": "img/pcx-160/exceptional-black.jpg"
        },
        {
          "name": "Exceptional Matte Silver",
          "hex": "#b1b4b8",
          "img": "img/pcx-160/exceptional-matte-silver.jpg"
        },
        {
          "name": "Exceptional Matte White",
          "hex": "#d8d8da",
          "img": "img/pcx-160/exceptional-matte-white.jpg"
        },
        {
          "name": "Exceptional Red",
          "hex": "#c8202c",
          "img": "img/pcx-160/exceptional-red.jpg"
        },
        {
          "name": "Phenomenal Blue",
          "hex": "#1f4fa8",
          "img": "img/pcx-160/phenomenal-blue.jpg"
        },
        {
          "name": "Phenomenal Green",
          "hex": "#1d7a4b",
          "img": "img/pcx-160/phenomenal-green.jpg"
        },
        {
          "name": "Phenomenal Matte White",
          "hex": "#d8d8da",
          "img": "img/pcx-160/phenomenal-matte-white.jpg"
        },
        {
          "name": "Phenomenal Silver",
          "hex": "#c3c6cb",
          "img": "img/pcx-160/phenomenal-silver.jpg"
        },
        {
          "name": "Signature Brown",
          "hex": "#6d4b33",
          "img": "img/pcx-160/signature-brown.jpg"
        },
        {
          "name": "Signature Burgundy",
          "hex": "#6d1322",
          "img": "img/pcx-160/signature-burgundy.jpg"
        }
      ],
      "photo": "img/pcx-160/exceptional-black.jpg"
    },
    "adv-160": {
      "name": "Honda ADV 160",
      "category": "matic",
      "variants": [
        {
          "id": "na0",
          "label": "CBS",
          "otr": 38970000
        },
        {
          "id": "nb0",
          "label": "ABS",
          "otr": 42110000
        },
        {
          "id": "nc0",
          "label": "ABS RoadSync",
          "otr": 43860000
        }
      ],
      "baseDiscGross": 3330000,
      "baseNote": "Super Deals ADV - semua tahun rakit",
      "creditOnly": false,
      "segDiscGross": {
        "hotel": 5550000,
        "villa": 5550000,
        "kmp": 5550000,
        "sppg": 5550000,
        "tradein": 3330000,
        "payday": 5550000
      },
      "gifts": [
        {
          "label": "Gratis Servis + Oli (paket KPB)",
          "value": 317000,
          "stock": true,
          "desc": "Free Supermatic & oli SPX2 di servis berkala"
        },
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Free Raincoat",
          "value": 0,
          "stock": true,
          "desc": "Khusus ADV CBS RD produksi 2023-2025"
        }
      ],
      "colors": [
        {
          "name": "SUV Brown",
          "hex": "#6d4b33",
          "img": "img/adv-160/suv-brown-roadsync.jpg",
          "variant": "Roadsync"
        },
        {
          "name": "Solid Black",
          "hex": "#1d1d20",
          "img": "img/adv-160/solid-black-cbs.jpg",
          "variant": "CBS"
        },
        {
          "name": "Solid Matte Red",
          "hex": "#b6252f",
          "img": "img/adv-160/solid-matte-red-cbs.jpg",
          "variant": "CBS"
        },
        {
          "name": "Solid White",
          "hex": "#f0f0f2",
          "img": "img/adv-160/solid-white-cbs.jpg",
          "variant": "CBS"
        },
        {
          "name": "Tough Matte Black",
          "hex": "#222225",
          "img": "img/adv-160/tough-matte-black-abs.jpg",
          "variant": "ABS"
        },
        {
          "name": "Tough Matte Brown",
          "hex": "#674a35",
          "img": "img/adv-160/tough-matte-brown-abs.jpg",
          "variant": "ABS"
        },
        {
          "name": "Tough Matte Green",
          "hex": "#22724a",
          "img": "img/adv-160/tough-matte-green-abs.jpg",
          "variant": "ABS"
        }
      ],
      "photo": "img/adv-160/suv-brown-roadsync.jpg"
    },
    "revo": {
      "name": "Honda Revo",
      "category": "cub",
      "variants": [
        {
          "id": "gb4",
          "label": "STD · GB4",
          "otr": 19330000
        },
        {
          "id": "gd4",
          "label": "STD · GD4",
          "otr": 21050000
        }
      ],
      "baseDiscGross": 0,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Revo Fit Galaxy Blue",
          "hex": "#1f4fa8",
          "img": "img/revo/revo-fit-galaxy-blue.jpg"
        },
        {
          "name": "Revo Fit Raving Red",
          "hex": "#c8202c",
          "img": "img/revo/revo-fit-raving-red.jpg"
        },
        {
          "name": "Revo X Attractive Red",
          "hex": "#c8202c",
          "img": "img/revo/revo-x-attractive-red.jpg"
        },
        {
          "name": "Revo X Quantum Black",
          "hex": "#1d1d20",
          "img": "img/revo/revo-x-quantum-black.jpg"
        }
      ],
      "photo": "img/revo/revo-fit-galaxy-blue.jpg"
    },
    "supra-x-125": {
      "name": "Honda Supra X 125",
      "category": "cub",
      "variants": [
        {
          "id": "ge5",
          "label": "SW",
          "otr": 22680000
        },
        {
          "id": "gf5",
          "label": "CW",
          "otr": 23750000
        }
      ],
      "baseDiscGross": 0,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Energetic Red",
          "hex": "#c8202c",
          "img": "img/supra-x-125/energetic-red.jpg"
        },
        {
          "name": "Golden Matte Black",
          "hex": "#222225",
          "img": "img/supra-x-125/golden-matte-black.jpg"
        },
        {
          "name": "Quantum Black",
          "hex": "#1d1d20",
          "img": "img/supra-x-125/quantum-black.jpg"
        }
      ],
      "photo": "img/supra-x-125/energetic-red.jpg"
    },
    "supra-gtr-150": {
      "name": "Honda Supra GTR 150",
      "category": "cub",
      "variants": [
        {
          "id": "hj9",
          "label": "Sporty",
          "otr": 28550000
        },
        {
          "id": "hjk",
          "label": "Exclusive",
          "otr": 28800000
        }
      ],
      "baseDiscGross": 1110000,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Exclusive Matte Red",
          "hex": "#b6252f",
          "img": "img/supra-gtr-150/exclusive-matte-red.jpg"
        },
        {
          "name": "Exclusive Matte Silver",
          "hex": "#b1b4b8",
          "img": "img/supra-gtr-150/exclusive-matte-silver.jpg"
        },
        {
          "name": "Sporty Gun Black",
          "hex": "#1d1d20",
          "img": "img/supra-gtr-150/sporty-gun-black.jpg"
        },
        {
          "name": "Sporty Spartan Red",
          "hex": "#c8202c",
          "img": "img/supra-gtr-150/sporty-spartan-red.jpg"
        }
      ],
      "photo": "img/supra-gtr-150/exclusive-matte-red.jpg"
    },
    "sonic-150r": {
      "name": "Honda Sonic 150R",
      "category": "sport",
      "variants": [
        {
          "id": "hd7",
          "label": "STD",
          "otr": 29570000
        },
        {
          "id": "hdn",
          "label": "HRR",
          "otr": 29970000
        },
        {
          "id": "hdp",
          "label": "Matte Black",
          "otr": 29970000
        }
      ],
      "baseDiscGross": 0,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Honda Racing Red",
          "hex": "#c8202c",
          "img": "img/sonic-150r/honda-racing-red.jpg"
        },
        {
          "name": "New Activo Black",
          "hex": "#1d1d20",
          "img": "img/sonic-150r/new-activo-black.jpg"
        },
        {
          "name": "New Aggresso Matte Black",
          "hex": "#222225",
          "img": "img/sonic-150r/new-aggresso-matte-black.jpg"
        },
        {
          "name": "New Energetic Red",
          "hex": "#c8202c",
          "img": "img/sonic-150r/new-energetic-red.jpg"
        }
      ],
      "photo": "img/sonic-150r/honda-racing-red.jpg"
    },
    "cb150-verza": {
      "name": "Honda CB150 Verza",
      "category": "sport",
      "variants": [
        {
          "id": "kf0",
          "label": "SW",
          "otr": 25830000
        },
        {
          "id": "kg0",
          "label": "CW",
          "otr": 26490000
        }
      ],
      "baseDiscGross": 0,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "BOLD RED",
          "hex": "#c8202c",
          "img": "img/cb150-verza/bold-red.jpg"
        },
        {
          "name": "MACHO MATTE BLACK",
          "hex": "#222225",
          "img": "img/cb150-verza/macho-matte-black.jpg"
        },
        {
          "name": "MASCULINE BLACK",
          "hex": "#1d1d20",
          "img": "img/cb150-verza/masculine-black.jpg"
        }
      ],
      "photo": "img/cb150-verza/bold-red.jpg"
    },
    "cb150r": {
      "name": "Honda CB150R Streetfire",
      "category": "sport",
      "variants": [
        {
          "id": "jr0",
          "label": "STD",
          "otr": 36040000
        },
        {
          "id": "js0",
          "label": "Special Edition",
          "otr": 37050000
        }
      ],
      "baseDiscGross": 0,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Armored Matte Grey",
          "hex": "#818488",
          "img": "img/cb150r/armored-matte-grey-special-edition.jpg",
          "variant": "Special Edition"
        },
        {
          "name": "Fury Matte Red",
          "hex": "#b6252f",
          "img": "img/cb150r/fury-matte-red-special-edition.jpg",
          "variant": "Special Edition"
        },
        {
          "name": "Macho Black",
          "hex": "#1d1d20",
          "img": "img/cb150r/macho-black-standard.jpg",
          "variant": "Standard"
        },
        {
          "name": "Raptor Matte Black",
          "hex": "#222225",
          "img": "img/cb150r/raptor-matte-black-special-edition.jpg",
          "variant": "Special Edition"
        },
        {
          "name": "Stinger Red Black",
          "hex": "#c8202c",
          "img": "img/cb150r/stinger-red-black-standard.jpg",
          "variant": "Standard",
          "hex2": "#1d1d20"
        }
      ],
      "photo": "img/cb150r/armored-matte-grey-special-edition.jpg"
    },
    "cb150x": {
      "name": "Honda CB150X",
      "category": "sport",
      "variants": [
        {
          "id": "jx0",
          "label": "STD",
          "otr": 36020000
        },
        {
          "id": "jxa",
          "label": "SE",
          "otr": 36530000
        }
      ],
      "baseDiscGross": 0,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Amazon Matte Green",
          "hex": "#22724a",
          "img": "img/cb150x/amazon-matte-green.jpg"
        },
        {
          "name": "Mandala Red",
          "hex": "#c8202c",
          "img": "img/cb150x/mandala-red.jpg"
        },
        {
          "name": "Sahara Matte Brown",
          "hex": "#674a35",
          "img": "img/cb150x/sahara-matte-brown.jpg"
        },
        {
          "name": "Volcano Matte Black",
          "hex": "#222225",
          "img": "img/cb150x/volcano-matte-black.jpg"
        }
      ],
      "photo": "img/cb150x/amazon-matte-green.jpg"
    },
    "crf150l": {
      "name": "Honda CRF150L",
      "category": "sport",
      "variants": [
        {
          "id": "es7",
          "label": "STD",
          "otr": 40050000
        }
      ],
      "baseDiscGross": 0,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Extreme Black",
          "hex": "#1d1d20",
          "img": "img/crf150l/extreme-black.jpg"
        },
        {
          "name": "Extreme Green",
          "hex": "#1d7a4b",
          "img": "img/crf150l/extreme-green.jpg"
        },
        {
          "name": "Extreme Red",
          "hex": "#c8202c",
          "img": "img/crf150l/extreme-red.jpg"
        },
        {
          "name": "Extreme White",
          "hex": "#f0f0f2",
          "img": "img/crf150l/extreme-white.jpg"
        }
      ],
      "photo": "img/crf150l/extreme-black.jpg"
    },
    "cbr150r": {
      "name": "Honda CBR150R",
      "category": "sport",
      "variants": [
        {
          "id": "jmm",
          "label": "STD · JMM",
          "otr": 40580000
        },
        {
          "id": "jm2",
          "label": "STD · JM2",
          "otr": 41290000,
          "codes": [
            "jm2",
            "jml"
          ]
        },
        {
          "id": "kea",
          "label": "ABS · KEA",
          "otr": 44840000
        },
        {
          "id": "ke0",
          "label": "ABS · KE0",
          "otr": 45550000
        }
      ],
      "baseDiscGross": 0,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Honda Racing Red",
          "hex": "#c8202c",
          "img": "img/cbr150r/honda-racing-red.jpg"
        },
        {
          "name": "Honda Tricolor",
          "hex": "#c8202c",
          "img": "img/cbr150r/honda-tricolor.jpg"
        },
        {
          "name": "Victory Matte Black",
          "hex": "#222225",
          "img": "img/cbr150r/victory-matte-black.jpg"
        }
      ],
      "photo": "img/cbr150r/honda-racing-red.jpg"
    },
    "icon-e": {
      "name": "Honda ICON e:",
      "category": "ev",
      "variants": [
        {
          "id": "mx0",
          "label": "STD",
          "otr": 28378000
        }
      ],
      "baseDiscGross": 7895000,
      "baseNote": "Termasuk Run Out ICON e: Rp 2.900.000 - berlaku s.d. 12 Desember",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "discUntil": "2026-12-12",
      "baseDiscAfter": 4995000,
      "baseNoteAfter": "",
      "colors": [
        {
          "name": "Iconic Matte Black",
          "hex": "#222225",
          "img": "img/icon-e/iconic-matte-black.jpg"
        },
        {
          "name": "Iconic Mint",
          "hex": "#9ad6c4",
          "img": "img/icon-e/iconic-mint.jpg"
        },
        {
          "name": "Iconic Orange",
          "hex": "#e8702a",
          "img": "img/icon-e/iconic-orange.jpg"
        },
        {
          "name": "Iconic Red",
          "hex": "#c8202c",
          "img": "img/icon-e/iconic-red.jpg"
        },
        {
          "name": "Iconic White",
          "hex": "#f0f0f2",
          "img": "img/icon-e/iconic-white.jpg"
        }
      ],
      "photo": "img/icon-e/iconic-matte-black.jpg"
    },
    "cuv-e": {
      "name": "Honda CUV e:",
      "category": "ev",
      "variants": [
        {
          "id": "mn0",
          "label": "STD",
          "otr": 55112000
        },
        {
          "id": "mp0",
          "label": "RoadSync Duo",
          "otr": 60312000
        }
      ],
      "baseDiscGross": 26973000,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Voucher baterai (2 baterai)",
          "value": 12000000,
          "stock": true,
          "desc": "Voucher pembelian baterai - tidak mengurangi harga unit"
        },
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Quantum Matte Black",
          "hex": "#222225",
          "img": "img/cuv-e/quantum-matte-black.jpg"
        },
        {
          "name": "Quantum Matte Silver",
          "hex": "#b1b4b8",
          "img": "img/cuv-e/quantum-matte-silver.jpg"
        },
        {
          "name": "Quantum Matte White",
          "hex": "#d8d8da",
          "img": "img/cuv-e/quantum-matte-white.jpg"
        },
        {
          "name": "Stellar Matte Black",
          "hex": "#222225",
          "img": "img/cuv-e/stellar-matte-black.jpg"
        },
        {
          "name": "Stellar Matte Silver",
          "hex": "#b1b4b8",
          "img": "img/cuv-e/stellar-matte-silver.jpg"
        },
        {
          "name": "Stellar Matte White",
          "hex": "#d8d8da",
          "img": "img/cuv-e/stellar-matte-white.jpg"
        }
      ],
      "photo": "img/cuv-e/quantum-matte-black.jpg"
    },
    "em1-e": {
      "name": "Honda EM1 e:",
      "category": "ev",
      "variants": [
        {
          "id": "me0a",
          "label": "Charger · ME0A",
          "otr": 46353000
        },
        {
          "id": "mh0a",
          "label": "Charger · MH0A",
          "otr": 46853000
        }
      ],
      "baseDiscGross": 29637000,
      "baseNote": "",
      "creditOnly": false,
      "segDiscGross": {},
      "gifts": [
        {
          "label": "Voucher baterai (1 baterai)",
          "value": 6000000,
          "stock": true,
          "desc": "Voucher pembelian baterai - tidak mengurangi harga unit"
        },
        {
          "label": "Jaket #cari_aman",
          "value": 150000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        },
        {
          "label": "Safety Tools",
          "value": 270000,
          "stock": true,
          "desc": "Selama persediaan masih ada"
        }
      ],
      "colors": [
        {
          "name": "Excellent Matte Silver",
          "hex": "#b1b4b8",
          "img": "img/em1-e/excellent-matte-silver.jpg"
        },
        {
          "name": "Innovative White",
          "hex": "#f0f0f2",
          "img": "img/em1-e/innovative-white.jpg"
        },
        {
          "name": "Intelligent Matte Black",
          "hex": "#222225",
          "img": "img/em1-e/intelligent-matte-black.jpg"
        },
        {
          "name": "Smart Red",
          "hex": "#c8202c",
          "img": "img/em1-e/smart-red.jpg"
        }
      ],
      "photo": "img/em1-e/excellent-matte-silver.jpg"
    }
  },
  "companies": {
    "kumala-pantai": {
      "name": "Hotel Kumala Pantai",
      "segment": "hotel"
    },
    "alila-seminyak": {
      "name": "Alila Seminyak",
      "segment": "hotel"
    },
    "hard-rock": {
      "name": "Hard Rock Hotel",
      "segment": "hotel"
    },
    "w-hotel": {
      "name": "W Hotel",
      "segment": "hotel"
    },
    "potato-head": {
      "name": "Potato Head",
      "segment": "hotel"
    },
    "kembali-villas": {
      "name": "Kembali Villas",
      "segment": "villa"
    }
  }
};
