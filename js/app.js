let isEn = false;            // default Turkish
let activeRank = null;
let activeTab = 'checklist';
let activeDept = 'all';      // all | deck | engine | cargo | nav | safety | crew
let stateData = JSON.parse(localStorage.getItem("sireState4")) || {};

const pifList = [
  { n:1, tr:"Görevin güvenlik açısından kritikliğinin farkında olma", en:"Recognition of safety criticality of the task" },
  { n:2, tr:"Prosedürlerin kullanımına dair âdet ve uygulama", en:"Custom and practice surrounding use of procedures" },
  { n:3, tr:"Prosedürlere erişilebilirlik, fayda, anlaşılırlık ve doğruluk", en:"Procedures accessible, helpful, understood and accurate" },
  { n:4, tr:"Takım dinamiği, iletişim ve diğerleriyle koordinasyon", en:"Team dynamics, communications and coordination" },
  { n:5, tr:"Stres, iş yükü, yorgunluk, zaman kısıtları", en:"Stress, workload, fatigue, time constraints" },
  { n:6, tr:"Morale, motivasyon, gerginlik", en:"Morale, motivation, nervousness" },
  { n:7, tr:"Çalışma yeri ergonomisi (işaretler, araçlar, yerleşim, gürültü, ışık, ısı)", en:"Workplace ergonomics (signage, tools, layout, noise, light, heat)" },
  { n:8, tr:"İnsan-Makine Arayüzü (kumandalar, alarmlar)", en:"Human-Machine Interface (controls, alarms)" },
  { n:9, tr:"Öğrenme ve uygulama fırsatı", en:"Opportunity to learn and practice" }
];

const langDict = {
    en: {
        subtitle:"SIRE 2.0 · CDI · VPQ Inspection Readiness & Training Tool",
        rankNav:"Select your rank:",
        prompt:"Please select a rank above to begin.",
        overall:"Overall Readiness",
        l_0:"Not Started", l_1:"Attention", l_2:"Evidence Ready", l_3:"Verified",
        std:"Standard:", doc:"Evidence:", pit:"Pitfall:",
        notes:"Notes / corrective action…",
        dashSub:"Inspection readiness status",
        pifTitle:"Human Factors — 9 Performance Influencing Factors (PIFs)",
        pifIntro:"SIRE 2.0 uses nine standard PIFs to understand the reason for substandard performance. The aim is not to blame but to find the root cause. A 'Not as expected' crew rating must be supported by one of these PIFs.",
        quizAgain:"Try Again", quizClose:"Close",
        simops:"SIMOPS", highrisk:"High Risk",
        welcomeTitle:"Effective SIRE 2.0 preparation",
        welcomeBody:"This tool helps you prepare realistically for the OCIMF SIRE 2.0 inspection with a 10-chapter checklist, SIMOPS and high-risk topics, the nine Human Factors (PIF) guide, and an explainable 30-question exam.",
        welcomeSteps:["Select your <strong>rank</strong> above — items relevant to you will be listed.",
            "Review each item, update its <strong>status by clicking</strong>, and add your corrective notes.",
            "Learn the nine <strong>Human Factors</strong> (PIF) from the tab — it is the heart of SIRE 2.0.",
            "Test your knowledge in <strong>Exam Mode</strong>; every question has an explanation."],
        welcomeNote:"Note: Content is based on the OCIMF SIRE 2.0 Question Library, Programme Introduction and Guidance v1.0 and Human Factors guidance. Official source: "
    },
    tr: {
        subtitle:"SIRE 2.0 · CDI · VPQ Denetim Hazırlık Aracı",
        rankNav:"Rütbenizi seçin:",
        prompt:"Başlamak için yukarıdan bir rütbe seçin.",
        overall:"Genel Hazırlık",
        l_0:"Başlanmadı", l_1:"Dikkat", l_2:"Kanıt Hazır", l_3:"Doğrulandı",
        std:"Standart:", doc:"Kanıt:", pit:"Tuzak:",
        notes:"Notlar / düzeltici faaliyet…",
        dashSub:"Denetim hazırlık durumu",
        pifTitle:"İnsan Faktörleri — 9 Performansı Etkileyen Faktör (PIF)",
        pifIntro:"SIRE 2.0, yetersiz performansın nedenini anlamak için dokuz standart PIF'i kullanır. Amaç suçlamak değil, kök nedeni bulmaktır. Bir mürettebata 'Beklenildiği gibi değil' denildiğinde, rapor bu PIF'lerden biriyle desteklenmelidir.",
        quizAgain:"Tekrar Dene", quizClose:"Kapat",
        simops:"SIMOPS", highrisk:"Yüksek Risk",
        welcomeTitle:"SIRE 2.0'a etkili hazırlık",
        welcomeBody:"Bu araç, OCIMF SIRE 2.0 denetimine gerçekçi bir şekilde hazırlanmanız için 10 bölümlük kontrol listesi, SIMOPS ve yüksek risk başlıkları, dokuz İnsan Faktörü (PIF) rehberi ve açıklanabilir 30 soruluk sınav içerir.",
        welcomeSteps:["Yukarıdan <strong>rütbenizi</strong> seçin — size uygun maddeler listelenir.",
            "Her maddeyi inceleyin, durumunu <strong>tıklayarak</strong> güncelleyin ve düzeltici notlarınızı ekleyin.",
            "<strong>İnsan Faktörleri</strong> sekmesinden dokuz PIF'i öğrenin — SIRE 2.0'ın kalbidir.",
            "<strong>Sınav Modu</strong> ile bilginizi test edin; her sorunun açıklaması vardır."],
        welcomeNote:"Not: İçerik OCIMF SIRE 2.0 Soru Kütüphanesi, Programme Introduction & Guidance v1.0 ve İnsan Faktörleri rehberlerine dayanır. Resmi kaynak: "
    }
};

/* ---------- Language ---------- */
function toggleLang() {
    isEn = !isEn;
    document.getElementById("lang-btn").innerText = isEn ? "EN" : "TR";
    document.documentElement.lang = isEn ? "en" : "tr";
    applyTranslations();
    renderStatRow();
    const welcome = document.getElementById("welcome");
    if (activeTab === 'vetting') { renderVetting(); return; }
    if (activeTab === 'library') { renderLibrary(); return; }
    if (activeTab === 'cdi') { renderCdi(); return; }
    if (activeTab === 'vpq') { renderVpq(); return; }
    if (activeRank) {
        renderContent();
    } else if (welcome) {
        welcome.style.display = ""; // gizliyse tekrar göster ve çevirisini tazele
        applyTranslations();
    }
    if (!document.getElementById("pif-modal").hidden) renderPif();
}

function applyTranslations() {
    const l = isEn ? langDict.en : langDict.tr;
    document.getElementById("brand-subtitle").innerText = l.subtitle;
    document.getElementById("rank-nav-label").innerText = l.rankNav;
    document.getElementById("dash-sub").innerText = l.dashSub;
    document.getElementById("dash-pct-label").innerText = l.overall;
    // Welcome ekranını seçili dile çevir
    const welcome = document.getElementById("welcome");
    if (welcome) {
        welcome.querySelector("h2").innerText = l.welcomeTitle;
        welcome.querySelector("p").innerText = l.welcomeBody;
        const steps = welcome.querySelectorAll("ol.welcome-steps li");
        l.welcomeSteps.forEach((s, i) => { if (steps[i]) steps[i].innerHTML = s; });
        const note = welcome.querySelector("p.welcome-note");
        if (note) note.innerHTML = l.welcomeNote + '<a href="https://www.ocimf.org" target="_blank" rel="noopener">ocimf.org</a>';
    }
}

/* ---------- Rank & Tabs ---------- */
function selectRank(rank) {
    activeRank = rank;
    document.querySelectorAll(".rank-btn").forEach(b => b.classList.toggle("active", b.dataset.rank === rank));
    document.getElementById("dash").hidden = false;
    const welcome = document.getElementById("welcome");
    if (welcome) welcome.style.display = "none";
    document.getElementById("dash-rank").innerText = rankLabel(rank);
    renderStatRow();
    switchTab('checklist');
}

function rankLabel(rank) {
    const map = {
        "Master":"Kaptan", "Chief Officer":"Baş Zabit (C/O)", "Second Officer":"II. Zabit",
        "Third Officer":"III. Zabit", "Chief Engineer":"Baş Mühendis (C/E)", "Second Engineer":"II. Mühendis",
        "Third Engineer":"III. Mühendis", "Fourth Engineer":"IV. Mühendis"
    };
    return isEn ? rank : (map[rank] || rank);
}

function selectDept(dept) {
    activeDept = dept || 'all';
    if (activeRank) renderContent();
    else document.getElementById("dept-nav-label").innerText = isEn ? "Department:" : "Departman:";
}

function updateBreadcrumb(tabId) {
    const map = {
        checklist: [isEn?'Checklist':'Kontrol Listesi', isEn?'Checklist':'Kontrol Listesi'],
        simops:    ['SIMOPS','SIMOPS'],
        highrisk:  [isEn?'High Risk':'Yüksek Risk', isEn?'High Risk':'Yüksek Risk'],
        vetting:   [isEn?'Vetting Q&A':'Vetting Soruları', isEn?'Vetting':'Vetting'],
        cdi:       [isEn?'CDI Inspection':'CDI Denetimi', isEn?'CDI':'CDI'],
        vpq:       [isEn?'VPQ Booklet':'VPQ Kitapçığı', isEn?'VPQ':'VPQ'],
        library:   [isEn?'Question Library':'Soru Kütüphanesi', 'SQL']
    };
    const cur = document.getElementById("bc-cur");
    if (cur) cur.innerText = (map[tabId] ? map[tabId][0] : (isEn?'Dashboard':'Kontrol Paneli'));
}

function switchTab(tabId) {
    activeTab = tabId;
    updateBreadcrumb(tabId);
    document.querySelectorAll(".tab-btn").forEach(b => {
        if (b.dataset.tab) b.classList.toggle("active", b.dataset.tab === tabId);
    });
    if (tabId === 'vetting') { renderVetting(); return; }
    if (tabId === 'library') { renderLibrary(); return; }
    if (tabId === 'cdi') { renderCdi(); return; }
    if (tabId === 'vpq') { renderVpq(); return; }
    if (activeRank) renderContent();
    else {
        const c = document.getElementById("content-area");
        const l = isEn ? langDict.en : langDict.tr;
        c.innerHTML = '<p class="empty-tab">' + l.prompt + '</p>';
    }
}

/* ---------- Content Rendering ---------- */
function renderContent() {
    const c = document.getElementById("content-area");
    c.innerHTML = "";
    const l = isEn ? langDict.en : langDict.tr;

    if (!activeRank) {
        c.innerHTML = '<p class="empty-tab">' + l.prompt + '</p>';
        return;
    }

    let filtered = (activeRank === 'Master') ? sireData.slice() : sireData.filter(d => d.ranks.includes(activeRank));
    if (activeDept !== 'all') filtered = filtered.filter(d => d.dept === activeDept);
    if (activeTab === 'simops') filtered = filtered.filter(d => d.sim);
    if (activeTab === 'highrisk') filtered = filtered.filter(d => d.hr);

    if (activeTab === 'checklist') {
        chapters.forEach(ch => {
            const items = filtered.filter(d => d.ch === ch.id);
            if (items.length === 0) return;
            const pct = calculateProgress(items);
            const panel = document.createElement("div");
            panel.className = "chapter";
            panel.innerHTML = `
                <div class="chapter-head">
                    <h3>${isEn ? ch.en : ch.tr}</h3>
                    <div class="chapter-pct"><span>${pct}%</span>
                        <div class="chapter-bar"><div style="width:${pct}%"></div></div>
                    </div>
                </div>
                <div class="chapter-body">${items.map(it => itemHtml(it, l)).join("")}</div>`;
            c.appendChild(panel);
        });
        const note = document.createElement("p");
        note.className = "footer-note";
        note.innerText = "Kaynak: OCIMF SIRE 2.0 Question Library & Programme Introduction and Guidance v1.0.";
        c.appendChild(note);
    } else {
        const title = activeTab === 'simops' ? l.simops : l.highrisk;
        const panel = document.createElement("div");
        panel.className = "chapter";
        panel.innerHTML = `<div class="chapter-head"><h3>${title}</h3>
            <div class="chapter-pct"><span>${calculateProgress(filtered)}%</span></div></div>
            <div class="chapter-body">${filtered.length ? filtered.map(it => itemHtml(it, l)).join("") :
                '<p class="empty-tab">Bu rütbe için bu kategoride madde yok.</p>'}</div>`;
        c.appendChild(panel);
    }
    updateGlobalProgress();
}

/* ---------- Vetting Q&A (training material from real inspections) ---------- */
function renderVetting() {
    const c = document.getElementById("content-area");
    c.innerHTML = "";
    const l = isEn ? langDict.en : langDict.tr;
    const intro = document.createElement("div");
    intro.className = "vetting-intro";
    intro.innerHTML = '<h2>' + (isEn ? "Vetting — Questions Asked by Inspectors" : "Vetting — Denetçilerin Sorduğu Sorular") + '</h2>' +
        '<p>' + (isEn ? "Real questions drawn from OCIMF / terminal vetting inspections, grouped by area and rank. Each item expands to a model answer and the rule/regulation it is based on. Use as training material before your next inspection."
                      : "Gerçek OCIMF / terminal vetting denetimlerinden alınmış, bölüm ve rütbeye göre gruplanmış sorular. Her madde, açıldığında model yanıt ve dayandığı kural/yönetmeliği gösterir. Bir sonraki denetiminiz öncesi eğitim materyali olarak kullanın.") + '</p>';
    c.appendChild(intro);

    vettingQA.forEach(cat => {
        const panel = document.createElement("div");
        panel.className = "chapter";
        const title = isEn ? cat.en : cat.tr;
        const items = cat.items.map((it, i) => {
            const q = isEn ? it.en : it.tr;
            const a = isEn ? it.ans.en : it.ans.tr;
            const ref = it.ref || (isEn ? "Company SMS / applicable code" : "Şirket SMS'i / ilgili kod");
            return `<details class="vetting-item">
                <summary class="vetting-q">${q}<span class="vet-chev">▾</span></summary>
                <div class="vetting-a">
                    <p class="vetting-ans">${a}</p>
                    <p class="vetting-ref"><span class="vet-ref-k">${isEn ? 'Rule / Reference:' : 'Kural / Referans:'}</span> ${ref}</p>
                </div>
            </details>`;
        }).join("");
        panel.innerHTML = `
            <div class="chapter-head"><h3>${title}</h3>
                <div class="chapter-pct"><span>${cat.items.length}</span></div></div>
            <div class="chapter-body"><div class="vetting-list">${items}</div></div>`;
        c.appendChild(panel);
    });
}

/* ---------- CDI Inspection Q&A ---------- */
function renderCdi() {
    const c = document.getElementById("content-area");
    c.innerHTML = "";
    const intro = document.createElement("div");
    intro.className = "cdi-intro";
    intro.innerHTML = '<h2>' + (isEn ? "CDI Inspection (CDI-TVIQ)" : "CDI Denetimi (CDI-TVIQ)") + '</h2>' +
        '<p>' + (isEn ? "Chemical Distribution Institute Tanker Vessel Inspection Questionnaire coverage — tank cleaning, inert gas/nitrogen, coatings, venting, monitoring, pumps and safety management. Each item expands to a model answer and the rule/regulation it is based on."
                      : "Chemical Distribution Institute Tanker Vessel Inspection Questionnaire kapsamı — tank temizliği, inert gaz/azot, kaplamalar, havalandırma, izleme, pompalar ve emniyet yönetimi. Her madde, açıldığında model yanıt ve dayandığı kural/yönetmeliği gösterir.") + '</p>';
    c.appendChild(intro);
    renderAccordionGroups(cdiData, c, "cdi-item");
}

/* ---------- VPQ — Vessel Particulars Questionnaire (latest booklet) ---------- */
function renderVpq() {
    const c = document.getElementById("content-area");
    c.innerHTML = "";
    const intro = document.createElement("div");
    intro.className = "vpq-intro";
    intro.innerHTML = '<h2>' + (isEn ? "VPQ — Vessel Particulars Questionnaire" : "VPQ — Gemi Özellikleri Anketi") + '</h2>' +
        '<p>' + (isEn ? "The most recent VPQ booklet — vessel dimensions, tonnages, tank coatings, venting/P-V valves, cargo pumps/manifold and gauging/monitoring. Each item expands to the particulars to have ready for a CDI/charterer submission."
                      : "En güncel VPQ kitapçığı — gemi boyutları, tonajlar, tank kaplamaları, havalandırma/P-V vanaları, kargo pompaları/manifold ve ölçüm/izleme. Her madde, CDI/kiralayan sunumu için hazır bulundurulması gereken özellikleri gösterir.") + '</p>';
    c.appendChild(intro);
    renderAccordionGroups(vpqData, c, "vpq-item");
}

/* ---------- Shared accordion renderer (vetting-like) ---------- */
function renderAccordionGroups(data, c, itemClass) {
    const refLabel = isEn ? 'Rule / Reference:' : 'Kural / Referans:';
    const defaultRef = isEn ? "Company SMS / applicable code" : "Şirket SMS'i / ilgili kod";
    data.forEach(cat => {
        const panel = document.createElement("div");
        panel.className = "chapter";
        const title = isEn ? cat.en : cat.tr;
        const items = cat.items.map((it) => {
            const q = isEn ? it.en : it.tr;
            const a = isEn ? it.ans.en : it.ans.tr;
            const ref = it.ref || defaultRef;
            return `<details class="${itemClass}">
                <summary class="vetting-q">${q}<span class="vet-chev">▾</span></summary>
                <div class="vetting-a">
                    <p class="vetting-ans">${a}</p>
                    <p class="vetting-ref"><span class="vet-ref-k">${refLabel}</span> ${ref}</p>
                </div>
            </details>`;
        }).join("");
        panel.innerHTML = `
            <div class="chapter-head"><h3>${title}</h3>
                <div class="chapter-pct"><span>${cat.items.length}</span></div></div>
            <div class="chapter-body"><div class="vetting-list">${items}</div></div>`;
        c.appendChild(panel);
    });
}

/* ---------- Stat cards row (LMS-style) ---------- */
function renderStatRow() {
    const el = document.getElementById("stat-row");
    if (!el) return;
    const all = activeRank ? (activeRank === 'Master' ? sireData.slice() : sireData.filter(d => d.ranks.includes(activeRank))) : sireData;
    const done = all.filter(d => (stateData[activeRank]?.[d.id]?.status || 0) === 3).length;
    const hr = all.filter(d => d.hr).length;
    const libN = (typeof libItems !== 'undefined') ? libItems.length : 0;
    const vetN = (typeof vettingQA !== 'undefined') ? vettingQA.reduce((s, c) => s + c.items.length, 0) : 0;
    const cdiN = (typeof cdiData !== 'undefined') ? cdiData.reduce((s, c) => s + c.items.length, 0) : 0;
    const vpqN = (typeof vpqData !== 'undefined') ? vpqData.reduce((s, c) => s + c.items.length, 0) : 0;
    const cards = [
        { c:'sc-orange', ic:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6', v:done+' / '+all.length, l:(isEn?'Checklist Done':'Kontrol Listesi') },
        { c:'sc-pink',   ic:'M12 21C7 17 3 13 3 8.5 3 6 5 4 7.5 4 9 4 11 5 12 6.5 13 5 15 4 16.5 4 19 4 21 6 21 8.5 21 13 17 17 12 21z', v:hr+'', l:(isEn?'High Risk':'Yüksek Risk') },
        { c:'sc-purple', ic:'M16 11a4 4 0 1 0-4-4 M8 11a4 4 0 1 0 0-8 M2 21v-2a4 4 0 0 1 4-4h4 M22 21v-2a4 4 0 0 0-3-3.9', v:vetN+'', l:(isEn?'Vetting Q&A':'Vetting Soruları') },
        { c:'sc-teal',   ic:'M3 9l9-6 9 6v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 21V12h6v9', v:cdiN+'', l:(isEn?'CDI Inspection':'CDI Denetimi') },
        { c:'sc-indigo', ic:'M4 4h16v4H4z M4 10h16v4H4z M4 16h10v4H4z M18 16h2v4h-2z', v:vpqN+'', l:(isEn?'VPQ Booklet':'VPQ Kitapçığı') },
        { c:'sc-blue',   ic:'M9 11l3 3L22 4 M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11', v:libN+'', l:(isEn?'Question Library':'Soru Kütüphanesi') },
        { c:'sc-cyan',   ic:'M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4 12 14.01l-3-3', v:'9', l:(isEn?'PIF Factors':'İnsan Faktörleri') }
    ];
    el.innerHTML = cards.map(function(k){
        return '<div class="stat-card '+k.c+'">'+
            '<svg class="stat-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+k.ic+'"/></svg>'+
            '<div class="stat-v">'+k.v+'</div>'+
            '<div class="stat-l">'+k.l+'</div></div>';
    }).join('');
}

/* ---------- Official Question Library (SQL) ---------- */
let libType = 'all';   // all | C | R1 | R2 | CD | CP
function selectLibType(t) { libType = t || 'all'; if (activeTab === 'library') renderLibrary(); }

function renderLibrary() {
    const c = document.getElementById("content-area");
    c.innerHTML = "";
    if (typeof libItems === 'undefined') {
        c.innerHTML = '<p class="empty-tab">Kütüphane yüklenemedi.</p>';
        return;
    }
    const intro = document.createElement("div");
    intro.className = "vetting-intro";
    intro.innerHTML = '<h2>' + (isEn ? "SIRE 2.0 Official Question Library (SQL)" : "SIRE 2.0 Resmi Soru Kütüphanesi (SQL)") + '</h2>' +
        '<p>' + (isEn ? "The complete OCIMF SIRE 2.0 Question Library — ~101 questions across 9 chapters, each tagged by type. A vessel's CVIQ is compiled from this library (typically 60–65 questions)."
                      : "Eksiksiz OCIMF SIRE 2.0 Soru Kütüphanesi — 9 bölümde ~101 soru, her biri tipe göre etiketli. Bir geminin CVIQ'i bu kütüphaneden derlenir (tipik 60–65 soru).") + '</p>' +
        libFilterBar();
    c.appendChild(intro);

    libChapters.forEach(ch => {
        let chItems = libItems.filter(d => d.ch === ch.id);
        if (libType !== 'all') chItems = chItems.filter(d => d.type === libType);
        if (chItems.length === 0) return;
        const panel = document.createElement("div");
        panel.className = "chapter";
        const secs = libSections.filter(s => s.ch === ch.id);
        let body = "";
        secs.forEach(sec => {
            const items = chItems.filter(d => d.sec === sec.id);
            if (items.length === 0) return;
            body += '<div class="lib-sec-title">' + sec.id + ' — ' + (isEn ? sec.en : sec.tr) + '</div>';
            body += items.map(libItemHtml).join("");
        });
        panel.innerHTML = '<div class="chapter-head"><h3>' + (isEn ? ch.en : ch.tr) + '</h3>' +
            '<div class="chapter-pct"><span>' + chItems.length + '</span></div></div>' +
            '<div class="chapter-body">' + body + '</div>';
        c.appendChild(panel);
    });
}

function libFilterBar() {
    const order = ['all','C','R1','R2','CD','CP'];
    const lbl = { all: (isEn?'All':'Tümü') };
    return '<div class="lib-filter">' + order.map(t => {
        const name = t === 'all' ? lbl.all : (t + ' · ' + (isEn ? libTypes[t].en : libTypes[t].tr));
        const cls = libType === t ? 'lib-fbtn active' : 'lib-fbtn';
        return '<button class="' + cls + '" onclick="selectLibType(\'' + t + '\')">' + name + '</button>';
    }).join('') + '</div>';
}

function libItemHtml(it) {
    const q = isEn ? it.en : it.tr;
    const tm = libTypes[it.type] || { en: it.type, tr: it.type, cls: '' };
    return '<article class="item lib-item">' +
        '<div class="item-body"><p class="item-q">' +
        '<span class="item-no">' + it.id + '</span> ' +
        '<span class="lib-type ' + tm.cls + '">' + (isEn ? tm.en : tm.tr) + '</span> ' +
        q + '</p></div></article>';
}

function itemHtml(item, l) {
    const sd = stateData[activeRank]?.[item.id] || { status:0, notes:"" };
    const s = sd.status;
    const q = isEn ? item.en.q : item.tr.q;
    const std = isEn ? item.en.std : item.tr.std;
    const doc = isEn ? item.en.doc : item.tr.doc;
    const pit = isEn ? item.en.pit : item.tr.pit;
    const labels = [l.l_0, l.l_1, l.l_2, l.l_3];

    return `
    <article class="item s${s}" id="item-${item.id}">
        <button class="item-toggle" onclick="cycleStatus('${item.id}')" aria-label="Durum değiştir">
            <span class="status-pill s${s}">${labels[s]}</span>
            ${item.hr ? '<span class="badge badge-hr">Yüksek Risk</span>' : ''}
            ${item.sim ? '<span class="badge badge-sim">SIMOPS</span>' : ''}
        </button>
        <div class="item-body">
            <p class="item-q"><span class="item-no">${item.id}</span> ${q}</p>
            <ul class="item-meta">
                <li><span class="meta-k">${l.std}</span> ${std}</li>
                <li><span class="meta-k">${l.doc}</span> ${doc}</li>
                <li class="pit"><span class="meta-k">${l.pit}</span> ${pit}</li>
            </ul>
            <details class="notes-wrap">
                <summary>Not / Düzeltici Faaliyet</summary>
                <textarea onkeyup="saveNote('${item.id}', this.value)" placeholder="${l.notes}">${sd.notes}</textarea>
            </details>
        </div>
    </article>`;
}

/* ---------- Status & Notes ---------- */
function cycleStatus(id) {
    if (!stateData[activeRank]) stateData[activeRank] = {};
    if (!stateData[activeRank][id]) stateData[activeRank][id] = { status:0, notes:"" };
    stateData[activeRank][id].status = (stateData[activeRank][id].status + 1) % 4;
    localStorage.setItem("sireState4", JSON.stringify(stateData));
    renderContent();
    renderStatRow();
}

function saveNote(id, val) {
    if (!stateData[activeRank]) stateData[activeRank] = {};
    if (!stateData[activeRank][id]) stateData[activeRank][id] = { status:0, notes:"" };
    stateData[activeRank][id].notes = val;
    localStorage.setItem("sireState4", JSON.stringify(stateData));
}

function calculateProgress(data) {
    if (!data || !data.length || !activeRank) return 0;
    let score = 0;
    data.forEach(d => {
        const s = stateData[activeRank]?.[d.id]?.status || 0;
        score += [0, 40, 70, 100][s];
    });
    return Math.round(score / data.length);
}

function updateGlobalProgress() {
    if (!activeRank) return;
    const all = sireData.filter(d => d.ranks.includes(activeRank));
    const pct = calculateProgress(all);
    document.getElementById("dash-pct").innerText = pct + "%";
    document.getElementById("progress-fill").style.width = pct + "%";
}

/* ---------- PIF Panel ---------- */
function openPif() {
    if (document.getElementById("pif-modal").hidden) {
        renderPif();
        document.getElementById("pif-modal").hidden = false;
    }
}
function closePif() { document.getElementById("pif-modal").hidden = true; }
function renderPif() {
    const grid = document.getElementById("pif-grid");
    const l = isEn ? langDict.en : langDict.tr;
    document.querySelector("#pif-modal h2").innerText = l.pifTitle;
    document.querySelector("#pif-modal .modal-intro").innerText = l.pifIntro;
    grid.innerHTML = pifList.map(p => `
        <div class="pif-card">
            <div class="pif-num">${p.n}</div>
            <div class="pif-text">${isEn ? p.en : p.tr}</div>
        </div>`).join("");
}

/* ---------- Quiz ---------- */
let quizPool = [], quizIndex = 0, quizScore = 0, quizAnswered = false;
const QUIZ_SIZE = 20;   // her girişte bankadan çekilen soru sayısı

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function openQuiz() {
    const eligible = mcqData.filter(d => d.ranks.includes("All") || d.ranks.includes(activeRank));
    // Her girişte farklı sorular: bankayı karıştır, en fazla QUIZ_SIZE kadar alt küme al
    const pool = shuffleArray(eligible.slice());
    quizPool = pool.slice(0, Math.min(QUIZ_SIZE, pool.length));
    quizIndex = 0; quizScore = 0;
    document.getElementById("quiz-modal").hidden = false;
    document.getElementById("quiz-result").hidden = true;
    document.getElementById("quiz-main").hidden = false;
    showQuestion();
}
function closeQuiz() { document.getElementById("quiz-modal").hidden = true; }

function showQuestion() {
    quizAnswered = false;
    const q = quizPool[quizIndex];
    const ql = isEn ? q.en : q.tr;
    document.getElementById("quiz-counter").innerText = `Soru ${quizIndex + 1} / ${quizPool.length}`;
    document.getElementById("quiz-score-live").innerText = `Doğru: ${quizScore}`;
    document.getElementById("quiz-progress-fill").style.width = (quizIndex / quizPool.length * 100) + "%";
    document.getElementById("quiz-q").innerText = ql.q;
    const exp = document.getElementById("quiz-exp");
    exp.hidden = true; exp.innerText = "";
    document.getElementById("quiz-next").hidden = true;

    const opts = document.getElementById("quiz-opts");
    opts.innerHTML = "";
    ql.opts.forEach((opt, idx) => {
        const b = document.createElement("button");
        b.className = "quiz-opt";
        b.innerText = opt;
        b.onclick = () => answer(b, idx, q);
        opts.appendChild(b);
    });
}

function answer(btn, idx, q) {
    if (quizAnswered) return;
    quizAnswered = true;
    const opts = document.getElementById("quiz-opts").children;
    const correct = isEn ? q.en.ans : q.tr.ans;
    if (idx === correct) {
        btn.classList.add("correct");
        quizScore++;
    } else {
        btn.classList.add("wrong");
        opts[correct].classList.add("correct");
    }
    document.getElementById("quiz-score-live").innerText = `Doğru: ${quizScore}`;
    const exp = document.getElementById("quiz-exp");
    exp.hidden = false;
    exp.innerText = isEn ? q.en.exp : q.tr.exp;
    document.getElementById("quiz-next").hidden = false;
}

function nextQuestion() {
    quizIndex++;
    if (quizIndex < quizPool.length) showQuestion();
    else showResult();
}

function showResult() {
    document.getElementById("quiz-main").hidden = true;
    const res = document.getElementById("quiz-result");
    res.hidden = false;
    const total = quizPool.length;
    document.getElementById("quiz-final-score").innerText = `${quizScore} / ${total}`;
    const pct = Math.round(quizScore / total * 100);
    let remark;
    if (pct >= 90) remark = isEn ? "Excellent — inspection-ready." : "Mükemmel — denetime hazırsınız.";
    else if (pct >= 70) remark = isEn ? "Good, review the missed topics." : "İyi, kaçırılan konuları gözden geçirin.";
    else if (pct >= 50) remark = isEn ? "Fair — study the PIF and high-risk sections." : "Orta — PIF ve yüksek risk bölümlerini çalışın.";
    else remark = isEn ? "Needs work — revisit the checklist and PIF guide." : "Çalışma gerekli — kontrol listesi ve PIF rehberini tekrar edin.";
    document.getElementById("quiz-remark").innerText = remark;
}

window.onload = function() {
    document.getElementById("lang-btn").innerText = isEn ? "EN" : "TR";
    applyTranslations();
    renderStatRow();
};
