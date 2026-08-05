/* ===================== CDI — CHEMICAL DISTRIBUTION INSTITUTE =====================
 * CDI Inspection (CDI Tanker Vessel Inspection Questionnaire, CDI-TVIQ) ve
 * VPQ (Vessel Particulars Questionnaire) eğitim materyali.
 * Kimya tankeri (M/T ADA 5707, 5707 DWT) bağlamında hazırlanmıştır.
 * CDI-TVIQ kapsamı: tank temizliği, inert gaz/azot, kargo tank kaplamaları,
 * havalandırma / P-V vanaları, izleme / ölçüm, kargo pompaları, IBC Kod uyumu.
 *
 * Yapı: cdiData[] ve vpqData[] — her biri { id, en, tr, items:[{en,tr,ans,ref}] }
 * (vettingQA ile aynı accordion deseni)
 */

/* ---------- CDI DENETİM SORULARI (CDI-TVIQ 10.5 Kapsamı) ---------- */
const cdiData = [
  { id:"cdi_cert", en:"Chapter 2: Certification & Documentation", tr:"Bölüm 2: Sertifikasyon & Dokümantasyon",
    items:[
      { en:"Are all statutory certificates, including the Certificate of Fitness (CoF) or NLS Certificate, valid and free of outstanding conditions?",
        tr:"Uygunluk Sertifikası (CoF) veya NLS Sertifikası dahil tüm yasal sertifikalar geçerli mi ve bekleyen bir şart (condition) var mı?",
        ans:{ en:"Yes, CoF and NLS are valid. Product list attached to the CoF matches the cargo being carried. No outstanding conditions of class.",
              tr:"Evet, CoF ve NLS geçerli. CoF'e ekli ürün listesi taşınan kargoyla eşleşmektedir. Bekleyen bir klas şartı yoktur." },
        ref:"CDI VIQ 10.5 - Sec 2.1; IBC Code" },
      { en:"Is the Procedures and Arrangements (P&A) Manual approved and written in a language understood by the officers?",
        tr:"Prosedürler ve Düzenlemeler (P&A) El Kitabı onaylı mı ve zabitlerin anladığı bir dilde mi yazılmış?",
        ans:{ en:"P&A manual is Class approved, available in English (working language). Cargo record book (CRB) entries accurately reflect P&A procedures.",
              tr:"P&A el kitabı Klas onaylı, İngilizce (çalışma dili) olarak mevcut. Kargo kayıt defteri (CRB) kayıtları P&A prosedürlerini tam yansıtmaktadır." },
        ref:"CDI VIQ 10.5 - Sec 2.2; MARPOL Annex II Reg. 14" }
    ] },
  { id:"cdi_crew", en:"Chapter 3: Crew Management", tr:"Bölüm 3: Mürettebat Yönetimi",
    items:[
      { en:"Do the Master, Chief Engineer, Chief Officer and Second Engineer have specialized training for chemical tankers (Advanced Chemical Tanker Operations)?",
        tr:"Kaptan, Başmühendis, 2. Kaptan (C/O) ve 2. Mühendisin kimya tankerleri için uzmanlık eğitimi (İleri Kimyasal Tanker Operasyonları) var mı?",
        ans:{ en:"All top 4 officers hold STCW V/1-1-3 Advanced Chemical Tanker endorsements. Records of familiarization with specific cargo hazards are maintained.",
              tr:"Üst 4 zabitin tamamı STCW V/1-1-3 İleri Kimyasal Tanker onaylarına sahiptir. Spesifik kargo tehlikeleriyle ilgili aşinalık kayıtları tutulmaktadır." },
        ref:"CDI VIQ 10.5 - Sec 3.1; STCW V/1-1" },
      { en:"Is there a formal company policy regarding rest periods, and are records accurately maintained to prevent fatigue?",
        tr:"Dinlenme sürelerine ilişkin resmi bir şirket politikası var mı ve yorgunluğu önlemek için kayıtlar doğru tutuluyor mu?",
        ans:{ en:"Rest hour records are maintained digitally; non-conformances are reported to the DPA. Watchkeeping schedule is posted.",
              tr:"Dinlenme saati kayıtları dijital olarak tutulmaktadır; uygunsuzluklar DPA'ye raporlanır. Vardiya çizelgesi asılıdır." },
        ref:"CDI VIQ 10.5 - Sec 3.3; MLC 2006; STCW VIII/1" }
    ] },
  { id:"cdi_nav", en:"Chapter 4: Navigation", tr:"Bölüm 4: Seyir",
    items:[
      { en:"Is the ECDIS configured correctly with appropriate safety settings (Safety Depth, Safety Contour) for the current phase of the voyage?",
        tr:"ECDIS, mevcut sefer aşaması için uygun emniyet ayarlarıyla (Emniyet Derinliği, Emniyet Konturu) doğru şekilde yapılandırılmış mı?",
        ans:{ en:"Safety settings are calculated based on dynamic draft and UKC policy. Settings are logged in the passage plan and verified by the Master.",
              tr:"Emniyet ayarları dinamik draft ve UKC politikasına göre hesaplanır. Ayarlar sefer planına kaydedilir ve Kaptan tarafından doğrulanır." },
        ref:"CDI VIQ 10.5 - Sec 4.2; ECDIS Guidance" }
    ] },
  { id:"cdi_safety", en:"Chapter 5: Safety and Security", tr:"Bölüm 5: Emniyet ve Güvenlik",
    items:[
      { en:"Are personal gas monitors (carrying multi-gas and specific toxic sensors) provided to crew entering cargo areas?",
        tr:"Kargo alanlarına giren mürettebata kişisel gaz monitörleri (çoklu gaz ve özel toksik sensörler taşıyan) sağlanıyor mu?",
        ans:{ en:"Crew wear personal 4-gas monitors. Additional toxic tubes/sensors (e.g., Benzene) are available per cargo SDS.",
              tr:"Mürettebat kişisel 4'lü gaz monitörü takar. Kargo SDS'sine göre ilave toksik tüpler/sensörler (örn. Benzen) mevcuttur." },
        ref:"CDI VIQ 10.5 - Sec 5.1; ISGOTT Ch. 16" },
      { en:"Are Enclosed Space Entry permits properly completed, including risk assessment and continuous atmosphere monitoring?",
        tr:"Kapalı Alanlara Giriş izinleri, risk değerlendirmesi ve sürekli atmosfer izlemesi dahil olmak üzere düzgün bir şekilde doldurulmuş mu?",
        ans:{ en:"Permit includes pre-entry and continuous monitoring. Standby person is stationed at the entrance with proper rescue equipment.",
              tr:"İzin, giriş öncesi ve sürekli izlemeyi içerir. Gözlemci uygun kurtarma ekipmanıyla girişte hazır bekler." },
        ref:"CDI VIQ 10.5 - Sec 5.3; IMO A.1050(27)" }
    ] },
  { id:"cdi_poll", en:"Chapter 7: Pollution Prevention", tr:"Bölüm 7: Kirliliği Önleme",
    items:[
      { en:"Is the Oily Water Separator (OWS) functioning correctly, and are 15 ppm alarm tests recorded in the Oil Record Book (ORB)?",
        tr:"Yağlı Su Ayırıcı (OWS) doğru çalışıyor mu ve 15 ppm alarm testleri Yağ Kayıt Defterine (ORB) kaydediliyor mu?",
        ans:{ en:"OWS tested during inspection. Recirculation line is functional. ORB Part I is accurately filled and signed by C/E and Master.",
              tr:"OWS denetim sırasında test edildi. Resirkülasyon hattı işlevseldir. ORB Bölüm I, Başmühendis ve Kaptan tarafından doğru şekilde doldurulup imzalanmıştır." },
        ref:"CDI VIQ 10.5 - Sec 7.1; MARPOL Annex I" },
      { en:"Are cargo tank washings categorized (X, Y, Z, OS) disposed of strictly according to MARPOL Annex II and recorded in the CRB?",
        tr:"Kategorize edilmiş (X, Y, Z, OS) kargo tankı yıkama suları MARPOL Ek II'ye sıkı sıkıya bağlı kalınarak bertaraf ediliyor ve CRB'ye kaydediliyor mu?",
        ans:{ en:"Pre-wash requirements for Category X and high-viscosity Y cargoes are strictly followed. Discharge to shore reception facilities is documented.",
              tr:"Kategori X ve yüksek viskoziteli Y kargoları için ön yıkama (pre-wash) gerekliliklerine kesinlikle uyulmaktadır. Sahil alım tesislerine deşarj belgelenmiştir." },
        ref:"CDI VIQ 10.5 - Sec 7.2; MARPOL Annex II" }
    ] },
  { id:"cdi_cargo", en:"Chapter 8: Cargo Operations for Chemical Tankers", tr:"Bölüm 8: Kimyasal Tanker Kargo Operasyonları",
    items:[
      { en:"Is the Coating Compatibility Matrix available, and has it been verified for the current cargo (e.g., maximum temperature, concentration)?",
        tr:"Kaplama Uyumluluk Matrisi mevcut mu ve mevcut kargo için doğrulanmış mı (örn. maksimum sıcaklık, konsantrasyon)?",
        ans:{ en:"Coating matrix from the paint manufacturer is available. Cargo SDS is cross-checked against matrix limits (temp, concentration, curing time) prior to loading.",
              tr:"Boya üreticisinin kaplama matrisi mevcuttur. Yükleme öncesi Kargo SDS'i matris sınırlarına (sıcaklık, konsantrasyon, kürlenme süresi) göre çapraz kontrol edilir." },
        ref:"CDI VIQ 10.5 - Sec 8.1; IBC Code 4.1.2" },
      { en:"How is the oxygen content verified and maintained below 8% in tanks requiring inert gas / nitrogen padding?",
        tr:"İnert gaz / azot yastıklaması gerektiren tanklarda oksijen içeriği nasıl doğrulanır ve %8'in altında tutulur?",
        ans:{ en:"Nitrogen supplied from fixed plant. O2 monitored by portable meter during voyage, maintained <8% (or cargo specific limit) and recorded in IG log.",
              tr:"Sabit tesisten sağlanan azot. Sefer sırasında taşınabilir metre ile O2 izlenir, <%8 (veya kargoya özel limit) tutulur ve IG kaydına işlenir." },
        ref:"CDI VIQ 10.5 - Sec 8.4; IBC Code 11.4" },
      { en:"Are cargo pump stripping efficiencies verified to meet the IBC Code residual quantity limits?",
        tr:"Kargo pompası sıyırma (stripping) verimliliklerinin IBC Kodu kalıntı miktar limitlerini karşıladığı doğrulanmış mı?",
        ans:{ en:"Performance testing of stripping system is documented in P&A Manual. Actual stripping efficiency is monitored during stripping operations.",
              tr:"Sıyırma sisteminin performans testi P&A El Kitabında belgelenmiştir. Sıyırma operasyonları sırasında fiili sıyırma verimliliği izlenir." },
        ref:"CDI VIQ 10.5 - Sec 8.6; IBC Code 10" },
      { en:"Are independent tank high-level alarms and overflow control sensors separate from the primary gauging system?",
        tr:"Bağımsız tank yüksek seviye alarmları ve taşma kontrol sensörleri birincil ölçüm sisteminden ayrı mı?",
        ans:{ en:"Yes, independent high-high level alarm (e.g., 98%) operates separately from the main radar/float gauge (IBC 8.2). Tested prior to loading.",
              tr:"Evet, bağımsız yüksek-yüksek seviye alarmı (örn. %98) ana radar/şamandıra ölçerden ayrı çalışır (IBC 8.2). Yükleme öncesi test edilir." },
        ref:"CDI VIQ 10.5 - Sec 8.8; IBC Code 8.2" }
    ] },
  { id:"cdi_er", en:"Chapter 9: Engine Room Operations", tr:"Bölüm 9: Makine Dairesi Operasyonları",
    items:[
      { en:"Are the quick closing valves for fuel oil tanks operational and regularly tested?",
        tr:"Yakıt tankları için çabuk kapama valfleri operasyonel mi ve düzenli olarak test ediliyor mu?",
        ans:{ en:"Tested regularly per PMS. Wires are free of tension and blockages. Chief Engineer maintains records of tests.",
              tr:"PMS'e göre düzenli test edilir. Teller gerginlikten ve engellerden arındırılmıştır. Başmühendis test kayıtlarını tutar." },
        ref:"CDI VIQ 10.5 - Sec 9.2; SOLAS II-2/4.2" }
    ] }
];

/* ---------- VPQ — VESSEL PARTICULARS QUESTIONNAIRE (son kitapçık) ---------- */
const vpqData = [
  { id:"vpq_gen", en:"General Particulars", tr:"Genel Özellikler",
    items:[
      { en:"Vessel name, IMO number, flag, port of registry and call sign.",
        tr:"Gemi adı, IMO numarası, bayrak, kayıt limanı ve çağrı işareti.",
        ans:{ en:"M/T ADA — IMO 9xxxxx7, flag Turkey, port of registry Istanbul, call sign TCADA. Verified against registry and radio licence.",
              tr:"M/T ADA — IMO 9xxxxx7, bayrak Türkiye, kayıt limanı İstanbul, çağrı işareti TCADA. Sicil ve telsiz ruhsatına karşı doğrulanır." },
        ref:"Registry; radio licence; DOC/CLC" },
      { en:"Year built, builder, classification society and current class notation.",
        tr:"İnşa yılı, inşa eden, klas kuruluşu ve güncel klas notasyonu.",
        ans:{ en:"Built 20xx, builder [yard], class [e.g. ABS/LR/DNV] with notation +100A1 chemical/oil tanker, ESP. Class status report current, no outstanding conditions.",
              tr:"İnşa 20xx, inşa eden [tersane], klas [örn. ABS/LR/DNV] notasyon +100A1 kimya/yağ tankeri, ESP. Klas durum raporu güncel, bekleyen şart yok." },
        ref:"Class status report; builder certificate" }
    ] },
  { id:"vpq_dim", en:"Dimensions & Tonnages", tr:"Boyutlar & Tonajlar",
    items:[
      { en:"Length overall, breadth, summer draft, deadweight (DWT) and gross tonnage.",
        tr:"Boy uzunluğu, genişlik, yaz draftı, deadweight (DWT) ve gross tonaj.",
        ans:{ en:"LOA ~115 m, breadth ~17 m, summer draft ~8.5 m, DWT 5707, GT ~4000. Figures reconciled with the Load Line and International Tonnage certificates.",
              tr:"LOA ~115 m, genişlik ~17 m, yaz draftı ~8.5 m, DWT 5707, GT ~4000. Değerler Yükleme Hattı ve Uluslararası Tonaj sertifikalarıyla uzlaştırılır." },
        ref:"International Tonnage Certificate; Load Line Certificate" },
      { en:"Number of cargo tanks, total cargo capacity and slop tank capacity.",
        tr:"Kargo tankı sayısı, toplam kargo kapasitesi ve slop tankı kapasitesi.",
        ans:{ en:"[N] stainless/coated cargo tanks, total ~6000 m³ at 98% capacity; dedicated slop tank(s) ~[x] m³, segregated from cargo.",
              tr:"[N] paslanmaz/kaplamalı kargo tankı, %98 kapasiteyle toplam ~6000 m³; kargo'dan ayrık adanmış slop tank(lar)ı ~[x] m³." },
        ref:"Capacity plan; Stability Booklet" }
    ] },
  { id:"vpq_coat", en:"Tank Coatings & Linings", tr:"Tank Kaplamaları & Astarlar",
    items:[
      { en:"Coating type per tank, manufacturer, cure status and applicable cargo groups.",
        tr:"Tank başına kaplama tipi, üretici, kür durumu ve uygulanabilir kargo grupları.",
        ans:{ en:"Epoxy / phenolic (or zinc-silicate) per tank; maker [e.g. Jotun/Hempel]; fully cured; compatible with IBC Groups II/III and listed acids/caustics per Coating Matrix.",
              tr:"Tank başına epoksi / fenolik (veya çinko-silikat); üretici [örn. Jotun/Hempel]; tam kür; Kaplama Matrisi'ne göre IBC Grupları II/III ve listeli asitler/kostiklerle uyumlu." },
        ref:"Coating Compatibility Matrix; coating datasheet" },
      { en:"Tank heating coils — medium, max temperature and coating compatibility.",
        tr:"Tank ısıtma bobinleri — ortam, maksimum sıcaklık ve kaplama uyumluluğu.",
        ans:{ en:"Heating coils (if fitted) use thermal oil / steam; max cargo temp per IBC; coil material compatible with coating and cargo to avoid galvanic/chemical attack.",
              tr:"Isıtma bobinleri (varsa) termal yağ / buhar kullanır; IBC'ye göre maks. kargo sıcaklığı; bobin malzemesi galvanik/kimyasal saldırıyı önlemek için kaplama ve kargo ile uyumlu." },
        ref:"IBC Code 6.4; heating-coil spec" }
    ] },
  { id:"vpq_pv", en:"Venting & P/V Valves", tr:"Havalandırma & P/V Vanaları",
    items:[
      { en:"P/V valve type, set pressures and last calibration date per tank.",
        tr:"P/V vana tipi, ayar basınçları ve tank başına son kalibrasyon tarihi.",
        ans:{ en:"High-velocity PV valves, set +ve [x] mbar / −ve [y] mbar per tank design; function test every 3 months, calibration annually — records available.",
              tr:"Yüksek hızlı PV vanaları, tank tasarımına göre ayar +[x] mbar / −[y] mbar; 3 ayda bir fonksiyon testi, yıllık kalibrasyon — kayıtlar mevcut." },
        ref:"OCIMF PV Valve Guide; test records" },
      { en:"Inert gas / nitrogen system details and O2 analyser calibration.",
        tr:"İnert gaz / azot sistemi detayları ve O2 analizörü kalibrasyonu.",
        ans:{ en:"Nitrogen inerting with fixed plant; O2 analyser calibrated within 6–12 months; inert line and mast riser details listed in VPQ Part 5.",
              tr:"Sabit tesisle azot inertleme; O2 analizörü 6–12 ay içinde kalibre; inert hat ve mast riser detayları VPQ Bölüm 5'te listeli." },
        ref:"IBC Code 11; analyser cert" }
    ] },
  { id:"vpq_pump", en:"Cargo Pumps & Manifold", tr:"Kargo Pompaları & Manifold",
    items:[
      { en:"Cargo pump type, capacity per pump, stripping rate and relief setting.",
        tr:"Kargo pompa tipi, pompa başına kapasite, sıyırma hızı ve emniyet ventili ayarı.",
        ans:{ en:"Hydraulic / deepwell cargo pumps, ~[x] m³/h each; stripping ~[y] m³/h; relief valves set to pump/line MAWP; pump curves posted.",
              tr:"Hidrolik / derin kuyu kargo pompaları, her biri ~[x] m³/sa; sıyırma ~[y] m³/sa; emniyet ventilleri pompa/hat MAWP'sine ayarlı; pompa eğrileri asılı." },
        ref:"IBC Code 10; pump maker spec" },
      { en:"Manifold size, number of branches, vapor return connection and hose-handling crane.",
        tr:"Manifold boyutu, kol sayısı, buhar iade bağlantısı ve hortum elleçleme vinci.",
        ans:{ en:"Manifold [size]\" with [n] branches + vapour return; hose-handling crane SWL [x] t; compatible with terminal ERC/ERC-D fittings.",
              tr:"Manifold [boyut]\" [n] kol + buhar iade; hortum elleçleme vinci SWL [x] t; terminal ERC/ERC-D bağlantılarıyla uyumlu." },
        ref:"OCIMF mooring/ERC; manifold plan" }
    ] },
  { id:"vpq_gauge", en:"Gauging & Monitoring", tr:"Ölçüm & İzleme",
    items:[
      { en:"Closed gauging system type, temperature sensors and high-level alarm independence.",
        tr:"Kapalı ölçüm sistemi tipi, sıcaklık sensörleri ve yüksek seviye alarmının bağımsızlığı.",
        ans:{ en:"Servo/radar closed gauging with vapour-tight glands; per-tank temp sensors; independent high-high alarm + auto shut-off separate from gauge (IBC 8.2).",
              tr:"Buhar sızdırmaz rakorlu servo/radar kapalı ölçüm; tank başına sıcaklık sensörleri; ölçümden ayrı bağımsız yüksek-yüksek alarm + otomatik kapanma (IBC 8.2)." },
        ref:"IBC Code 8.2 / 13; gauge cert" },
      { en:"Gas detection — fixed hydrocarbon/toxic (H2S, CO, CO2) and portable meters.",
        tr:"Gaz tespiti — sabit hidrokarbon/toksik (H2S, CO, CO2) ve taşınabilir metreler.",
        ans:{ en:"Fixed flammable + H2S/toxic detection in pump-room/CCR; portable 4-gas + CO2 (Draeger) tubes; calibration and bump-test records current.",
              tr:"Pompa dairesi/KKO'da sabit yanabilir + H2S/toksik tespit; taşınabilir 4-gaz + CO2 (Draeger) tüpleri; kalibrasyon ve bump-test kayıtları güncel." },
        ref:"IBC Code 13; SOLAS II-1/3-3; ISGOTT" }
    ] }
];
