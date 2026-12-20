/* UP6 Bootstrap theme. Client-side convenience only; Kleeja validates on the server. */
(function () {
    'use strict';
    var arabic = /^ar(?:[-_]|$)/i.test(document.documentElement.lang);
    var messages = {
        ar: {
            headline: 'ارفع ملفاتك وشاركها بسهولة', subtitle: 'اختر صورك وملفاتك، عاينها، ثم احصل على روابط جاهزة للمشاركة.',
            chooseTitle: 'ابدأ برفع ملفاتك', dropTitle: 'اسحب الصور والملفات إلى هنا', dropHint: 'أو اسحبها هنا',
            choose: 'اختر الملفات للرفع', localPreview: 'تظهر المعاينة على جهازك فقط. لا يبدأ الرفع حتى تضغط «رفع الملفات».',
            sitePolicy: 'حسب إعدادات الموقع', policyTitle: 'الأنواع المسموحة والحد الأقصى لكل ملف', batch: 'حتى {n} ملفات في الدفعة',
            ready: 'جاهز للرفع', remove: 'إزالة هذا الملف من الاختيارات', clear: 'إلغاء الاختيارات',
            selected: '{n} ملفات مختارة · {size}', upload: 'رفع الملفات', uploadCount: 'رفع {n} ملفات',
            noFiles: 'اختر ملفًا واحدًا على الأقل قبل بدء الرفع.', full: 'الحد لهذه الدفعة {n} ملفات. تم الاحتفاظ بالاختيارات السابقة.',
            unsupported: 'الملف «{name}» غير مسموح به حسب إعدادات الموقع.', oversized: 'الملف «{name}» يتجاوز الحجم المسموح ({size}).',
            emptyPolicy: 'رفع الملفات غير متاح لحسابك حاليًا حسب إعدادات الموقع.',
            unsupportedBrowser: 'تعذر إدراج هذه الملفات. استخدم زر اختيار ملف مباشرة.', badPreview: 'المعاينة غير متاحة لهذا الملف؛ سيُرفع كملف إذا كان مسموحًا.',
            uploadingNote: 'جارٍ إرسال الملفات. سيعرض الموقع صفحة الروابط عند اكتمال الرفع. لا تغلق الصفحة.',
            stepUpload: 'ارفع الملف', stepUploadHint: 'اختيار سريع ومعاينة قبل الرفع', stepCopy: 'انسخ الرابط', stepCopyHint: 'رابط مباشر جاهز للاستخدام',
            stepShare: 'شاركه', stepShareHint: 'في موقعك أو مع من تريد', copy: 'نسخ', copied: 'تم النسخ', copyAll: 'نسخ الروابط المباشرة', copyForums: 'نسخ روابط المنتديات', menu: 'القائمة', tagline: 'ارفع & شارك', heroFirst: 'من جهازك', heroSecond: 'إلى أي مكان.', heroSub: 'ملفاتك، برابط واحد.', workspace: 'مساحة الرفع', addFiles: 'أضف ملفات', previewBefore: 'المعاينة قبل الرفع', afterUpload: 'بعد الرفع', shareHeading: 'شارك بالطريقة التي تناسبك', directLink: 'رابط مباشر', forumLink: 'للمنتديات', oneClick: 'نسخ بنقرة واحدة', emptyPrompt: 'صورك وملفاتك تبدأ من هنا', emptyHint: 'اختر الملفات أو اسحبها إلى مساحة الرفع', darkMode: 'تفعيل الوضع الليلي', lightMode: 'تفعيل الوضع الفاتح',
            copyFailure: 'لم يتم النسخ تلقائيًا. الرابط محدد؛ انسخه يدويًا.', results: 'روابطك جاهزة للمشاركة',
            advertising: 'أعلن في مركز تحميل الخليج', adLead: 'ضع موقعك أمام زوار UP6.CC بإعلان نصي واضح ورابط مباشر إلى موقعك.',
            adTag: 'إعلانات نصية · روابط Dofollow', threeMonths: '3 أشهر', sixMonths: '6 أشهر', year: 'سنة كاملة', dollar: 'دولار',
            adLongTerm: 'حضور مستمر', adYear: 'الخيار السنوي', adNote: 'اختر مدة الظهور المناسبة لعلامتك. النتائج تختلف حسب محتوى الإعلان واهتمام الزوار؛ لا نضمن عدد زيارات أو ترتيبًا في محركات البحث.',
            adHow: 'كيف تحجز إعلانك؟', adHow1: 'اختر مدة الإعلان المناسبة من الباقات أعلاه.',
            adHow2: 'أرسل قيمة الباقة عبر PayPal إلى البريد التالي:', adHow3: 'أرسل إيصال الدفع ونص الإعلان والرابط المطلوب عبر البريد أو نموذج التواصل أدناه لبدء التنسيق على إدراجه.',
            contactAd: 'أرسل تفاصيل إعلانك', contactHint: 'أخبرنا بالباقة ونص الإعلان والرابط. نموذج التواصل يستخدم آلية الموقع الحالية.'
        },
        en: {
            headline: 'Upload your files. Share them easily.', subtitle: 'Choose your images and files, preview them, then get links ready to share.',
            chooseTitle: 'Start your upload', dropTitle: 'Drop images and files here', dropHint: 'Or drop them here',
            choose: 'Choose files to upload', localPreview: 'Previews stay on your device. Nothing uploads until you press Upload files.',
            sitePolicy: 'Site upload policy', policyTitle: 'Allowed file types and maximum size per file', batch: 'Up to {n} files per batch',
            ready: 'Ready to upload', remove: 'Remove this file from the selection', clear: 'Clear selection',
            selected: '{n} files selected · {size}', upload: 'Upload files', uploadCount: 'Upload {n} files',
            noFiles: 'Choose at least one file before starting your upload.', full: 'This batch allows {n} files. Existing selections have been kept.',
            unsupported: 'The file “{name}” is not allowed by the site settings.', oversized: 'The file “{name}” exceeds its permitted size ({size}).',
            emptyPolicy: 'Uploads are currently unavailable for your account under the site settings.',
            unsupportedBrowser: 'These files could not be added. Please use the individual file chooser.', badPreview: 'A preview is unavailable; this file can still upload if allowed.',
            uploadingNote: 'Sending your files. The site will show the links page once uploading finishes. Keep this page open.',
            stepUpload: 'Upload your file', stepUploadHint: 'Quick selection, preview first', stepCopy: 'Copy the link', stepCopyHint: 'A direct link ready to use',
            stepShare: 'Share it', stepShareHint: 'On your site or with anyone', copy: 'Copy', copied: 'Copied', copyAll: 'Copy direct links', copyForums: 'Copy forum links', menu: 'Menu', tagline: 'Upload & Share', heroFirst: 'From your device', heroSecond: 'To anywhere.', heroSub: 'Your files. One link.', workspace: 'Upload workspace', addFiles: 'Add files', previewBefore: 'Preview before upload', afterUpload: 'After uploading', shareHeading: 'Share your way', directLink: 'Direct link', forumLink: 'For forums', oneClick: 'One-click copying', emptyPrompt: 'Your images and files start here', emptyHint: 'Choose files or drop them into the workspace', darkMode: 'Enable dark mode', lightMode: 'Enable light mode',
            copyFailure: 'Automatic copying failed. The link is selected; copy it manually.', results: 'Your links are ready to share',
            advertising: 'Advertise on UP6.CC', adLead: 'Put your website in front of UP6.CC visitors with a clear text advertisement and a direct link.',
            adTag: 'Text advertising · Dofollow links', threeMonths: '3 months', sixMonths: '6 months', year: 'One full year', dollar: 'USD',
            adLongTerm: 'Ongoing visibility', adYear: 'Annual option', adNote: 'Choose the duration that suits your brand. Results depend on your advertisement and visitors’ interests; visitor numbers and search rankings are not guaranteed.',
            adHow: 'How to book an advertisement', adHow1: 'Choose an advertising duration above.',
            adHow2: 'Send the package amount using PayPal to this email:', adHow3: 'Send the payment receipt, advertisement text and destination URL by email or the contact form below to coordinate placement.',
            contactAd: 'Send your advertisement details', contactHint: 'Include the package, advertisement text and destination URL. This form uses the existing site contact process.'
        }
    };
    var words = messages[arabic ? 'ar' : 'en'];
    function t(key, values) {
        var text = words[key] || messages.en[key] || key;
        Object.keys(values || {}).forEach(function (name) { text = text.replace('{' + name + '}', values[name]); });
        return text;
    }
    function translate(root) {
        (root || document).querySelectorAll('[data-i18n]').forEach(function (node) { node.textContent = t(node.dataset.i18n); });
        (root || document).querySelectorAll('[data-i18n-title]').forEach(function (node) { node.setAttribute('aria-label', t(node.dataset.i18nTitle)); node.title = t(node.dataset.i18nTitle); });
    }
    function sizeText(bytes) {
        if (!Number.isFinite(Number(bytes))) return '—';
        var value = Number(bytes), unit = 0, units = ['B', 'KB', 'MB', 'GB'];
        while (value >= 1024 && unit < units.length - 1) { value /= 1024; unit++; }
        return value.toLocaleString(arabic ? 'ar' : 'en', { maximumFractionDigits: unit ? 1 : 0 }) + ' ' + units[unit];
    }
    window.update_kleeja_captcha = function (file, id) {
        var input = document.getElementById(id), image = document.getElementById('kleeja_img_captcha');
        if (input) input.value = '';
        if (image) image.src = file + '&' + Math.random();
    };
    function initUpload() {
        var form = document.getElementById('uploader');
        if (!form) return;
        var config = window.UP6_UPLOAD_CONFIG || {}, allInputs = Array.from(form.querySelectorAll('input[name^="file_"]'));
        var serverLimit = config.serverLimit === null || config.serverLimit === undefined ? allInputs.length : Math.max(0, Number(config.serverLimit) || 0);
        var limit = Math.min(5, Math.max(0, Number(config.batchLimit) || 5), serverLimit, allInputs.length);
        var inputs = allInputs.slice(0, limit), bulk = document.getElementById('up6-bulk'), choose = document.getElementById('up6-choose');
        var drop = document.getElementById('up6-drop'), submit = document.getElementById('submitr'), feedback = document.getElementById('up6-feedback');
        var ext = Array.isArray(config.extensions) ? config.extensions.map(function (e) { return String(e).replace(/^\./, '').toLowerCase(); }) : null;
        var sizes = Array.isArray(config.sizes) ? config.sizes : [];
        var urls = new Map(), previewSessions = new Map(), readers = new Map(), canAssign = false, uploading = false, dragDepth = 0;
        try { var probe = new DataTransfer(); if (inputs[0]) { inputs[0].files = probe.files; canAssign = true; } } catch (_) { /* Native file controls remain available. */ }
        allInputs.forEach(function (input, index) {
            if (index >= limit) { input.disabled = true; input.closest('.up6-file-slot').hidden = true; }
        });
        document.getElementById('up6-limit').textContent = '0 / ' + limit;
        document.getElementById('up6-limit').title = t('batch', { n: limit });
        if (canAssign) { form.classList.add('up6-enhanced'); choose.hidden = false; }
        else { inputs.forEach(function (input) { input.closest('.up6-file-slot').style.display = ''; }); }
        if (ext) {
            var accept = ext.map(function (e) { return '.' + e; }).join(',');
            inputs.forEach(function (input) { input.accept = accept; }); bulk.accept = accept;

        }
        function notify(text) { feedback.textContent = text || ''; feedback.hidden = !text; }
        function count() { return inputs.filter(function (i) { return i.files && i.files.length; }).length; }
        function updateSummary() {
            var selected = inputs.filter(function (i) { return i.files && i.files.length; }), total = selected.reduce(function (sum, i) { return sum + i.files[0].size; }, 0);
            document.getElementById('up6-selection-heading').hidden = !selected.length;
            document.getElementById('up6-selection-summary').textContent = t('selected', { n: selected.length, size: sizeText(total) });
            submit.value = arabic ? 'رفع ومشاركة' : 'Upload & share';
            document.getElementById('up6-limit').textContent = selected.length + ' / ' + limit;
            document.getElementById('up6-limit').setAttribute('aria-label', t('selected', { n: selected.length, size: sizeText(total) }) + ' · ' + t('batch', { n: limit }));
            document.getElementById('up6-empty').hidden = !canAssign || selected.length > 0;
            if (canAssign) submit.disabled = selected.length === 0 || uploading;
        }
        function validation(file) {
            if (!ext) return '';
            var dot = file.name.lastIndexOf('.'), type = dot >= 0 ? file.name.slice(dot + 1).toLowerCase() : '';
            var index = ext.indexOf(type);
            if (index < 0) return t('unsupported', { name: file.name });
            if (Number.isFinite(Number(sizes[index])) && file.size > Number(sizes[index])) return t('oversized', { name: file.name, size: sizeText(sizes[index]) });
            return '';
        }
        function extensionOf(file) {
            var dot = file.name.lastIndexOf('.');
            return dot < 0 ? '' : file.name.slice(dot + 1).trim().toLowerCase();
        }
        function setFileIcon(icon, extension) {
            var category = 'file';
            if (extension === 'pdf') category = 'pdf';
            else if (/^(doc|docx|odt|rtf)$/.test(extension)) category = 'word';
            else if (/^(xls|xlsx|ods|csv)$/.test(extension)) category = 'sheet';
            else if (/^(ppt|pptx|odp)$/.test(extension)) category = 'slides';
            else if (/^(zip|rar|7z|tar|gz)$/.test(extension)) category = 'archive';
            else if (/^(mp3|wav|ogg|m4a|flac|aac)$/.test(extension)) category = 'audio';
            else if (/^(mp4|mov|webm|mkv|avi)$/.test(extension)) category = 'video';
            else if (/^(jpg|jpeg|png|gif|webp|bmp|avif|ico|svg|tif|tiff|heic|heif)$/.test(extension)) category = 'image';
            else if (/^(txt|md|log)$/.test(extension)) category = 'text';
            else if (/^(js|css|html|json|xml|py|php)$/.test(extension)) category = 'code';
            icon.className = 'up6-file-icon up6-icon-' + category;
            icon.replaceChildren();
            var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
            svg.setAttribute('viewBox', '0 0 40 48'); svg.setAttribute('aria-hidden', 'true');
            var outline = document.createElementNS(ns, 'path');
            outline.setAttribute('d', 'M8 2h17l11 11v30a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Z');
            outline.setAttribute('fill', 'currentColor'); outline.setAttribute('opacity', '.12');
            var fold = document.createElementNS(ns, 'path');
            fold.setAttribute('d', 'M25 2v11h11M12 21h16M12 26h11');
            fold.setAttribute('stroke', 'currentColor'); fold.setAttribute('stroke-width', '2'); fold.setAttribute('fill', 'none');
            svg.append(outline, fold);
            var label = document.createElement('b'); label.textContent = extension ? extension.toUpperCase().slice(0, 7) : 'FILE'; label.dir = 'ltr';
            icon.append(svg, label);
        }
        function release(input) {
            previewSessions.delete(input);
            if (readers.has(input)) { var reader = readers.get(input); readers.delete(input); if (reader.readyState === 1) reader.abort(); }
            if (urls.has(input)) { URL.revokeObjectURL(urls.get(input)); urls.delete(input); }
        }
        function render(input) {
            release(input);
            var slot = input.closest('.up6-file-slot'), preview = slot.querySelector('.up6-preview'), image = preview.querySelector('img'), icon = preview.querySelector('.up6-file-icon');
            image.onload = null; image.onerror = null; image.removeAttribute('src'); image.hidden = true; icon.hidden = false;
            var file = input.files && input.files[0];
            slot.classList.toggle('has-file', !!file); preview.hidden = !file;
            if (!file) { updateSummary(); return; }
            var extension = extensionOf(file), session = {};
            previewSessions.set(input, session);
            function current() { return previewSessions.get(input) === session; }
            slot.style.display = '';
            preview.querySelector('.up6-file-name').textContent = file.name;
            preview.querySelector('.up6-file-name').title = file.name;
            preview.querySelector('.up6-file-size').textContent = sizeText(file.size);
            var status = preview.querySelector('.up6-ready'); status.textContent = t('ready'); status.removeAttribute('title');
            setFileIcon(icon, extension);
            var rasterMimes = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', bmp: 'image/bmp', avif: 'image/avif', ico: 'image/x-icon' };
            // Extension identifies a preview candidate even if the OS reports an empty/incorrect MIME.
            // This does not change the permitted extensions or the original bytes sent to Kleeja.
            var previewMime = rasterMimes[extension] || (/^image\/(jpeg|png|x-png|gif|webp|bmp|avif|x-icon|vnd.microsoft.icon)$/i.test(file.type) ? file.type : null);
            // SVG is not injected or previewed; it receives a file icon like other non-raster formats.
            if (extension === 'svg') previewMime = null;
            if (previewMime) {
                var triedReader = false;
                function unavailable() {
                    if (!current()) return;
                    image.hidden = true; icon.hidden = false;
                    status.textContent = arabic ? 'جاهز للرفع · المصغرة غير متاحة' : 'Ready to upload · thumbnail unavailable';
                    status.title = t('badPreview');
                }
                function readFallback() {
                    if (!current() || triedReader || !window.FileReader) { unavailable(); return; }
                    triedReader = true;
                    var reader = new FileReader(); readers.set(input, reader);
                    reader.onload = function () {
                        if (!current()) return;
                        readers.delete(input);
                        image.src = String(reader.result).replace(/^data:[^;]*;/, 'data:' + previewMime + ';');
                    };
                    reader.onerror = function () { readers.delete(input); unavailable(); };
                    try { reader.readAsDataURL(file); } catch (_) { unavailable(); }
                }
                image.onload = function () {
                    if (!current()) return;
                    if (!image.naturalWidth) { unavailable(); return; }
                    image.hidden = false; icon.hidden = true;
                };
                image.onerror = function () { if (current()) { if (!triedReader) readFallback(); else unavailable(); } };
                image.alt = file.name;
                if (window.URL && URL.createObjectURL) {
                    try { var url = URL.createObjectURL(file); urls.set(input, url); image.src = url; }
                    catch (_) { readFallback(); }
                } else readFallback();
            }
            updateSummary();
        }
        function clearInput(input) { input.value = ''; render(input); }
        function addFiles(files) {
            if (!canAssign || uploading) return notify(t('unsupportedBrowser'));
            var warnings = [];
            Array.from(files).forEach(function (file) {
                var error = validation(file); if (error) { warnings.push(error); return; }
                var empty = inputs.find(function (input) { return !input.files.length; });
                if (!empty) { if (!warnings.includes(t('full', { n: limit }))) warnings.push(t('full', { n: limit })); return; }
                try { var transfer = new DataTransfer(); transfer.items.add(file); empty.files = transfer.files; render(empty); }
                catch (_) { warnings.push(t('unsupportedBrowser')); }
            });
            notify(warnings.join('\n')); bulk.value = '';
        }
        inputs.forEach(function (input, index) {
            input.addEventListener('change', function () {
                var file = input.files[0], error = file ? validation(file) : '';
                if (error) { clearInput(input); notify(error); return; }
                notify(''); render(input);
                if (!canAssign && inputs[index + 1]) inputs[index + 1].closest('.up6-file-slot').style.display = '';
            });
            input.closest('.up6-file-slot').querySelector('.up6-remove').addEventListener('click', function () { if (!uploading) { clearInput(input); notify(''); } });
        });
        choose.addEventListener('click', function () { if (count() >= limit) notify(t('full', { n: limit })); else bulk.click(); });
        bulk.addEventListener('change', function () { addFiles(bulk.files); });
        drop.addEventListener('dragenter', function (event) { event.preventDefault(); dragDepth++; drop.classList.add('is-dragging'); });
        drop.addEventListener('dragover', function (event) { event.preventDefault(); if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy'; });
        drop.addEventListener('dragleave', function (event) { event.preventDefault(); if (--dragDepth <= 0) { dragDepth = 0; drop.classList.remove('is-dragging'); } });
        drop.addEventListener('drop', function (event) { event.preventDefault(); dragDepth = 0; drop.classList.remove('is-dragging'); if (event.dataTransfer) addFiles(event.dataTransfer.files); });
        document.getElementById('up6-clear').addEventListener('click', function () { inputs.forEach(clearInput); notify(''); });
        form.addEventListener('submit', function (event) {
            if (uploading) { event.preventDefault(); return; }
            if (!count()) { event.preventDefault(); notify(t('noFiles')); return; }
            var invalid = inputs.filter(function (i) { return i.files.length; }).map(function (i) { return validation(i.files[0]); }).filter(Boolean);
            if (invalid.length) { event.preventDefault(); notify(invalid.join('\n')); return; }
            if (count() > limit) { event.preventDefault(); notify(t('full', { n: limit })); return; }
            uploading = true;
            form.hidden = true;
            document.getElementById('loadbox').style.display = 'block';
            // Do not disable submitr: PHP uses its submitted name to start the existing upload.
        });
        window.addEventListener('pageshow', function (event) { if (event.persisted) { uploading = false; form.hidden = false; document.getElementById('loadbox').style.display = 'none'; inputs.forEach(render); updateSummary(); } });
        window.addEventListener('pagehide', function () { inputs.forEach(release); });
        updateSummary();
        if (!limit || (ext && !ext.length)) { choose.disabled = true; submit.disabled = true; notify(t('emptyPolicy')); }
    }
    function initCopy() {
        var rows = Array.from(document.querySelectorAll('.up6-copy-row'));
        rows.forEach(function (row) {
            var field = row.querySelector('textarea,input'), button = row.querySelector('.up6-copy');
            if (!field || !button) return;
            button.textContent = t('copy');
            button.addEventListener('click', function () { copyText(field.value, button, field); });
        });
        var direct = Array.from(document.querySelectorAll('[data-link-kind="direct"]'));
        var forum = Array.from(document.querySelectorAll('[data-link-kind="forum"]'));
        if (direct.length > 1 || forum.length > 1) {
            var toolbar = document.createElement('div'); toolbar.className = 'up6-results-toolbar';
            var label = document.createElement('strong'); label.textContent = t('results');
            var buttons = document.createElement('div'); buttons.className = 'up6-results-actions';
            function addCopyButton(fields, key, className) {
                if (!fields.length) return;
                var button = document.createElement('button'); button.type = 'button'; button.className = className; button.textContent = t(key);
                button.dataset.copyKind = key === 'copyForums' ? 'forum' : 'direct';
                button.addEventListener('click', function () { copyText(fields.map(function (f) { return f.value; }).join('\n'), button, fields[0]); });
                buttons.append(button);
            }
            addCopyButton(direct, 'copyAll', 'up6-button');
            addCopyButton(forum, 'copyForums', 'up6-button up6-button-secondary');
            toolbar.append(label, buttons); var first = document.querySelector('.up6-result'); if (first) first.before(toolbar);
        }
    }
    function initMobileMenu() {
        var menu = document.getElementById('up6-mobile-menu');
        if (!menu) return;
        document.addEventListener('click', function (event) { if (menu.open && !menu.contains(event.target)) menu.open = false; });
        document.addEventListener('keydown', function (event) { if (event.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
        menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { menu.open = false; }); });
        window.addEventListener('resize', function () { if (window.innerWidth >= 768) menu.open = false; });
    }

    function copyText(value, button, field) {
        function done() { var old = button.textContent; button.textContent = t('copied'); button.classList.add('is-copied'); setTimeout(function () { button.textContent = old; button.classList.remove('is-copied'); }, 1600); }
        function fallback() {
            var temp = document.createElement('textarea'); temp.value = value; temp.style.position = 'fixed'; temp.style.opacity = '0'; document.body.append(temp); temp.select();
            var ok = false; try { ok = document.execCommand('copy'); } catch (_) { /* Show truthful manual-copy state. */ } temp.remove();
            if (ok) done(); else { if (field) { field.focus(); field.select(); } button.title = t('copyFailure'); button.setAttribute('aria-label', t('copyFailure')); }
        }
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(value).then(done).catch(fallback); else fallback();
    }
    function initTheme() {
        var button = document.getElementById('up6-theme-toggle');
        if (!button) return;
        function refresh() {
            var dark = document.documentElement.dataset.theme === 'dark';
            button.setAttribute('aria-pressed', String(dark));
            button.setAttribute('aria-label', t(dark ? 'lightMode' : 'darkMode'));
            button.title = t(dark ? 'lightMode' : 'darkMode');
        }
        button.hidden = false; refresh();
        button.addEventListener('click', function () {
            var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
            document.documentElement.dataset.theme = next;
            try { localStorage.setItem('up6-theme', next); } catch (_) { /* Toggling still works for this page. */ }
            refresh();
        });
        window.addEventListener('storage', function (event) {
            if (event.key === 'up6-theme') { document.documentElement.dataset.theme = event.newValue === 'dark' ? 'dark' : 'light'; refresh(); }
        });
        window.addEventListener('pageshow', refresh);
    }
    function start() {
        translate(); initTheme(); initUpload(); initCopy(); initMobileMenu();
        if (window.jQuery && window.jQuery.fn.tooltip) window.jQuery('[data-toggle="tooltip"]').tooltip({ container: 'body' });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
