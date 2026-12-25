
import { useState, useEffect, useRef } from "react";

const FONT = `@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@200;300;400;500;600;700&display=swap');`;

const LANGUAGES = [
  {code:"en",label:"EN",name:"English"},{code:"de",label:"DE",name:"Deutsch"},
  {code:"es",label:"ES",name:"Español"},{code:"it",label:"IT",name:"Italiano"},
  {code:"fr",label:"FR",name:"Français"},{code:"zh",label:"ZH",name:"中文"},
  {code:"ja",label:"JA",name:"日本語"},{code:"ko",label:"KO",name:"한국어"},
  {code:"ru",label:"RU",name:"Русский"},{code:"ar",label:"AR",name:"العربية"},
  {code:"fa",label:"FA",name:"فارسی"},{code:"tr",label:"TR",name:"Türkçe"}
];

const UI_TEXT = {
  en:{dashboard:"Dashboard",tool1:"Market Intelligence",tool2:"Audience AI",tool3:"Campaign Analyzer",langLabel:"Language",suiteLabel:"AI Marketing Suite",tagline:"AI Marketing Suite",resetAll:"↺ Reset All",resetConfirm:"This will clear all analyses and start fresh. Are you sure?",resetYes:"Yes, Reset",cancel:"Cancel",dashTag:"AI Marketing Suite",dashTitle:"Your Digital Marketing Command Center",dashSub:"Three AI-powered tools covering the full marketing cycle — from product research to audience targeting to campaign optimization.",notStarted:"Not started yet",complete:"Analysis Complete",sendToAudience:"Send to Audience AI →",transferFrom:"← from",transferNote:"Product data transferred from Market Intelligence",transferEnhance:"This context will enhance your audience analysis.",deepAnalysis:"Deep Analysis",productSearch:"Product Search",runAnalysis:"Run Market Analysis →",continue:"Continue →",back:"← Back",runAudience:"Run Analysis →",analyzeBtn:"Analyze Campaigns →",addCampaign:"+ Add Another Campaign",newAnalysis:"← New Analysis",allRequired:"All fields required",requiredFill:"Required fields must be filled",step1:"Business Profile",step2:"Campaign Context",stepCtx:"Context",stepData:"Campaign Data",stepAnalysis:"Analysis"},
  de:{dashboard:"Dashboard",tool1:"Marktanalyse",tool2:"Zielgruppen KI",tool3:"Kampagnen-Analyse",langLabel:"Sprache",suiteLabel:"KI-Marketing-Suite",tagline:"KI-Marketing-Suite",resetAll:"↺ Zurücksetzen",resetConfirm:"Alle Analysen werden gelöscht. Sind Sie sicher?",resetYes:"Ja, zurücksetzen",cancel:"Abbrechen",dashTag:"KI-Marketing-Suite",dashTitle:"Ihre digitale Marketing-Kommandozentrale",dashSub:"Drei KI-gestützte Tools für den gesamten Marketing-Zyklus.",notStarted:"Noch nicht gestartet",complete:"Analyse abgeschlossen",sendToAudience:"An Zielgruppen KI senden →",transferFrom:"← von",transferNote:"Produktdaten übertragen von Marktanalyse",transferEnhance:"Dieser Kontext verbessert Ihre Zielgruppenanalyse.",deepAnalysis:"Tiefenanalyse",productSearch:"Produktsuche",runAnalysis:"Marktanalyse starten →",continue:"Weiter →",back:"← Zurück",runAudience:"Analyse starten →",analyzeBtn:"Kampagnen analysieren →",addCampaign:"+ Weitere Kampagne hinzufügen",newAnalysis:"← Neue Analyse",allRequired:"Alle Felder erforderlich",requiredFill:"Pflichtfelder müssen ausgefüllt werden",step1:"Geschäftsprofil",step2:"Kampagnenziel",stepCtx:"Kontext",stepData:"Kampagnendaten",stepAnalysis:"Analyse"},
  es:{dashboard:"Panel",tool1:"Inteligencia de Mercado",tool2:"IA de Audiencia",tool3:"Analizador de Campañas",langLabel:"Idioma",suiteLabel:"Suite de Marketing IA",tagline:"Suite de Marketing IA",resetAll:"↺ Reiniciar Todo",resetConfirm:"Esto borrará todos los análisis. ¿Estás seguro?",resetYes:"Sí, Reiniciar",cancel:"Cancelar",dashTag:"Suite de Marketing IA",dashTitle:"Tu Centro de Comando de Marketing Digital",dashSub:"Tres herramientas de IA para todo el ciclo de marketing.",notStarted:"No iniciado",complete:"Análisis completo",sendToAudience:"Enviar a IA de Audiencia →",transferFrom:"← de",transferNote:"Datos del producto transferidos desde Inteligencia de Mercado",transferEnhance:"Este contexto mejorará tu análisis de audiencia.",deepAnalysis:"Análisis Profundo",productSearch:"Búsqueda de Producto",runAnalysis:"Ejecutar Análisis de Mercado →",continue:"Continuar →",back:"← Atrás",runAudience:"Ejecutar Análisis →",analyzeBtn:"Analizar Campañas →",addCampaign:"+ Añadir Otra Campaña",newAnalysis:"← Nuevo Análisis",allRequired:"Todos los campos son obligatorios",requiredFill:"Los campos obligatorios deben completarse",step1:"Perfil de Negocio",step2:"Contexto de Campaña",stepCtx:"Contexto",stepData:"Datos de Campaña",stepAnalysis:"Análisis"},
  it:{dashboard:"Dashboard",tool1:"Intelligence di Mercato",tool2:"AI Pubblico",tool3:"Analizzatore Campagne",langLabel:"Lingua",suiteLabel:"Suite Marketing AI",tagline:"Suite Marketing AI",resetAll:"↺ Azzera Tutto",resetConfirm:"Verranno eliminati tutti i dati. Sei sicuro?",resetYes:"Sì, Azzera",cancel:"Annulla",dashTag:"Suite Marketing AI",dashTitle:"Il Tuo Centro di Comando Marketing Digitale",dashSub:"Tre strumenti AI per l'intero ciclo di marketing.",notStarted:"Non iniziato",complete:"Analisi completata",sendToAudience:"Invia ad AI Pubblico →",transferFrom:"← da",transferNote:"Dati prodotto trasferiti da Intelligence di Mercato",transferEnhance:"Questo contesto migliorerà la tua analisi del pubblico.",deepAnalysis:"Analisi Approfondita",productSearch:"Ricerca Prodotto",runAnalysis:"Avvia Analisi di Mercato →",continue:"Continua →",back:"← Indietro",runAudience:"Avvia Analisi →",analyzeBtn:"Analizza Campagne →",addCampaign:"+ Aggiungi Altra Campagna",newAnalysis:"← Nuova Analisi",allRequired:"Tutti i campi sono obbligatori",requiredFill:"I campi obbligatori devono essere compilati",step1:"Profilo Aziendale",step2:"Contesto Campagna",stepCtx:"Contesto",stepData:"Dati Campagna",stepAnalysis:"Analisi"},
  fr:{dashboard:"Tableau de bord",tool1:"Intelligence Marché",tool2:"IA Audience",tool3:"Analyseur Campagnes",langLabel:"Langue",suiteLabel:"Suite Marketing IA",tagline:"Suite Marketing IA",resetAll:"↺ Tout Réinitialiser",resetConfirm:"Toutes les analyses seront supprimées. Êtes-vous sûr?",resetYes:"Oui, Réinitialiser",cancel:"Annuler",dashTag:"Suite Marketing IA",dashTitle:"Votre Centre de Commande Marketing Digital",dashSub:"Trois outils IA couvrant l'ensemble du cycle marketing.",notStarted:"Pas encore commencé",complete:"Analyse complète",sendToAudience:"Envoyer à IA Audience →",transferFrom:"← de",transferNote:"Données produit transférées depuis Intelligence Marché",transferEnhance:"Ce contexte améliorera votre analyse d'audience.",deepAnalysis:"Analyse Approfondie",productSearch:"Recherche Produit",runAnalysis:"Lancer l'Analyse de Marché →",continue:"Continuer →",back:"← Retour",runAudience:"Lancer l'Analyse →",analyzeBtn:"Analyser les Campagnes →",addCampaign:"+ Ajouter une Campagne",newAnalysis:"← Nouvelle Analyse",allRequired:"Tous les champs sont obligatoires",requiredFill:"Les champs obligatoires doivent être remplis",step1:"Profil Entreprise",step2:"Contexte Campagne",stepCtx:"Contexte",stepData:"Données Campagne",stepAnalysis:"Analyse"},
  zh:{dashboard:"仪表板",tool1:"市场情报",tool2:"受众AI",tool3:"广告分析",langLabel:"语言",suiteLabel:"AI营销套件",tagline:"AI营销套件",resetAll:"↺ 全部重置",resetConfirm:"所有分析数据将被清除，确认吗？",resetYes:"是，重置",cancel:"取消",dashTag:"AI营销套件",dashTitle:"您的数字营销指挥中心",dashSub:"三款AI工具覆盖完整营销周期。",notStarted:"尚未开始",complete:"分析完成",sendToAudience:"发送至受众AI →",transferFrom:"← 来自",transferNote:"产品数据已从市场情报转移",transferEnhance:"此上下文将增强您的受众分析。",deepAnalysis:"深度分析",productSearch:"产品搜索",runAnalysis:"开始市场分析 →",continue:"继续 →",back:"← 返回",runAudience:"开始分析 →",analyzeBtn:"分析广告 →",addCampaign:"+ 添加广告",newAnalysis:"← 新分析",allRequired:"所有字段必填",requiredFill:"必填字段不能为空",step1:"商业档案",step2:"广告目标",stepCtx:"背景",stepData:"广告数据",stepAnalysis:"分析"},
  ja:{dashboard:"ダッシュボード",tool1:"市場インテリジェンス",tool2:"オーディエンスAI",tool3:"キャンペーン分析",langLabel:"言語",suiteLabel:"AIマーケティングスイート",tagline:"AIマーケティングスイート",resetAll:"↺ 全リセット",resetConfirm:"全ての分析データが削除されます。よろしいですか？",resetYes:"はい、リセット",cancel:"キャンセル",dashTag:"AIマーケティングスイート",dashTitle:"デジタルマーケティング司令センター",dashSub:"マーケティングサイクル全体をカバーする3つのAIツール。",notStarted:"未開始",complete:"分析完了",sendToAudience:"オーディエンスAIに送信 →",transferFrom:"← から",transferNote:"市場インテリジェンスから製品データを転送",transferEnhance:"このコンテキストがオーディエンス分析を強化します。",deepAnalysis:"詳細分析",productSearch:"製品検索",runAnalysis:"市場分析を実行 →",continue:"次へ →",back:"← 戻る",runAudience:"分析を実行 →",analyzeBtn:"キャンペーンを分析 →",addCampaign:"+ キャンペーンを追加",newAnalysis:"← 新しい分析",allRequired:"全フィールド必須",requiredFill:"必須フィールドを入力してください",step1:"ビジネスプロフィール",step2:"キャンペーン目標",stepCtx:"コンテキスト",stepData:"キャンペーンデータ",stepAnalysis:"分析"},
  ko:{dashboard:"대시보드",tool1:"시장 인텔리전스",tool2:"오디언스 AI",tool3:"캠페인 분석기",langLabel:"언어",suiteLabel:"AI 마케팅 스위트",tagline:"AI 마케팅 스위트",resetAll:"↺ 전체 초기화",resetConfirm:"모든 분석이 삭제됩니다. 확실합니까?",resetYes:"예, 초기화",cancel:"취소",dashTag:"AI 마케팅 스위트",dashTitle:"디지털 마케팅 커맨드 센터",dashSub:"전체 마케팅 사이클을 커버하는 3가지 AI 도구.",notStarted:"시작되지 않음",complete:"분석 완료",sendToAudience:"오디언스 AI로 전송 →",transferFrom:"← 에서",transferNote:"시장 인텔리전스에서 제품 데이터 전송됨",transferEnhance:"이 컨텍스트가 오디언스 분석을 향상시킵니다.",deepAnalysis:"심층 분석",productSearch:"제품 검색",runAnalysis:"시장 분석 실행 →",continue:"계속 →",back:"← 뒤로",runAudience:"분석 실행 →",analyzeBtn:"캠페인 분석 →",addCampaign:"+ 캠페인 추가",newAnalysis:"← 새 분석",allRequired:"모든 필드 필수",requiredFill:"필수 필드를 입력하세요",step1:"비즈니스 프로필",step2:"캠페인 컨텍스트",stepCtx:"컨텍스트",stepData:"캠페인 데이터",stepAnalysis:"분석"},
  ru:{dashboard:"Панель",tool1:"Маркет. Аналитика",tool2:"Аудитория AI",tool3:"Анализ Кампаний",langLabel:"Язык",suiteLabel:"AI Маркетинг Сьют",tagline:"AI Маркетинг Сьют",resetAll:"↺ Сбросить всё",resetConfirm:"Все данные анализа будут удалены. Вы уверены?",resetYes:"Да, сбросить",cancel:"Отмена",dashTag:"AI Маркетинг Сьют",dashTitle:"Ваш центр цифрового маркетинга",dashSub:"Три инструмента AI для полного цикла маркетинга.",notStarted:"Не начато",complete:"Анализ завершён",sendToAudience:"Отправить в Аудитория AI →",transferFrom:"← из",transferNote:"Данные продукта перенесены из Маркет. Аналитика",transferEnhance:"Этот контекст улучшит анализ аудитории.",deepAnalysis:"Глубокий анализ",productSearch:"Поиск продукта",runAnalysis:"Запустить анализ рынка →",continue:"Продолжить →",back:"← Назад",runAudience:"Запустить анализ →",analyzeBtn:"Анализировать кампании →",addCampaign:"+ Добавить кампанию",newAnalysis:"← Новый анализ",allRequired:"Все поля обязательны",requiredFill:"Обязательные поля должны быть заполнены",step1:"Бизнес-профиль",step2:"Цель кампании",stepCtx:"Контекст",stepData:"Данные кампании",stepAnalysis:"Анализ"},
  ar:{dashboard:"لوحة التحكم",tool1:"استخبارات السوق",tool2:"جمهور AI",tool3:"محلل الحملات",langLabel:"اللغة",suiteLabel:"مجموعة التسويق بالذكاء الاصطناعي",tagline:"مجموعة التسويق بالذكاء الاصطناعي",resetAll:"↺ إعادة تعيين الكل",resetConfirm:"سيتم حذف جميع التحليلات. هل أنت متأكد؟",resetYes:"نعم، إعادة تعيين",cancel:"إلغاء",dashTag:"مجموعة التسويق بالذكاء الاصطناعي",dashTitle:"مركز قيادة التسويق الرقمي",dashSub:"ثلاثة أدوات ذكاء اصطناعي تغطي دورة التسويق الكاملة.",notStarted:"لم يبدأ بعد",complete:"اكتمل التحليل",sendToAudience:"إرسال إلى جمهور AI →",transferFrom:"← من",transferNote:"تم نقل بيانات المنتج من استخبارات السوق",transferEnhance:"هذا السياق سيعزز تحليل جمهورك.",deepAnalysis:"تحليل عميق",productSearch:"البحث عن منتج",runAnalysis:"تشغيل تحليل السوق →",continue:"متابعة →",back:"← رجوع",runAudience:"تشغيل التحليل →",analyzeBtn:"تحليل الحملات →",addCampaign:"+ إضافة حملة أخرى",newAnalysis:"← تحليل جديد",allRequired:"جميع الحقول مطلوبة",requiredFill:"يجب ملء الحقول المطلوبة",step1:"ملف الأعمال",step2:"سياق الحملة",stepCtx:"السياق",stepData:"بيانات الحملة",stepAnalysis:"التحليل"},
  fa:{dashboard:"داشبورد",tool1:"هوش بازار",tool2:"مخاطب AI",tool3:"تحلیل کمپین",langLabel:"زبان",suiteLabel:"مجموعه بازاریابی AI",tagline:"مجموعه بازاریابی AI",resetAll:"↺ بازنشانی همه",resetConfirm:"تمام تحلیل‌ها حذف می‌شوند. مطمئن هستید؟",resetYes:"بله، بازنشانی",cancel:"لغو",dashTag:"مجموعه بازاریابی AI",dashTitle:"مرکز فرماندهی بازاریابی دیجیتال",dashSub:"سه ابزار هوش مصنوعی برای کل چرخه بازاریابی.",notStarted:"شروع نشده",complete:"تحلیل کامل شد",sendToAudience:"ارسال به مخاطب AI →",transferFrom:"← از",transferNote:"داده‌های محصول از هوش بازار منتقل شد",transferEnhance:"این متن تحلیل مخاطب شما را بهبود می‌بخشد.",deepAnalysis:"تحلیل عمیق",productSearch:"جستجوی محصول",runAnalysis:"اجرای تحلیل بازار →",continue:"ادامه →",back:"← بازگشت",runAudience:"اجرای تحلیل →",analyzeBtn:"تحلیل کمپین‌ها →",addCampaign:"+ افزودن کمپین دیگر",newAnalysis:"← تحلیل جدید",allRequired:"همه فیلدها الزامی هستند",requiredFill:"فیلدهای الزامی باید پر شوند",step1:"پروفایل کسب‌وکار",step2:"هدف کمپین",stepCtx:"زمینه",stepData:"داده‌های کمپین",stepAnalysis:"تحلیل"},
  tr:{dashboard:"Panel",tool1:"Pazar Analizi",tool2:"Kitle AI",tool3:"Kampanya Analizörü",langLabel:"Dil",suiteLabel:"AI Pazarlama Suitesi",tagline:"AI Pazarlama Suitesi",resetAll:"↺ Tümünü Sıfırla",resetConfirm:"Tüm analizler silinecek. Emin misiniz?",resetYes:"Evet, Sıfırla",cancel:"İptal",dashTag:"AI Pazarlama Suitesi",dashTitle:"Dijital Pazarlama Komuta Merkeziniz",dashSub:"Ürün araştırmasından reklam optimizasyonuna kadar tam pazarlama döngüsü.",notStarted:"Henüz başlanmadı",complete:"Analiz Tamamlandı",sendToAudience:"Kitle AI'a Gönder →",transferFrom:"← kaynağı:",transferNote:"Ürün verisi Pazar Analizi'nden aktarıldı",transferEnhance:"Bu bağlam kitle analizinizi güçlendirecek.",deepAnalysis:"Derin Analiz",productSearch:"Ürün Ara",runAnalysis:"Pazar Analizini Başlat →",continue:"Devam →",back:"← Geri",runAudience:"Analizi Başlat →",analyzeBtn:"Kampanyaları Analiz Et →",addCampaign:"+ Başka Kampanya Ekle",newAnalysis:"← Yeni Analiz",allRequired:"Tüm alanlar zorunlu",requiredFill:"Zorunlu alanlar doldurulmalı",step1:"İşletme Profili",step2:"Kampanya Hedefi",stepCtx:"Bağlam",stepData:"Kampanya Verisi",stepAnalysis:"Analiz"}
};

const CATEGORIES = ["Fashion & Apparel","Footwear","Beauty & Skincare","Health & Supplements","Food & Beverage","Coffee & Tea","Organic & Natural Products","Electronics & Gadgets","Mobile Accessories","Software & SaaS","Home & Living","Furniture & Decor","Kitchen & Cooking","Sports & Outdoors","Fitness Equipment","Gym & Wellness","Baby & Kids","Pet Products","Books & Education","Digital Products","Online Courses & Coaching","Affiliate Products","Automotive Accessories","Travel & Luggage","Jewelry & Accessories","Toys & Games","Art & Craft","Photography","Music & Instruments","Gaming","Other"];
const INDUSTRIES = ["Shoe Store / Footwear","Coffee Shop / Café","Restaurant / Food & Beverage","Clothing & Apparel","Lingerie / Intimate Apparel","Gym / Fitness Studio","Beauty Salon / Spa","Cosmetics & Skincare","Jewelry & Accessories","Software / SaaS Company","Mobile App","E-commerce Store","Digital Marketing Agency","Consulting / Professional Services","Law Firm","Real Estate Agency","Interior Design","Architecture Firm","Online Education / Courses","Book Store","Toy Store","Baby & Kids","Pet Shop / Veterinary","Home Decor & Furniture","Electronics & Gadgets","Automotive / Car Dealership","Travel Agency","Hotel / Hospitality","Photography / Videography","Music & Entertainment","Gaming","Healthcare / Clinic","Dental Clinic","Nutrition & Wellness","Organic / Eco Products","Luxury Goods & Services","Sports & Outdoors","Financial Services / Fintech","Crypto / Web3","NGO / Non-profit","Other"];
const OBJECTIVES_AUD = ["Brand Awareness","Website Traffic","Lead Generation","Sales / Conversions","App Installs","Engagement / Community Growth"];
const OBJECTIVES_CAMP = ["Sales / Conversions","Lead Generation","Traffic / Clicks","Brand Awareness","App Installs","Engagement"];
const PRICE_RANGES = ["Budget","Mid-Range","Premium","Luxury"];
const SCOPES = ["Local","Regional","National","International"];
const BUDGETS = ["Under $500/mo","$500–2,000/mo","$2,000–10,000/mo","$10,000–50,000/mo","$50,000+/mo","Prefer not to say"];
const PLATFORMS_CAMP = ["Meta (Facebook & Instagram)","TikTok Ads","Both Meta & TikTok"];
const CAMP_INDUSTRIES = ["Fashion & Apparel","Beauty & Skincare","Health & Supplements","Food & Beverage","Electronics","Software / SaaS","E-commerce (General)","Education / Courses","Fitness & Wellness","Home & Living","Other"];
const QUICK_SEARCHES = ["Whey Protein","Wireless Earbuds","Matcha Tea","Yoga Mat","LED Desk Lamp","Resistance Bands","Bamboo Toothbrush","Cold Brew Kit"];

const loadMsgs1 = ["Scanning market data...","Analyzing search trends...","Fetching competitive landscape...","Calculating demand signals...","Evaluating profit potential...","Compiling opportunity score..."];
const loadMsgs2 = ["Analyzing business vertical...","Mapping audience segments...","Cross-referencing Meta interest pools...","Evaluating TikTok behavioral clusters...","Calculating match scores...","Compiling strategic recommendations..."];
const loadMsgs3 = ["Ingesting campaign data...","Fetching industry benchmarks...","Calculating performance scores...","Comparing campaigns...","Identifying inefficiencies...","Finalizing report..."];

const emptyMetrics = () => ({name:"",platform:"Meta",spend:"",impressions:"",reach:"",clicks:"",ctr:"",cpm:"",cpc:"",conversions:"",cpa:"",roas:"",frequency:""});

// ─── CSS ────────────────────────────────────────────────
const css = `
${FONT}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Lexend',sans-serif;background:#f7f7f5;color:#111;font-size:13px}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:#ccc}
.root{min-height:100vh;font-family:'Lexend',sans-serif;background:#f7f7f5}

/* HEADER */
.hdr{background:#fff;border-bottom:1px solid #e0e0dd;position:sticky;top:0;z-index:200}
.hdr-row1{padding:0 32px;height:50px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #f0f0ee}
.hdr-left{display:flex;align-items:center;gap:10px;flex-shrink:0}
.logo-mark{width:22px;height:22px;border:1.5px solid #111;display:grid;grid-template-columns:1fr 1fr;gap:2px;padding:3px;flex-shrink:0}
.ld{background:#111;border-radius:1px}.lh{border:1px solid #111;border-radius:1px}
.hdr-name{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}
.hdr-sep{width:1px;height:13px;background:#e0e0dd;margin:0 10px;flex-shrink:0}
.hdr-sub{font-size:11px;color:#aaa;font-weight:300;white-space:nowrap}
.hdr-right{display:flex;align-items:center;gap:6px;flex-shrink:0}
.lang-label{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#bbb;white-space:nowrap}

/* LANG ROW */
.hdr-row2{padding:0 32px;height:36px;display:flex;align-items:center;gap:8px;overflow-x:auto;background:#fafaf9}
.hdr-row2::-webkit-scrollbar{height:0}
.lang-bar{display:flex;gap:3px;flex-shrink:0}
.lang-btn{padding:3px 8px;border:1px solid #e0e0dd;background:#fff;font-family:'Lexend',sans-serif;font-size:10px;font-weight:500;cursor:pointer;color:#999;white-space:nowrap;flex-shrink:0;transition:all .15s;height:26px;display:flex;align-items:center}
.lang-btn:hover{border-color:#999;color:#111}
.lang-btn.active{border-color:#111;background:#111;color:#fff}

/* NAV */
.nav{background:#fff;border-bottom:1px solid #e0e0dd;padding:0 32px;display:flex;align-items:center;gap:0;position:sticky;top:86px;z-index:100;overflow-x:auto}
.nav::-webkit-scrollbar{height:0}
.nav-btn{padding:13px 16px;font-size:10px;font-weight:500;letter-spacing:.07em;text-transform:uppercase;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;color:#999;transition:all .2s;white-space:nowrap;background:none;border-top:none;border-left:none;border-right:none;font-family:'Lexend',sans-serif;flex-shrink:0}
.nav-btn:hover{color:#555}
.nav-btn.active{color:#111;border-bottom-color:#111}
.nav-btn.has-data{color:#4a9a5a}
.nav-btn.has-data.active{color:#111;border-bottom-color:#111}
.nav-dot{width:5px;height:5px;border-radius:50%;background:#4a9a5a;display:inline-block;margin-left:5px;margin-bottom:1px}

/* TRANSFER BANNER */
.transfer-banner{background:#fffff0;border:1px solid #e8e800;border-left:3px solid #c8b800;padding:14px 20px;margin-bottom:24px;display:flex;align-items:center;justify-content:space-between;gap:16px}
.tb-left{display:flex;align-items:center;gap:10px}
.tb-icon{font-size:16px}
.tb-text{font-size:12px;font-weight:400;color:#555;line-height:1.5}
.tb-text b{font-weight:600;color:#111}
.tb-btn{padding:8px 16px;background:#111;color:#fff;border:none;font-family:'Lexend',sans-serif;font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;white-space:nowrap;flex-shrink:0}
.tb-btn:hover{background:#333}
.tb-dismiss{background:none;border:none;font-size:14px;color:#bbb;cursor:pointer;flex-shrink:0;padding:2px 4px}
.tb-dismiss:hover{color:#999}

/* MAIN */
.main{max-width:880px;margin:0 auto;padding:32px}

/* DASHBOARD */
.dash-header{margin-bottom:32px}
.dash-tag{font-size:10px;font-weight:600;letter-spacing:.15em;text-transform:uppercase;color:#aaa;margin-bottom:8px}
.dash-title{font-size:26px;font-weight:300;margin-bottom:6px}
.dash-title b{font-weight:700}
.dash-sub{font-size:12px;color:#888;font-weight:300;line-height:1.6}

.tool-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:40px}
.tool-card{border:1px solid #e0e0dd;background:#fff;padding:24px;cursor:pointer;transition:all .2s;position:relative;overflow:hidden}
.tool-card:hover{border-color:#999;transform:translateY(-1px)}
.tool-card.completed{border-color:#4a9a5a}
.tool-card::after{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:#111;transform:scaleX(0);transition:transform .2s}
.tool-card:hover::after{transform:scaleX(1)}
.tc-num{font-size:10px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:#bbb;margin-bottom:12px}
.tc-title{font-size:15px;font-weight:600;margin-bottom:6px}
.tc-desc{font-size:11px;font-weight:300;color:#888;line-height:1.6;margin-bottom:16px}
.tc-status{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase}
.tc-status.idle{color:#bbb}
.tc-status.done{color:#4a9a5a}
.tc-status.running{color:#e07b00}
.tc-arrow{position:absolute;bottom:20px;right:20px;font-size:18px;color:#e0e0dd;transition:color .2s}
.tool-card:hover .tc-arrow{color:#111}

.flow-indicator{display:flex;align-items:center;gap:0;margin-bottom:40px;background:#fff;border:1px solid #e0e0dd;padding:16px 20px}
.fi-step{display:flex;align-items:center;gap:8px;flex:1}
.fi-dot{width:8px;height:8px;border:1.5px solid #ccc;border-radius:50%;flex-shrink:0;transition:all .3s}
.fi-dot.done{background:#4a9a5a;border-color:#4a9a5a}
.fi-dot.active{background:#111;border-color:#111}
.fi-label{font-size:10px;font-weight:500;text-transform:uppercase;letter-spacing:.07em;color:#bbb;transition:color .3s}
.fi-label.done{color:#4a9a5a}
.fi-label.active{color:#111}
.fi-arrow{color:#ddd;font-size:12px;margin:0 8px;flex-shrink:0}
.fi-arrow.active{color:#4a9a5a}

/* STEP BAR */
.step-bar{display:flex;align-items:center;margin-bottom:28px}
.sbi{display:flex;align-items:center;gap:7px}
.sbn{width:24px;height:24px;border:1px solid #ccc;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:500;color:#bbb;flex-shrink:0;transition:all .3s}
.sbn.active{border-color:#111;background:#111;color:#fff}
.sbn.done{border-color:#111;color:#111}
.sbl{font-size:10px;font-weight:400;color:#bbb;text-transform:uppercase;letter-spacing:.06em;white-space:nowrap}
.sbl.active{color:#111;font-weight:500}
.sbc{flex:1;height:1px;background:#e0e0dd;margin:0 8px}
.sbc.done{background:#111}

/* SECTION HEADERS */
.sec-tag{font-size:10px;font-weight:600;letter-spacing:.13em;text-transform:uppercase;color:#aaa;margin-bottom:7px;display:flex;align-items:center;gap:8px}
.sec-tag::after{content:'';width:24px;height:1px;background:#ddd}
.sec-title{font-size:21px;font-weight:300;margin-bottom:5px}
.sec-title b{font-weight:700}
.sec-sub{font-size:12px;color:#888;font-weight:300;margin-bottom:24px;line-height:1.6}

/* FIELDS */
.card{background:#fff;border:1px solid #e0e0dd;padding:24px;margin-bottom:16px}
.card-title{font-size:10px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#aaa;margin-bottom:16px;display:flex;align-items:center;gap:10px}
.card-title::after{content:'';flex:1;height:1px;background:#eee}
.field{display:flex;flex-direction:column;gap:5px;margin-bottom:14px}
.field:last-child{margin-bottom:0}
.field label{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:#555}
.field label span{color:#bbb;font-weight:300;margin-left:4px;text-transform:none;letter-spacing:0}
.field input,.field textarea,.field select{background:#fff;border:1px solid #e0e0dd;padding:10px 12px;font-family:'Lexend',sans-serif;font-size:13px;font-weight:300;color:#111;outline:none;transition:border-color .2s;resize:none;appearance:none;-webkit-appearance:none;width:100%}
.field input:focus,.field textarea:focus,.field select:focus{border-color:#111}
.field input::placeholder,.field textarea::placeholder{color:#ccc}
.field-hint{font-size:10px;color:#bbb;font-weight:300;margin-top:2px}
.select-wrap{position:relative}
.select-wrap::after{content:'↓';position:absolute;right:11px;top:50%;transform:translateY(-50%);font-size:10px;color:#999;pointer-events:none}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}
.pill-group{display:flex;flex-wrap:wrap;gap:5px;margin-top:2px}
.pill{padding:5px 11px;border:1px solid #e0e0dd;font-size:11px;font-weight:400;font-family:'Lexend',sans-serif;cursor:pointer;transition:all .15s;background:#fff;color:#666;white-space:nowrap;line-height:1.3}
.pill:hover{border-color:#999;color:#111}
.pill.sel{border-color:#111;background:#111;color:#fff}
.divider{height:1px;background:#eee;margin:18px 0}

/* BUTTONS */
.btn-row{display:flex;justify-content:space-between;align-items:center;margin-top:24px}
.btn{padding:11px 26px;font-family:'Lexend',sans-serif;font-size:11px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:all .2s;border:none}
.btn-primary{background:#111;color:#fff}
.btn-primary:hover{background:#333}
.btn-primary:disabled{background:#ddd;color:#aaa;cursor:not-allowed}
.btn-ghost{background:transparent;color:#999;border:1px solid #e0e0dd}
.btn-ghost:hover{border-color:#999;color:#111}
.btn-sm{padding:7px 14px;font-size:10px}

/* SEARCH */
.search-wrap{position:relative;margin-bottom:14px}
.search-input{width:100%;padding:14px 48px 14px 16px;background:#fff;border:1px solid #e0e0dd;font-family:'Lexend',sans-serif;font-size:14px;font-weight:300;color:#111;outline:none;transition:border-color .2s}
.search-input:focus{border-color:#111}
.search-input::placeholder{color:#ccc}
.search-btn{position:absolute;right:0;top:0;bottom:0;width:46px;background:#111;border:none;cursor:pointer;color:#fff;font-size:15px;display:flex;align-items:center;justify-content:center}
.search-btn:hover{background:#333}
.search-btn:disabled{background:#ddd;cursor:not-allowed}
.search-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.search-tag{padding:5px 11px;border:1px solid #e0e0dd;font-size:11px;color:#888;cursor:pointer;background:#fff;font-family:'Lexend',sans-serif;white-space:nowrap}
.search-tag:hover{border-color:#999;color:#111}

/* LOADING */
.loading-wrap{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:360px;gap:18px}
.loading-grid{display:grid;grid-template-columns:repeat(4,9px);gap:4px}
.loading-cell{width:9px;height:9px;border:1px solid #111;animation:pulse 1.4s ease-in-out infinite}
.loading-cell:nth-child(2){animation-delay:.1s}.loading-cell:nth-child(3){animation-delay:.2s}
.loading-cell:nth-child(4){animation-delay:.3s}.loading-cell:nth-child(5){animation-delay:.2s}
.loading-cell:nth-child(6){animation-delay:.3s}.loading-cell:nth-child(7){animation-delay:.4s}
.loading-cell:nth-child(8){animation-delay:.5s}
@keyframes pulse{0%,100%{background:transparent}50%{background:#111}}
.loading-text{font-size:12px;font-weight:300;color:#999;letter-spacing:.1em;text-transform:uppercase;text-align:center}
.loading-sub{font-size:11px;color:#bbb;font-weight:300}

/* REPORT SHARED */
.report-top{border-bottom:2px solid #111;padding-bottom:18px;margin-bottom:28px}
.report-eyebrow{font-size:10px;font-weight:600;letter-spacing:.13em;text-transform:uppercase;color:#aaa;margin-bottom:10px;display:flex;align-items:center;gap:8px}
.report-eyebrow::before{content:'';width:16px;height:1px;background:#aaa}
.report-title{font-size:24px;font-weight:300;line-height:1.1;margin-bottom:14px}
.report-title b{font-weight:700}
.report-meta-row{display:flex;gap:20px;flex-wrap:wrap}
.rmi{display:flex;flex-direction:column;gap:2px}
.rmi-label{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:#bbb}
.rmi-val{font-size:12px;font-weight:400}
.rs{margin-bottom:32px}
.rs-title{font-size:10px;font-weight:600;letter-spacing:.13em;text-transform:uppercase;color:#aaa;display:flex;align-items:center;gap:10px;margin-bottom:16px}
.rs-title::after{content:'';flex:1;height:1px;background:#eee}

/* TOOL 1 REPORT */
.score-hero{background:#fff;border:1px solid #e0e0dd;padding:22px;margin-bottom:22px;display:flex;align-items:center;gap:24px}
.score-circle{width:86px;height:86px;border:2px solid #111;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0}
.score-big{font-size:26px;font-weight:200;line-height:1}
.score-denom{font-size:10px;color:#aaa;font-weight:300}
.score-right{flex:1;min-width:0}
.score-verdict{font-size:16px;font-weight:500;margin-bottom:5px}
.score-rationale{font-size:12px;font-weight:300;color:#555;line-height:1.7}
.score-bar-outer{height:3px;background:#eee;margin-top:10px}
.score-bar-inner{height:3px;transition:width 1s ease}
.stat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#e0e0dd;border:1px solid #e0e0dd}
.stat-cell{background:#fff;padding:14px 12px}
.stat-lbl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:#bbb;margin-bottom:4px}
.stat-val{font-size:17px;font-weight:300;margin-bottom:3px}
.stat-ctx{font-size:11px;font-weight:300;color:#888;line-height:1.5}
.stat-trend{font-size:10px;font-weight:500;margin-top:4px}
.t-up{color:#4a9a5a}.t-down{color:#c00}.t-flat{color:#e07b00}
.season-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:2px}
.s-cell{display:flex;flex-direction:column;align-items:center;gap:3px}
.s-bar-wrap{width:100%;height:44px;background:#f0f0ee;display:flex;align-items:flex-end}
.s-bar{width:100%;background:#111;transition:height .6s ease}
.s-month{font-size:9px;color:#aaa}
.analysis-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.acard{border:1px solid #e0e0dd;background:#fff;padding:16px}
.acard-lbl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:#bbb;margin-bottom:7px}
.acard-txt{font-size:12px;font-weight:300;color:#333;line-height:1.8}
.verdict-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.vblock{padding:14px 16px;border:1px solid}
.vblock.pos{border-color:#c8e6c9;background:#f4fff6}
.vblock.neg{border-color:#ffcdd2;background:#fff8f8}
.vb-lbl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;margin-bottom:8px}
.vblock.pos .vb-lbl{color:#4a9a5a}.vblock.neg .vb-lbl{color:#c00}
.vbi{display:flex;gap:7px;margin-bottom:7px;align-items:flex-start}
.vbd{width:5px;height:5px;border-radius:50%;flex-shrink:0;margin-top:5px}
.vblock.pos .vbd{background:#4a9a5a}.vblock.neg .vbd{background:#c00}
.vbt{font-size:11px;font-weight:300;color:#444;line-height:1.6}
.comp-list{display:flex;flex-direction:column;gap:7px}
.comp-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid #e0e0dd;background:#fff}
.comp-rank{font-size:11px;font-weight:600;color:#bbb;width:16px;flex-shrink:0}
.comp-name{flex:1;font-size:12px}
.comp-bw{width:90px;height:2px;background:#eee;flex-shrink:0}
.comp-bf{height:2px;background:#111}
.comp-pct{font-size:11px;color:#888;width:28px;text-align:right;flex-shrink:0}
.rec-box{border:1px solid #111;padding:18px;background:#fff;margin-bottom:10px}
.rec-num{font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#aaa;margin-bottom:5px}
.rec-txt{font-size:12px;font-weight:300;color:#333;line-height:1.8}

/* TOOL 2 REPORT */
.seg-card{border:1px solid #e0e0dd;background:#fff;margin-bottom:12px;overflow:hidden}
.seg-hdr{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid #f0f0ee;cursor:pointer}
.seg-hdr-l{display:flex;align-items:center;gap:10px}
.seg-rank{width:20px;height:20px;border:1px solid #111;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600;flex-shrink:0}
.seg-name{font-size:13px;font-weight:500}
.seg-sub{font-size:11px;color:#999;font-weight:300;margin-top:1px}
.seg-hdr-r{display:flex;align-items:center;gap:8px}
.p-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.s-bar-w{width:60px;height:2px;background:#eee}
.s-bar-f{height:2px;background:#111}
.s-num{font-size:11px;font-weight:600}
.exp-icon{font-size:13px;color:#bbb;transition:transform .2s;flex-shrink:0}
.exp-icon.open{transform:rotate(180deg)}
.seg-body{padding:16px;display:grid;grid-template-columns:1fr 1fr;gap:14px}
.seg-stats-row{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;grid-column:1/-1}
.seg-stat{background:#fafaf9;border:1px solid #f0f0ee;padding:9px 11px}
.ss-lbl{font-size:9px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:#bbb;margin-bottom:2px}
.ss-val{font-size:13px;font-weight:400;color:#111}
.ss-sub{font-size:10px;font-weight:300;color:#888;margin-top:1px}
.sd{display:flex;flex-direction:column;gap:4px}
.sd-lbl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:#aaa}
.sd-val{font-size:12px;font-weight:300;color:#333;line-height:1.6}
.unex-block{grid-column:1/-1;background:#fffff8;border:1px solid #e8e800;padding:11px 13px}
.unex-lbl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:#a08000;margin-bottom:4px}
.unex-txt{font-size:12px;font-weight:300;color:#333;line-height:1.6}
.ptabs{display:flex;border-bottom:1px solid #e0e0dd;margin-bottom:16px}
.ptab{padding:8px 16px;font-size:11px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;color:#999;transition:all .2s}
.ptab.active{color:#111;border-bottom-color:#111}
.pgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.pcard{border:1px solid #e8e8e5;padding:12px 14px;background:#fafaf9}
.pcard-lbl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:#aaa;margin-bottom:6px}
.pcard-val{font-size:12px;font-weight:300;color:#333;line-height:1.7}
.tag-list{display:flex;flex-wrap:wrap;gap:4px;margin-top:2px}
.tag{padding:2px 8px;border:1px solid #e0e0dd;font-size:11px;color:#555;background:#fff}
.rank-tbl{width:100%;border-collapse:collapse}
.rank-tbl th{font-size:10px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:#aaa;border-bottom:1px solid #e0e0dd;padding:8px 10px;text-align:left}
.rank-tbl td{padding:10px;border-bottom:1px solid #f0f0ee;font-size:12px;font-weight:300;vertical-align:middle}
.rank-tbl tr:last-child td{border-bottom:none}
.excl-list{display:flex;flex-direction:column;gap:7px}
.excl-item{display:flex;align-items:flex-start;gap:9px;padding:10px 12px;border:1px solid #f0d0d0;background:#fffafa}
.excl-x{font-size:11px;color:#c00;flex-shrink:0;margin-top:1px}
.excl-txt{font-size:12px;font-weight:300;color:#444;line-height:1.6}
.excl-nm{font-weight:500;color:#111}
.strat-box{border:1px solid #e0e0dd;padding:18px;background:#fff;margin-bottom:10px}
.strat-num{font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#aaa;margin-bottom:5px}
.strat-txt{font-size:12px;font-weight:300;color:#333;line-height:1.8}
.copy-sheet{background:#fff;border:1px solid #e0e0dd;padding:18px;font-size:11px;font-weight:300;line-height:2;color:#333;white-space:pre-wrap;font-family:'Lexend',monospace}
.copy-btn-row{display:flex;justify-content:flex-end;margin-bottom:8px}

/* TOOL 3 REPORT */
.winner-banner{background:#fff;border:2px solid #111;padding:20px 24px;margin-bottom:22px;display:flex;align-items:center;gap:20px}
.win-badge{width:44px;height:44px;border:2px solid #111;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.win-right{flex:1;min-width:0}
.win-lbl{font-size:10px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#aaa;margin-bottom:3px}
.win-name{font-size:16px;font-weight:600;margin-bottom:2px}
.win-why{font-size:12px;font-weight:300;color:#555;line-height:1.6}
.crcard{border:1px solid #e0e0dd;background:#fff;margin-bottom:12px;overflow:hidden}
.crcard.winner-card{border-color:#111}
.crcard.loser-card{border-color:#ffcdd2}
.cr-hdr{padding:14px 18px;border-bottom:1px solid #f0f0ee;display:flex;align-items:center;justify-content:space-between;cursor:pointer}
.cr-l{display:flex;align-items:center;gap:10px}
.cr-rank{width:22px;height:22px;border:1px solid #ccc;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600;flex-shrink:0}
.cr-rank.top{border-color:#111;background:#111;color:#fff}
.cr-rank.bot{border-color:#ffcdd2;color:#c00}
.cr-name{font-size:13px;font-weight:500}
.cr-sub{font-size:11px;color:#999;font-weight:300;margin-top:1px}
.cr-r{display:flex;align-items:center;gap:10px}
.vp{padding:3px 9px;font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;border:1px solid;white-space:nowrap;flex-shrink:0}
.vp-scale{border-color:#4a9a5a;color:#4a9a5a;background:#f4fff6}
.vp-hold{border-color:#e07b00;color:#e07b00;background:#fffbf4}
.vp-stop{border-color:#c00;color:#c00;background:#fff8f8}
.cs-wrap{display:flex;align-items:center;gap:6px;flex-shrink:0}
.cs-bar{width:56px;height:2px;background:#eee}
.cs-fill{height:2px}
.cs-num{font-size:12px;font-weight:600;width:24px;text-align:right}
.cr-body{padding:18px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.mr{display:flex;flex-direction:column;gap:3px;padding:11px 13px;background:#fafaf9;border:1px solid #f0f0ee}
.mr-name{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:#bbb}
.mr-val{font-size:16px;font-weight:300}
.mr-vs{font-size:11px;font-weight:400;margin-top:2px}
.good{color:#4a9a5a}.bad{color:#c00}.neutral{color:#888}
.mr-exp{font-size:11px;font-weight:300;color:#555;line-height:1.6;margin-top:2px}
.em-row{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.em-cell{padding:9px 11px;background:#fff;border:1px solid #e8e8e5}
.em-lbl{font-size:9px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:#bbb;margin-bottom:2px}
.em-val{font-size:14px;font-weight:300;color:#111}
.em-sub{font-size:10px;font-weight:300;color:#888;margin-top:1px;line-height:1.4}
.ins-block{grid-column:1/-1;padding:11px 13px;background:#fffff8;border:1px solid #e8e800}
.ins-lbl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:#a08000;margin-bottom:4px}
.ins-txt{font-size:12px;font-weight:300;color:#333;line-height:1.7}
.act-block{grid-column:1/-1;padding:11px 13px;border:1px solid}
.act-block.scale{border-color:#c8e6c9;background:#f4fff6}
.act-block.pause{border-color:#ffcdd2;background:#fff8f8}
.act-block.test{border-color:#e0e0dd;background:#fafafa}
.act-lbl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;margin-bottom:4px}
.act-block.scale .act-lbl{color:#4a9a5a}
.act-block.pause .act-lbl{color:#c00}
.act-block.test .act-lbl{color:#888}
.act-txt{font-size:12px;font-weight:300;color:#333;line-height:1.7}
.bench-tbl{width:100%;border-collapse:collapse}
.bench-tbl th{font-size:10px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:#aaa;border-bottom:1px solid #e0e0dd;padding:8px 10px;text-align:left}
.bench-tbl td{padding:10px;border-bottom:1px solid #f0f0ee;font-size:12px;font-weight:300;vertical-align:middle}
.bench-tbl tr:last-child td{border-bottom:none}
.bench-tbl tr:hover td{background:#fafaf9}
.bs-a{color:#4a9a5a;font-weight:600;font-size:10px;text-transform:uppercase;letter-spacing:.05em}
.bs-b{color:#c00;font-weight:600;font-size:10px;text-transform:uppercase;letter-spacing:.05em}
.bs-n{color:#e07b00;font-weight:600;font-size:10px;text-transform:uppercase;letter-spacing:.05em}
.budget-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}
.bc{border:1px solid #e0e0dd;padding:14px;background:#fff}
.bc-camp{font-size:11px;font-weight:500;margin-bottom:5px}
.bc-cur{font-size:11px;color:#aaa;font-weight:300;margin-bottom:2px}
.bc-rec{font-size:17px;font-weight:300;margin-bottom:2px}
.bc-ch{font-size:11px;font-weight:500}
.bc-up{color:#4a9a5a}.bc-dn{color:#c00}.bc-sm{color:#888}
.bc-rsn{font-size:11px;font-weight:300;color:#888;line-height:1.5;margin-top:4px}
.pa-list{display:flex;flex-direction:column;gap:8px}
.pa-item{display:flex;gap:10px;padding:13px 15px;border:1px solid #e0e0dd;background:#fff;align-items:flex-start}
.pa-num{font-size:11px;font-weight:700;color:#bbb;flex-shrink:0;width:16px;margin-top:1px}
.pa-act{font-size:13px;font-weight:500;margin-bottom:3px}
.pa-why{font-size:12px;font-weight:300;color:#555;line-height:1.6}
.pa-imp{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;margin-top:4px}
.pa-h{color:#c00}.pa-m{color:#e07b00}.pa-l{color:#4a9a5a}

.error-box{padding:13px;border:1px solid #ffcdd2;background:#fff8f8;font-size:12px;color:#c00;font-weight:300;margin-bottom:14px}
.reset-btn{padding:10px 24px;background:transparent;color:#999;border:1px solid #e0e0dd;font-family:'Lexend',sans-serif;font-size:10px;font-weight:500;letter-spacing:.07em;text-transform:uppercase;cursor:pointer;margin-top:28px}
.reset-btn:hover{border-color:#999;color:#111}
`;

// ─── API CALL ────────────────────────────────────────────
async function callAPI(prompt, useWebSearch=false) {
  const body = {
    model:"claude-sonnet-4-20250514", max_tokens:8000,
    messages:[{role:"user",content:prompt}]
  };
  if(useWebSearch) body.tools=[{type:"web_search_20250305",name:"web_search"}];
  const res = await fetch("https://api.anthropic.com/v1/messages",{
    method:"POST",
    headers:{"Content-Type":"application/json","anthropic-dangerous-direct-browser-access":"true"},
    body:JSON.stringify(body)
  });
  const data = await res.json();
  const text = data.content?.filter(c=>c.type==="text").map(c=>c.text).join("")||"";
  const clean = text.replace(/```json|```/g,"").trim();
  try{return JSON.parse(clean);}
  catch{const m=clean.match(/\{[\s\S]*\}/);if(m)return JSON.parse(m[0]);throw new Error("Parse failed");}
}

// ─── PROMPTS ─────────────────────────────────────────────
function prompt1(product, category, context, langName) {
  return `Senior market research analyst. Analyze product, return JSON only. No markdown.
Product: ${product} | Category: ${category||"Auto"} | Context: ${context||"None"} | Language: ${langName}
Search web for current data first.
Return: {"productName":"","category":"","marketSize":"","growthRate":"","demandLevel":"","opportunityScore":78,"scoreRationale":"","verdict":"GO","verdictHeadline":"","stats":[{"label":"Monthly Search Volume","value":"","context":"","trend":"up","trendLabel":""},{"label":"Avg. Profit Margin","value":"","context":"","trend":"flat","trendLabel":""},{"label":"Avg. Selling Price","value":"","context":"","trend":"up","trendLabel":""},{"label":"Competition Level","value":"","context":"","trend":"up","trendLabel":""},{"label":"Customer Satisfaction","value":"","context":"","trend":"flat","trendLabel":""},{"label":"Return Rate","value":"","context":"","trend":"down","trendLabel":""},{"label":"Social Media Buzz","value":"","context":"","trend":"up","trendLabel":""},{"label":"Supply Availability","value":"","context":"","trend":"flat","trendLabel":""},{"label":"Est. Ad CPM","value":"","context":"","trend":"up","trendLabel":""},{"label":"Market Saturation","value":"","context":"","trend":"up","trendLabel":""},{"label":"Repeat Purchase Rate","value":"","context":"","trend":"flat","trendLabel":""},{"label":"Customer LTV Est.","value":"","context":"","trend":"up","trendLabel":""}],"seasonality":[{"month":"Jan","index":60},{"month":"Feb","index":55},{"month":"Mar","index":70},{"month":"Apr","index":75},{"month":"May","index":80},{"month":"Jun","index":85},{"month":"Jul","index":90},{"month":"Aug","index":88},{"month":"Sep","index":82},{"month":"Oct","index":78},{"month":"Nov","index":95},{"month":"Dec","index":100}],"demandAnalysis":"","competitionAnalysis":"","marginAnalysis":"","consumerSentiment":"","trendOutlook":"","regulatoryNotes":"","competitors":[{"name":"","marketShare":35}],"positives":["","","",""],"negatives":["","",""],"recommendations":["","",""]}
All text in ${langName}. opportunityScore 0-100. verdict exactly GO or NO-GO. Return ONLY JSON.`;
}

function prompt2(s1, s2, fromTool1, langName) {
  const tool1ctx = fromTool1 ? `\nPre-analyzed product from Tool 1: ${fromTool1.productName} (${fromTool1.category}), Market Size: ${fromTool1.marketSize}, Demand: ${fromTool1.demandLevel}, Score: ${fromTool1.opportunityScore}/100` : "";
  return `Expert digital advertising strategist. Generate target audience report. Return JSON only.
Business: ${s1.name||"N/A"} | Industry: ${s1.industry} | ${s1.description} | Price: ${s1.price} | Scope: ${s1.scope}
Campaign: ${s2.objective} | Budget: ${s2.budget||"N/A"} | Regions: ${s2.regions||"N/A"} | Known: ${s2.known||"None"} | Exclude: ${s2.exclude||"None"}${tool1ctx}
Language: ${langName}
Return: {"segments":[{"name":"","score":92,"ageRange":"","gender":"","audienceSize":"","estimatedConversionRate":"","activeHours":"","deviceSplit":"","contentFormat":"","decisionSpeed":"","demographics":"","psychographics":"","behavioral":"","motivation":"","unexpected":null}],"platforms":{"facebook":[{"segmentName":"","interests":[],"demographics":"","behaviors":[],"format":""}],"instagram":[{"segmentName":"","interests":[],"demographics":"","behaviors":[],"format":""}],"tiktok":[{"segmentName":"","interests":[],"demographics":"","behaviors":[],"format":""}]},"ranking":[{"name":"","score":92,"platform":"","cpm":""}],"exclusions":[{"name":"","reason":""}],"strategy":["","",""],"copySheet":""}
Rules: 5-7 segments, score 65+, at least 1 unexpected non-null, platform data top 3 only. All text in ${langName}. Return ONLY JSON.`;
}

function prompt3(context, campaigns, langName) {
  const cs = campaigns.map((c,i)=>`Camp ${i+1} "${c.name}": Platform ${c.platform}, Spend $${c.spend}, Impressions ${c.impressions}, Reach ${c.reach}, Clicks ${c.clicks}, CTR ${c.ctr}%, CPM $${c.cpm}, CPC $${c.cpc}, Conv ${c.conversions}, CPA $${c.cpa}, ROAS ${c.roas}x, Freq ${c.frequency}`).join("\n");
  return `Senior paid media strategist. Analyze campaigns, return JSON only. No markdown.
Industry: ${context.industry} | Objective: ${context.objective} | Platform: ${context.platform}
${cs}
Language: ${langName}. Search web for ${context.industry} benchmarks on ${context.platform}.
Return: {"summary":{"totalSpend":"","totalConversions":"","avgROAS":"","winnerCampaign":"","winnerReason":"","overallHealth":"","healthExplanation":""},"campaigns":[{"name":"","platform":"","performanceScore":82,"verdict":"SCALE","verdictReason":"","creativeFatigueScore":24,"breakEvenROAS":"","profitabilityStatus":"","audienceOverlapRisk":"","bestPerformingDay":"","qualityScoreEst":"","metrics":[{"name":"CTR","value":"","benchmarkValue":"","status":"above","explanation":""},{"name":"CPM","value":"","benchmarkValue":"","status":"above","explanation":""},{"name":"CPA","value":"","benchmarkValue":"","status":"above","explanation":""},{"name":"ROAS","value":"","benchmarkValue":"","status":"above","explanation":""},{"name":"Frequency","value":"","benchmarkValue":"","status":"above","explanation":""},{"name":"CPC","value":"","benchmarkValue":"","status":"above","explanation":""}],"keyInsight":"","action":{"type":"scale","text":""}}],"benchmarks":[{"metric":"CTR","yourAvg":"","industryAvg":"","status":"above","note":""},{"metric":"CPM","yourAvg":"","industryAvg":"","status":"above","note":""},{"metric":"CPA","yourAvg":"","industryAvg":"","status":"above","note":""},{"metric":"ROAS","yourAvg":"","industryAvg":"","status":"above","note":""},{"metric":"Frequency","yourAvg":"","industryAvg":"","status":"above","note":""},{"metric":"CPC","yourAvg":"","industryAvg":"","status":"above","note":""}],"budgetRecommendations":[{"campaignName":"","currentBudget":"","recommendedBudget":"","changeDirection":"increase","changePercent":"","reason":""}],"priorityActions":[{"action":"","why":"","impact":"High"},{"action":"","why":"","impact":"High"},{"action":"","why":"","impact":"Medium"},{"action":"","why":"","impact":"Medium"}]}
All text in ${langName}. performanceScore 0-100, verdict SCALE/HOLD/STOP only. Return ONLY JSON.`;
}

// ─── LOADING COMPONENT ───────────────────────────────────
function Loader({msgs, sub}) {
  const [msg,setMsg] = useState(msgs[0]);
  useEffect(()=>{let i=0;const iv=setInterval(()=>{i=(i+1)%msgs.length;setMsg(msgs[i]);},2100);return()=>clearInterval(iv);},[]);
  return (
    <div className="loading-wrap">
      <div className="loading-grid">{[...Array(8)].map((_,i)=><div key={i} className="loading-cell"/>)}</div>
      <div className="loading-text">{msg}</div>
      <div className="loading-sub">{sub}</div>
    </div>
  );
}

// ─── TOOL 1 ──────────────────────────────────────────────
function Tool1({lang, onTransfer}) {
  const [tab,setTab]=useState("analyze");
  const [form,setForm]=useState({product:"",category:"",context:""});
  const [searchQ,setSearchQ]=useState("");
  const [loading,setLoading]=useState(false);
  const [report,setReport]=useState(null);
  const [error,setError]=useState(null);
  const scoreBarRef=useRef(null);
  const langName=LANGUAGES.find(l=>l.code===lang)?.name||"English";

  useEffect(()=>{ if(report&&scoreBarRef.current) setTimeout(()=>{if(scoreBarRef.current) scoreBarRef.current.style.width=`${report.opportunityScore}%`;},120); },[report]);

  const run=async(product,cat,ctx)=>{
    setLoading(true);setError(null);setReport(null);
    try{const r=await callAPI(prompt1(product,cat,ctx,langName),true);setReport(r);}
    catch(e){setError("Analysis failed: "+e.message);}
    finally{setLoading(false);}
  };
  const reset=()=>{setReport(null);setError(null);setForm({product:"",category:"",context:""});setSearchQ("");};
  const sc=s=>s>=70?"#4a9a5a":s>=45?"#e07b00":"#c00";
  const ti=t=>t==="up"?"↑":t==="down"?"↓":"→";
  const tc=t=>t==="up"?"t-up":t==="down"?"t-down":"t-flat";
  const maxS=report?.seasonality?Math.max(...report.seasonality.map(s=>s.index)):100;

  if(loading) return <Loader msgs={loadMsgs1} sub="Scanning live market sources"/>;

  if(report) return (
    <div>
      {report.opportunityScore>=65&&<div className="transfer-banner">
        <div className="tb-left"><div className="tb-icon">⚡</div><div className="tb-text">Ready to find the right audience for <b>{report.productName}</b>? Send this analysis to Audience AI.</div></div>
        <button className="tb-btn" onClick={()=>onTransfer(report)}>Send to Audience AI →</button>
        <button className="tb-dismiss" onClick={()=>{}}>✕</button>
      </div>}
      <div className="report-top">
        <div className="report-eyebrow">Market Intelligence Report</div>
        <div className="report-title">Analysis: <b>{report.productName}</b></div>
        <div className="report-meta-row">
          <div className="rmi"><div className="rmi-label">Category</div><div className="rmi-val">{report.category}</div></div>
          <div className="rmi"><div className="rmi-label">Market Size</div><div className="rmi-val">{report.marketSize}</div></div>
          <div className="rmi"><div className="rmi-label">Growth Rate</div><div className="rmi-val">{report.growthRate}</div></div>
          <div className="rmi"><div className="rmi-label">Demand</div><div className="rmi-val">{report.demandLevel}</div></div>
        </div>
      </div>
      <div className="score-hero">
        <div className="score-circle" style={{borderColor:sc(report.opportunityScore)}}><div className="score-big" style={{color:sc(report.opportunityScore)}}>{report.opportunityScore}</div><div className="score-denom">/100</div></div>
        <div className="score-right">
          <div className="score-verdict" style={{color:report.verdict==="GO"?"#111":"#c00"}}>{report.verdict==="GO"?"✓ GO —":"✕ NO-GO —"} {report.verdictHeadline}</div>
          <div className="score-rationale">{report.scoreRationale}</div>
          <div className="score-bar-outer"><div className="score-bar-inner" ref={scoreBarRef} style={{width:"0%",background:sc(report.opportunityScore)}}/></div>
        </div>
      </div>
      <div className="rs"><div className="rs-title">Section 01 — Key Metrics</div>
        <div className="stat-grid">{report.stats?.map((s,i)=><div key={i} className="stat-cell"><div className="stat-lbl">{s.label}</div><div className="stat-val">{s.value}</div><div className="stat-ctx">{s.context}</div><div className={`stat-trend ${tc(s.trend)}`}>{ti(s.trend)} {s.trendLabel}</div></div>)}</div>
      </div>
      {report.seasonality&&<div className="rs"><div className="rs-title">Section 02 — Seasonality Index</div>
        <div style={{background:"#fff",border:"1px solid #e0e0dd",padding:"18px 14px"}}>
          <div className="season-grid">{report.seasonality.map((s,i)=><div key={i} className="s-cell"><div className="s-bar-wrap"><div className="s-bar" style={{height:`${(s.index/maxS)*100}%`}}/></div><div className="s-month">{s.month}</div></div>)}</div>
        </div>
      </div>}
      <div className="rs"><div className="rs-title">Section 03 — Market Analysis</div>
        <div className="analysis-grid">
          <div className="acard"><div className="acard-lbl">Demand Analysis</div><div className="acard-txt">{report.demandAnalysis}</div></div>
          <div className="acard"><div className="acard-lbl">Competition</div><div className="acard-txt">{report.competitionAnalysis}</div></div>
          <div className="acard"><div className="acard-lbl">Margin & Profitability</div><div className="acard-txt">{report.marginAnalysis}</div></div>
          <div className="acard"><div className="acard-lbl">Consumer Sentiment</div><div className="acard-txt">{report.consumerSentiment}</div></div>
          <div className="acard"><div className="acard-lbl">12–24 Month Outlook</div><div className="acard-txt">{report.trendOutlook}</div></div>
          <div className="acard"><div className="acard-lbl">Regulatory Notes</div><div className="acard-txt">{report.regulatoryNotes}</div></div>
        </div>
      </div>
      <div className="rs"><div className="rs-title">Section 04 — Opportunity Assessment</div>
        <div className="verdict-row">
          <div className="vblock pos"><div className="vb-lbl">✓ Strengths</div>{report.positives?.map((p,i)=><div key={i} className="vbi"><div className="vbd"/><div className="vbt">{p}</div></div>)}</div>
          <div className="vblock neg"><div className="vb-lbl">✕ Risks</div>{report.negatives?.map((n,i)=><div key={i} className="vbi"><div className="vbd"/><div className="vbt">{n}</div></div>)}</div>
        </div>
      </div>
      <div className="rs"><div className="rs-title">Section 05 — Competitive Landscape</div>
        <div className="comp-list">{report.competitors?.map((c,i)=><div key={i} className="comp-item"><div className="comp-rank">#{i+1}</div><div className="comp-name">{c.name}</div><div className="comp-bw"><div className="comp-bf" style={{width:`${c.marketShare}%`}}/></div><div className="comp-pct">{c.marketShare}%</div></div>)}</div>
      </div>
      <div className="rs"><div className="rs-title">Section 06 — Strategic Recommendations</div>
        {report.recommendations?.map((r,i)=><div key={i} className="rec-box"><div className="rec-num">Recommendation {i+1}</div><div className="rec-txt">{r}</div></div>)}
      </div>
      <button className="reset-btn" onClick={reset}>← New Analysis</button>
    </div>
  );

  return (
    <div>
      <div style={{display:"flex",gap:0,borderBottom:"1px solid #e0e0dd",marginBottom:"24px"}}>
        <button style={{padding:"12px 18px",fontFamily:"Lexend",fontSize:11,fontWeight:500,letterSpacing:".06em",textTransform:"uppercase",cursor:"pointer",borderBottom:`2px solid ${tab==="analyze"?"#111":"transparent"}`,marginBottom:-1,color:tab==="analyze"?"#111":"#999",background:"none",border:"none",borderBottom:`2px solid ${tab==="analyze"?"#111":"transparent"}`}} onClick={()=>setTab("analyze")}>Deep Analysis</button>
        <button style={{padding:"12px 18px",fontFamily:"Lexend",fontSize:11,fontWeight:500,letterSpacing:".06em",textTransform:"uppercase",cursor:"pointer",borderBottom:`2px solid ${tab==="search"?"#111":"transparent"}`,marginBottom:-1,color:tab==="search"?"#111":"#999",background:"none",border:"none",borderBottom:`2px solid ${tab==="search"?"#111":"transparent"}`}} onClick={()=>setTab("search")}>Product Search</button>
      </div>
      {error&&<div className="error-box">{error}</div>}
      {tab==="analyze"&&<>
        <div className="sec-tag">Mode — Deep Analysis</div>
        <div className="sec-title">Analyze your <b>product</b></div>
        <div className="sec-sub">Enter your product details. We'll scan live market data and deliver a full opportunity report.</div>
        <div className="card">
          <div className="grid2"><div className="field"><label>Product Name</label><input value={form.product} onChange={e=>setForm(f=>({...f,product:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&run(form.product,form.category,form.context)} placeholder="e.g. Whey Protein Isolate"/></div>
          <div className="field"><label>Category <span>(optional)</span></label><div className="select-wrap"><select value={form.category} onChange={e=>setForm(f=>({...f,category:e.target.value}))}><option value="">Auto-detect</option>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></div></div></div>
          <div className="field"><label>Additional Context <span>(optional)</span></label><textarea rows={2} value={form.context} onChange={e=>setForm(f=>({...f,context:e.target.value}))} placeholder="Target market, platform, pricing strategy..."/></div>
          <button className="btn btn-primary" style={{width:"100%",marginTop:8}} disabled={!form.product.trim()} onClick={()=>run(form.product,form.category,form.context)}>Run Market Analysis →</button>
        </div>
      </>}
      {tab==="search"&&<>
        <div className="sec-tag">Mode — Product Search</div>
        <div className="sec-title">Discover <b>opportunities</b></div>
        <div className="sec-sub">Search any product or niche. Get a live viability report.</div>
        <div className="search-wrap"><input className="search-input" value={searchQ} onChange={e=>setSearchQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&run(searchQ,"","")} placeholder="e.g. bamboo toothbrush, cold brew kit..."/><button className="search-btn" onClick={()=>run(searchQ,"","")} disabled={!searchQ.trim()}>→</button></div>
        <div className="search-tags">{QUICK_SEARCHES.map(q=><button key={q} className="search-tag" onClick={()=>{setSearchQ(q);run(q,"","");}}>{q}</button>)}</div>
      </>}
    </div>
  );
}

// ─── TOOL 2 ──────────────────────────────────────────────
function Tool2({lang, transferredData, onClearTransfer}) {
  const [step,setStep]=useState(1);
  const [s1,setS1]=useState({});
  const [s2,setS2]=useState({});
  const [loading,setLoading]=useState(false);
  const [report,setReport]=useState(null);
  const [error,setError]=useState(null);
  const [openSegs,setOpenSegs]=useState({0:true});
  const [activePlatform,setActivePlatform]=useState("facebook");
  const [copied,setCopied]=useState(false);
  const copyRef=useRef(null);
  const langName=LANGUAGES.find(l=>l.code===lang)?.name||"English";

  const set1=(k,v)=>setS1(d=>({...d,[k]:v}));
  const set2=(k,v)=>setS2(d=>({...d,[k]:v}));
  const canNext1=s1.industry&&s1.description&&s1.price&&s1.scope;
  const canNext2=s2.objective;
  const pc=s=>s>=85?"#c00":s>=70?"#e07b00":"#4a9a5a";

  const runAnalysis=async()=>{
    setLoading(true);setError(null);setStep(3);
    try{const r=await callAPI(prompt2(s1,s2,transferredData,langName));setReport(r);}
    catch(e){setError("Analysis failed: "+e.message);}
    finally{setLoading(false);}
  };
  const reset=()=>{setStep(1);setS1({});setS2({});setReport(null);setError(null);setOpenSegs({0:true});onClearTransfer();};
  const copySheet=()=>{if(copyRef.current){navigator.clipboard.writeText(copyRef.current.innerText).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2000);});}};

  if(step===3&&loading) return <Loader msgs={loadMsgs2} sub={`Analyzing ${s1.industry} · ${s2.objective}`}/>;
  if(step===3&&error) return <div><div className="error-box">{error}</div><div className="btn-row"><button className="btn btn-ghost" onClick={reset}>← Start Over</button></div></div>;
  if(step===3&&report) return (
    <div>
      <div className="report-top">
        <div className="report-eyebrow">Target Audience Report</div>
        <div className="report-title">Analysis: <b>{s1.name||s1.industry}</b>{transferredData&&<span style={{fontSize:13,fontWeight:300,color:"#888",marginLeft:12}}>← from {transferredData.productName}</span>}</div>
        <div className="report-meta-row">
          <div className="rmi"><div className="rmi-label">Industry</div><div className="rmi-val">{s1.industry}</div></div>
          <div className="rmi"><div className="rmi-label">Objective</div><div className="rmi-val">{s2.objective}</div></div>
          <div className="rmi"><div className="rmi-label">Scope</div><div className="rmi-val">{s1.scope}</div></div>
          <div className="rmi"><div className="rmi-label">Segments</div><div className="rmi-val">{report.segments?.length||0} Audiences</div></div>
        </div>
      </div>
      <div className="rs"><div className="rs-title">Section 01 — Audience Segments</div>
        {report.segments?.map((seg,i)=>(
          <div key={i} className="seg-card">
            <div className="seg-hdr" onClick={()=>setOpenSegs(s=>({...s,[i]:!s[i]}))}>
              <div className="seg-hdr-l"><div className="seg-rank">{i+1}</div><div><div className="seg-name">{seg.name}</div><div className="seg-sub">{seg.ageRange} · {seg.gender}</div></div></div>
              <div className="seg-hdr-r"><div className="p-dot" style={{background:pc(seg.score)}}/><div className="s-bar-w"><div className="s-bar-f" style={{width:`${seg.score}%`}}/></div><div className="s-num">{seg.score}/100</div><div className={`exp-icon${openSegs[i]?" open":""}`}>⌄</div></div>
            </div>
            <div className="seg-body" style={{display:openSegs[i]?"grid":"none"}}>
              <div className="seg-stats-row">
                {seg.audienceSize&&<div className="seg-stat"><div className="ss-lbl">Audience Size</div><div className="ss-val">{seg.audienceSize}</div><div className="ss-sub">Reachable on Meta</div></div>}
                {seg.estimatedConversionRate&&<div className="seg-stat"><div className="ss-lbl">Est. Conv. Rate</div><div className="ss-val">{seg.estimatedConversionRate}</div><div className="ss-sub">For this objective</div></div>}
                {seg.activeHours&&<div className="seg-stat"><div className="ss-lbl">Peak Hours</div><div className="ss-val">{seg.activeHours}</div><div className="ss-sub">Local time</div></div>}
                {seg.deviceSplit&&<div className="seg-stat"><div className="ss-lbl">Device Split</div><div className="ss-val" style={{fontSize:12}}>{seg.deviceSplit}</div></div>}
                {seg.contentFormat&&<div className="seg-stat"><div className="ss-lbl">Best Format</div><div className="ss-val" style={{fontSize:12}}>{seg.contentFormat}</div></div>}
                {seg.decisionSpeed&&<div className="seg-stat"><div className="ss-lbl">Decision Speed</div><div className="ss-val" style={{fontSize:12}}>{seg.decisionSpeed}</div></div>}
              </div>
              <div className="sd"><div className="sd-lbl">Demographics</div><div className="sd-val">{seg.demographics}</div></div>
              <div className="sd"><div className="sd-lbl">Psychographics</div><div className="sd-val">{seg.psychographics}</div></div>
              <div className="sd"><div className="sd-lbl">Behavioral Traits</div><div className="sd-val">{seg.behavioral}</div></div>
              <div className="sd"><div className="sd-lbl">Pain Points / Motivation</div><div className="sd-val">{seg.motivation}</div></div>
              {seg.unexpected&&<div className="unex-block"><div className="unex-lbl">⚡ Unexpected Insight</div><div className="unex-txt">{seg.unexpected}</div></div>}
            </div>
          </div>
        ))}
      </div>
      <div className="rs"><div className="rs-title">Section 02 — Platform Targeting</div>
        <div className="ptabs">{["facebook","instagram","tiktok"].map(p=><div key={p} className={`ptab${activePlatform===p?" active":""}`} onClick={()=>setActivePlatform(p)}>{p==="facebook"?"Facebook":p==="instagram"?"Instagram":"TikTok"}</div>)}</div>
        {report.platforms?.[activePlatform]?.map((seg,i)=>(
          <div key={i} style={{marginBottom:18}}>
            <div style={{fontSize:12,fontWeight:500,marginBottom:9}}>{seg.segmentName}</div>
            <div className="pgrid">
              {seg.interests&&<div className="pcard"><div className="pcard-lbl">Interest Targeting</div><div className="tag-list">{seg.interests.map((t,j)=><span key={j} className="tag">{t}</span>)}</div></div>}
              {seg.demographics&&<div className="pcard"><div className="pcard-lbl">Demographic Filters</div><div className="pcard-val">{seg.demographics}</div></div>}
              {seg.behaviors&&<div className="pcard"><div className="pcard-lbl">{activePlatform==="tiktok"?"TikTok Behaviors":"Behavioral Targeting"}</div><div className="tag-list">{seg.behaviors.map((t,j)=><span key={j} className="tag">{t}</span>)}</div></div>}
              {seg.format&&<div className="pcard"><div className="pcard-lbl">{activePlatform==="instagram"?"Content Format":activePlatform==="tiktok"?"Content Style":"Custom Audiences"}</div><div className="pcard-val">{seg.format}</div></div>}
            </div>
          </div>
        ))}
      </div>
      <div className="rs"><div className="rs-title">Section 03 — Audience Ranking</div>
        <table className="rank-tbl"><thead><tr><th>Rank</th><th>Segment</th><th>Score</th><th>Platform</th><th>CPM</th><th>Priority</th></tr></thead>
        <tbody>{report.ranking?.map((row,i)=><tr key={i}><td style={{fontWeight:600}}>{i+1}</td><td style={{fontWeight:400}}>{row.name}</td><td><div style={{display:"flex",alignItems:"center",gap:7}}><div style={{width:32,height:2,background:"#eee",position:"relative"}}><div style={{position:"absolute",left:0,top:0,height:2,width:`${row.score}%`,background:pc(row.score)}}/></div><span style={{fontWeight:500}}>{row.score}</span></div></td><td>{row.platform}</td><td style={{color:"#666"}}>{row.cpm}</td><td><span style={{fontSize:10,fontWeight:600,color:pc(row.score),textTransform:"uppercase",letterSpacing:".05em"}}>{row.score>=85?"● High":row.score>=70?"● Medium":"● Low"}</span></td></tr>)}</tbody>
        </table>
      </div>
      <div className="rs"><div className="rs-title">Section 04 — Exclusion Recommendations</div>
        <div className="excl-list">{report.exclusions?.map((ex,i)=><div key={i} className="excl-item"><div className="excl-x">✕</div><div className="excl-txt"><span className="excl-nm">{ex.name}:</span> {ex.reason}</div></div>)}</div>
      </div>
      <div className="rs"><div className="rs-title">Section 05 — Strategic Summary</div>
        {report.strategy?.map((s,i)=><div key={i} className="strat-box"><div className="strat-num">Recommendation {i+1}</div><div className="strat-txt">{s}</div></div>)}
      </div>
      <div className="rs"><div className="rs-title">Copyable Targeting Sheet</div>
        <div className="copy-btn-row"><button className="btn btn-ghost btn-sm" onClick={copySheet}>{copied?"Copied ✓":"Copy to Clipboard"}</button></div>
        <div className="copy-sheet" ref={copyRef}>{report.copySheet}</div>
      </div>
      <button className="reset-btn" onClick={reset}>← New Analysis</button>
    </div>
  );

  return (
    <div>
      {transferredData&&<div className="transfer-banner">
        <div className="tb-left"><div className="tb-icon">⚡</div><div className="tb-text">Product data transferred from Market Intelligence: <b>{transferredData.productName}</b> — {transferredData.category}, Score {transferredData.opportunityScore}/100. This context will enhance your audience analysis.</div></div>
        <button className="tb-dismiss" onClick={onClearTransfer}>✕</button>
      </div>}
      <div className="step-bar">
        {[1,2].map((n,i)=>(
          <div key={n} className="sbi" style={{flex:i===1?"none":1}}>
            <div className={`sbn${step===n?" active":step>n?" done":""}`}>{step>n?"✓":n}</div>
            <div className={`sbl${step===n?" active":""}`}>{n===1?"Business Profile":"Campaign Context"}</div>
            {i===0&&<div className={`sbc${step>1?" done":""}`}/>}
          </div>
        ))}
      </div>
      {step===1&&<>
        <div className="sec-tag">Step 01 — Business Profile</div>
        <div className="sec-title">Tell us about your <b>business</b></div>
        <div className="sec-sub">Provide details to generate precise audience insights.</div>
        <div className="grid2" style={{marginBottom:12}}>
          <div className="field"><label>Business Name <span>(optional)</span></label><input value={s1.name||""} onChange={e=>set1("name",e.target.value)} placeholder="e.g. Nova Studio"/></div>
          <div className="field"><label>Industry</label><div className="select-wrap"><select value={s1.industry||""} onChange={e=>set1("industry",e.target.value)}><option value="">Select...</option>{INDUSTRIES.map(i=><option key={i}>{i}</option>)}</select></div></div>
        </div>
        <div className="field" style={{marginBottom:12}}><label>Product / Service Description</label><textarea rows={2} value={s1.description||""} onChange={e=>set1("description",e.target.value)} placeholder="Describe what you sell, your unique value, and who you typically serve..."/></div>
        <div className="divider"/>
        <div className="field" style={{marginBottom:12}}><label>Price Positioning</label><div className="pill-group">{PRICE_RANGES.map(p=><button key={p} className={`pill${s1.price===p?" sel":""}`} onClick={()=>set1("price",p)}>{p}</button>)}</div></div>
        <div className="field"><label>Geographic Scope</label><div className="pill-group">{SCOPES.map(s=><button key={s} className={`pill${s1.scope===s?" sel":""}`} onClick={()=>set1("scope",s)}>{s}</button>)}</div></div>
        <div className="btn-row"><div style={{fontSize:11,color:"#bbb",fontWeight:300}}>Required fields must be filled</div><button className="btn btn-primary" disabled={!canNext1} onClick={()=>setStep(2)}>Continue →</button></div>
      </>}
      {step===2&&<>
        <div className="sec-tag">Step 02 — Campaign Context</div>
        <div className="sec-title">Define your <b>campaign goals</b></div>
        <div className="sec-sub">More context = sharper analysis.</div>
        <div className="field" style={{marginBottom:12}}><label>Campaign Objective</label><div className="pill-group">{OBJECTIVES_AUD.map(o=><button key={o} className={`pill${s2.objective===o?" sel":""}`} onClick={()=>set2("objective",o)}>{o}</button>)}</div></div>
        <div className="divider"/>
        <div className="grid2" style={{marginBottom:12}}>
          <div className="field"><label>Monthly Ad Budget</label><div className="select-wrap"><select value={s2.budget||""} onChange={e=>set2("budget",e.target.value)}><option value="">Select...</option>{BUDGETS.map(b=><option key={b}>{b}</option>)}</select></div></div>
          <div className="field"><label>Target Regions</label><input value={s2.regions||""} onChange={e=>set2("regions",e.target.value)} placeholder="e.g. United States, UK"/></div>
        </div>
        <div className="field" style={{marginBottom:12}}><label>Audiences that work <span>(optional)</span></label><textarea rows={2} value={s2.known||""} onChange={e=>set2("known",e.target.value)} placeholder="e.g. Women 25-34 interested in yoga..."/></div>
        <div className="field"><label>Audiences to exclude <span>(optional)</span></label><textarea rows={2} value={s2.exclude||""} onChange={e=>set2("exclude",e.target.value)} placeholder="e.g. Existing customers, users under 18..."/></div>
        <div className="btn-row"><button className="btn btn-ghost" onClick={()=>setStep(1)}>← Back</button><button className="btn btn-primary" disabled={!canNext2} onClick={runAnalysis}>Run Analysis →</button></div>
      </>}
    </div>
  );
}

// ─── TOOL 3 ──────────────────────────────────────────────
function Tool3({lang}) {
  const [step,setStep]=useState(1);
  const [context,setContext]=useState({industry:"",objective:"",platform:""});
  const [campaigns,setCampaigns]=useState([emptyMetrics(),emptyMetrics()]);
  const [loading,setLoading]=useState(false);
  const [report,setReport]=useState(null);
  const [error,setError]=useState(null);
  const [openCR,setOpenCR]=useState({0:true});
  const langName=LANGUAGES.find(l=>l.code===lang)?.name||"English";

  const setCtx=(k,v)=>setContext(c=>({...c,[k]:v}));
  const setCamp=(i,k,v)=>setCampaigns(cs=>cs.map((c,j)=>j===i?{...c,[k]:v}:c));
  const addCamp=()=>{ if(campaigns.length<6) setCampaigns(cs=>[...cs,emptyMetrics()]); };
  const removeCamp=i=>{ if(campaigns.length>1) setCampaigns(cs=>cs.filter((_,j)=>j!==i)); };
  const canStep1=context.industry&&context.objective&&context.platform;
  const canStep2=campaigns.length>=1&&campaigns.every(c=>c.name&&c.spend);

  const run=async()=>{
    setLoading(true);setError(null);setReport(null);setStep(3);
    try{const r=await callAPI(prompt3(context,campaigns,langName),true);setReport(r);}
    catch(e){setError("Analysis failed: "+e.message);}
    finally{setLoading(false);}
  };
  const reset=()=>{setStep(1);setContext({industry:"",objective:"",platform:""});setCampaigns([emptyMetrics(),emptyMetrics()]);setReport(null);setError(null);setOpenCR({0:true});};
  const sc=s=>s>=70?"#4a9a5a":s>=45?"#e07b00":"#c00";
  const fc=s=>s>=70?"#c00":s>=40?"#e07b00":"#4a9a5a";
  const vc=v=>v==="SCALE"?"vp-scale":v==="HOLD"?"vp-hold":"vp-stop";
  const ac=v=>v==="scale"?"scale":v==="pause"?"pause":"test";
  const stCl=s=>s==="above"?"good":s==="below"?"bad":"neutral";
  const stLb=s=>s==="above"?"↑ Above benchmark":s==="below"?"↓ Below benchmark":"→ At benchmark";

  if(step===3&&loading) return <Loader msgs={loadMsgs3} sub={`Benchmarking against ${context.industry}`}/>;
  if(step===3&&error) return <div><div className="error-box">{error}</div><div className="btn-row"><button className="btn btn-ghost" onClick={reset}>← Start Over</button></div></div>;
  if(step===3&&report) return (
    <div>
      <div className="report-top">
        <div className="report-eyebrow">Campaign Performance Report</div>
        <div className="report-title">Analysis: <b>{campaigns.length} Campaign{campaigns.length>1?"s":""}</b></div>
        <div className="report-meta-row">
          <div className="rmi"><div className="rmi-label">Industry</div><div className="rmi-val">{context.industry}</div></div>
          <div className="rmi"><div className="rmi-label">Platform</div><div className="rmi-val">{context.platform}</div></div>
          <div className="rmi"><div className="rmi-label">Objective</div><div className="rmi-val">{context.objective}</div></div>
          <div className="rmi"><div className="rmi-label">Total Spend</div><div className="rmi-val">{report.summary?.totalSpend}</div></div>
          <div className="rmi"><div className="rmi-label">Health</div><div className="rmi-val">{report.summary?.overallHealth}</div></div>
        </div>
      </div>
      <div className="winner-banner"><div className="win-badge">★</div><div className="win-right"><div className="win-lbl">Best Performing Campaign</div><div className="win-name">{report.summary?.winnerCampaign}</div><div className="win-why">{report.summary?.winnerReason}</div></div></div>
      <div className="rs"><div className="rs-title">Section 01 — Campaign Breakdown</div>
        {report.campaigns?.sort((a,b)=>b.performanceScore-a.performanceScore).map((c,i)=>(
          <div key={i} className={`crcard${i===0?" winner-card":c.verdict==="STOP"?" loser-card":""}`}>
            <div className="cr-hdr" onClick={()=>setOpenCR(o=>({...o,[i]:!o[i]}))}>
              <div className="cr-l"><div className={`cr-rank${i===0?" top":c.verdict==="STOP"?" bot":""}`}>{i+1}</div><div><div className="cr-name">{c.name}</div><div className="cr-sub">{c.platform} · {c.verdictReason}</div></div></div>
              <div className="cr-r"><span className={`vp ${vc(c.verdict)}`}>{c.verdict}</span><div className="cs-wrap"><div className="cs-bar"><div className="cs-fill" style={{width:`${c.performanceScore}%`,background:sc(c.performanceScore)}}/></div><div className="cs-num" style={{color:sc(c.performanceScore)}}>{c.performanceScore}</div></div><div className={`exp-icon${openCR[i]?" open":""}`}>⌄</div></div>
            </div>
            <div className="cr-body" style={{display:openCR[i]?"grid":"none"}}>
              <div className="em-row">
                {c.creativeFatigueScore!=null&&<div className="em-cell"><div className="em-lbl">Creative Fatigue</div><div className="em-val" style={{color:fc(c.creativeFatigueScore)}}>{c.creativeFatigueScore}/100</div><div className="em-sub">{c.creativeFatigueScore>=70?"High risk — refresh creative":c.creativeFatigueScore>=40?"Moderate — monitor":"Low — fresh"}</div></div>}
                {c.breakEvenROAS&&<div className="em-cell"><div className="em-lbl">Break-Even ROAS</div><div className="em-val">{c.breakEvenROAS}</div><div className="em-sub">Minimum to be profitable</div></div>}
                {c.profitabilityStatus&&<div className="em-cell"><div className="em-lbl">Profitability</div><div className="em-val" style={{fontSize:13,color:c.profitabilityStatus==="Profitable"?"#4a9a5a":c.profitabilityStatus==="Loss"?"#c00":"#e07b00"}}>{c.profitabilityStatus}</div></div>}
                {c.audienceOverlapRisk&&<div className="em-cell"><div className="em-lbl">Audience Overlap</div><div className="em-val" style={{fontSize:13,color:c.audienceOverlapRisk==="High"?"#c00":c.audienceOverlapRisk==="Medium"?"#e07b00":"#4a9a5a"}}>{c.audienceOverlapRisk} Risk</div></div>}
                {c.bestPerformingDay&&<div className="em-cell"><div className="em-lbl">Best Days</div><div className="em-val" style={{fontSize:12}}>{c.bestPerformingDay}</div></div>}
                {c.qualityScoreEst&&<div className="em-cell"><div className="em-lbl">Quality Score</div><div className="em-val" style={{fontSize:12}}>{c.qualityScoreEst}</div></div>}
              </div>
              {c.metrics?.map((m,j)=><div key={j} className="mr"><div className="mr-name">{m.name}</div><div className="mr-val">{m.value}</div><div className={`mr-vs ${stCl(m.status)}`}>{stLb(m.status)} · {m.benchmarkValue}</div><div className="mr-exp">{m.explanation}</div></div>)}
              {c.keyInsight&&<div className="ins-block"><div className="ins-lbl">⚡ Key Insight</div><div className="ins-txt">{c.keyInsight}</div></div>}
              {c.action&&<div className={`act-block ${ac(c.action.type)}`}><div className="act-lbl">{c.action.type==="scale"?"↑ Scale":c.action.type==="pause"?"✕ Pause & Review":"◎ Test & Optimize"}</div><div className="act-txt">{c.action.text}</div></div>}
            </div>
          </div>
        ))}
      </div>
      <div className="rs"><div className="rs-title">Section 02 — Industry Benchmarks</div>
        <table className="bench-tbl"><thead><tr><th>Metric</th><th>Your Average</th><th>Industry Average</th><th>Status</th><th>Context</th></tr></thead>
        <tbody>{report.benchmarks?.map((b,i)=><tr key={i}><td style={{fontWeight:500}}>{b.metric}</td><td style={{fontWeight:500}}>{b.yourAvg}</td><td style={{color:"#888"}}>{b.industryAvg}</td><td><span className={b.status==="above"?"bs-a":b.status==="below"?"bs-b":"bs-n"}>{b.status==="above"?"↑ Above":b.status==="below"?"↓ Below":"→ Average"}</span></td><td style={{color:"#666",fontWeight:300,fontSize:11}}>{b.note}</td></tr>)}</tbody>
        </table>
      </div>
      <div className="rs"><div className="rs-title">Section 03 — Budget Reallocation</div>
        <div className="budget-grid">{report.budgetRecommendations?.map((b,i)=><div key={i} className="bc"><div className="bc-camp">{b.campaignName}</div><div className="bc-cur">Current: {b.currentBudget}</div><div className="bc-rec">{b.recommendedBudget}</div><div className={`bc-ch ${b.changeDirection==="increase"?"bc-up":b.changeDirection==="decrease"?"bc-dn":"bc-sm"}`}>{b.changeDirection==="increase"?"↑":b.changeDirection==="decrease"?"↓":"→"} {b.changePercent}</div><div className="bc-rsn">{b.reason}</div></div>)}</div>
      </div>
      <div className="rs"><div className="rs-title">Section 04 — Priority Actions</div>
        <div className="pa-list">{report.priorityActions?.map((a,i)=><div key={i} className="pa-item"><div className="pa-num">0{i+1}</div><div><div className="pa-act">{a.action}</div><div className="pa-why">{a.why}</div><div className={`pa-imp ${a.impact==="High"?"pa-h":a.impact==="Medium"?"pa-m":"pa-l"}`}>{a.impact} Impact</div></div></div>)}</div>
      </div>
      <button className="reset-btn" onClick={reset}>← New Analysis</button>
    </div>
  );

  return (
    <div>
      <div className="step-bar">
        {["Context","Campaign Data","Analysis"].map((lbl,i)=>(
          <div key={i} className="sbi" style={{flex:i<2?1:"none"}}>
            <div className={`sbn${step===i+1?" active":step>i+1?" done":""}`}>{step>i+1?"✓":i+1}</div>
            <div className={`sbl${step===i+1?" active":""}`}>{lbl}</div>
            {i<2&&<div className={`sbc${step>i+1?" done":""}`}/>}
          </div>
        ))}
      </div>
      {step===1&&<>
        <div className="sec-tag">Step 01 — Context</div>
        <div className="sec-title">Set up your <b>analysis</b></div>
        <div className="sec-sub">Define your campaign context to pull accurate industry benchmarks.</div>
        {error&&<div className="error-box">{error}</div>}
        <div className="card"><div className="card-title">Business & Campaign Info</div>
          <div className="grid2" style={{marginBottom:12}}>
            <div className="field"><label>Industry</label><div className="select-wrap"><select value={context.industry} onChange={e=>setCtx("industry",e.target.value)}><option value="">Select...</option>{CAMP_INDUSTRIES.map(i=><option key={i}>{i}</option>)}</select></div></div>
            <div className="field"><label>Ad Platform</label><div className="select-wrap"><select value={context.platform} onChange={e=>setCtx("platform",e.target.value)}><option value="">Select...</option>{PLATFORMS_CAMP.map(p=><option key={p}>{p}</option>)}</select></div></div>
          </div>
          <div className="field"><label>Campaign Objective</label><div className="pill-group">{OBJECTIVES_CAMP.map(o=><button key={o} className={`pill${context.objective===o?" sel":""}`} onClick={()=>setCtx("objective",o)}>{o}</button>)}</div></div>
        </div>
        <div className="btn-row"><div style={{fontSize:11,color:"#bbb",fontWeight:300}}>All fields required</div><button className="btn btn-primary" disabled={!canStep1} onClick={()=>setStep(2)}>Continue →</button></div>
      </>}
      {step===2&&<>
        <div className="sec-tag">Step 02 — Campaign Data</div>
        <div className="sec-title">Enter your <b>campaign metrics</b></div>
        <div className="sec-sub">Find these in Meta Ads Manager or TikTok Ads Manager under campaign reporting.</div>
        {campaigns.map((c,i)=>(
          <div key={i} className="card" style={{marginBottom:12}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
              <div style={{fontSize:12,fontWeight:500}}>Campaign {i+1}{c.name?` — ${c.name}`:""}</div>
              {campaigns.length>1&&<button style={{background:"none",border:"none",fontSize:13,color:"#ccc",cursor:"pointer",fontFamily:"Lexend"}} onClick={()=>removeCamp(i)}>✕</button>}
            </div>
            <div className="grid2" style={{marginBottom:10}}>
              <div className="field"><label>Campaign Name</label><input value={c.name} onChange={e=>setCamp(i,"name",e.target.value)} placeholder="e.g. Summer Sale — Women 25-34"/></div>
              <div className="field"><label>Platform</label><div className="select-wrap"><select value={c.platform} onChange={e=>setCamp(i,"platform",e.target.value)}><option>Meta</option><option>TikTok</option></select></div></div>
            </div>
            <div className="grid3" style={{marginBottom:10}}>
              <div className="field"><label>Spend ($)</label><input value={c.spend} onChange={e=>setCamp(i,"spend",e.target.value)} placeholder="850"/></div>
              <div className="field"><label>Impressions</label><input value={c.impressions} onChange={e=>setCamp(i,"impressions",e.target.value)} placeholder="95000"/></div>
              <div className="field"><label>Reach</label><input value={c.reach} onChange={e=>setCamp(i,"reach",e.target.value)} placeholder="48000"/></div>
            </div>
            <div className="grid3" style={{marginBottom:10}}>
              <div className="field"><label>Clicks</label><input value={c.clicks} onChange={e=>setCamp(i,"clicks",e.target.value)} placeholder="1240"/></div>
              <div className="field"><label>CTR (%)</label><input value={c.ctr} onChange={e=>setCamp(i,"ctr",e.target.value)} placeholder="1.30"/></div>
              <div className="field"><label>CPM ($)</label><input value={c.cpm} onChange={e=>setCamp(i,"cpm",e.target.value)} placeholder="8.94"/></div>
            </div>
            <div className="grid3" style={{marginBottom:10}}>
              <div className="field"><label>CPC ($)</label><input value={c.cpc} onChange={e=>setCamp(i,"cpc",e.target.value)} placeholder="0.69"/></div>
              <div className="field"><label>Conversions <span>(opt.)</span></label><input value={c.conversions} onChange={e=>setCamp(i,"conversions",e.target.value)} placeholder="34"/></div>
              <div className="field"><label>CPA ($) <span>(opt.)</span></label><input value={c.cpa} onChange={e=>setCamp(i,"cpa",e.target.value)} placeholder="25.00"/></div>
            </div>
            <div className="grid2">
              <div className="field"><label>ROAS <span>(opt.)</span></label><input value={c.roas} onChange={e=>setCamp(i,"roas",e.target.value)} placeholder="3.2"/></div>
              <div className="field"><label>Frequency <span>(opt.)</span></label><input value={c.frequency} onChange={e=>setCamp(i,"frequency",e.target.value)} placeholder="2.4"/></div>
            </div>
          </div>
        ))}
        {campaigns.length<6&&<button className="add-camp-btn" onClick={addCamp}>+ Add Another Campaign</button>}
        <div className="btn-row"><button className="btn btn-ghost" onClick={()=>setStep(1)}>← Back</button><button className="btn btn-primary" disabled={!canStep2} onClick={run}>Analyze Campaigns →</button></div>
      </>}
    </div>
  );
}

// ─── DASHBOARD ───────────────────────────────────────────
function Dashboard({t, tool1Done, tool2Done, tool3Done, onSelect, onResetAll}) {
  const [confirm, setConfirm] = useState(false);
  const anyDone = tool1Done || tool2Done || tool3Done;
  const tools = [
    {id:"tool1",num:"Tool 01",title:t.tool1,desc:UI_TEXT.en.dashSub.split("—")[0].trim(),status:tool1Done?t.complete:t.notStarted,done:tool1Done},
    {id:"tool2",num:"Tool 02",title:t.tool2,desc:UI_TEXT.en.dashSub.split("—")[0].trim(),status:tool2Done?t.complete:t.notStarted,done:tool2Done},
    {id:"tool3",num:"Tool 03",title:t.tool3,desc:UI_TEXT.en.dashSub.split("—")[0].trim(),status:tool3Done?t.complete:t.notStarted,done:tool3Done},
  ];
  const toolDescs=["Analyze product viability, market size, competition, profit margins and demand trends with real-time web data.","Generate Facebook, Instagram and TikTok audience segments with interest targeting, match scores and platform strategies.","Analyze your live campaign results, benchmark against industry standards and get budget reallocation recommendations."];
  return (
    <div>
      <div className="dash-header" style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:20}}>
        <div>
          <div className="dash-tag">{t.dashTag}</div>
          <div className="dash-title" dangerouslySetInnerHTML={{__html:t.dashTitle.replace("Digital Marketing","<b>Digital Marketing</b>").replace("Digitale","<b>Digitale</b>").replace("digital","<b>digital</b>").replace("数字","<b>数字</b>").replace("디지털","<b>디지털</b>").replace("デジタル","<b>デジタル</b>").replace("Цифрового","<b>Цифрового</b>").replace("الرقمي","<b>الرقمي</b>").replace("دیجیتال","<b>دیجیتال</b>").replace("Dijital","<b>Dijital</b>")}}/>
          <div className="dash-sub">{t.dashSub}</div>
        </div>
        {anyDone && !confirm && <button onClick={()=>setConfirm(true)} style={{padding:"9px 18px",background:"transparent",border:"1px solid #ffcdd2",color:"#c00",fontFamily:"Lexend",fontSize:10,fontWeight:600,letterSpacing:".08em",textTransform:"uppercase",cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,marginTop:4}}>{t.resetAll}</button>}
        {confirm && <div style={{background:"#fff8f8",border:"1px solid #ffcdd2",padding:"14px 16px",flexShrink:0,minWidth:200}}>
          <div style={{fontSize:12,fontWeight:400,color:"#555",marginBottom:10,lineHeight:1.5}}>{t.resetConfirm}</div>
          <div style={{display:"flex",gap:8}}>
            <button onClick={()=>{onResetAll();setConfirm(false);}} style={{padding:"7px 14px",background:"#c00",color:"#fff",border:"none",fontFamily:"Lexend",fontSize:10,fontWeight:600,letterSpacing:".07em",textTransform:"uppercase",cursor:"pointer"}}>{t.resetYes}</button>
            <button onClick={()=>setConfirm(false)} style={{padding:"7px 14px",background:"transparent",color:"#999",border:"1px solid #e0e0dd",fontFamily:"Lexend",fontSize:10,fontWeight:500,letterSpacing:".07em",textTransform:"uppercase",cursor:"pointer"}}>{t.cancel}</button>
          </div>
        </div>}
      </div>
      <div className="flow-indicator">
        {[t.tool1,t.tool2,t.tool3].map((lbl,i)=>(
          <div key={i} className="fi-step" style={{flex:i<2?1:"none"}}>
            <div className={`fi-dot${[tool1Done,tool2Done,tool3Done][i]?" done":""}`}/>
            <div className={`fi-label${[tool1Done,tool2Done,tool3Done][i]?" done":""}`}>{lbl}</div>
            {i<2&&<div className={`fi-arrow${tool1Done&&i===0?" active":tool2Done&&i===1?" active":""}`}>→</div>}
          </div>
        ))}
      </div>
      <div className="tool-cards">
        {tools.map((tool,i)=>(
          <div key={tool.id} className={`tool-card${tool.done?" completed":""}`} onClick={()=>onSelect(tool.id)}>
            <div className="tc-num">Tool 0{i+1}</div>
            <div className="tc-title">{tool.title}</div>
            <div className="tc-desc">{toolDescs[i]}</div>
            <div className={`tc-status${tool.done?" done":" idle"}`}>{tool.done?"✓ "+tool.status:"○ "+tool.status}</div>
            <div className="tc-arrow">→</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────
export default function App() {
  const [lang,setLang]=useState("en");
  const [active,setActive]=useState("dashboard");
  const [tool1Report,setTool1Report]=useState(null);
  const [tool2Report,setTool2Report]=useState(null);
  const [tool3Report,setTool3Report]=useState(null);
  const [transferData,setTransferData]=useState(null);
  const t = UI_TEXT[lang] || UI_TEXT.en;

  const handleTransfer=(data)=>{ setTransferData(data); setActive("tool2"); };
  const handleResetAll=()=>{ setTool1Report(null); setTool2Report(null); setTool3Report(null); setTransferData(null); setActive("dashboard"); };

  const navItems=[
    {id:"dashboard",label:t.dashboard},
    {id:"tool1",label:t.tool1,done:!!tool1Report},
    {id:"tool2",label:t.tool2,done:!!tool2Report},
    {id:"tool3",label:t.tool3,done:!!tool3Report},
  ];

  return (
    <div className="root">
      <style>{css}</style>
      <div className="hdr">
        <div className="hdr-row1">
          <div className="hdr-left">
            <div className="logo-mark"><div className="ld"/><div className="lh"/><div className="lh"/><div className="ld"/></div>
            <div className="hdr-name">AdSuite.AI</div>
            <div className="hdr-sep"/>
            <div className="hdr-sub">{t.tagline}</div>
          </div>
          <div className="hdr-right">
            <div className="lang-label">{t.langLabel}:</div>
          </div>
        </div>
        <div className="hdr-row2">
          <div className="lang-bar">
            {LANGUAGES.map(l=><button key={l.code} className={`lang-btn${lang===l.code?" active":""}`} onClick={()=>setLang(l.code)} title={l.name}>{l.label}</button>)}
          </div>
        </div>
      </div>
      <div className="nav">
        {navItems.map(item=>(
          <button key={item.id} className={`nav-btn${active===item.id?" active":""}${item.done?" has-data":""}`} onClick={()=>setActive(item.id)}>
            {item.label}{item.done&&<span className="nav-dot"/>}
          </button>
        ))}
      </div>
      <div className="main">
        {active==="dashboard"&&<Dashboard t={t} tool1Done={!!tool1Report} tool2Done={!!tool2Report} tool3Done={!!tool3Report} onSelect={setActive} onResetAll={handleResetAll}/>}
        {active==="tool1"&&<Tool1 lang={lang} t={t} onTransfer={handleTransfer}/>}
        {active==="tool2"&&<Tool2 lang={lang} t={t} transferredData={transferData} onClearTransfer={()=>setTransferData(null)}/>}
        {active==="tool3"&&<Tool3 lang={lang} t={t}/>}
      </div>
    </div>
  );
}
