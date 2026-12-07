/* ==========================================================================
   ملف البرمجة والتفاعلية لمشروع: قانون مور وطاقة الخوادم
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initMobileNavigation();
    initMooresLawSimulator();
    initProcessorTableFilter();
    initCoolingSimulator();
    initServerEnergyCalculator();
    initContactForm();
});

/**
 * تفعيل قائمة التنقل المتجاوبة في الشاشات الصغيرة
 */
function initMobileNavigation() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

/**
 * محاكي النمو الأسي لعدد الترانزستورات وفق قانون مور بدءاً من 1971
 */
function initMooresLawSimulator() {
    const yearSlider = document.getElementById('year-slider');
    const yearDisplay = document.getElementById('year-display');
    const transistorDisplay = document.getElementById('transistor-display');
    const doublingsDisplay = document.getElementById('doublings-display');
    const nodeNoteDisplay = document.getElementById('node-note-display');

    if (!yearSlider || !yearDisplay || !transistorDisplay) return;

    const baseYear = 1971;
    const baseTransistors = 2300;

    function updateSimulation(selectedYear) {
        const year = Number(selectedYear);
        const yearsElapsed = Math.max(0, year - baseYear);
        const doublings = yearsElapsed / 2;
        const estimatedTransistors = Math.round(baseTransistors * Math.pow(2, doublings));

        yearDisplay.textContent = String(year);
        transistorDisplay.textContent = estimatedTransistors.toLocaleString('en-US');

        if (doublingsDisplay) {
            doublingsDisplay.textContent = doublings.toFixed(1);
        }

        if (nodeNoteDisplay) {
            if (year <= 1985) {
                nodeNoteDisplay.textContent = 'عصر الميكرومتر المبكر والحواسيب الشخصية الأولى.';
            } else if (year <= 2005) {
                nodeNoteDisplay.textContent = 'الانتقال نحو النانومتر وارتفاع سرعات التردد حتى ظهور الجدار الحراري.';
            } else if (year <= 2018) {
                nodeNoteDisplay.textContent = 'عصر تعدد الأنوية وتحسين كفاءة الطاقة في المعالجات.';
            } else {
                nodeNoteDisplay.textContent = 'دقة نانومترية متناهية الصغر وتوسع هائل في معالجات الذكاء الاصطناعي.';
            }
        }
    }

    updateSimulation(yearSlider.value);

    yearSlider.addEventListener('input', (event) => {
        updateSimulation(event.target.value);
    });
}

/**
 * تصفية صفوف جدول المعالجات حسب الفئة (الكل / حواسيب شخصية / ذكاء اصطناعي)
 */
function initProcessorTableFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
    const tableRows = document.querySelectorAll('#processors-table tbody tr');

    if (filterButtons.length === 0 || tableRows.length === 0) return;

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const filterValue = button.getAttribute('data-filter');

            filterButtons.forEach((btn) => btn.classList.remove('active'));
            button.classList.add('active');

            tableRows.forEach((row) => {
                const rowCategory = row.getAttribute('data-category');
                if (filterValue === 'all' || rowCategory === filterValue) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });
}

/**
 * محاكي مقارنة أنظمة التبريد في مراكز البيانات
 */
function initCoolingSimulator() {
    const coolingSelect = document.getElementById('cooling-method');
    const rackPowerInput = document.getElementById('rack-power-kw');
    const coolingResult = document.getElementById('cooling-result');

    if (!coolingSelect || !rackPowerInput || !coolingResult) return;

    const coolingProfiles = {
        air: {
            label: 'التبريد الهوائي التقليدي',
            pue: 1.75,
            waterNote: 'متوسط إلى مرتفع حسب المناخ',
            summary: 'مناسب للأحمال الخفيفة والمتوسطة، لكنه يواجه صعوبة مع الخوادم عالية الكثافة الحرارية.'
        },
        liquid: {
            label: 'التبريد السائل المباشر (DLC)',
            pue: 1.25,
            waterNote: 'منخفض عند استخدام دوائر مغلقة',
            summary: 'يوصل سائل التبريد مباشرة إلى المكونات الأعلى حرارة مثل المعالجات ووحدات الرسوميات.'
        },
        immersion: {
            label: 'تبريد الغمر السائل (Liquid Immersion)',
            pue: 1.12,
            waterNote: 'شبه معدوم في الدوائر المغلقة',
            summary: 'يغمر الخوادم بالكامل في سائل عازل للكهرباء، مما يرفع الكثافة الحرارية ويخفض ضوضاء المراوح.'
        }
    };

    function calculateCooling() {
        const methodKey = coolingSelect.value;
        const rackKw = Math.max(1, Number(rackPowerInput.value) || 10);
        const profile = coolingProfiles[methodKey] || coolingProfiles.air;

        const facilityKw = rackKw * profile.pue;
        const coolingOverheadKw = Math.max(0, facilityKw - rackKw);

        coolingResult.style.display = 'block';
        coolingResult.innerHTML = `
            <div class="callout-title">${profile.label}</div>
            <p>${profile.summary}</p>
            <div class="result-grid">
                <div class="result-item">
                    <span>معامل الكفاءة PUE</span>
                    <strong>${profile.pue.toFixed(2)}</strong>
                </div>
                <div class="result-item">
                    <span>قدرة التبريد الإضافية</span>
                    <strong>${coolingOverheadKw.toFixed(1)} كيلوواط</strong>
                </div>
                <div class="result-item">
                    <span>إجمالي قدرة المنشأة</span>
                    <strong>${facilityKw.toFixed(1)} كيلوواط</strong>
                </div>
                <div class="result-item">
                    <span>استهلاك المياه</span>
                    <strong>${profile.waterNote}</strong>
                </div>
            </div>
        `;
    }

    coolingSelect.addEventListener('change', calculateCooling);
    rackPowerInput.addEventListener('input', calculateCooling);
    calculateCooling();
}

/**
 * حاسبة استهلاك الطاقة السنوي وتقدير التكلفة والانبعاثات لمركز البيانات
 */
function initServerEnergyCalculator() {
    const calcForm = document.getElementById('energy-calc-form');
    const resultBox = document.getElementById('calc-result');

    if (!calcForm || !resultBox) return;

    calcForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const serversCount = Number(document.getElementById('servers-count')?.value);
        const wattsPerServer = Number(document.getElementById('watts-per-server')?.value);
        const pueValue = Number(document.getElementById('pue-value')?.value);
        const tariffRate = Number(document.getElementById('tariff-rate')?.value) || 0.15;

        if (!Number.isFinite(serversCount) || serversCount <= 0 || !Number.isFinite(wattsPerServer) || wattsPerServer <= 0) {
            resultBox.style.display = 'block';
            resultBox.innerHTML = '<p style="color: #fbbf24; font-weight: 700;">يرجى إدخال أعداد صحيحة موجبة لعدد الخوادم والقدرة بالواط.</p>';
            return;
        }

        const hoursPerYear = 24 * 365;
        const itEnergyKwh = (serversCount * wattsPerServer * hoursPerYear) / 1000;
        const totalEnergyKwh = itEnergyKwh * pueValue;
        const coolingEnergyKwh = Math.max(0, totalEnergyKwh - itEnergyKwh);
        const estimatedCostUsd = totalEnergyKwh * tariffRate;
        const estimatedCo2Tons = (totalEnergyKwh * 0.0004).toFixed(2);

        resultBox.style.display = 'block';
        resultBox.innerHTML = `
            <h4 style="color: var(--secondary-hover); margin-bottom: 0.4rem;">نتائج التقدير السنوي لمركز البيانات</h4>
            <p style="font-size: 0.92rem; color: var(--text-muted);">بافتراض تشغيل مستمر لمدة 8,760 ساعة سنوياً ومعامل كفاءة PUE يساوي ${pueValue}.</p>
            <div class="result-grid">
                <div class="result-item">
                    <span>طاقة الخوادم الفعلية</span>
                    <strong>${Math.round(itEnergyKwh).toLocaleString('en-US')} kWh</strong>
                </div>
                <div class="result-item">
                    <span>طاقة التبريد والمنشأة</span>
                    <strong>${Math.round(coolingEnergyKwh).toLocaleString('en-US')} kWh</strong>
                </div>
                <div class="result-item">
                    <span>الاستهلاك الكلي السنوي</span>
                    <strong>${Math.round(totalEnergyKwh).toLocaleString('en-US')} kWh</strong>
                </div>
                <div class="result-item">
                    <span>التكلفة التقديرية</span>
                    <strong>$${Math.round(estimatedCostUsd).toLocaleString('en-US')}</strong>
                </div>
                <div class="result-item">
                    <span>الانبعاثات الكربونية</span>
                    <strong>${estimatedCo2Tons} طن CO2</strong>
                </div>
            </div>
        `;
    });
}

/**
 * معالجة نموذج التواصل وإظهار رسالة تأكيد للمستخدم
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const msgBox = document.getElementById('contact-msg');

    if (!contactForm || !msgBox) return;

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const senderName = document.getElementById('name')?.value.trim() || 'عزيزي الزائر';
        msgBox.style.display = 'block';
        msgBox.innerHTML = `
            <div class="callout callout-success" style="margin: 0;">
                <div class="callout-title">تم تسجيل رسالتك بنجاح</div>
                <p>شكراً لك يا <strong>${escapeHtml(senderName)}</strong> على مشاركتك وملاحظاتك حول مشروع قانون مور وطاقة الخوادم.</p>
            </div>
        `;
        contactForm.reset();
    });
}

/**
 * حماية النصوص المدخلة من المستخدم عند عرضها داخل HTML
 */
function escapeHtml(text) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}