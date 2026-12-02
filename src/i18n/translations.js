// Flat key -> string dictionaries. Add a language by adding a block here and an entry in LANGUAGES.
// Missing keys fall back to English, then to the key itself.

const en = {
  'common.all': 'All', 'common.cancel': 'Cancel', 'common.clear': 'Clear', 'common.close': 'Close',
  'common.delete': 'Delete', 'common.noResults': 'No results found.', 'common.save': 'Save',
  'common.skip': 'Skip to content', 'common.viewAll': 'View all',

  'search.placeholder': 'Search…',

  'header.openMenu': 'Open menu', 'header.notifications': 'Notifications', 'header.language': 'Language',
  'header.settings': 'Settings', 'header.profile': 'Profile', 'header.signOut': 'Sign out',
  'header.markAllRead': 'Mark all read', 'header.clearAll': 'Clear all',
  'header.noNotifications': 'You are all caught up.', 'header.unread': '{n} unread',

  'settings.dark': 'Dark mode', 'settings.light': 'Light mode', 'settings.reset': 'Reset demo data',

  'contacts.title': 'Contacts', 'contacts.search': 'Search contacts…', 'contacts.friends': 'Friends',
  'contacts.other': 'Other', 'contacts.active': 'Active', 'contacts.message': 'Message', 'contacts.call': 'Call',

  'nav.main': 'Main navigation', 'nav.sections': 'Sections', 'nav.apps': 'Apps',
  'nav.dashboard': 'Dashboard', 'nav.customers': 'Customers', 'nav.contracts': 'Contracts',
  'nav.floor': 'Floor drawing', 'nav.rooms': 'List of rooms', 'nav.floorMaps': 'Floor maps',
  'nav.meetingRooms': 'Meeting rooms', 'nav.invoices': 'Invoices / Debts', 'nav.invoice': 'Invoices',
  'nav.oneOff': 'One-off debts', 'nav.operations': 'Operations', 'nav.reports': 'Reports', 'nav.pos': 'POS',
  'nav.spaceManagement': 'Space management', 'nav.conferenceManagement': 'Conference management',
  'nav.tickets': 'Tickets', 'nav.crm': 'CRM', 'nav.massEmail': 'Mass email',

  'tab.main': 'Main dashboard', 'tab.sales': 'Sales dashboard', 'tab.offers': 'Offers',
  'tab.activities': 'Activities', 'tab.todo': 'To do', 'tab.tickets': 'Tickets',
  'tab.signage': 'Signage', 'tab.billing': 'Billing summary',

  'stat.newClients': 'New clients', 'stat.totalSales': 'Total sales', 'stat.totalProfit': 'Total profit',
  'stat.newInvoices': 'New invoices', 'stat.newOrders': 'New orders', 'stat.fromLastMonth': 'vs last month',

  'chart.revenue': 'Revenue', 'chart.range': 'Time range', 'chart.3m': '3M', 'chart.6m': '6M', 'chart.12m': '12M',
  'chart.sales': 'Sales', 'chart.profit': 'Profit', 'chart.channels': 'Orders by channel', 'chart.orders': 'Orders',

  'tasks.title': 'My tasks', 'tasks.placeholder': 'Add a task…', 'tasks.add': 'Add', 'tasks.due': 'Due',
  'tasks.progress': '{done} of {total} done', 'tasks.empty': 'No tasks here.', 'tasks.filter': 'Task filter',
  'tasks.active': 'Active', 'tasks.done': 'Done', 'tasks.clearDone': 'Clear completed',
  'due.today': 'Today', 'due.tomorrow': 'Tomorrow', 'due.week': 'This week', 'due.later': 'Later',

  'table.statistics': 'Statistics', 'table.projects': 'Projects', 'table.name': 'Name', 'table.company': 'Company',
  'table.startDate': 'Start date', 'table.status': 'Status', 'table.amount': 'Amount', 'table.action': 'Action',
  'table.project': 'Project', 'table.client': 'Client', 'table.type': 'Type',
  'status.open': 'Open', 'status.closed': 'Closed',
  'type.development': 'Development', 'type.uiux': 'UI/UX', 'type.marketing': 'Marketing', 'type.seo': 'SEO',

  'sales.subtitle': 'Pipeline value by stage. Select a stage to filter the deals.',
  'stage.won': 'Won prospect', 'stage.p90': 'Prospect (90%)', 'stage.p70': 'Prospect (70%)',
  'stage.p50': 'Prospect (50%)', 'stage.contact': 'Phone / mail contact',
  'deal.new': 'New deal', 'deal.title': 'Deal title', 'deal.company': 'Company', 'deal.amount': 'Amount (SEK)', 'deal.stage': 'Stage',

  'offers.offer': 'Offer', 'offers.expires': 'Expires', 'offers.active': 'Active', 'offers.expired': 'Expired', 'offers.draft': 'Draft',

  'activities.subtitle': 'Latest changes across your workspace.',

  'tickets.subject': 'Subject', 'tickets.requester': 'Requester', 'tickets.priority': 'Priority',
  'tickets.open': 'Open', 'tickets.progress': 'In progress', 'tickets.resolved': 'Resolved',
  'priority.high': 'High', 'priority.medium': 'Medium', 'priority.low': 'Low',

  'signage.subtitle': '{online} of {total} screens online',
  'signage.online': 'Online', 'signage.offline': 'Offline', 'signage.turnOn': 'Turn on', 'signage.turnOff': 'Turn off',

  'billing.subtitle': 'Paid, pending and overdue invoices at a glance.', 'billing.invoice': 'Invoice',
  'billing.due': 'Due date', 'billing.paid': 'Paid', 'billing.pending': 'Pending', 'billing.overdue': 'Overdue',
  'billing.markPaid': 'Mark as paid',

  'soon.text': 'This section is not built yet.', 'soon.back': 'Back to dashboard',

  'footer.product': 'Product', 'footer.allModules': 'All modules', 'footer.crm': 'CRM', 'footer.billing': 'Billing',
  'footer.reporting': 'Reporting', 'footer.community': 'Community', 'footer.service': 'Service',
  'footer.profile': 'Profile', 'footer.training': 'Training', 'footer.resources': 'Resources',
  'footer.support': 'Support', 'footer.guides': 'Guides', 'footer.contact': 'Contact us', 'footer.status': 'System status',
  'footer.follow': 'Follow us', 'footer.rights': 'All rights reserved.',
};

const ar = {
  'common.all': 'الكل', 'common.cancel': 'إلغاء', 'common.clear': 'مسح', 'common.close': 'إغلاق',
  'common.delete': 'حذف', 'common.noResults': 'لا توجد نتائج.', 'common.save': 'حفظ',
  'common.skip': 'انتقل إلى المحتوى', 'common.viewAll': 'عرض الكل',

  'search.placeholder': 'بحث…',

  'header.openMenu': 'فتح القائمة', 'header.notifications': 'الإشعارات', 'header.language': 'اللغة',
  'header.settings': 'الإعدادات', 'header.profile': 'الملف الشخصي', 'header.signOut': 'تسجيل الخروج',
  'header.markAllRead': 'تحديد الكل كمقروء', 'header.clearAll': 'مسح الكل',
  'header.noNotifications': 'لا توجد إشعارات جديدة.', 'header.unread': '{n} غير مقروء',

  'settings.dark': 'الوضع الداكن', 'settings.light': 'الوضع الفاتح', 'settings.reset': 'إعادة تعيين البيانات التجريبية',

  'contacts.title': 'جهات الاتصال', 'contacts.search': 'ابحث في جهات الاتصال…', 'contacts.friends': 'الأصدقاء',
  'contacts.other': 'آخرون', 'contacts.active': 'متصل', 'contacts.message': 'مراسلة', 'contacts.call': 'اتصال',

  'nav.main': 'التنقل الرئيسي', 'nav.sections': 'الأقسام', 'nav.apps': 'التطبيقات',
  'nav.dashboard': 'لوحة التحكم', 'nav.customers': 'العملاء', 'nav.contracts': 'العقود',
  'nav.floor': 'مخطط الطابق', 'nav.rooms': 'قائمة الغرف', 'nav.floorMaps': 'خرائط الطوابق',
  'nav.meetingRooms': 'غرف الاجتماعات', 'nav.invoices': 'الفواتير / الديون', 'nav.invoice': 'الفواتير',
  'nav.oneOff': 'ديون لمرة واحدة', 'nav.operations': 'العمليات', 'nav.reports': 'التقارير', 'nav.pos': 'نقاط البيع',
  'nav.spaceManagement': 'إدارة المساحات', 'nav.conferenceManagement': 'إدارة المؤتمرات',
  'nav.tickets': 'التذاكر', 'nav.crm': 'إدارة العملاء', 'nav.massEmail': 'البريد الجماعي',

  'tab.main': 'اللوحة الرئيسية', 'tab.sales': 'لوحة المبيعات', 'tab.offers': 'العروض',
  'tab.activities': 'الأنشطة', 'tab.todo': 'المهام', 'tab.tickets': 'التذاكر',
  'tab.signage': 'الشاشات', 'tab.billing': 'ملخص الفواتير',

  'stat.newClients': 'عملاء جدد', 'stat.totalSales': 'إجمالي المبيعات', 'stat.totalProfit': 'إجمالي الأرباح',
  'stat.newInvoices': 'فواتير جديدة', 'stat.newOrders': 'طلبات جديدة', 'stat.fromLastMonth': 'مقارنة بالشهر الماضي',

  'chart.revenue': 'الإيرادات', 'chart.range': 'النطاق الزمني', 'chart.3m': '3 أشهر', 'chart.6m': '6 أشهر', 'chart.12m': '12 شهرًا',
  'chart.sales': 'المبيعات', 'chart.profit': 'الأرباح', 'chart.channels': 'الطلبات حسب القناة', 'chart.orders': 'الطلبات',

  'tasks.title': 'مهامي', 'tasks.placeholder': 'أضف مهمة…', 'tasks.add': 'إضافة', 'tasks.due': 'الموعد',
  'tasks.progress': 'تم إنجاز {done} من {total}', 'tasks.empty': 'لا توجد مهام هنا.', 'tasks.filter': 'تصفية المهام',
  'tasks.active': 'نشطة', 'tasks.done': 'مكتملة', 'tasks.clearDone': 'مسح المكتملة',
  'due.today': 'اليوم', 'due.tomorrow': 'غدًا', 'due.week': 'هذا الأسبوع', 'due.later': 'لاحقًا',

  'table.statistics': 'الإحصائيات', 'table.projects': 'المشاريع', 'table.name': 'الاسم', 'table.company': 'الشركة',
  'table.startDate': 'تاريخ البدء', 'table.status': 'الحالة', 'table.amount': 'المبلغ', 'table.action': 'إجراء',
  'table.project': 'المشروع', 'table.client': 'العميل', 'table.type': 'النوع',
  'status.open': 'مفتوح', 'status.closed': 'مغلق',
  'type.development': 'تطوير', 'type.uiux': 'تصميم الواجهات', 'type.marketing': 'تسويق', 'type.seo': 'تحسين محركات البحث',

  'sales.subtitle': 'قيمة الصفقات حسب المرحلة. اختر مرحلة لتصفية الصفقات.',
  'stage.won': 'صفقة مكتسبة', 'stage.p90': 'عميل محتمل (90%)', 'stage.p70': 'عميل محتمل (70%)',
  'stage.p50': 'عميل محتمل (50%)', 'stage.contact': 'تواصل هاتفي / بريدي',
  'deal.new': 'صفقة جديدة', 'deal.title': 'عنوان الصفقة', 'deal.company': 'الشركة', 'deal.amount': 'المبلغ (كرونة سويدية)', 'deal.stage': 'المرحلة',

  'offers.offer': 'العرض', 'offers.expires': 'ينتهي في', 'offers.active': 'ساري', 'offers.expired': 'منتهي', 'offers.draft': 'مسودة',

  'activities.subtitle': 'آخر التغييرات في مساحة العمل.',

  'tickets.subject': 'الموضوع', 'tickets.requester': 'مقدم الطلب', 'tickets.priority': 'الأولوية',
  'tickets.open': 'مفتوحة', 'tickets.progress': 'قيد المعالجة', 'tickets.resolved': 'تم الحل',
  'priority.high': 'عالية', 'priority.medium': 'متوسطة', 'priority.low': 'منخفضة',

  'signage.subtitle': '{online} من {total} شاشات متصلة',
  'signage.online': 'متصلة', 'signage.offline': 'غير متصلة', 'signage.turnOn': 'تشغيل', 'signage.turnOff': 'إيقاف',

  'billing.subtitle': 'الفواتير المدفوعة والمعلقة والمتأخرة في لمحة.', 'billing.invoice': 'الفاتورة',
  'billing.due': 'تاريخ الاستحقاق', 'billing.paid': 'مدفوعة', 'billing.pending': 'معلقة', 'billing.overdue': 'متأخرة',
  'billing.markPaid': 'تحديد كمدفوعة',

  'soon.text': 'هذا القسم قيد الإنشاء.', 'soon.back': 'العودة إلى لوحة التحكم',

  'footer.product': 'المنتج', 'footer.allModules': 'كل الوحدات', 'footer.crm': 'إدارة العملاء', 'footer.billing': 'الفواتير',
  'footer.reporting': 'التقارير', 'footer.community': 'المجتمع', 'footer.service': 'الخدمات',
  'footer.profile': 'الملف الشخصي', 'footer.training': 'التدريب', 'footer.resources': 'المصادر',
  'footer.support': 'الدعم', 'footer.guides': 'الأدلة', 'footer.contact': 'اتصل بنا', 'footer.status': 'حالة النظام',
  'footer.follow': 'تابعنا', 'footer.rights': 'جميع الحقوق محفوظة.',
};

export default { en, ar };
