export type Locale = 'en' | 'zh';

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'EN',
  zh: '中',
};

type Translations = Record<string, string>;

const en: Translations = {
  // ── Header ──
  'header.title': 'HKICPA CPD Tracker',
  'header.subtitle': 'Rolling 3-Year Compliance',
  'header.tabTracker': 'My CPD',
  'header.tabFilingGuide': 'Filing Guide',
  'header.tabResources': 'Resources',

  // ── Page ──
  'page.resourcesLabel': 'Learning & Tools',
  'page.resourcesTitle': 'Resources',
  'page.resourceSubCourses': 'Resources',
  'page.resourceSubFiling': 'Filing Guide',
  'page.newsletter': 'Newsletter',
  'page.newsletterTitle': 'Annual CPD Filing Reminder',
  'page.newsletterDesc': 'Join thousands of HKICPA members who receive timely CPD reminders and exclusive course deals before the annual deadline.',
  'page.newsletterCta': 'Subscribe to CPD Reminders',

  // ── ComplianceSummary ──
  'compliance.overallStatus': 'Overall Status',
  'compliance.compliant': 'COMPLIANT',
  'compliance.notCompliant': 'NOT COMPLIANT',
  'compliance.totalHours': 'Total Hours',
  'compliance.cycleProgress': 'Cycle Progress',
  'compliance.remaining': '{value}h remaining',
  'compliance.annualVerifiable': 'Annual Verifiable',
  'compliance.nvCap': 'Non-Verifiable Cap',
  'compliance.exceedsCap': 'Exceeds cap by {value}h',
  'compliance.breakdown': 'Breakdown',
  'compliance.verifiable': 'Verifiable',
  'compliance.nonVerifiable': 'Non-Verifiable',
  'compliance.requiredTotal': 'Required Total',

  // ── YearBreakdown ──
  'yearBreakdown.detailedView': 'Detailed View',
  'yearBreakdown.title': 'Annual Breakdown',
  'yearBreakdown.year': 'Year',
  'yearBreakdown.total': 'Total',
  'yearBreakdown.verifiable': 'Verifiable',
  'yearBreakdown.nonVerif': 'Non-Verif.',
  'yearBreakdown.reqV': 'Req. (V)',
  'yearBreakdown.status': 'Status',
  'yearBreakdown.pass': 'PASS',
  'yearBreakdown.fail': 'FAIL',

  // ── CycleSelector ──
  'cycle.label': 'Cycle',

  // ── DeadlineCountdown ──
  'deadline.days': 'days',
  'deadline.hrs': 'hrs',
  'deadline.title': 'CPD Filing Deadline Countdown',
  'deadline.date': 'Deadline: {day} December {year}',
  'deadline.shortfall': 'Still need {value}h verifiable CPD this year',

  // ── EntryForm ──
  'entryForm.label': 'New Record',
  'entryForm.title': 'Add CPD Entry',
  'entryForm.fixErrors': 'Please fix the following:',
  'entryForm.success': 'Entry recorded successfully.',
  'entryForm.date': 'Date',
  'entryForm.hours': 'Hours',
  'entryForm.type': 'Type',
  'entryForm.category': 'Category',
  'entryForm.description': 'Description',
  'entryForm.verifiable': 'Verifiable',
  'entryForm.nonVerifiable': 'Non-Verifiable',
  'entryForm.descPlaceholder': 'Brief description of the CPD activity...',
  'entryForm.submit': 'Add Entry',

  // ── EntryList ──
  'entryList.noEntries': 'No entries yet',
  'entryList.noEntriesDesc': 'Add your first CPD entry above to begin tracking.',
  'entryList.label': 'Ledger',
  'entryList.title': 'All Entries',
  'entryList.records': '{count} records',
  'entryList.date': 'Date',
  'entryList.hours': 'Hours',
  'entryList.type': 'Type',
  'entryList.category': 'Category',
  'entryList.description': 'Description',
  'entryList.del': 'DEL',
  'entryList.confirm': 'CONFIRM',

  // ── SettingsPanel ──
  'settings.label': 'Preferences',
  'settings.title': 'CPD Settings',
  'settings.memberType': 'Member Type',
  'settings.nonPractising': 'Non-Practising',
  'settings.practising': 'Practising',
  'settings.membershipDate': 'Membership Start Date',
  'settings.membershipDateHint': 'For pro-rata calculation. Leave blank if member for 3+ years.',
  'settings.nvCapLabel': 'Non-Verifiable Cap (per cycle)',
  'settings.exemptionTitle': 'CPD Exemption Application',
  'settings.exemptionDesc': 'If you qualify for an exemption, tick the applicable box below. Your required CPD hours will be automatically adjusted to zero.',
  'settings.illness': 'Long-term Illness',
  'settings.illnessDesc': 'Certified medical condition preventing CPD completion.',
  'settings.retirement': 'Retirement',
  'settings.retirementDesc': 'Fully retired from professional practice.',
  'settings.nonPractisingExemption': 'Non-Practising Exemption',
  'settings.nonPractisingExemptionDesc': 'Special circumstances exemption for non-practising members.',
  'settings.exemptionActive': 'Exemption active \u2014 required CPD hours set to 0. Remember to submit your exemption application to HKICPA separately.',
  'settings.qualTitle': 'Additional Qualifications',
  'settings.qualDesc': 'If you hold other professional qualifications, enable them below to see cross-recognition of your HKICPA CPD hours.',
  'settings.qualRequired': '{hours}h required per year',
  'settings.qualVerifiable': '({hours}h verifiable)',

  // ── DataManagement ──
  'data.label': 'Backup & Restore',
  'data.title': 'Data Management',
  'data.importSuccess': 'Data imported successfully.',
  'data.importError': 'Import failed. Check the file format.',
  'data.exportExcel': 'Export Excel',
  'data.importExcel': 'Import Excel',
  'data.confirmClear': 'Confirm Clear',
  'data.clearAll': 'Clear All Data',
  'data.clearWarning': 'All entries and settings will be permanently deleted.',

  // ── Export ──
  'export.pdf': 'PDF',
  'export.share': 'Share',
  'export.copied': 'Copied',

  // ── Footer ──
  'footer.disclaimer': 'This tool is for reference only. For official compliance requirements, please refer to HKICPA official publications.',
  'footer.rulesDate': 'Rules as of {date} \u00b7 Data stored locally',
  'footer.privacyFirst': 'Privacy-First',

  // ── CourseBanner ──
  'courseBanner.title': 'Verifiable Hours Shortfall',
  'courseBanner.shortageMsg': 'You need {value} more verifiable hours in {year} to meet the annual minimum.',
  'courseBanner.deficientMsg': '{count} year(s) in this cycle have insufficient verifiable hours.',
  'courseBanner.practisingLabel': 'Recommended for Practising Members',
  'courseBanner.nonPractisingLabel': 'Quick CPD Options',
  'courseBanner.verifiable': 'verifiable',
  'courseBanner.visitHkicpa': 'Visit the HKICPA website for approved course listings.',

  // ── AffiliateCourses ──
  'affiliateCourses.label': 'CPD Course Recommendations',
  'affiliateCourses.shortfallTitle': 'Short {value} hours? Check this month\u2019s discounted CPD courses',
  'affiliateCourses.defaultTitle': 'Recommended CPD Courses',
  'affiliateCourses.shortfallDesc': 'Fill your remaining {value} verifiable hours with these accredited courses.',
  'affiliateCourses.sponsored': 'Sponsored content. Courses verified as HKICPA-accredited at time of listing.',
  'affiliateCourses.verifiable': 'verifiable',

  // ── AffiliateProducts ──
  'affiliateProducts.label': 'Professional Essentials',
  'affiliateProducts.title': 'Tools & Products for CPAs',
  'affiliateProducts.desc': 'Curated picks for accounting professionals \u2014 from financial calculators to ergonomic office gear.',
  'affiliateProducts.all': 'All',
  'affiliateProducts.tools': 'Calculators & Tools',
  'affiliateProducts.furniture': 'Office & Ergonomics',
  'affiliateProducts.wellness': 'Eye Care & Wellness',
  'affiliateProducts.books': 'Books & References',
  'affiliateProducts.commission': 'We may earn a commission from qualifying purchases. Prices are approximate.',

  // ── LeadGenForm ──
  'leadGen.label': 'Professional Services',
  'leadGen.title': 'Professional Services',
  'leadGen.desc': 'Connect with trusted specialists in tax, immigration, and financial planning.',
  'leadGen.submitted': 'Enquiry Submitted',
  'leadGen.submittedDesc': 'A specialist will contact you within 2 business days.',
  'leadGen.yourDetails': 'Your Details',
  'leadGen.name': 'Name *',
  'leadGen.email': 'Email *',
  'leadGen.phone': 'Phone (Optional)',
  'leadGen.message': 'Message (Optional)',
  'leadGen.namePlaceholder': 'Your full name',
  'leadGen.emailPlaceholder': 'your@email.com',
  'leadGen.phonePlaceholder': '+852 XXXX XXXX',
  'leadGen.messagePlaceholder': 'Tell us about your needs...',
  'leadGen.submit': 'Submit Enquiry',
  'leadGen.privacy': 'Your information is stored locally and shared only with the selected service provider.',
  'leadGen.validationRequired': 'Please fill in your name, email, and select a service.',
  'leadGen.validationEmail': 'Please enter a valid email address.',
  'leadGen.submitError': 'Failed to submit. Please try again.',

  // ── EmailSubscriptionModal ──
  'emailSub.confirmed': 'Confirmed',
  'emailSub.title': 'CPD Reminder Service',
  'emailSub.thankYou': 'Thank you',
  'emailSub.confirmMsg': 'Reminders will be sent to {email} before the annual deadline.',
  'emailSub.done': 'Done',
  'emailSub.desc': 'Never miss your CPD filing deadline. Receive a reminder every November before the annual submission period.',
  'emailSub.emailLabel': 'Email Address',
  'emailSub.emailPlaceholder': 'your@email.com',
  'emailSub.annualReminder': 'Annual Filing Reminder',
  'emailSub.annualReminderDesc': 'November reminder before the CPD filing deadline.',
  'emailSub.freeResources': 'Free CPD Resources Monthly',
  'emailSub.freeResourcesDesc': 'Curated list of free verifiable webinars and courses in HK.',
  'emailSub.subscribe': 'Subscribe',
  'emailSub.cancel': 'Cancel',
  'emailSub.privacy': 'Email stored locally. Not shared with third parties.',
  'emailSub.validationEmail': 'Please enter a valid email address.',
  'emailSub.validationOption': 'Please select at least one option.',
  'emailSub.saveError': 'Failed to save. Please try again.',

  // ── TopMistakes ──
  'mistakes.label': 'Filing Guide',
  'mistakes.title': 'Top 5 CPD Filing Mistakes',
  'mistakes.desc': 'Avoid these common pitfalls that trip up HKICPA members every year.',
  'mistakes.1.title': 'Mixing Up Verifiable vs Non-Verifiable Hours',
  'mistakes.1.desc': 'Many members count self-study or reading as verifiable CPD. Only activities with independent assessment or structured learning from an approved provider qualify as verifiable. Self-directed reading, even of professional journals, counts as non-verifiable.',
  'mistakes.1.tip': 'Always check if the provider issues a certificate of completion with assessed learning outcomes.',
  'mistakes.2.title': 'Ignoring the Annual 20-Hour Verifiable Minimum',
  'mistakes.2.desc': 'The 120-hour rolling 3-year total is well-known, but some members forget the annual minimum of 20 verifiable hours per year. Cramming all CPD into one year still leaves two years non-compliant.',
  'mistakes.2.tip': 'Spread your verifiable CPD evenly \u2014 aim for at least 20 verifiable hours each calendar year.',
  'mistakes.3.title': 'Exceeding the Non-Verifiable Cap (60 hours)',
  'mistakes.3.desc': 'In any 3-year rolling cycle, a maximum of 60 hours can come from non-verifiable activities. Members who rely heavily on self-study may accidentally exceed this cap, making excess hours count for nothing.',
  'mistakes.3.tip': 'Monitor your non-verifiable total throughout the cycle. This tracker shows you real-time cap usage.',
  'mistakes.4.title': 'Not Claiming Pro-Rata for New Members',
  'mistakes.4.desc': "If you joined HKICPA mid-year, your first-year CPD requirement is pro-rated based on your membership start month. Many new members don't realise they can claim this reduction, leading to unnecessary stress.",
  'mistakes.4.tip': 'Enter your membership start date in Settings \u2014 this tracker automatically calculates your pro-rata requirement.',
  'mistakes.5.title': 'Keeping Poor Records Until the Filing Deadline',
  'mistakes.5.desc': 'Scrambling to reconstruct 3 years of CPD records at filing time leads to missing entries and inaccurate totals. The HKICPA may request supporting evidence during an audit.',
  'mistakes.5.tip': 'Log each CPD activity as you complete it. Use this tracker to maintain a running digital record.',
  'mistakes.footer': 'Based on HKICPA Statement 1.500 Continuing Professional Development. Always refer to the latest HKICPA guidelines for official requirements.',

  // ── FreeCPDResources ──
  'freeResources.label': 'Resource Directory',
  'freeResources.title': 'Free CPD Resources',
  'freeResources.desc': 'Curated free webinars and courses from major firms and professional bodies in Hong Kong.',
  'freeResources.whatsapp': 'WhatsApp',
  'freeResources.copyAll': 'Copy All',
  'freeResources.copied': 'Copied!',
  'freeResources.shareTitle': 'Free CPD Resources for HKICPA Members',
  'freeResources.shareVia': 'Shared via HKICPA CPD Tracker',
  'freeResources.footer': 'Links are for reference. Verify CPD eligibility and accreditation status directly with each provider. Last curated: January 2026.',

  // ── PrivacyBanner ──
  'privacy.title': 'Your Privacy Matters',
  'privacy.desc': "All data is stored exclusively in your browser\u2019s local storage. No data is ever sent to any server, no cookies are used for tracking, and no personal information is collected. You can export or delete your data at any time.",
  'privacy.descZh': '',

  // ── Icon aria-labels ──
  'icon.externalLink': 'Opens in new tab',
  'icon.download': 'Download PDF',
  'icon.share': 'Share',
  'icon.copy': 'Copy',
  'icon.theme': 'Toggle theme',
  'compliance.compliantBadge': 'Compliance achieved',

  // ── CPD Categories ──
  'category.ethics': 'Ethics',
  'category.technical': 'Technical',
  'category.management': 'Management',
  'category.professional-skills': 'Professional Skills',
  'category.other': 'Other',
};

const zh: Translations = {
  // ── Header ──
  'header.title': 'HKICPA CPD 追蹤器',
  'header.subtitle': '滾動三年合規計算',
  'header.tabTracker': '我的 CPD',
  'header.tabFilingGuide': '申報指南',
  'header.tabResources': '資源',

  // ── Page ──
  'page.resourcesLabel': '學習與工具',
  'page.resourcesTitle': '資源',
  'page.resourceSubCourses': '資源',
  'page.resourceSubFiling': '申報指南',
  'page.newsletter': '電子通訊',
  'page.newsletterTitle': '每年 11 月自動提醒你申報',
  'page.newsletterDesc': '加入數千名 HKICPA 會員的行列，在年度截止日前收到及時的 CPD 提醒及獨家課程優惠。',
  'page.newsletterCta': '訂閱 CPD 提醒',

  // ── ComplianceSummary ──
  'compliance.overallStatus': '整體狀態',
  'compliance.compliant': '合規',
  'compliance.notCompliant': '未合規',
  'compliance.totalHours': '總時數',
  'compliance.cycleProgress': '週期進度',
  'compliance.remaining': '尚餘 {value} 小時',
  'compliance.annualVerifiable': '每年可核實',
  'compliance.nvCap': '非可核實上限',
  'compliance.exceedsCap': '超出上限 {value} 小時',
  'compliance.breakdown': '分項統計',
  'compliance.verifiable': '可核實',
  'compliance.nonVerifiable': '非可核實',
  'compliance.requiredTotal': '所需總計',

  // ── YearBreakdown ──
  'yearBreakdown.detailedView': '詳細檢視',
  'yearBreakdown.title': '年度明細',
  'yearBreakdown.year': '年份',
  'yearBreakdown.total': '合計',
  'yearBreakdown.verifiable': '可核實',
  'yearBreakdown.nonVerif': '非可核實',
  'yearBreakdown.reqV': '要求 (V)',
  'yearBreakdown.status': '狀態',
  'yearBreakdown.pass': '通過',
  'yearBreakdown.fail': '未達標',

  // ── CycleSelector ──
  'cycle.label': '週期',

  // ── DeadlineCountdown ──
  'deadline.days': '天',
  'deadline.hrs': '小時',
  'deadline.title': 'CPD 申報截止倒數',
  'deadline.date': '截止日期：{year} 年 12 月 {day} 日',
  'deadline.shortfall': '今年仍需 {value} 小時可核實 CPD',

  // ── EntryForm ──
  'entryForm.label': '新增記錄',
  'entryForm.title': '新增 CPD 條目',
  'entryForm.fixErrors': '請修正以下問題：',
  'entryForm.success': '條目已成功記錄。',
  'entryForm.date': '日期',
  'entryForm.hours': '時數',
  'entryForm.type': '類型',
  'entryForm.category': '類別',
  'entryForm.description': '描述',
  'entryForm.verifiable': '可核實',
  'entryForm.nonVerifiable': '非可核實',
  'entryForm.descPlaceholder': '簡述 CPD 活動內容...',
  'entryForm.submit': '新增條目',

  // ── EntryList ──
  'entryList.noEntries': '暫無記錄',
  'entryList.noEntriesDesc': '在上方新增你的第一筆 CPD 條目，開始追蹤。',
  'entryList.label': '紀錄簿',
  'entryList.title': '所有條目',
  'entryList.records': '{count} 筆記錄',
  'entryList.date': '日期',
  'entryList.hours': '時數',
  'entryList.type': '類型',
  'entryList.category': '類別',
  'entryList.description': '描述',
  'entryList.del': '刪除',
  'entryList.confirm': '確認',

  // ── SettingsPanel ──
  'settings.label': '偏好設定',
  'settings.title': 'CPD 設定',
  'settings.memberType': '會員類型',
  'settings.nonPractising': '非執業',
  'settings.practising': '執業',
  'settings.membershipDate': '會籍開始日期',
  'settings.membershipDateHint': '用於按比例計算。如已入會滿 3 年，可留空。',
  'settings.nvCapLabel': '非可核實上限（每週期）',
  'settings.exemptionTitle': 'CPD 減免申請',
  'settings.exemptionDesc': '如符合減免資格，請在下方勾選適用項目，所需 CPD 時數將自動調整為零。',
  'settings.illness': '長期患病',
  'settings.illnessDesc': '經醫療證明無法完成 CPD 的病況。',
  'settings.retirement': '退休',
  'settings.retirementDesc': '已完全退出專業執業。',
  'settings.nonPractisingExemption': '非執業減免',
  'settings.nonPractisingExemptionDesc': '非執業會員的特殊情況減免。',
  'settings.exemptionActive': '減免已啟用——所需 CPD 時數已設為 0。請記得另行向 HKICPA 提交減免申請。',
  'settings.qualTitle': '多重專業資格',
  'settings.qualDesc': '如持有其他專業資格，可在下方啟用，以查看 HKICPA CPD 時數的互認情況。',
  'settings.qualRequired': '每年要求 {hours} 小時',
  'settings.qualVerifiable': '（{hours} 小時可核實）',

  // ── DataManagement ──
  'data.label': '備份與還原',
  'data.title': '數據管理',
  'data.importSuccess': '數據匯入成功。',
  'data.importError': '匯入失敗，請檢查檔案格式。',
  'data.exportExcel': '匯出 Excel',
  'data.importExcel': '匯入 Excel',
  'data.confirmClear': '確認清除',
  'data.clearAll': '清除所有數據',
  'data.clearWarning': '所有條目和設定將被永久刪除。',

  // ── Export ──
  'export.pdf': 'PDF',
  'export.share': '分享',
  'export.copied': '已複製',

  // ── Footer ──
  'footer.disclaimer': '本工具僅供參考。有關正式合規要求，請參閱 HKICPA 官方出版物。',
  'footer.rulesDate': '規則截至 {date} · 數據僅存於本地',
  'footer.privacyFirst': '隱私優先',

  // ── CourseBanner ──
  'courseBanner.title': '可核實時數不足',
  'courseBanner.shortageMsg': '你在 {year} 年仍需 {value} 小時可核實時數以達到每年最低要求。',
  'courseBanner.deficientMsg': '本週期有 {count} 個年度可核實時數不足。',
  'courseBanner.practisingLabel': '推薦給執業會員',
  'courseBanner.nonPractisingLabel': '快速 CPD 選項',
  'courseBanner.verifiable': '可核實',
  'courseBanner.visitHkicpa': '請瀏覽 HKICPA 網站查看認可課程列表。',

  // ── AffiliateCourses ──
  'affiliateCourses.label': 'CPD 課程推薦',
  'affiliateCourses.shortfallTitle': '還差 {value} 小時？查看本月特價 CPD 課程',
  'affiliateCourses.defaultTitle': '推薦 CPD 課程',
  'affiliateCourses.shortfallDesc': '透過這些認可課程填補你剩餘的 {value} 小時可核實時數。',
  'affiliateCourses.sponsored': '贊助內容。課程於刊登時已驗證為 HKICPA 認可。',
  'affiliateCourses.verifiable': '可核實',

  // ── AffiliateProducts ──
  'affiliateProducts.label': '專業必備',
  'affiliateProducts.title': '會計師工具與產品',
  'affiliateProducts.desc': '為會計專業人士精選——從財務計算機到人體工學辦公用品。',
  'affiliateProducts.all': '全部',
  'affiliateProducts.tools': '計算機與工具',
  'affiliateProducts.furniture': '辦公室與人體工學',
  'affiliateProducts.wellness': '護眼與健康',
  'affiliateProducts.books': '書籍與參考資料',
  'affiliateProducts.commission': '我們可能會從合格購買中獲得佣金。價格僅供參考。',

  // ── LeadGenForm ──
  'leadGen.label': '專業服務導流',
  'leadGen.title': '專業服務',
  'leadGen.desc': '與稅務、移民及財務規劃的專業人士對接。',
  'leadGen.submitted': '查詢已提交',
  'leadGen.submittedDesc': '專業人士將在 2 個工作天內聯絡你。',
  'leadGen.yourDetails': '你的資料',
  'leadGen.name': '姓名 *',
  'leadGen.email': '電郵 *',
  'leadGen.phone': '電話（選填）',
  'leadGen.message': '留言（選填）',
  'leadGen.namePlaceholder': '你的全名',
  'leadGen.emailPlaceholder': 'your@email.com',
  'leadGen.phonePlaceholder': '+852 XXXX XXXX',
  'leadGen.messagePlaceholder': '描述你的需求...',
  'leadGen.submit': '提交查詢',
  'leadGen.privacy': '你的資料僅存於本地，僅與所選服務提供者共享。',
  'leadGen.validationRequired': '請填寫姓名、電郵，並選擇一項服務。',
  'leadGen.validationEmail': '請輸入有效的電郵地址。',
  'leadGen.submitError': '提交失敗，請重試。',

  // ── EmailSubscriptionModal ──
  'emailSub.confirmed': '已確認',
  'emailSub.title': 'CPD 提醒服務',
  'emailSub.thankYou': '謝謝你',
  'emailSub.confirmMsg': '提醒將於年度截止日前發送至 {email}。',
  'emailSub.done': '完成',
  'emailSub.desc': '不再錯過 CPD 申報截止日。每年 11 月在提交期前收到提醒。',
  'emailSub.emailLabel': '電郵地址',
  'emailSub.emailPlaceholder': 'your@email.com',
  'emailSub.annualReminder': '年度申報提醒',
  'emailSub.annualReminderDesc': '在 CPD 申報截止日前收到 11 月提醒。',
  'emailSub.freeResources': '每月免費 CPD 資源',
  'emailSub.freeResourcesDesc': '精選香港免費可核實網上研討會和課程清單。',
  'emailSub.subscribe': '訂閱',
  'emailSub.cancel': '取消',
  'emailSub.privacy': '電郵僅存於本地，不會與第三方共享。',
  'emailSub.validationEmail': '請輸入有效的電郵地址。',
  'emailSub.validationOption': '請至少選擇一個選項。',
  'emailSub.saveError': '儲存失敗，請重試。',

  // ── TopMistakes ──
  'mistakes.label': '申報指南',
  'mistakes.title': 'CPD 申報常見 5 大錯誤',
  'mistakes.desc': '避免每年令 HKICPA 會員失分的常見陷阱。',
  'mistakes.1.title': '混淆可核實與非可核實時數',
  'mistakes.1.desc': '不少會員將自學或閱讀當作可核實 CPD。只有經認可機構提供、附有獨立評估或結構化學習的活動才算可核實。自主閱讀，即使是專業期刊，也只算非可核實。',
  'mistakes.1.tip': '務必確認提供機構是否發出附有評估學習成果的修業證書。',
  'mistakes.2.title': '忽略每年 20 小時可核實最低要求',
  'mistakes.2.desc': '滾動三年 120 小時總數廣為人知，但部分會員忘記每年最少 20 小時可核實要求。將所有 CPD 集中在一年完成，其餘兩年仍不合規。',
  'mistakes.2.tip': '均勻分配可核實 CPD——目標為每曆年至少 20 小時可核實時數。',
  'mistakes.3.title': '超出非可核實上限（60 小時）',
  'mistakes.3.desc': '在任何滾動三年週期中，非可核實活動最多只可佔 60 小時。大量依賴自學的會員可能不慎超出此上限，令超出時數白費。',
  'mistakes.3.tip': '在整個週期內監控非可核實總數。本追蹤器會即時顯示上限使用情況。',
  'mistakes.4.title': '新會員未申請按比例減免',
  'mistakes.4.desc': '若你在年中加入 HKICPA，首年 CPD 要求會根據入會月份按比例計算。不少新會員不知道可以申請此減免，造成不必要的壓力。',
  'mistakes.4.tip': '在設定中輸入會籍開始日期——本追蹤器會自動計算按比例要求。',
  'mistakes.5.title': '直到截止日才整理記錄',
  'mistakes.5.desc': '到申報時才匆忙重建三年的 CPD 記錄，容易遺漏條目和計算錯誤。HKICPA 在審計時可能要求提供佐證文件。',
  'mistakes.5.tip': '每完成一項 CPD 活動就即時記錄。利用本追蹤器維護持續更新的數碼記錄。',
  'mistakes.footer': '根據 HKICPA Statement 1.500 持續專業發展。請以最新 HKICPA 指引為準。',

  // ── FreeCPDResources ──
  'freeResources.label': '資源目錄',
  'freeResources.title': '免費 CPD 資源',
  'freeResources.desc': '精選香港主要會計師行及專業團體的免費網上研討會和課程。',
  'freeResources.whatsapp': 'WhatsApp',
  'freeResources.copyAll': '複製全部',
  'freeResources.copied': '已複製！',
  'freeResources.shareTitle': 'HKICPA 會員免費 CPD 資源',
  'freeResources.shareVia': '透過 HKICPA CPD 追蹤器分享',
  'freeResources.footer': '連結僅供參考。請直接向各提供機構確認 CPD 資格及認可狀態。最近更新：2026 年 1 月。',

  // ── PrivacyBanner ──
  'privacy.title': '你的隱私很重要',
  'privacy.desc': '所有數據僅儲存在您的瀏覽器的本地儲存中。不會向任何伺服器傳送數據，不使用 Cookie 追蹤，亦不會收集任何個人資料。你可隨時匯出或刪除數據。',
  'privacy.descZh': '',

  // ── Icon aria-labels ──
  'icon.externalLink': '在新標籤頁打開',
  'icon.download': '下載 PDF',
  'icon.share': '分享',
  'icon.copy': '複製',
  'icon.theme': '切換主題',
  'compliance.compliantBadge': '學分達標',

  // ── CPD Categories ──
  'category.ethics': '道德操守',
  'category.technical': '技術',
  'category.management': '管理',
  'category.professional-skills': '專業技能',
  'category.other': '其他',
};

export const translations: Record<Locale, Translations> = { en, zh };

export function t(locale: Locale, key: string, params?: Record<string, string | number>): string {
  let text = translations[locale][key] ?? translations.en[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }
  return text;
}
