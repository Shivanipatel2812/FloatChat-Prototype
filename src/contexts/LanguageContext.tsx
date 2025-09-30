import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'es' | 'fr' | 'de' | 'zh' | 'ja' | 'pt' | 'ar';

interface Translations {
  [key: string]: {
    [key in Language]: string;
  };
}

const translations: Translations = {
  // Welcome Screen
  'welcome.title': {
    en: 'FloatChat',
    es: 'FloatChat',
    fr: 'FloatChat',
    de: 'FloatChat',
    zh: 'FloatChat',
    ja: 'FloatChat',
    pt: 'FloatChat',
    ar: 'FloatChat'
  },
  'welcome.subtitle': {
    en: 'AI-Powered ARGO Ocean Data Discovery',
    es: 'Descubrimiento de Datos Oceánicos ARGO Impulsado por IA',
    fr: 'Découverte de Données Océaniques ARGO Alimentée par IA',
    de: 'KI-gestützte ARGO-Ozeandatenentdeckung',
    zh: 'AI驱动的ARGO海洋数据发现',
    ja: 'AI搭載ARGOオーシャンデータ発見',
    pt: 'Descoberta de Dados Oceânicos ARGO com IA',
    ar: 'اكتشاف بيانات المحيط ARGO المدعوم بالذكاء الاصطناعي'
  },
  'welcome.explore': {
    en: 'Explore Ocean Data',
    es: 'Explorar Datos Oceánicos',
    fr: 'Explorer les Données Océaniques',
    de: 'Ozeandaten Erkunden',
    zh: '探索海洋数据',
    ja: '海洋データを探索',
    pt: 'Explorar Dados Oceânicos',
    ar: 'استكشاف بيانات المحيط'
  },
  'welcome.useCases': {
    en: 'View Use Cases',
    es: 'Ver Casos de Uso',
    fr: 'Voir les Cas d\'Utilisation',
    de: 'Anwendungsfälle Ansehen',
    zh: '查看用例',
    ja: 'ユースケースを表示',
    pt: 'Ver Casos de Uso',
    ar: 'عرض حالات الاستخدام'
  },
  // Dashboard
  'dashboard.title': {
    en: 'Ocean Data Dashboard',
    es: 'Panel de Datos Oceánicos',
    fr: 'Tableau de Bord des Données Océaniques',
    de: 'Ozeandaten-Dashboard',
    zh: '海洋数据仪表板',
    ja: '海洋データダッシュボード',
    pt: 'Painel de Dados Oceânicos',
    ar: 'لوحة بيانات المحيط'
  },
  'dashboard.activeFloats': {
    en: 'Active Floats',
    es: 'Flotadores Activos',
    fr: 'Flotteurs Actifs',
    de: 'Aktive Drifter',
    zh: '活跃浮标',
    ja: 'アクティブフロート',
    pt: 'Flutuadores Ativos',
    ar: 'العوامات النشطة'
  },
  'dashboard.forecasts': {
    en: 'Forecasts & Alerts',
    es: 'Pronósticos y Alertas',
    fr: 'Prévisions et Alertes',
    de: 'Prognosen & Warnungen',
    zh: '预测与警报',
    ja: '予測とアラート',
    pt: 'Previsões e Alertas',
    ar: 'التوقعات والتنبيهات'
  },
  'dashboard.collaboration': {
    en: 'Collaboration',
    es: 'Colaboración',
    fr: 'Collaboration',
    de: 'Zusammenarbeit',
    zh: '协作',
    ja: 'コラボレーション',
    pt: 'Colaboração',
    ar: 'التعاون'
  },
  'dashboard.back': {
    en: 'Back',
    es: 'Volver',
    fr: 'Retour',
    de: 'Zurück',
    zh: '返回',
    ja: '戻る',
    pt: 'Voltar',
    ar: 'رجوع'
  },
  // Chat
  'chat.title': {
    en: 'FloatChat AI',
    es: 'FloatChat IA',
    fr: 'FloatChat IA',
    de: 'FloatChat KI',
    zh: 'FloatChat AI',
    ja: 'FloatChat AI',
    pt: 'FloatChat IA',
    ar: 'FloatChat AI'
  },
  'chat.assistant': {
    en: 'ARGO Ocean Data Assistant',
    es: 'Asistente de Datos Oceánicos ARGO',
    fr: 'Assistant de Données Océaniques ARGO',
    de: 'ARGO-Ozeandaten-Assistent',
    zh: 'ARGO海洋数据助手',
    ja: 'ARGOオーシャンデータアシスタント',
    pt: 'Assistente de Dados Oceânicos ARGO',
    ar: 'مساعد بيانات المحيط ARGO'
  },
  'chat.online': {
    en: 'AI Online',
    es: 'IA en Línea',
    fr: 'IA en Ligne',
    de: 'KI Online',
    zh: 'AI在线',
    ja: 'AIオンライン',
    pt: 'IA Online',
    ar: 'AI متصل'
  },
  'chat.settings': {
    en: 'Settings',
    es: 'Configuración',
    fr: 'Paramètres',
    de: 'Einstellungen',
    zh: '设置',
    ja: '設定',
    pt: 'Configurações',
    ar: 'الإعدادات'
  },
  'chat.placeholder': {
    en: 'Ask me anything about ocean data...',
    es: 'Pregúntame sobre datos oceánicos...',
    fr: 'Demandez-moi sur les données océaniques...',
    de: 'Fragen Sie mich zu Ozeandaten...',
    zh: '询问我有关海洋数据的任何问题...',
    ja: '海洋データについて何でも聞いてください...',
    pt: 'Pergunte-me sobre dados oceânicos...',
    ar: 'اسألني عن بيانات المحيط...'
  },
  'chat.tryAsking': {
    en: 'Try asking:',
    es: 'Intenta preguntar:',
    fr: 'Essayez de demander:',
    de: 'Versuchen Sie zu fragen:',
    zh: '尝试询问:',
    ja: '試しに聞いてみて:',
    pt: 'Tente perguntar:',
    ar: 'جرب السؤال:'
  },
  'chat.backToDashboard': {
    en: 'Back to Dashboard',
    es: 'Volver al Panel',
    fr: 'Retour au Tableau de Bord',
    de: 'Zurück zum Dashboard',
    zh: '返回仪表板',
    ja: 'ダッシュボードに戻る',
    pt: 'Voltar ao Painel',
    ar: 'العودة إلى اللوحة'
  },
  'chat.attach': {
    en: 'Attach',
    es: 'Adjuntar',
    fr: 'Joindre',
    de: 'Anhängen',
    zh: '附加',
    ja: '添付',
    pt: 'Anexar',
    ar: 'إرفاق'
  },
  'chat.image': {
    en: 'Image',
    es: 'Imagen',
    fr: 'Image',
    de: 'Bild',
    zh: '图片',
    ja: '画像',
    pt: 'Imagem',
    ar: 'صورة'
  },
  'chat.document': {
    en: 'Document',
    es: 'Documento',
    fr: 'Document',
    de: 'Dokument',
    zh: '文档',
    ja: 'ドキュメント',
    pt: 'Documento',
    ar: 'وثيقة'
  },
  'chat.buttonText': {
    en: 'Chat with FloatChat AI',
    es: 'Chatear con FloatChat IA',
    fr: 'Discuter avec FloatChat IA',
    de: 'Mit FloatChat KI chatten',
    zh: '与FloatChat AI聊天',
    ja: 'FloatChat AIとチャット',
    pt: 'Conversar com FloatChat IA',
    ar: 'الدردشة مع FloatChat AI'
  },
  // Tabs
  'tabs.worldMap': {
    en: 'World Map',
    es: 'Mapa Mundial',
    fr: 'Carte du Monde',
    de: 'Weltkarte',
    zh: '世界地图',
    ja: '世界地図',
    pt: 'Mapa Mundial',
    ar: 'خريطة العالم'
  },
  'tabs.analytics': {
    en: 'Analytics',
    es: 'Análisis',
    fr: 'Analytique',
    de: 'Analytik',
    zh: '分析',
    ja: '分析',
    pt: 'Análise',
    ar: 'التحليلات'
  },
  'tabs.floatStatus': {
    en: 'Float Status',
    es: 'Estado del Flotador',
    fr: 'Statut du Flotteur',
    de: 'Drifter-Status',
    zh: '浮标状态',
    ja: 'フロート状態',
    pt: 'Status do Flutuador',
    ar: 'حالة العوامة'
  },
  'tabs.export': {
    en: 'Data Export',
    es: 'Exportar Datos',
    fr: 'Export de Données',
    de: 'Datenexport',
    zh: '数据导出',
    ja: 'データエクスポート',
    pt: 'Exportar Dados',
    ar: 'تصدير البيانات'
  },
  // Language names
  'lang.en': { en: 'English', es: 'Inglés', fr: 'Anglais', de: 'Englisch', zh: '英语', ja: '英語', pt: 'Inglês', ar: 'الإنجليزية' },
  'lang.es': { en: 'Spanish', es: 'Español', fr: 'Espagnol', de: 'Spanisch', zh: '西班牙语', ja: 'スペイン語', pt: 'Espanhol', ar: 'الإسبانية' },
  'lang.fr': { en: 'French', es: 'Francés', fr: 'Français', de: 'Französisch', zh: '法语', ja: 'フランス語', pt: 'Francês', ar: 'الفرنسية' },
  'lang.de': { en: 'German', es: 'Alemán', fr: 'Allemand', de: 'Deutsch', zh: '德语', ja: 'ドイツ語', pt: 'Alemão', ar: 'الألمانية' },
  'lang.zh': { en: 'Chinese', es: 'Chino', fr: 'Chinois', de: 'Chinesisch', zh: '中文', ja: '中国語', pt: 'Chinês', ar: 'الصينية' },
  'lang.ja': { en: 'Japanese', es: 'Japonés', fr: 'Japonais', de: 'Japanisch', zh: '日语', ja: '日本語', pt: 'Japonês', ar: 'اليابانية' },
  'lang.pt': { en: 'Portuguese', es: 'Portugués', fr: 'Portugais', de: 'Portugiesisch', zh: '葡萄牙语', ja: 'ポルトガル語', pt: 'Português', ar: 'البرتغالية' },
  'lang.ar': { en: 'Arabic', es: 'Árabe', fr: 'Arabe', de: 'Arabisch', zh: '阿拉伯语', ja: 'アラビア語', pt: 'Árabe', ar: 'العربية' }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('floatchat-language') as Language;
    return saved || 'en';
  });

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language] || translation.en || key;
  };

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('floatchat-language', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}