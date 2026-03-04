// US Military Bases around the world
// branch: army, navy, air_force, marines, joint
// region: asia_pacific, europe, middle_east, americas, africa

const bases = [
  // === ASIA-PACIFIC ===
  {
    id: 1,
    name: { en: "Camp Humphreys", ja: "キャンプ・ハンフリーズ" },
    country: { en: "South Korea", ja: "韓国" },
    branch: "army",
    region: "asia_pacific",
    lat: 36.9631,
    lng: 127.0313,
    address: { en: "Pyeongtaek, Gyeonggi Province, South Korea", ja: "韓国 京畿道 平澤市" },
    description: {
      en: "The largest overseas U.S. military base, serving as the headquarters of United States Forces Korea (USFK) and Eighth Army.",
      ja: "米軍最大の海外基地。在韓米軍（USFK）と第8軍の司令部が置かれている。"
    }
  },
  {
    id: 2,
    name: { en: "Osan Air Base", ja: "烏山空軍基地" },
    country: { en: "South Korea", ja: "韓国" },
    branch: "air_force",
    region: "asia_pacific",
    lat: 37.0901,
    lng: 127.0296,
    address: { en: "Pyeongtaek, Gyeonggi Province, South Korea", ja: "韓国 京畿道 平澤市" },
    description: {
      en: "Home of the 51st Fighter Wing, the most forward-deployed permanently based wing in the U.S. Air Force.",
      ja: "第51戦闘航空団の本拠地。米空軍で最も前方に恒久的に配備された航空団。"
    }
  },
  {
    id: 3,
    name: { en: "Kunsan Air Base", ja: "群山空軍基地" },
    country: { en: "South Korea", ja: "韓国" },
    branch: "air_force",
    region: "asia_pacific",
    lat: 35.9038,
    lng: 126.616,
    address: { en: "Gunsan, North Jeolla Province, South Korea", ja: "韓国 全羅北道 群山市" },
    description: {
      en: "Home of the 8th Fighter Wing, known as the 'Wolf Pack'. Provides combat airpower to defend South Korea.",
      ja: "第8戦闘航空団「ウルフパック」の本拠地。韓国防衛のための戦闘航空戦力を提供。"
    }
  },
  {
    id: 4,
    name: { en: "Yokota Air Base", ja: "横田基地" },
    country: { en: "Japan", ja: "日本" },
    branch: "air_force",
    region: "asia_pacific",
    lat: 35.7485,
    lng: 139.3486,
    address: { en: "Fussa, Tokyo, Japan", ja: "日本 東京都 福生市" },
    description: {
      en: "Headquarters of United States Forces Japan (USFJ) and the 374th Airlift Wing. Key hub for Pacific air operations.",
      ja: "在日米軍（USFJ）と第374空輸航空団の司令部。太平洋地域の航空作戦の主要拠点。"
    }
  },
  {
    id: 5,
    name: { en: "Yokosuka Naval Base", ja: "横須賀海軍基地" },
    country: { en: "Japan", ja: "日本" },
    branch: "navy",
    region: "asia_pacific",
    lat: 35.2834,
    lng: 139.6541,
    address: { en: "Yokosuka, Kanagawa, Japan", ja: "日本 神奈川県 横須賀市" },
    description: {
      en: "Homeport of the U.S. 7th Fleet and the largest U.S. naval facility in the western Pacific.",
      ja: "第7艦隊の母港であり、西太平洋最大の米海軍施設。"
    }
  },
  {
    id: 6,
    name: { en: "Marine Corps Air Station Iwakuni", ja: "岩国海兵隊航空基地" },
    country: { en: "Japan", ja: "日本" },
    branch: "marines",
    region: "asia_pacific",
    lat: 34.1439,
    lng: 132.2356,
    address: { en: "Iwakuni, Yamaguchi, Japan", ja: "日本 山口県 岩国市" },
    description: {
      en: "A key Marine Corps air station supporting operations throughout the western Pacific region.",
      ja: "西太平洋地域全体の作戦を支援する重要な海兵隊航空基地。"
    }
  },
  {
    id: 7,
    name: { en: "Camp Foster (Camp Zukeran)", ja: "キャンプ・フォスター（キャンプ瑞慶覧）" },
    country: { en: "Japan", ja: "日本" },
    branch: "marines",
    region: "asia_pacific",
    lat: 26.3381,
    lng: 127.7694,
    address: { en: "Chatan, Okinawa, Japan", ja: "日本 沖縄県 北谷町" },
    description: {
      en: "Home to Marine Corps Installations Pacific and several other commands on Okinawa.",
      ja: "海兵隊太平洋施設司令部などの複数の部隊が駐留する沖縄の基地。"
    }
  },
  {
    id: 8,
    name: { en: "Kadena Air Base", ja: "嘉手納基地" },
    country: { en: "Japan", ja: "日本" },
    branch: "air_force",
    region: "asia_pacific",
    lat: 26.3516,
    lng: 127.7682,
    address: { en: "Kadena, Okinawa, Japan", ja: "日本 沖縄県 嘉手納町" },
    description: {
      en: "The largest U.S. Air Force base in the Pacific region, known as the 'Keystone of the Pacific'.",
      ja: "太平洋地域最大の米空軍基地。「太平洋の要石」として知られる。"
    }
  },
  {
    id: 9,
    name: { en: "Camp Courtney", ja: "キャンプ・コートニー" },
    country: { en: "Japan", ja: "日本" },
    branch: "marines",
    region: "asia_pacific",
    lat: 26.4459,
    lng: 127.8234,
    address: { en: "Uruma, Okinawa, Japan", ja: "日本 沖縄県 うるま市" },
    description: {
      en: "Headquarters of III Marine Expeditionary Force (III MEF) and Marine Corps Bases Japan.",
      ja: "第3海兵遠征軍（III MEF）および在日海兵隊基地司令部の本部。"
    }
  },
  {
    id: 10,
    name: { en: "Naval Air Facility Atsugi", ja: "厚木海軍飛行場" },
    country: { en: "Japan", ja: "日本" },
    branch: "navy",
    region: "asia_pacific",
    lat: 35.4546,
    lng: 139.4503,
    address: { en: "Ayase/Yamato, Kanagawa, Japan", ja: "日本 神奈川県 綾瀬市/大和市" },
    description: {
      en: "A U.S. Navy air facility supporting carrier air wing operations in the western Pacific.",
      ja: "西太平洋の空母航空団作戦を支援する米海軍航空施設。"
    }
  },
  {
    id: 11,
    name: { en: "Misawa Air Base", ja: "三沢基地" },
    country: { en: "Japan", ja: "日本" },
    branch: "air_force",
    region: "asia_pacific",
    lat: 40.7032,
    lng: 141.3686,
    address: { en: "Misawa, Aomori, Japan", ja: "日本 青森県 三沢市" },
    description: {
      en: "The only combined joint service installation in the western Pacific, home to the 35th Fighter Wing.",
      ja: "西太平洋唯一の統合共同サービス施設。第35戦闘航空団の本拠地。"
    }
  },
  {
    id: 12,
    name: { en: "Sasebo Naval Base", ja: "佐世保基地" },
    country: { en: "Japan", ja: "日本" },
    branch: "navy",
    region: "asia_pacific",
    lat: 33.1632,
    lng: 129.7124,
    address: { en: "Sasebo, Nagasaki, Japan", ja: "日本 長崎県 佐世保市" },
    description: {
      en: "A strategic naval base for amphibious and mine warfare operations in the western Pacific.",
      ja: "西太平洋における水陸両用作戦と機雷戦の戦略的海軍基地。"
    }
  },
  {
    id: 13,
    name: { en: "Camp Hansen", ja: "キャンプ・ハンセン" },
    country: { en: "Japan", ja: "日本" },
    branch: "marines",
    region: "asia_pacific",
    lat: 26.4505,
    lng: 127.7755,
    address: { en: "Kin, Okinawa, Japan", ja: "日本 沖縄県 金武町" },
    description: {
      en: "Major Marine Corps training facility on Okinawa with jungle warfare and live-fire ranges.",
      ja: "ジャングル戦訓練場や実弾射撃場を持つ沖縄の主要な海兵隊訓練施設。"
    }
  },
  {
    id: 14,
    name: { en: "Andersen Air Force Base", ja: "アンダーセン空軍基地" },
    country: { en: "Guam (USA)", ja: "グアム（米国領）" },
    branch: "air_force",
    region: "asia_pacific",
    lat: 13.584,
    lng: 144.9248,
    address: { en: "Yigo, Guam, USA", ja: "グアム ジーゴ" },
    description: {
      en: "A critical power projection platform supporting the U.S. bomber presence in the Indo-Pacific.",
      ja: "インド太平洋地域における米爆撃機のプレゼンスを支える重要な戦力投射拠点。"
    }
  },
  {
    id: 15,
    name: { en: "Naval Base Guam", ja: "グアム海軍基地" },
    country: { en: "Guam (USA)", ja: "グアム（米国領）" },
    branch: "navy",
    region: "asia_pacific",
    lat: 13.4443,
    lng: 144.6564,
    address: { en: "Santa Rita, Guam, USA", ja: "グアム サンタ・リタ" },
    description: {
      en: "Homeport for several submarines and surface ships, supporting maritime operations in the western Pacific.",
      ja: "複数の潜水艦と水上艦の母港。西太平洋の海上作戦を支援。"
    }
  },
  {
    id: 16,
    name: { en: "Robertson Barracks (MRF-D)", ja: "ロバートソン兵舎（MRF-D）" },
    country: { en: "Australia", ja: "オーストラリア" },
    branch: "marines",
    region: "asia_pacific",
    lat: -12.4634,
    lng: 130.8456,
    address: { en: "Darwin, Northern Territory, Australia", ja: "オーストラリア ノーザンテリトリー ダーウィン" },
    description: {
      en: "Marine Rotational Force – Darwin (MRF-D) rotational deployment supporting U.S.-Australia alliance.",
      ja: "海兵隊ローテーション部隊ダーウィン（MRF-D）。米豪同盟を支援するローテーション配備。"
    }
  },

  // === EUROPE ===
  {
    id: 17,
    name: { en: "Ramstein Air Base", ja: "ラムシュタイン空軍基地" },
    country: { en: "Germany", ja: "ドイツ" },
    branch: "air_force",
    region: "europe",
    lat: 49.4369,
    lng: 7.6003,
    address: { en: "Ramstein-Miesenbach, Rhineland-Palatinate, Germany", ja: "ドイツ ラインラント＝プファルツ州 ラムシュタイン" },
    description: {
      en: "Headquarters of U.S. Air Forces in Europe (USAFE) and NATO Allied Air Command. The largest U.S. Air Force base outside the United States.",
      ja: "在欧米空軍（USAFE）およびNATO連合航空軍司令部の本部。米国外最大の米空軍基地。"
    }
  },
  {
    id: 18,
    name: { en: "Landstuhl Regional Medical Center", ja: "ランドシュトゥール地域医療センター" },
    country: { en: "Germany", ja: "ドイツ" },
    branch: "army",
    region: "europe",
    lat: 49.4061,
    lng: 7.5606,
    address: { en: "Landstuhl, Rhineland-Palatinate, Germany", ja: "ドイツ ラインラント＝プファルツ州 ランドシュトゥール" },
    description: {
      en: "The largest U.S. military hospital outside the United States, providing medical care for service members across Europe and the Middle East.",
      ja: "米国外最大の米軍病院。欧州および中東の軍人に医療を提供。"
    }
  },
  {
    id: 19,
    name: { en: "Spangdahlem Air Base", ja: "シュパングダーレム空軍基地" },
    country: { en: "Germany", ja: "ドイツ" },
    branch: "air_force",
    region: "europe",
    lat: 49.9726,
    lng: 6.6925,
    address: { en: "Spangdahlem, Rhineland-Palatinate, Germany", ja: "ドイツ ラインラント＝プファルツ州 シュパングダーレム" },
    description: {
      en: "Home of the 52nd Fighter Wing providing combat airpower and support across Europe and Southwest Asia.",
      ja: "第52戦闘航空団の本拠地。欧州および南西アジアへの戦闘航空戦力と支援を提供。"
    }
  },
  {
    id: 20,
    name: { en: "USAG Stuttgart", ja: "米陸軍シュトゥットガルト駐屯地" },
    country: { en: "Germany", ja: "ドイツ" },
    branch: "army",
    region: "europe",
    lat: 48.7266,
    lng: 9.0736,
    address: { en: "Stuttgart, Baden-Württemberg, Germany", ja: "ドイツ バーデン＝ヴュルテンベルク州 シュトゥットガルト" },
    description: {
      en: "Headquarters of U.S. European Command (EUCOM) and U.S. Africa Command (AFRICOM).",
      ja: "在欧米軍（EUCOM）および在アフリカ米軍（AFRICOM）の司令部。"
    }
  },
  {
    id: 21,
    name: { en: "USAG Grafenwöhr", ja: "グラーフェンヴェーア米陸軍駐屯地" },
    country: { en: "Germany", ja: "ドイツ" },
    branch: "army",
    region: "europe",
    lat: 49.6954,
    lng: 11.9375,
    address: { en: "Grafenwöhr, Bavaria, Germany", ja: "ドイツ バイエルン州 グラーフェンヴェーア" },
    description: {
      en: "The largest U.S. Army training area in Europe, used for combined arms maneuver training.",
      ja: "欧州最大の米陸軍訓練場。諸兵科連合機動訓練に使用。"
    }
  },
  {
    id: 22,
    name: { en: "Aviano Air Base", ja: "アヴィアーノ空軍基地" },
    country: { en: "Italy", ja: "イタリア" },
    branch: "air_force",
    region: "europe",
    lat: 46.0319,
    lng: 12.5965,
    address: { en: "Aviano, Friuli Venezia Giulia, Italy", ja: "イタリア フリウリ＝ヴェネツィア・ジュリア州 アヴィアーノ" },
    description: {
      en: "Home of the 31st Fighter Wing, the only U.S. fighter wing south of the Alps.",
      ja: "第31戦闘航空団の本拠地。アルプス以南唯一の米戦闘航空団。"
    }
  },
  {
    id: 23,
    name: { en: "Naval Air Station Sigonella", ja: "シゴネラ海軍航空基地" },
    country: { en: "Italy", ja: "イタリア" },
    branch: "navy",
    region: "europe",
    lat: 37.4017,
    lng: 14.9222,
    address: { en: "Sigonella, Sicily, Italy", ja: "イタリア シチリア島 シゴネラ" },
    description: {
      en: "Known as the 'Hub of the Med', this base supports aviation, logistics, and communications across the Mediterranean.",
      ja: "「地中海のハブ」として知られ、地中海全域の航空・物流・通信を支援。"
    }
  },
  {
    id: 24,
    name: { en: "Naval Support Activity Naples", ja: "ナポリ海軍支援施設" },
    country: { en: "Italy", ja: "イタリア" },
    branch: "navy",
    region: "europe",
    lat: 40.8518,
    lng: 14.2681,
    address: { en: "Naples, Campania, Italy", ja: "イタリア カンパニア州 ナポリ" },
    description: {
      en: "Headquarters of U.S. Naval Forces Europe and the U.S. Sixth Fleet.",
      ja: "在欧米海軍と第6艦隊の司令部。"
    }
  },
  {
    id: 25,
    name: { en: "Camp Darby", ja: "キャンプ・ダービー" },
    country: { en: "Italy", ja: "イタリア" },
    branch: "army",
    region: "europe",
    lat: 43.6821,
    lng: 10.3285,
    address: { en: "Livorno/Pisa, Tuscany, Italy", ja: "イタリア トスカーナ州 リヴォルノ/ピサ" },
    description: {
      en: "The largest U.S. Army munitions storage facility south of the Alps, serving as a logistics hub.",
      ja: "アルプス以南最大の米陸軍弾薬貯蔵施設。ロジスティクスの拠点として機能。"
    }
  },
  {
    id: 26,
    name: { en: "RAF Lakenheath", ja: "レイクンヒース空軍基地" },
    country: { en: "United Kingdom", ja: "イギリス" },
    branch: "air_force",
    region: "europe",
    lat: 52.4093,
    lng: 0.561,
    address: { en: "Lakenheath, Suffolk, England, UK", ja: "イギリス サフォーク州 レイクンヒース" },
    description: {
      en: "Home of the 48th Fighter Wing, the only U.S. F-15 wing in Europe. The largest U.S. Air Force base in England.",
      ja: "第48戦闘航空団の本拠地。欧州唯一のF-15航空団。英国最大の米空軍基地。"
    }
  },
  {
    id: 27,
    name: { en: "RAF Mildenhall", ja: "ミルデンホール空軍基地" },
    country: { en: "United Kingdom", ja: "イギリス" },
    branch: "air_force",
    region: "europe",
    lat: 52.3613,
    lng: 0.4864,
    address: { en: "Mildenhall, Suffolk, England, UK", ja: "イギリス サフォーク州 ミルデンホール" },
    description: {
      en: "Home of the 100th Air Refueling Wing, the only permanent U.S. air refueling wing in Europe.",
      ja: "第100空中給油航空団の本拠地。欧州唯一の恒久的な米空中給油航空団。"
    }
  },
  {
    id: 28,
    name: { en: "Rota Naval Station", ja: "ロタ海軍基地" },
    country: { en: "Spain", ja: "スペイン" },
    branch: "navy",
    region: "europe",
    lat: 36.6358,
    lng: -6.3496,
    address: { en: "Rota, Cádiz, Spain", ja: "スペイン カディス県 ロタ" },
    description: {
      en: "A key naval station supporting NATO's ballistic missile defense and maritime operations in Europe.",
      ja: "NATOの弾道ミサイル防衛と欧州の海上作戦を支援する重要な海軍基地。"
    }
  },
  {
    id: 29,
    name: { en: "Naval Support Activity Souda Bay", ja: "スーダ湾海軍支援施設" },
    country: { en: "Greece", ja: "ギリシャ" },
    branch: "navy",
    region: "europe",
    lat: 35.4828,
    lng: 24.1454,
    address: { en: "Souda Bay, Crete, Greece", ja: "ギリシャ クレタ島 スーダ湾" },
    description: {
      en: "NATO naval support facility providing logistics and operational support in the Eastern Mediterranean.",
      ja: "東地中海でのロジスティクスと作戦支援を提供するNATO海軍支援施設。"
    }
  },
  {
    id: 30,
    name: { en: "Mihail Kogălniceanu Air Base", ja: "ミハイル・コガルニチャヌ空軍基地" },
    country: { en: "Romania", ja: "ルーマニア" },
    branch: "air_force",
    region: "europe",
    lat: 44.3622,
    lng: 28.4883,
    address: { en: "Mihail Kogălniceanu, Constanța, Romania", ja: "ルーマニア コンスタンツァ県" },
    description: {
      en: "Key forward operating site near the Black Sea supporting NATO's eastern flank deterrence.",
      ja: "黒海付近のNATO東部側面の抑止力を支援する重要な前方作戦拠点。"
    }
  },
  {
    id: 31,
    name: { en: "Keflavik Air Base", ja: "ケプラヴィーク基地" },
    country: { en: "Iceland", ja: "アイスランド" },
    branch: "navy",
    region: "europe",
    lat: 63.9805,
    lng: -22.5957,
    address: { en: "Keflavík, Reykjanes, Iceland", ja: "アイスランド レイキャネス半島 ケプラヴィーク" },
    description: {
      en: "Strategic location for North Atlantic maritime patrol and NATO operations. Reopened for P-8 Poseidon deployments.",
      ja: "北大西洋の海上哨戒とNATO作戦の戦略的拠点。P-8ポセイドンの展開のため再開。"
    }
  },

  // === MIDDLE EAST ===
  {
    id: 32,
    name: { en: "Al Udeid Air Base", ja: "アル・ウデイド空軍基地" },
    country: { en: "Qatar", ja: "カタール" },
    branch: "air_force",
    region: "middle_east",
    lat: 25.1174,
    lng: 51.315,
    address: { en: "Al Rayyan, Qatar", ja: "カタール アル・ラヤーン" },
    description: {
      en: "The largest U.S. military base in the Middle East, hosting the Combined Air Operations Center (CAOC).",
      ja: "中東最大の米軍基地。統合航空作戦センター（CAOC）が置かれている。"
    }
  },
  {
    id: 33,
    name: { en: "Naval Support Activity Bahrain", ja: "バーレーン海軍支援施設" },
    country: { en: "Bahrain", ja: "バーレーン" },
    branch: "navy",
    region: "middle_east",
    lat: 26.2361,
    lng: 50.6504,
    address: { en: "Juffair, Manama, Bahrain", ja: "バーレーン マナーマ ジュファイル" },
    description: {
      en: "Headquarters of U.S. Naval Forces Central Command (NAVCENT) and the U.S. Fifth Fleet.",
      ja: "米海軍中央軍（NAVCENT）と第5艦隊の司令部。"
    }
  },
  {
    id: 34,
    name: { en: "Camp Arifjan", ja: "キャンプ・アリフジャン" },
    country: { en: "Kuwait", ja: "クウェート" },
    branch: "army",
    region: "middle_east",
    lat: 28.9342,
    lng: 48.0993,
    address: { en: "Arifjan, Kuwait", ja: "クウェート アリフジャン" },
    description: {
      en: "Headquarters of U.S. Army Central (ARCENT) and the Third Army. Main logistics hub for the region.",
      ja: "米陸軍中央軍（ARCENT）と第3軍の司令部。地域の主要ロジスティクスハブ。"
    }
  },
  {
    id: 35,
    name: { en: "Ali Al Salem Air Base", ja: "アリ・アル・サリム空軍基地" },
    country: { en: "Kuwait", ja: "クウェート" },
    branch: "air_force",
    region: "middle_east",
    lat: 29.3467,
    lng: 47.5208,
    address: { en: "Ali Al Salem, Kuwait", ja: "クウェート アリ・アル・サリム" },
    description: {
      en: "Primary aerial port of debarkation for U.S. forces deploying to the Middle East region.",
      ja: "中東地域に展開する米軍の主要航空入港地点。"
    }
  },
  {
    id: 36,
    name: { en: "Al Dhafra Air Base", ja: "アル・ダフラ空軍基地" },
    country: { en: "United Arab Emirates", ja: "アラブ首長国連邦" },
    branch: "air_force",
    region: "middle_east",
    lat: 24.2481,
    lng: 54.5478,
    address: { en: "Abu Dhabi, UAE", ja: "UAE アブダビ" },
    description: {
      en: "Hosts U.S. fighter, reconnaissance, tanker, and unmanned aerial vehicle operations in the Persian Gulf.",
      ja: "ペルシャ湾地域の米戦闘機・偵察・空中給油・無人機作戦を支援。"
    }
  },
  {
    id: 37,
    name: { en: "Incirlik Air Base", ja: "インジルリク空軍基地" },
    country: { en: "Turkey", ja: "トルコ" },
    branch: "air_force",
    region: "middle_east",
    lat: 37.0021,
    lng: 35.4259,
    address: { en: "Adana, Turkey", ja: "トルコ アダナ" },
    description: {
      en: "A key NATO and U.S. air base used for operations in the Middle East and Central Asia since the Cold War.",
      ja: "冷戦以来、中東および中央アジアの作戦に使用されてきたNATOと米国の重要な空軍基地。"
    }
  },
  {
    id: 38,
    name: { en: "Camp Lemonnier", ja: "キャンプ・レモニエ" },
    country: { en: "Djibouti", ja: "ジブチ" },
    branch: "joint",
    region: "africa",
    lat: 11.5469,
    lng: 43.1554,
    address: { en: "Djibouti City, Djibouti", ja: "ジブチ ジブチ市" },
    description: {
      en: "The only permanent U.S. military base in Africa, supporting operations across East Africa and the Arabian Peninsula.",
      ja: "アフリカ唯一の恒久的な米軍基地。東アフリカとアラビア半島での作戦を支援。"
    }
  },

  // === AMERICAS (outside continental US) ===
  {
    id: 39,
    name: { en: "Naval Station Guantánamo Bay", ja: "グアンタナモ湾海軍基地" },
    country: { en: "Cuba", ja: "キューバ" },
    branch: "navy",
    region: "americas",
    lat: 19.9023,
    lng: -75.097,
    address: { en: "Guantánamo Bay, Cuba", ja: "キューバ グアンタナモ湾" },
    description: {
      en: "The oldest overseas U.S. naval base, established in 1903. Located on the southeastern tip of Cuba.",
      ja: "1903年に設立された最古の海外米海軍基地。キューバ南東端に位置。"
    }
  },
  {
    id: 40,
    name: { en: "Soto Cano Air Base", ja: "ソト・カノ空軍基地" },
    country: { en: "Honduras", ja: "ホンジュラス" },
    branch: "air_force",
    region: "americas",
    lat: 14.3822,
    lng: -87.6212,
    address: { en: "Comayagua, Honduras", ja: "ホンジュラス コマヤグア" },
    description: {
      en: "Joint Task Force-Bravo operates from this base, supporting counter-narcotics and humanitarian assistance in Central America.",
      ja: "統合任務部隊ブラボーが運用。中米での麻薬取締りと人道支援を支援。"
    }
  },
  {
    id: 41,
    name: { en: "Thule Air Base", ja: "チューレ空軍基地" },
    country: { en: "Greenland (Denmark)", ja: "グリーンランド（デンマーク）" },
    branch: "air_force",
    region: "americas",
    lat: 76.5312,
    lng: -68.7031,
    address: { en: "Pituffik, Greenland", ja: "グリーンランド ピトゥフィク" },
    description: {
      en: "The northernmost U.S. military installation, hosting missile warning and space surveillance systems.",
      ja: "最北端の米軍施設。ミサイル警戒と宇宙監視システムを運用。"
    }
  },

  // === MORE ASIA-PACIFIC ===
  {
    id: 42,
    name: { en: "Camp Casey", ja: "キャンプ・ケイシー" },
    country: { en: "South Korea", ja: "韓国" },
    branch: "army",
    region: "asia_pacific",
    lat: 37.9113,
    lng: 126.983,
    address: { en: "Dongducheon, Gyeonggi Province, South Korea", ja: "韓国 京畿道 東豆川市" },
    description: {
      en: "Home to the 2nd Infantry Division, positioned near the Korean Demilitarized Zone (DMZ).",
      ja: "第2歩兵師団の本拠地。韓国の非武装地帯（DMZ）付近に位置。"
    }
  },
  {
    id: 43,
    name: { en: "Diego Garcia", ja: "ディエゴガルシア" },
    country: { en: "British Indian Ocean Territory", ja: "英領インド洋地域" },
    branch: "navy",
    region: "asia_pacific",
    lat: -7.3195,
    lng: 72.4229,
    address: { en: "Diego Garcia, BIOT", ja: "英領インド洋地域 ディエゴガルシア" },
    description: {
      en: "Strategic naval and air support facility in the Indian Ocean, supporting operations across the Indo-Pacific and Middle East.",
      ja: "インド洋の戦略的な海軍・航空支援施設。インド太平洋および中東の作戦を支援。"
    }
  },
  {
    id: 44,
    name: { en: "Camp Zama", ja: "キャンプ座間" },
    country: { en: "Japan", ja: "日本" },
    branch: "army",
    region: "asia_pacific",
    lat: 35.4869,
    lng: 139.3931,
    address: { en: "Zama, Kanagawa, Japan", ja: "日本 神奈川県 座間市" },
    description: {
      en: "Headquarters of U.S. Army Japan (USARJ). Located in the Kanto Plain region near Tokyo.",
      ja: "在日米陸軍（USARJ）の司令部。東京近郊の関東平野に位置。"
    }
  },
  {
    id: 45,
    name: { en: "Marine Corps Base Camp Smedley D. Butler", ja: "キャンプ・バトラー" },
    country: { en: "Japan", ja: "日本" },
    branch: "marines",
    region: "asia_pacific",
    lat: 26.5153,
    lng: 127.8972,
    address: { en: "Nago, Okinawa, Japan", ja: "日本 沖縄県 名護市" },
    description: {
      en: "Encompasses multiple Marine Corps installations across Okinawa including Camp Schwab and Camp Hansen.",
      ja: "キャンプ・シュワブやキャンプ・ハンセンなど沖縄の複数の海兵隊施設を包括。"
    }
  },

  // === MORE EUROPE ===
  {
    id: 46,
    name: { en: "Camp Bondsteel", ja: "キャンプ・ボンドスティール" },
    country: { en: "Kosovo", ja: "コソボ" },
    branch: "army",
    region: "europe",
    lat: 42.3609,
    lng: 21.2467,
    address: { en: "Ferizaj, Kosovo", ja: "コソボ フェリザイ" },
    description: {
      en: "The main U.S. base in Kosovo, built during the Kosovo War. Supports NATO's KFOR peacekeeping mission.",
      ja: "コソボ紛争中に建設されたコソボの主要な米軍基地。NATOのKFOR平和維持活動を支援。"
    }
  },
  {
    id: 47,
    name: { en: "Łask Air Base", ja: "ワスク空軍基地" },
    country: { en: "Poland", ja: "ポーランド" },
    branch: "air_force",
    region: "europe",
    lat: 51.5517,
    lng: 19.1793,
    address: { en: "Łask, Łódź Voivodeship, Poland", ja: "ポーランド ウッチ県 ワスク" },
    description: {
      en: "Hosts rotational U.S. fighter deployments to support NATO's eastern flank deterrence posture.",
      ja: "NATO東部側面の抑止態勢を支援する米戦闘機のローテーション展開を受け入れ。"
    }
  },
  {
    id: 48,
    name: { en: "Powidz Air Base", ja: "ポヴィヅ空軍基地" },
    country: { en: "Poland", ja: "ポーランド" },
    branch: "army",
    region: "europe",
    lat: 52.3794,
    lng: 17.854,
    address: { en: "Powidz, Greater Poland Voivodeship, Poland", ja: "ポーランド 大ポーランド県 ポヴィヅ" },
    description: {
      en: "Key logistics hub for U.S. Army rotational forces in Eastern Europe.",
      ja: "東欧における米陸軍ローテーション部隊の主要ロジスティクス拠点。"
    }
  },
  {
    id: 49,
    name: { en: "MCPP-N Norway (Trondheim)", ja: "MCPP-Nノルウェー（トロンハイム）" },
    country: { en: "Norway", ja: "ノルウェー" },
    branch: "marines",
    region: "europe",
    lat: 63.698,
    lng: 9.652,
    address: { en: "Trondheim area, Norway", ja: "ノルウェー トロンハイム周辺" },
    description: {
      en: "Marine Corps Prepositioning Program-Norway (MCPP-N) stores equipment in caves for rapid deployment in Northern Europe.",
      ja: "海兵隊事前集積プログラム（MCPP-N）が北欧での迅速な展開のため洞窟に装備を貯蔵。"
    }
  },

  // === MORE MIDDLE EAST ===
  {
    id: 50,
    name: { en: "Prince Sultan Air Base", ja: "プリンス・スルタン空軍基地" },
    country: { en: "Saudi Arabia", ja: "サウジアラビア" },
    branch: "air_force",
    region: "middle_east",
    lat: 24.0627,
    lng: 47.5805,
    address: { en: "Al Kharj, Riyadh Province, Saudi Arabia", ja: "サウジアラビア リヤド州 アル・ハルジ" },
    description: {
      en: "Reactivated in 2019 to support U.S. force posture in the region amid tensions with Iran.",
      ja: "イランとの緊張の中、地域の米軍態勢を支援するため2019年に再活性化。"
    }
  },
  {
    id: 51,
    name: { en: "Eskan Village Air Base", ja: "エスカン・ビレッジ空軍基地" },
    country: { en: "Saudi Arabia", ja: "サウジアラビア" },
    branch: "air_force",
    region: "middle_east",
    lat: 24.6408,
    lng: 46.682,
    address: { en: "Riyadh, Saudi Arabia", ja: "サウジアラビア リヤド" },
    description: {
      en: "Houses the headquarters of the U.S. Military Training Mission to Saudi Arabia.",
      ja: "在サウジアラビア米軍訓練使節団の本部が置かれている。"
    }
  },

  // === AFRICA ===
  {
    id: 52,
    name: { en: "Niamey Air Base 201", ja: "ニジェール基地201" },
    country: { en: "Niger", ja: "ニジェール" },
    branch: "air_force",
    region: "africa",
    lat: 16.9645,
    lng: 7.9929,
    address: { en: "Agadez, Niger", ja: "ニジェール アガデス" },
    description: {
      en: "Built to support drone operations and intelligence gathering in the Sahel region of West Africa.",
      ja: "西アフリカのサヘル地域でのドローン作戦と情報収集を支援するために建設。"
    }
  },

  // Additional key bases
  {
    id: 53,
    name: { en: "Camp Fuji", ja: "キャンプ富士" },
    country: { en: "Japan", ja: "日本" },
    branch: "marines",
    region: "asia_pacific",
    lat: 35.2862,
    lng: 138.8986,
    address: { en: "Gotemba, Shizuoka, Japan", ja: "日本 静岡県 御殿場市" },
    description: {
      en: "Combined Arms Training Center near Mt. Fuji used for live-fire exercises and field training.",
      ja: "富士山近くの諸兵科連合訓練センター。実弾演習と野外訓練に使用。"
    }
  },
  {
    id: 54,
    name: { en: "White Beach Naval Facility", ja: "ホワイト・ビーチ" },
    country: { en: "Japan", ja: "日本" },
    branch: "navy",
    region: "asia_pacific",
    lat: 26.3335,
    lng: 127.8916,
    address: { en: "Uruma, Okinawa, Japan", ja: "日本 沖縄県 うるま市" },
    description: {
      en: "Naval port facility on Okinawa providing berthing and logistic support for the 7th Fleet.",
      ja: "沖縄の海軍港湾施設。第7艦隊への停泊とロジスティクス支援を提供。"
    }
  },
  {
    id: 55,
    name: { en: "USAG Wiesbaden", ja: "ヴィースバーデン米陸軍駐屯地" },
    country: { en: "Germany", ja: "ドイツ" },
    branch: "army",
    region: "europe",
    lat: 50.0488,
    lng: 8.2381,
    address: { en: "Wiesbaden, Hessen, Germany", ja: "ドイツ ヘッセン州 ヴィースバーデン" },
    description: {
      en: "Headquarters of U.S. Army Europe and Africa (USAREUR-AF).",
      ja: "在欧在アフリカ米陸軍（USAREUR-AF）の司令部。"
    }
  },
  {
    id: 56,
    name: { en: "USAG Ansbach", ja: "アンスバッハ米陸軍駐屯地" },
    country: { en: "Germany", ja: "ドイツ" },
    branch: "army",
    region: "europe",
    lat: 49.2992,
    lng: 10.5773,
    address: { en: "Ansbach, Bavaria, Germany", ja: "ドイツ バイエルン州 アンスバッハ" },
    description: {
      en: "Home to the 12th Combat Aviation Brigade, the only permanently stationed U.S. combat aviation brigade in Europe.",
      ja: "第12戦闘航空旅団の本拠地。欧州唯一の恒久的に駐留する米戦闘航空旅団。"
    }
  },
  {
    id: 57,
    name: { en: "Camp Hovey", ja: "キャンプ・ホービー" },
    country: { en: "South Korea", ja: "韓国" },
    branch: "army",
    region: "asia_pacific",
    lat: 37.9044,
    lng: 127.0048,
    address: { en: "Dongducheon, Gyeonggi Province, South Korea", ja: "韓国 京畿道 東豆川市" },
    description: {
      en: "Adjacent to Camp Casey, supporting 2nd Infantry Division operations near the DMZ.",
      ja: "キャンプ・ケイシーに隣接し、DMZ付近での第2歩兵師団の作戦を支援。"
    }
  },
  {
    id: 58,
    name: { en: "Muwaffaq Salti Air Base", ja: "ムワッファク・サルティ空軍基地" },
    country: { en: "Jordan", ja: "ヨルダン" },
    branch: "air_force",
    region: "middle_east",
    lat: 32.3564,
    lng: 36.7821,
    address: { en: "Azraq, Jordan", ja: "ヨルダン アズラク" },
    description: {
      en: "Hosts U.S. fighter and drone operations supporting the coalition campaign against ISIS.",
      ja: "ISIS対策連合作戦を支援する米戦闘機とドローン作戦を受け入れ。"
    }
  },
];

export default bases;
