# SIRE2Inspector — Oturum Kaydı (Session Log)

> Bu dosya, projenin güncel durumunu ve "kaldığımız yeri" özetler.
> Konum: `/home/oguz/Hermes/SIRE2Inspector/`
> Son güncelleme: 2026-07-24 (Kaptan ile çalışma oturumu)

---

## 1. Proje Dosya Yapısı

```
SIRE2Inspector/
├── index.html          # Ana sayfa: header, rank-nav, dept-nav, tab'lar, modal'lar
├── css/style.css       # Tema değişkenleri, accordion, item, vetting stilleri
├── js/
│   ├── app.js          # Render mantığı: renderContent, renderVetting, switchTab, openQuiz, toggleLang
│   ├── data.js         # sireData (100 madde), quizData→mcqData (86 soru), vettingQA (128 soru + yanıt + ref)
│   └── quiz.js         # mcqData (86 soru), QUIZ_SIZE=20 rastgele alt-küme
├── VettingQuestionsFromVariousInspector.md   # KAYNAK: gerçek vetting denetim debrief'i
├── DESIGN.md           # Tasarım notları
└── SESSION_LOG.md      # BU DOSYA
```

**Çalıştırma:** `cd /home/oguz/Hermes/SIRE2Inspector && python3 -m http.server 8123`
Sonra tarayıcı: `http://localhost:8123/index.html`

---

## 2. Tamamlanan Özellikler (DOĞRULANDI)

### A. Kontrol Listesi (SIRE 2.0)
- ✅ **100 madde** — 10 bölüm (sireData), her madde TR+EN
- ✅ Her madde: `std` (standart), `doc` (kanıt), `pit` (tuzak) detayları
- ✅ **Madde no'su başta**: `c1_1`, `c8_10` gibi rozet (`item-no` class)
- ✅ **Kaptan hepsini görür**: `renderContent`'te `(activeRank === 'Master') ? sireData.slice()` — rütbe filtresi atlanır
- ✅ Her maddeye `dept` alanı: deck/engine/cargo/nav/safety/crew

### B. Departman Filtresi
- ✅ Header'da "Departman:" combobox (Tümü/Güverte/Makine/Kargo/Seyir/Emniyet/Mürettebat)
- ✅ `selectDept()` + `activeDept` global state

### C. Sınav Modu (Quiz)
- ✅ **86 soru** (mcqData), her biri TR+EN, 4 şık, doğru cevap + açıklama
- ✅ **Her açılışta farklı**: `openQuiz()` QUIZ_SIZE=20 rastgele alt-küme (shuffleArray)
- ✅ Zamanlı sınav, anında skor + geri bildirim

### D. Vetting Soruları (YENİ — bu oturumda tamamlandı)
- ✅ **9 kategori**: CCR, Deck Rounds, Deck Crew, Bridge, 2/O Interview, Cargo, Engine, Nav Rounds, Ch.Off
- ✅ **128 soru** — `VettingQuestionsFromVariousInspector.md` kaynağından
- ✅ **Accordion yapısı**: `<details class="vetting-item">` — her soru tıklanınca açılır
- ✅ Her soruda **model yanıt** (`ans.en`/`ans.tr`) + **Kural/Referans** (`ref`: SOLAS, MARPOL I/II/VI, IBC, ISGOTT, OCIMF, STCW, ISPS, SIGTTO vb.)
- ✅ TR/EN dil değişiminde accordion yeniden render (`toggleLang` → `renderVetting`)
- ✅ Sekme: "Vetting Soruları" (index.html, ref e20)

### D2. CDI Inspection (CDI-TVIQ) — YENİ
- ✅ **7 kategori**: Tank Temizliği, İnert Gaz/Azot, Kargo Tutma/Kaplamalar, Havalandırma/P-V, İzleme/Ölçüm, Kargo Pompaları/Borda, Emniyet Yönetimi
- ✅ **16 soru** — `js/cdi.js` (`cdiData`), M/T ADA 5707 kimya tankeri bağlamında
- ✅ Aynı accordion deseni: `renderCdi()` → `renderAccordionGroups(cdiData,...)`
- ✅ Her soruda model yanıt (`ans`) + referans (`ref`: MARPOL Ek II, IBC Kod, SOLAS, ISGOTT, SIGTTO vb.)
- ✅ Sekme: "CDI Denetimi" (index.html e21)

### D3. VPQ Kitapçığı (Vessel Particulars Questionnaire) — YENİ
- ✅ **6 kategori**: Genel Özellikler, Boyutlar/Tonajlar, Tank Kaplamaları, Havalandırma/P-V, Kargo Pompaları/Manifold, Ölçüm/İzleme
- ✅ **12 madde** — `js/cdi.js` (`vpqData`), gemi özellikleri (DWT 5707, M/T ADA)
- ✅ Aynı accordion deseni: `renderVpq()` → `renderAccordionGroups(vpqData,...)`
- ✅ Sekme: "VPQ Kitapçığı" (index.html e22)

### E. Dil & UI
- ✅ TR/EN toggle (langDict), welcome çevirisi düzeltildi
- ✅ Chief Officer etiketi "Baş Zabit (C/O)"
- ✅ Modal popup CSS düzeltmesi (`.modal[hidden]{display:none!important}`)
- ✅ **Uygulama adı değişti**: "SIRE 2.0 Hazırlık Kılavuzu" → **"Vetting Inspector"** (title, header, subtitle "SIRE 2.0 · CDI · VPQ Denetim Hazırlık Aracı")
- ✅ Stat kartları 5→7'ye çıkarıldı: CDI Denetimi (teal) + VPQ Kitapçığı (indigo) eklendi
- ✅ ADDITIVE mimari: CDI/VPQ verisi ayrı `js/cdi.js` modülünde (data.js/library.js dokunulmadı)

**ÖNEMLİ NOT (switchTab hatası — 2026-07-28 düzeltildi):**
- CDI/VPQ branch'leri önce `toggleLang` ve `updateBreadcrumb`'a eklenmiş ama `switchTab` fonksiyonuna eklenmemişti → sekme tıklayınca içerik boş geliyordu.
- Düzeltme: `switchTab` içine `if (tabId === 'cdi') { renderCdi(); return; }` ve `if (tabId === 'vpq') { renderVpq(); return; }` eklendi.
- Bu yüzden CDI/VPQ eklerken HER ZAMAN üç yeri birden güncelle: `switchTab`, `toggleLang`, `updateBreadcrumb`.

---

## 3. Doğrulama Durumu

- **Syntax:** `node --check` app.js / data.js / quiz.js / cdi.js → OK
- **Tarayıcı canlı test (2026-07-28):** 
  - İsim "Vetting Inspector" ✓, 2 yeni sekme (CDI Denetimi, VPQ Kitapçığı) görünüyor ✓
  - CDI: 7 kategori / 16 soru, accordion açılınca yanıt+ref ✓
  - VPQ: 6 kategori / 12 madde, accordion açılınca yanıt+ref (M/T ADA detayları) ✓
  - TR→EN dil değişimi CDI/VPQ'da çalışıyor ✓
  - Stat kartları 7'ye çıktı: "16 CDI Inspection" + "12 VPQ Booklet" ✓
  - Orijinal Vetting bozulmadı: 9 kategori / 128 soru ✓

**ÖNEMLİ NOT (geçmiş hata):** `data.js`'te vettingQA **JSON formatında** yazılır (`"id":"v_ccr"` değil `id:"v_ccr"`).
Yanlış grep: `grep 'id:"v_'` → 0 döndürür (ALDATICI).
Doğru grep: `grep '"id":"v_'` veya Node ile `vettingQA.length`.

---

## 4. KALINAN YER / DEVAM EDİLECEKLER

### ⏳ Bekleyen (Kaptan istedi ama henüz yapılmadı)
1. **ICE Soruları** (Inspector Concerns/Experience) — Kaptan ilk turda istedi, eklenmedi.
   - Plan: `iceData` dizisi + "ICE Soruları" sekmesi, vetting benzeri accordion.
2. ~~Gerçek SIRE 2.0 kütüphane parse~~ ✅ 2026-07-24: **Soru Kütüphanesi (SQL) sekmesi eklendi**
   - Kaynak: `İndirilenler/SIRE_2.0_Full_Question_Library.md` (ekli library) → `js/library.js`
   - **101 soru / 9 bölüm / 26 alt-bölüm**, her soru tip kodlu (C/R1/R2/CD/CP), TR+EN
   - Dağılım: Çekirdek 37, R1 30, R2 21, Koşullu 13
   - Tip filtre çubuğu (Tümü/C/R1/R2/CD/CP), renkli tip rozetleri (css .lt-*)
   - ADDITIVE: yeni `js/library.js` modülü + app.js renderLibrary/switchTab/toggleLang hook + index.html sekme & script + style.css .lib-* stilleri. Eski sekmeler (Kontrol 100, Vetting 128) bozulmadı — tarayıcıda doğrulandı.
   - NOT: PDF (713 sf resmi Part 1) parse edilmedi; temiz .md özet kullanıldı.
3. **CargoOptimizer'a Stabilite Modülleri** — Kaptan sordu, hangi modülle başlayalım kararı bekliyor:
   - Seçenek A: **Sounding↔Ullage çevirici** (en pratik, terminalde her gün kullanılır)
   - Seçenek B: **GM/trim Stability paneli**
   - Diğer: Damage Stability, Termal Expansion (VCF/GSV→NSV 15°C)

### ✅ CargoOptimizerAda (ayrı proje, önceki turda bitmiş)
- 10 tema (night, day, glass, matrix, orange, navy, crimson, amber, violet, mono)
- Renkli temalarda **zemin siyah**, header'da ⚙ → Appearance modal
- Konum: `/home/oguz/Hermes/CargoOptimizerAda/`

---

## 5. Kullanım Notları (Kaptan için)

- Tüm edit'ler `/home/oguz/Hermes/` altında (orijinal kaynak `~/Antigravity_Projects/` TOUCH edilmez)
- Kaptan Türkçe konuşur, yanıtlar Türkçe olmalı
- Background'da işleri yürüt, sadece sonucu bildir (Kaptan tercihi)
- Creative UI işlerinde test/linter'ı Kaptan beğenene kadar çalıştırma (kural)

---

## 6. Son Komutlar (referans)

```bash
# Sunucu başlat
cd /home/oguz/Hermes/SIRE2Inspector && python3 -m http.server 8123

# Syntax kontrol
cd /home/oguz/Hermes/SIRE2Inspector/js && node --check app.js && node --check data.js && node --check quiz.js

# Vetting soru sayısı kontrol (DOĞRU pattern)
grep -c '"id":"v_' data.js          # 9 kategori
node -e "const fs=require('fs');..." # 128 soru detaylı
```
