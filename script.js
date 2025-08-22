// Jadwal Kuliah Interaktif - Aplikasi PWA
// Oleh: Muhammad Imam Al Ma'ruf
// Politeknik Negeri Padang - Sistem Informasi

// ===== KONFIGURASI DAN VARIABEL GLOBAL =====
const DAYS = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];
const DAY_NAMES = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

// Default jadwal kuliah
const DEFAULT_SCHEDULE = {
    senin: [
        { id: generateId(), session: 1, startTime: "07:30", endTime: "08:20", subject: "Analisis dan Perancangan Sistem Informasi", lecturer: "Riyang Gumelta,S.Kom.,M.Kom", room: "Labor Multimedia", type: "Pagi" },
        { id: generateId(), session: 2, startTime: "08:20", endTime: "09:10", subject: "Analisis dan Perancangan Sistem Informasi", lecturer: "Riyang Gumelta,S.Kom.,M.Kom", room: "Labor Multimedia", type: "Pagi" },
        { id: generateId(), session: 3, startTime: "09:10", endTime: "10:00", subject: "Analisis dan Perancangan Sistem Informasi", lecturer: "Riyang Gumelta,S.Kom.,M.Kom", room: "Labor Multimedia", type: "Pagi" },
        { id: generateId(), session: 7, startTime: "13:10", endTime: "14:00", subject: "Jaringan Komputer (Teori)", lecturer: "Ardi Syawaldipa,S.Pd.,M.Kom, M. Ibrahim Nasution,S.Pd.,M.Kom", room: "Labor Jaringan", type: "Siang" },
        { id: generateId(), session: 8, startTime: "14:00", endTime: "14:50", subject: "Jaringan Komputer (Teori)", lecturer: "Ardi Syawaldipa,S.Pd.,M.Kom, M. Ibrahim Nasution,S.Pd.,M.Kom", room: "Labor Jaringan", type: "Siang" },
        { id: generateId(), session: 9, startTime: "14:50", endTime: "15:40", subject: "Jaringan Komputer", lecturer: "Ardi Syawaldipa,S.Pd.,M.Kom, M. Ibrahim Nasution,S.Pd.,M.Kom", room: "Labor Jaringan", type: "Siang" },
        { id: generateId(), session: 10, startTime: "15:40", endTime: "16:30", subject: "Jaringan Komputer", lecturer: "Ardi Syawaldipa,S.Pd.,M.Kom, M. Ibrahim Nasution,S.Pd.,M.Kom", room: "Labor Jaringan", type: "Siang" }
    ],
    selasa: [
        { id: generateId(), session: 4, startTime: "10:00", endTime: "10:50", subject: "Web Dinamis", lecturer: "Riyang Gumelta,S.Kom.,M.Kom", room: "Labor Jaringan", type: "Pagi" },
        { id: generateId(), session: 5, startTime: "10:50", endTime: "11:40", subject: "Web Dinamis", lecturer: "Riyang Gumelta,S.Kom.,M.Kom", room: "Labor Jaringan", type: "Pagi" },
        { id: generateId(), session: 6, startTime: "11:40", endTime: "12:30", subject: "Web Dinamis", lecturer: "Riyang Gumelta,S.Kom.,M.Kom", room: "Labor Jaringan", type: "Pagi" },
        { id: generateId(), session: 8, startTime: "14:00", endTime: "14:50", subject: "Kewarganegaraan", lecturer: "Ikhsan Yusda", room: "Ruang Serbaguna", type: "Siang" },
        { id: generateId(), session: 9, startTime: "14:50", endTime: "15:40", subject: "Kewarganegaraan", lecturer: "Ikhsan Yusda", room: "Ruang Serbaguna", type: "Siang" }
    ],
    rabu: [
        { id: generateId(), session: 7, startTime: "13:10", endTime: "14:00", subject: "Pemrograman Mobile (T)", lecturer: "Ulia Ulfa,S.Kom.,M.Kom, Nadila C Putri", room: "Labor Multimedia", type: "Siang" },
        { id: generateId(), session: 8, startTime: "14:00", endTime: "14:50", subject: "Pemrograman Mobile (T)", lecturer: "Ulia Ulfa,S.Kom.,M.Kom, Nadila C Putri", room: "Labor Multimedia", type: "Siang" },
        { id: generateId(), session: 9, startTime: "14:50", endTime: "15:40", subject: "Pemrograman Mobile (P)", lecturer: "Ulia Ulfa,S.Kom.,M.Kom, Nadila C Putri", room: "Labor Multimedia", type: "Siang" },
        { id: generateId(), session: 10, startTime: "15:40", endTime: "16:30", subject: "Pemrograman Mobile (P)", lecturer: "Ulia Ulfa,S.Kom.,M.Kom, Nadila C Putri", room: "Labor Multimedia", type: "Siang" }
    ],
    kamis: [
        { id: generateId(), session: 1, startTime: "07:30", endTime: "08:20", subject: "Desain Antar Muka (T)", lecturer: "Widya Wahyuni,S.Pd.,M.Kom, Nusrito Marawa", room: "Labor Multimedia", type: "Pagi" },
        { id: generateId(), session: 2, startTime: "08:20", endTime: "09:10", subject: "Desain Antar Muka (T)", lecturer: "Widya Wahyuni,S.Pd.,M.Kom, Nusrito Marawa", room: "Labor Multimedia", type: "Pagi" },
        { id: generateId(), session: 3, startTime: "09:10", endTime: "10:00", subject: "Desain Antar Muka (T)", lecturer: "Widya Wahyuni,S.Pd.,M.Kom, Nusrito Marawa", room: "Labor Multimedia", type: "Pagi" },
        { id: generateId(), session: 5, startTime: "10:50", endTime: "11:40", subject: "Bahasa Inggris Profesi", lecturer: "Yona", room: "Ruang Serbaguna", type: "Pagi" },
        { id: generateId(), session: 6, startTime: "11:40", endTime: "12:30", subject: "Bahasa Inggris Profesi", lecturer: "Yona", room: "Ruang Serbaguna", type: "Pagi" },
        { id: generateId(), session: 7, startTime: "13:10", endTime: "14:00", subject: "Interaksi Manusia dan Komputer (T)", lecturer: "Widya Wahyuni,S.Pd.,M.Kom, Nusrito Marawa", room: "Labor Multimedia", type: "Siang" },
        { id: generateId(), session: 8, startTime: "14:00", endTime: "14:50", subject: "Interaksi Manusia dan Komputer (T)", lecturer: "Widya Wahyuni,S.Pd.,M.Kom, Nusrito Marawa", room: "Labor Multimedia", type: "Siang" },
        { id: generateId(), session: 9, startTime: "14:50", endTime: "15:40", subject: "Interaksi Manusia dan Komputer (P)", lecturer: "Widya Wahyuni,S.Pd.,M.Kom, Nusrito Marawa", room: "Labor Multimedia", type: "Siang" },
        { id: generateId(), session: 10, startTime: "15:40", endTime: "16:30", subject: "Interaksi Manusia dan Komputer (P)", lecturer: "Widya Wahyuni,S.Pd.,M.Kom, Nusrito Marawa", room: "Labor Multimedia", type: "Siang" }
    ]
};

let currentDayIndex = new Date().getDay(); // 0 = Minggu, 1 = Senin, dst
let currentDisplayDay = currentDayIndex;
let scheduleData = {};
let scheduledAlarms = {};
let notificationPermission = false;

// ===== INISIALISASI APLIKASI =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadScheduleData();
    initializeClock();
    initializeTabs();
    initializeSearch();
    initializeExportButtons();
    initializeModal();
    initializeDayNavigation();
    initializeThemeToggle();
    checkCurrentClass();
    scheduleAlarms();
    requestNotificationPermission();
    
    // Update jadwal setiap menit
    setInterval(updateSchedule, 60000);
}

// ===== FUNGSI UTILITAS =====
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function timeToMinutes(timeStr) {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
}

function formatTime(date) {
    return date.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

function formatDate(date) {
    return date.toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// ===== MANAJEMEN DATA JADWAL =====
function loadScheduleData() {
    const savedData = localStorage.getItem('scheduleData');
    
    if (savedData) {
        try {
            scheduleData = JSON.parse(savedData);
        } catch (e) {
            console.error('Error parsing saved data:', e);
            scheduleData = JSON.parse(JSON.stringify(DEFAULT_SCHEDULE));
        }
    } else {
        // Load default schedule jika tidak ada data tersimpan
        scheduleData = JSON.parse(JSON.stringify(DEFAULT_SCHEDULE));
    }
    
    renderSchedule();
    saveScheduleData(); // Simpan untuk memastikan struktur data konsisten
}

function saveScheduleData() {
    localStorage.setItem('scheduleData', JSON.stringify(scheduleData));
}

// ===== RENDER JADWAL =====
function renderSchedule() {
    const tabContent = document.querySelector('.tab-content');
    if (!tabContent) return;
    
    tabContent.innerHTML = '';
    
    // Hanya render hari Senin-Kamis
    DAYS.slice(1, 5).forEach(day => {
        const dayData = scheduleData[day] || [];
        const pane = document.createElement('div');
        pane.id = day;
        pane.className = 'tab-pane';
        
        if (dayData.length === 0) {
            pane.innerHTML = createEmptyState(day);
        } else {
            pane.appendChild(createScheduleTable(dayData));
        }
        
        tabContent.appendChild(pane);
    });
    
    attachEventListeners();
    updateEmptyStateButtons();
}

function createEmptyState(day) {
    const dayIndex = DAYS.indexOf(day);
    const dayName = DAY_NAMES[dayIndex];
    
    return `
        <div class="empty-state">
            <i class="fas fa-calendar-plus"></i>
            <p>Tidak ada jadwal untuk hari ${dayName}</p>
            <button class="save-btn add-schedule-empty" data-day="${day}">
                <i class="fas fa-plus"></i> Tambah Jadwal
            </button>
        </div>
    `;
}

function createScheduleTable(dayData) {
    const tableContainer = document.createElement('div');
    tableContainer.className = 'table-responsive';
    
    // Urutkan jadwal berdasarkan sesi
    const sortedData = [...dayData].sort((a, b) => a.session - b.session);
    
    tableContainer.innerHTML = `
        <table class="schedule-table">
            <thead>
                <tr>
                    <th>Jam Ke</th>
                    <th>Waktu</th>
                    <th>Mata Kuliah</th>
                    <th>Dosen</th>
                    <th>Ruang</th>
                    <th>Sesi</th>
                    <th>Aksi</th>
                </tr>
            </thead>
            <tbody>
                ${sortedData.map(item => createTableRow(item)).join('')}
            </tbody>
        </table>
    `;
    
    return tableContainer;
}

function createTableRow(item) {
    return `
        <tr data-id="${item.id}">
            <td>${item.session}</td>
            <td>${item.startTime} - ${item.endTime}</td>
            <td>${item.subject}</td>
            <td>${item.lecturer}</td>
            <td>${item.room}</td>
            <td><span class="session-badge ${item.type.toLowerCase()}">${item.type}</span></td>
            <td class="actions">
                <button class="action-btn edit-btn" data-id="${item.id}" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete-btn" data-id="${item.id}" title="Hapus">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `;
}

// ===== EVENT LISTENERS =====
function attachEventListeners() {
    attachEditListeners();
    attachDeleteListeners();
}

function attachEditListeners() {
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', handleEditSchedule);
    });
}

function attachDeleteListeners() {
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', handleDeleteSchedule);
    });
}

function handleEditSchedule(e) {
    const id = e.currentTarget.dataset.id;
    const row = e.currentTarget.closest('tr');
    const day = row.closest('.tab-pane').id;
    const scheduleItem = scheduleData[day].find(item => item.id === id);
    
    if (scheduleItem) {
        openModal(day, scheduleItem);
    }
}

function handleDeleteSchedule(e) {
    const id = e.currentTarget.dataset.id;
    const row = e.currentTarget.closest('tr');
    const day = row.closest('.tab-pane').id;
    
    if (confirm('Apakah Anda yakin ingin menghapus jadwal ini?')) {
        scheduleData[day] = scheduleData[day].filter(item => item.id !== id);
        saveScheduleData();
        renderSchedule();
        scheduleAlarms();
        
        showNotification('Jadwal berhasil dihapus!', 'success');
    }
}

function updateEmptyStateButtons() {
    document.querySelectorAll('.add-schedule-empty').forEach(btn => {
        btn.addEventListener('click', () => {
            openModal(btn.dataset.day);
        });
    });
}

// ===== INISIALISASI KOMPONEN =====
function initializeClock() {
    function updateClock() {
        const now = new Date();
        const timeElement = document.getElementById('clock');
        const dateElement = document.getElementById('current-date');
        
        if (timeElement) timeElement.textContent = formatTime(now);
        if (dateElement) dateElement.textContent = formatDate(now);
    }
    
    updateClock();
    setInterval(updateClock, 1000);
}

function initializeTabs() {
    const tabs = document.querySelectorAll('.tab-button');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Hapus kelas aktif dari semua tab
            tabs.forEach(t => t.classList.remove('active'));
            
            // Tambah kelas aktif ke tab yang diklik
            tab.classList.add('active');
            
            // Tampilkan konten tab yang sesuai
            const targetDay = tab.dataset.day;
            document.querySelectorAll('.tab-pane').forEach(pane => {
                pane.classList.remove('active');
            });
            
            const targetPane = document.getElementById(targetDay);
            if (targetPane) targetPane.classList.add('active');
            
            // Perbarui hari yang ditampilkan
            currentDisplayDay = DAYS.indexOf(targetDay);
            updateDayDisplay();
        });
    });
    
    // Aktifkan tab hari ini
    const todayTab = document.querySelector(`.tab-button[data-day="${DAYS[currentDayIndex]}"]`);
    if (todayTab) todayTab.click();
}

function initializeDayNavigation() {
    const prevBtn = document.getElementById('prev-day');
    const nextBtn = document.getElementById('next-day');
    
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', navigateToPreviousDay);
        nextBtn.addEventListener('click', navigateToNextDay);
        updateDayDisplay();
    }
}

function navigateToPreviousDay() {
    if (currentDisplayDay > 1) {
        currentDisplayDay--;
        updateDayNavigation();
    }
}

function navigateToNextDay() {
    if (currentDisplayDay < 4) { // Hanya sampai Kamis
        currentDisplayDay++;
        updateDayNavigation();
    }
}

function updateDayNavigation() {
    const targetTab = document.querySelector(`.tab-button[data-day="${DAYS[currentDisplayDay]}"]`);
    if (targetTab) targetTab.click();
    updateDayDisplay();
}

function updateDayDisplay() {
    const displayDayElement = document.getElementById('display-day');
    const displayDateElement = document.getElementById('display-date');
    const prevBtn = document.getElementById('prev-day');
    const nextBtn = document.getElementById('next-day');
    
    if (displayDayElement) {
        displayDayElement.textContent = DAY_NAMES[currentDisplayDay];
    }
    
    if (displayDateElement) {
        const today = new Date();
        const dayDiff = currentDisplayDay - today.getDay();
        const targetDate = new Date(today);
        targetDate.setDate(today.getDate() + dayDiff);
        
        displayDateElement.textContent = targetDate.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }
    
    // Sembunyikan/tampilkan tombol navigasi berdasarkan hari
    if (prevBtn) prevBtn.style.display = currentDisplayDay === 1 ? 'none' : 'flex';
    if (nextBtn) nextBtn.style.display = currentDisplayDay === 4 ? 'none' : 'flex';
}

function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    document.querySelectorAll('.schedule-table tbody tr').forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

function initializeExportButtons() {
    const exportPdfBtn = document.getElementById('export-pdf');
    const exportExcelBtn = document.getElementById('export-excel');
    
    if (exportPdfBtn) exportPdfBtn.addEventListener('click', exportToPDF);
    if (exportExcelBtn) exportExcelBtn.addEventListener('click', exportToExcel);
}

function initializeThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    
    if (themeToggle) {
        // Cek tema yang disimpan
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            document.body.className = savedTheme;
            updateThemeIcon(savedTheme);
        }
        
        themeToggle.addEventListener('click', toggleTheme);
    }
}

function toggleTheme() {
    const isDarkMode = document.body.classList.contains('dark-mode');
    const newTheme = isDarkMode ? 'light-mode' : 'dark-mode';
    
    document.body.className = newTheme;
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const themeIcon = document.querySelector('#theme-toggle i');
    if (themeIcon) {
        themeIcon.className = theme === 'dark-mode' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// ===== MODAL MANAGEMENT =====
function initializeModal() {
    const modal = document.getElementById('schedule-modal');
    const closeBtn = document.querySelector('.close-button');
    const form = document.getElementById('schedule-form');
    const addScheduleBtn = document.getElementById('add-schedule');
    const deleteScheduleBtn = document.getElementById('delete-schedule');
    
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (form) form.addEventListener('submit', handleFormSubmit);
    if (addScheduleBtn) addScheduleBtn.addEventListener('click', handleAddSchedule);
    if (deleteScheduleBtn) deleteScheduleBtn.addEventListener('click', handleDeleteFromModal);
    
    // Event listener untuk klik di luar modal
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function handleAddSchedule() {
    const currentDay = DAYS[currentDisplayDay];
    openModal(currentDay);
}

function openModal(day, scheduleItem = null) {
    const modal = document.getElementById('schedule-modal');
    const form = document.getElementById('schedule-form');
    const modalTitle = document.querySelector('.modal-header h2');
    const daySelect = document.getElementById('day-select');
    const deleteBtn = document.getElementById('delete-schedule');
    
    if (!modal || !form) return;
    
    // Isi dropdown hari
    if (daySelect) {
        daySelect.innerHTML = '';
        DAYS.slice(1, 5).forEach(d => {
            const option = document.createElement('option');
            option.value = d;
            option.textContent = DAY_NAMES[DAYS.indexOf(d)];
            option.selected = d === day;
            daySelect.appendChild(option);
        });
    }
    
    // Jika edit mode, isi form dengan data yang ada
    if (scheduleItem) {
        if (modalTitle) modalTitle.textContent = 'Edit Jadwal Kuliah';
        form.dataset.mode = 'edit';
        form.dataset.id = scheduleItem.id;
        
        document.getElementById('session-number').value = scheduleItem.session;
        document.getElementById('start-time').value = scheduleItem.startTime;
        document.getElementById('end-time').value = scheduleItem.endTime;
        document.getElementById('subject').value = scheduleItem.subject;
        document.getElementById('lecturer').value = scheduleItem.lecturer;
        document.getElementById('room').value = scheduleItem.room;
        document.getElementById('session-type').value = scheduleItem.type;
        
        if (deleteBtn) deleteBtn.style.display = 'block';
    } else {
        // Jika tambah mode, reset form
        if (modalTitle) modalTitle.textContent = 'Tambah Jadwal Kuliah';
        form.dataset.mode = 'add';
        form.reset();
        document.getElementById('session-number').value = '';
        
        if (deleteBtn) deleteBtn.style.display = 'none';
    }
    
    // Tampilkan modal
    modal.style.display = 'block';
}

function closeModal() {
    const modal = document.getElementById('schedule-modal');
    if (modal) modal.style.display = 'none';
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const mode = form.dataset.mode;
    const daySelect = document.getElementById('day-select');
    
    if (!daySelect) return;
    
    const day = daySelect.value;
    
    const scheduleItem = {
        session: parseInt(document.getElementById('session-number').value),
        startTime: document.getElementById('start-time').value,
        endTime: document.getElementById('end-time').value,
        subject: document.getElementById('subject').value,
        lecturer: document.getElementById('lecturer').value,
        room: document.getElementById('room').value,
        type: document.getElementById('session-type').value
    };
    
    if (mode === 'add') {
        // Tambah jadwal baru
        scheduleItem.id = generateId();
        if (!scheduleData[day]) {
            scheduleData[day] = [];
        }
        scheduleData[day].push(scheduleItem);
    } else {
        // Edit jadwal yang ada
        scheduleItem.id = form.dataset.id;
        const daySchedules = scheduleData[day];
        const index = daySchedules.findIndex(item => item.id === scheduleItem.id);
        if (index !== -1) {
            daySchedules[index] = scheduleItem;
        }
    }
    
    // Simpan dan render ulang
    saveScheduleData();
    renderSchedule();
    scheduleAlarms();
    closeModal();
    
    showNotification('Jadwal berhasil disimpan!', 'success');
}

function handleDeleteFromModal() {
    const form = document.getElementById('schedule-form');
    const daySelect = document.getElementById('day-select');
    
    if (!form || !daySelect) return;
    
    const id = form.dataset.id;
    const day = daySelect.value;
    
    if (id && confirm('Apakah Anda yakin ingin menghapus jadwal ini?')) {
        scheduleData[day] = scheduleData[day].filter(item => item.id !== id);
        saveScheduleData();
        renderSchedule();
        scheduleAlarms();
        closeModal();
        
        showNotification('Jadwal berhasil dihapus!', 'success');
    }
}

// ===== FITUR NOTIFIKASI DAN ALARM =====
function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().then(permission => {
            notificationPermission = permission === 'granted';
        });
    }
}

function scheduleAlarms() {
    // Hapus semua alarm yang sudah dijadwalkan
    clearAllAlarms();
    
    // Jadwalkan alarm untuk setiap kelas
    for (const day in scheduleData) {
        scheduleData[day].forEach(item => {
            // Alarm 10 menit sebelum kelas dimulai
            const alarmTime = calculateAlarmTime(item.startTime);
            
            // Jika waktu alarm valid, jadwalkan
            if (alarmTime > Date.now()) {
                const alarmId = setTimeout(() => {
                    triggerAlarm(item);
                }, alarmTime - Date.now());
                
                scheduledAlarms[item.id] = alarmId;
            }
        });
    }
}

function calculateAlarmTime(startTime) {
    const now = new Date();
    const [hours, minutes] = startTime.split(':').map(Number);
    
    // Buat tanggal untuk alarm hari ini
    const alarmTime = new Date(now);
    alarmTime.setHours(hours, minutes - 10, 0, 0); // 10 menit sebelum kelas
    
    // Jika waktu alarm sudah lewat hari ini, jadwalkan untuk besok
    if (alarmTime < now) {
        alarmTime.setDate(alarmTime.getDate() + 1);
    }
    
    return alarmTime.getTime();
}

function clearAllAlarms() {
    for (const id in scheduledAlarms) {
        clearTimeout(scheduledAlarms[id]);
    }
    scheduledAlarms = {};
}

function triggerAlarm(scheduleItem) {
    // Tampilkan notifikasi browser
    if (notificationPermission) {
        new Notification('Kelas akan dimulai sebentar lagi!', {
            body: `${scheduleItem.subject} di ${scheduleItem.room} akan dimulai pada ${scheduleItem.startTime}`,
            icon: '/favicon.ico'
        });
    }
    
    // Tampilkan notifikasi dalam aplikasi
    showNotification(`Kelas ${scheduleItem.subject} akan dimulai 10 menit lagi!`, 'warning');
    
    // Putar suara alarm
    try {
        const audio = document.getElementById('alarm-sound');
        if (audio) {
            audio.play().catch(e => {
                console.log('Tidak dapat memutar suara alarm:', e);
            });
        }
    } catch (e) {
        console.log('Error memutar suara alarm:', e);
    }
}

function showNotification(message, type = 'info') {
    const container = document.getElementById('notification-container');
    if (!container) return;
    
    // Buat elemen notifikasi
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 
                 type === 'warning' ? 'fa-exclamation-circle' : 
                 type === 'error' ? 'fa-times-circle' : 'fa-info-circle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Tambahkan ke container
    container.appendChild(notification);
    
    // Animasi masuk
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Tutup notifikasi setelah 5 detik
    const autoClose = setTimeout(() => {
        closeNotification(notification);
    }, 5000);
    
    // Event listener untuk tombol tutup
    notification.querySelector('.notification-close').addEventListener('click', () => {
        clearTimeout(autoClose);
        closeNotification(notification);
    });
}

function closeNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// ===== FITUR KELAS BERJALAN =====
function checkCurrentClass() {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    const currentDay = DAYS[now.getDay()];
    
    if (!scheduleData[currentDay]) {
        updateCurrentClassDisplay(null);
        updateNextClassDisplay(null);
        return;
    }
    
    // Cari kelas yang sedang berlangsung
    const currentClass = scheduleData[currentDay].find(item => {
        const startTime = timeToMinutes(item.startTime);
        const endTime = timeToMinutes(item.endTime);
        return currentTime >= startTime && currentTime <= endTime;
    });
    
    // Cari kelas berikutnya
    const nextClass = findNextClass(currentDay, currentTime);
    
    updateCurrentClassDisplay(currentClass);
    updateNextClassDisplay(nextClass);
    highlightCurrentClass(currentClass);
}

function findNextClass(day, currentTime) {
    const todayClasses = scheduleData[day] || [];
    
    // Cari kelas hari ini yang belum dimulai
    const upcomingToday = todayClasses.filter(item => {
        return timeToMinutes(item.startTime) > currentTime;
    }).sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));
    
    if (upcomingToday.length > 0) {
        return upcomingToday[0];
    }
    
    // Jika tidak ada kelas lagi hari ini, cari di hari berikutnya
    const todayIndex = DAYS.indexOf(day);
    for (let i = 1; i <= 7; i++) {
        const nextDayIndex = (todayIndex + i) % 7;
        const nextDay = DAYS[nextDayIndex];
        
        // Lewati weekend
        if (nextDayIndex === 0 || nextDayIndex === 6) continue;
        
        const nextDayClasses = scheduleData[nextDay] || [];
        if (nextDayClasses.length > 0) {
            // Ambil kelas pertama di hari tersebut
            return nextDayClasses.sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime))[0];
        }
    }
    
    return null;
}

function updateCurrentClassDisplay(currentClass) {
    const currentClassInfo = document.getElementById('current-class-info');
    
    if (!currentClassInfo) return;
    
    if (currentClass) {
        currentClassInfo.innerHTML = `
            <strong>${currentClass.subject}</strong><br>
            <div class="class-details">
                <span><i class="fas fa-clock"></i> ${currentClass.startTime} - ${currentClass.endTime}</span>
                <span><i class="fas fa-user"></i> ${currentClass.lecturer}</span>
                <span><i class="fas fa-door-open"></i> ${currentClass.room}</span>
            </div>
        `;
    } else {
        currentClassInfo.textContent = 'Tidak ada kelas yang berlangsung';
    }
}

function updateNextClassDisplay(nextClass) {
    const nextClassInfo = document.getElementById('next-class-info');
    
    if (!nextClassInfo) return;
    
    if (nextClass) {
        const nextDayIndex = Object.keys(scheduleData).findIndex(day => 
            scheduleData[day].some(item => item.id === nextClass.id)
        );
        
        const dayName = nextDayIndex !== -1 ? DAY_NAMES[nextDayIndex + 1] : 'Hari berikutnya';
        
        nextClassInfo.innerHTML = `
            <strong>${nextClass.subject}</strong><br>
            <div class="class-details">
                <span><i class="fas fa-calendar"></i> ${dayName}</span>
                <span><i class="fas fa-clock"></i> ${nextClass.startTime} - ${nextClass.endTime}</span>
                <span><i class="fas fa-door-open"></i> ${nextClass.room}</span>
            </div>
        `;
    } else {
        nextClassInfo.textContent = 'Tidak ada jadwal kuliah berikutnya';
    }
}

function highlightCurrentClass(currentClass) {
    // Hapus highlight dari semua baris
    document.querySelectorAll('.schedule-table tr').forEach(row => {
        row.classList.remove('current-class');
    });
    
    // Highlight kelas yang sedang berlangsung
    if (currentClass) {
        const currentRow = document.querySelector(`tr[data-id="${currentClass.id}"]`);
        if (currentRow) {
            currentRow.classList.add('current-class');
        }
    }
}

function updateSchedule() {
    checkCurrentClass();
}

// ===== EKSPOR DATA =====
function exportToPDF() {
    showNotification('Fitur ekspor PDF akan segera hadir!', 'info');
}

function exportToExcel() {
    showNotification('Fitur ekspor Excel akan segera hadir!', 'info');
}

// ===== SERVICE WORKER (PWA SUPPORT) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}