import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    title: "U.S. Military Bases Worldwide",
    searchPlaceholder: "Search bases...",
    regionFilter: "Region",
    branchFilter: "Branch",
    allRegions: "All Regions",
    allBranches: "All Branches",
    regions: {
      asia_pacific: "Asia-Pacific",
      europe: "Europe",
      middle_east: "Middle East",
      americas: "Americas",
      africa: "Africa"
    },
    branches: {
      army: "Army",
      navy: "Navy",
      air_force: "Air Force",
      marines: "Marines",
      joint: "Joint"
    },
    basesCount: (n) => `${n} bases`,
    coordinates: "Coordinates",
    address: "Address",
    branch: "Branch",
    country: "Country",
    noResults: "No bases found matching your criteria.",
    toggleLang: "日本語",
  },
  ja: {
    title: "世界の米軍基地マップ",
    searchPlaceholder: "基地を検索...",
    regionFilter: "地域",
    branchFilter: "軍種",
    allRegions: "全地域",
    allBranches: "全軍種",
    regions: {
      asia_pacific: "アジア太平洋",
      europe: "ヨーロッパ",
      middle_east: "中東",
      americas: "南北アメリカ",
      africa: "アフリカ"
    },
    branches: {
      army: "陸軍",
      navy: "海軍",
      air_force: "空軍",
      marines: "海兵隊",
      joint: "統合"
    },
    basesCount: (n) => `${n} 基地`,
    coordinates: "座標",
    address: "住所",
    branch: "軍種",
    country: "所在国",
    noResults: "条件に一致する基地が見つかりません。",
    toggleLang: "English",
  }
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  const toggleLang = () => setLang(prev => prev === 'en' ? 'ja' : 'en');
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
