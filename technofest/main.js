/* ===========================
   NEXUSAI SMART CAMPUS — JS
   =========================== */

// ====================== DATA ======================
const SEARCH_DATA = [
    { name: 'Computer Science Department', category: 'Department', icon: '💻' },
    { name: 'Electronics & Communication', category: 'Department', icon: '📡' },
    { name: 'Mechanical Engineering', category: 'Department', icon: '⚙️' },
    { name: 'Civil Engineering', category: 'Department', icon: '🏗️' },
    { name: 'Business Administration', category: 'Department', icon: '📊' },
    { name: 'Applied Sciences', category: 'Department', icon: '🔬' },
    { name: 'Dr. Rajesh Kumar — AI & Machine Learning', category: 'Faculty', icon: '👨‍🏫' },
    { name: 'Prof. Anita Sharma — VLSI Design', category: 'Faculty', icon: '👩‍🏫' },
    { name: 'Dr. Vikram Singh — Robotics', category: 'Faculty', icon: '👨‍🔬' },
    { name: 'Dr. Priya Patel — Digital Marketing', category: 'Faculty', icon: '👩‍💼' },
    { name: 'Dr. Meena Gupta — Data Science', category: 'Faculty', icon: '👩‍🏫' },
    { name: 'Prof. Arun Joshi — Cybersecurity', category: 'Faculty', icon: '👨‍🏫' },
    { name: 'Central Library', category: 'Facility', icon: '📚' },
    { name: 'Main Auditorium', category: 'Facility', icon: '🎭' },
    { name: 'Sports Complex', category: 'Facility', icon: '🏅' },
    { name: 'Cafeteria & Food Court', category: 'Facility', icon: '☕' },
    { name: 'Computer Lab (Block A, Floor 3)', category: 'Facility', icon: '🖥️' },
    { name: 'Placement Cell (Admin Block)', category: 'Facility', icon: '💼' },
    { name: 'Hostel Office', category: 'Facility', icon: '🏠' },
    { name: 'Campus Wi-Fi Support', category: 'Facility', icon: '📶' },
    { name: 'AI & Future Tech Symposium — Oct 15', category: 'Event', icon: '🎤' },
    { name: 'Global Tech Placement Drive — Oct 18', category: 'Event', icon: '💼' },
    { name: 'ML Workshop — Oct 20', category: 'Event', icon: '🧠' },
    { name: 'TechnoFest Gala Night — Oct 22', category: 'Event', icon: '🎉' },
    { name: 'Admission Requirements', category: 'Info', icon: '📝' },
    { name: 'Scholarship Information', category: 'Info', icon: '🎓' },
    { name: 'Exam Timetable', category: 'Info', icon: '📅' },
    { name: 'Hostel Application', category: 'Info', icon: '🏠' },
];

const TIMETABLE = {
    cse: {
        mon: [
            { time: '09:00 - 10:00', subject: 'Artificial Intelligence', teacher: 'Dr. Rajesh Kumar', room: 'Room 301' },
            { time: '10:00 - 11:00', subject: 'Database Systems', teacher: 'Prof. Meena Gupta', room: 'Room 302' },
            { time: '11:15 - 12:15', subject: 'Computer Networks', teacher: 'Prof. Arun Joshi', room: 'Room 303' },
            { time: '01:00 - 02:30', subject: 'AI Lab (Practical)', teacher: 'Dr. Rajesh Kumar', room: 'Lab 301' },
            { time: '02:30 - 04:00', subject: 'Mini Project Work', teacher: 'Self Study', room: 'Lab 302' },
        ],
        tue: [
            { time: '09:00 - 10:00', subject: 'Machine Learning', teacher: 'Dr. Rajesh Kumar', room: 'Room 301' },
            { time: '10:00 - 11:00', subject: 'Software Engineering', teacher: 'Prof. Neha Verma', room: 'Room 304' },
            { time: '11:15 - 12:15', subject: 'Cloud Computing', teacher: 'Prof. Arun Joshi', room: 'Room 303' },
            { time: '01:00 - 02:30', subject: 'DBMS Lab (Practical)', teacher: 'Prof. Meena Gupta', room: 'Lab 303' },
        ],
        wed: [
            { time: '09:00 - 10:00', subject: 'Artificial Intelligence', teacher: 'Dr. Rajesh Kumar', room: 'Room 301' },
            { time: '10:00 - 11:00', subject: 'Compiler Design', teacher: 'Dr. Suresh Iyer', room: 'Room 305' },
            { time: '11:15 - 12:15', subject: 'Computer Networks', teacher: 'Prof. Arun Joshi', room: 'Room 303' },
            { time: '01:00 - 03:00', subject: 'Sports / Extracurricular', teacher: '—', room: 'Sports Complex' },
        ],
        thu: [
            { time: '09:00 - 10:00', subject: 'Machine Learning', teacher: 'Dr. Rajesh Kumar', room: 'Room 301' },
            { time: '10:00 - 11:00', subject: 'Database Systems', teacher: 'Prof. Meena Gupta', room: 'Room 302' },
            { time: '11:15 - 12:15', subject: 'Software Engineering', teacher: 'Prof. Neha Verma', room: 'Room 304' },
            { time: '01:00 - 02:30', subject: 'Network Lab (Practical)', teacher: 'Prof. Arun Joshi', room: 'Lab 304' },
        ],
        fri: [
            { time: '09:00 - 10:00', subject: 'Cloud Computing', teacher: 'Prof. Arun Joshi', room: 'Room 303' },
            { time: '10:00 - 11:00', subject: 'Compiler Design', teacher: 'Dr. Suresh Iyer', room: 'Room 305' },
            { time: '11:15 - 01:00', subject: 'Seminar / Guest Lecture', teacher: 'Varies', room: 'Auditorium' },
            { time: '02:00 - 04:00', subject: 'Mini Project Review', teacher: 'Dr. Rajesh Kumar', room: 'Room 301' },
        ],
    },
    ece: {
        mon: [
            { time: '09:00 - 10:00', subject: 'VLSI Design', teacher: 'Prof. Anita Sharma', room: 'Room 201' },
            { time: '10:00 - 11:00', subject: 'Embedded Systems', teacher: 'Dr. Ramesh Babu', room: 'Room 202' },
            { time: '11:15 - 12:15', subject: 'Signal Processing', teacher: 'Prof. Kavitha Rajan', room: 'Room 203' },
            { time: '01:00 - 02:30', subject: 'VLSI Lab', teacher: 'Prof. Anita Sharma', room: 'Lab 201' },
        ],
        tue: [
            { time: '09:00 - 10:00', subject: 'IoT Systems', teacher: 'Dr. Ramesh Babu', room: 'Room 202' },
            { time: '10:00 - 11:00', subject: 'Communication Engg.', teacher: 'Prof. Kavitha Rajan', room: 'Room 203' },
            { time: '11:15 - 12:15', subject: 'VLSI Design', teacher: 'Prof. Anita Sharma', room: 'Room 201' },
        ],
        wed: [
            { time: '09:00 - 10:00', subject: 'Embedded Systems', teacher: 'Dr. Ramesh Babu', room: 'Room 202' },
            { time: '10:00 - 11:00', subject: 'Signal Processing', teacher: 'Prof. Kavitha Rajan', room: 'Room 203' },
            { time: '01:00 - 03:00', subject: 'IoT Lab', teacher: 'Dr. Ramesh Babu', room: 'Lab 202' },
        ],
        thu: [
            { time: '09:00 - 10:00', subject: 'Communication Engg.', teacher: 'Prof. Kavitha Rajan', room: 'Room 203' },
            { time: '10:00 - 11:00', subject: 'IoT Systems', teacher: 'Dr. Ramesh Babu', room: 'Room 202' },
            { time: '01:00 - 02:30', subject: 'Embedded Lab', teacher: 'Dr. Ramesh Babu', room: 'Lab 201' },
        ],
        fri: [
            { time: '09:00 - 10:00', subject: 'VLSI Design', teacher: 'Prof. Anita Sharma', room: 'Room 201' },
            { time: '10:00 - 11:00', subject: 'Signal Processing', teacher: 'Prof. Kavitha Rajan', room: 'Room 203' },
            { time: '11:15 - 01:00', subject: 'Seminar', teacher: 'Varies', room: 'Auditorium' },
        ],
    },
    mech: {
        mon: [
            { time: '09:00 - 10:00', subject: 'Thermodynamics', teacher: 'Prof. Ravi Shankar', room: 'Room 101' },
            { time: '10:00 - 11:00', subject: 'Robotics', teacher: 'Dr. Vikram Singh', room: 'Room 102' },
            { time: '11:15 - 12:15', subject: 'CAD/CAM', teacher: 'Prof. Deepak Rao', room: 'Room 103' },
            { time: '01:00 - 02:30', subject: 'Robotics Lab', teacher: 'Dr. Vikram Singh', room: 'Lab 101' },
        ],
        tue: [
            { time: '09:00 - 10:00', subject: 'Fluid Mechanics', teacher: 'Prof. Ravi Shankar', room: 'Room 101' },
            { time: '10:00 - 11:00', subject: 'Manufacturing Tech', teacher: 'Prof. Deepak Rao', room: 'Room 103' },
            { time: '01:00 - 02:30', subject: 'CAD Lab', teacher: 'Prof. Deepak Rao', room: 'Lab 102' },
        ],
        wed: [
            { time: '09:00 - 10:00', subject: 'Thermodynamics', teacher: 'Prof. Ravi Shankar', room: 'Room 101' },
            { time: '10:00 - 11:00', subject: 'Robotics', teacher: 'Dr. Vikram Singh', room: 'Room 102' },
            { time: '01:00 - 03:00', subject: 'Workshop Practice', teacher: 'Lab Staff', room: 'Workshop' },
        ],
        thu: [
            { time: '09:00 - 10:00', subject: 'CAD/CAM', teacher: 'Prof. Deepak Rao', room: 'Room 103' },
            { time: '10:00 - 11:00', subject: 'Fluid Mechanics', teacher: 'Prof. Ravi Shankar', room: 'Room 101' },
            { time: '01:00 - 02:30', subject: 'Thermal Lab', teacher: 'Prof. Ravi Shankar', room: 'Lab 103' },
        ],
        fri: [
            { time: '09:00 - 10:00', subject: 'Manufacturing Tech', teacher: 'Prof. Deepak Rao', room: 'Room 103' },
            { time: '10:00 - 11:00', subject: 'Robotics', teacher: 'Dr. Vikram Singh', room: 'Room 102' },
            { time: '11:15 - 01:00', subject: 'Seminar', teacher: 'Varies', room: 'Auditorium' },
        ],
    }
};

const CHATBOT_RESPONSES = [
    { keywords: ['admission', 'apply', 'enroll', 'join'], response: '📝 <strong>Admissions:</strong> Apply online through our portal by <strong>October 30th</strong>. You need a valid 12th grade certificate with minimum 60% marks. JEE/State CET scores are considered for merit-based seats. Visit the Admin Block (Block C) for in-person queries.' },
    { keywords: ['timetable', 'schedule', 'class', 'lecture', 'period'], response: '📅 <strong>Timetable:</strong> You can view the full interactive timetable in the <strong>Academics</strong> section above. Select your department and day to see all classes, labs, and rooms. Classes typically run from 9 AM to 4 PM.' },
    { keywords: ['event', 'symposium', 'fest', 'gala', 'workshop'], response: '🎤 <strong>Upcoming Events:</strong><br>• Oct 15 — AI & Future Tech Symposium (Auditorium)<br>• Oct 18 — Global Tech Placement Drive<br>• Oct 20 — Hands-on ML Workshop (Lab 301)<br>• Oct 22 — TechnoFest Gala Night<br>Register through the Events section!' },
    { keywords: ['library', 'book', 'reading', 'study'], response: '📚 <strong>Central Library:</strong> Open <strong>8 AM – 10 PM</strong> (regular days), <strong>24/7 during exam weeks</strong>. Located near Block A. 50,000+ books, 200+ e-journals. Bring your student ID for entry.' },
    { keywords: ['placement', 'job', 'recruit', 'hire', 'career', 'intern'], response: '💼 <strong>Placement Cell:</strong> Located in Admin Block, 2nd Floor, Room 204. Hours: 9 AM – 4 PM.<br>• Google, Microsoft, Amazon visiting Oct 18<br>• Average package: ₹8.5 LPA<br>• Highest package: ₹42 LPA<br>Contact: placement@nexuscampus.edu' },
    { keywords: ['map', 'where', 'navigate', 'location', 'direction', 'find', 'building', 'block'], response: '🗺️ <strong>Campus Navigation:</strong> Use the interactive <strong>Campus Map</strong> section to find any building. Key locations:<br>• Block A (CS/IT) — North<br>• Block B (ECE/Mech) — Center<br>• Library — Northeast<br>• Auditorium — West<br>• Cafeteria — Southeast' },
    { keywords: ['wifi', 'internet', 'network', 'connect'], response: '📶 <strong>Campus Wi-Fi:</strong> Connect to <strong>"Nexus_Secure"</strong>. A login page will open — use your student ID & portal password. Speed: up to <strong>1 Gbps</strong>. IT support: helpdesk@nexuscampus.edu' },
    { keywords: ['hostel', 'accommodation', 'room', 'dormitory'], response: '🏠 <strong>Hostel:</strong> Applications open every June. Apply via the Student Portal under "Hostel Services". Allotment is based on distance from campus and academic merit. Hostel fee: ₹60,000/year (includes meals).' },
    { keywords: ['scholarship', 'financial', 'aid', 'fee'], response: '🎓 <strong>Scholarships:</strong><br>• Merit Scholarships — Top 10% per department<br>• Need-Based Financial Aid<br>• Sports Scholarships<br>• Govt Scholarships (SC/ST/OBC)<br>Applications open in August. Visit the Scholarship Cell (Admin Block, Room 102).' },
    { keywords: ['faculty', 'professor', 'teacher', 'staff', 'hod'], response: '👩‍🏫 <strong>Faculty Directory:</strong> We have 200+ faculty members. Notable ones:<br>• Dr. Rajesh Kumar (AI/ML, CSE)<br>• Prof. Anita Sharma (VLSI, ECE)<br>• Dr. Vikram Singh (Robotics, Mech)<br>• Dr. Priya Patel (Marketing, BBA)<br>Browse the full directory in the Academics section.' },
    { keywords: ['exam', 'result', 'grade', 'marks', 'cgpa'], response: '📊 <strong>Exams & Results:</strong> Mid-sem exams are in November, End-sem in December. Results are published on the Student Portal within 2 weeks. You can check your CGPA, semester grades, and download mark sheets from the portal.' },
    { keywords: ['cafeteria', 'food', 'canteen', 'eat', 'mess'], response: '☕ <strong>Cafeteria:</strong> 3 canteens available (Veg & Non-Veg). Open <strong>7 AM – 9 PM</strong>. Located in the southeast area of campus. Try the famous \'Campus Special Thali\' for just ₹80!' },
    { keywords: ['sport', 'gym', 'cricket', 'football', 'basketball', 'swimming'], response: '🏅 <strong>Sports Complex:</strong> Located in the southwest area. Facilities include:<br>• Cricket & Football grounds<br>• Basketball & Tennis courts<br>• Gym (6 AM – 9 PM)<br>• Olympic-size Swimming Pool<br>Sports hour: Wed 1–3 PM for all departments.' },
    { keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon'], response: '👋 Hello! Welcome to NexusAI Smart Campus. I can help you with:<br>• 📝 Admissions<br>• 📅 Timetables<br>• 🎤 Events<br>• 🗺️ Campus Navigation<br>• 💼 Placements<br>• 📚 Library<br>What would you like to know?' },
    { keywords: ['thank', 'thanks', 'bye', 'goodbye'], response: '😊 You\'re welcome! Feel free to ask anything else anytime. Have a great day on campus! 🎓' },
    { keywords: ['department', 'branch', 'course'], response: '🏛️ <strong>Departments:</strong><br>• Computer Science & Engineering<br>• Electronics & Communication<br>• Mechanical Engineering<br>• Civil Engineering<br>• Business Administration<br>• Applied Sciences<br>Click any department in the Academics section for more details!' },
];

// ====================== SMART SEARCH ======================
const searchInput = document.getElementById('smart-search-input');
const searchResults = document.getElementById('search-results');

searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    if (query.length < 2) { searchResults.classList.add('hidden'); return; }

    const matches = SEARCH_DATA.filter(item =>
        item.name.toLowerCase().includes(query) || item.category.toLowerCase().includes(query)
    ).slice(0, 8);

    if (matches.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item" style="color:var(--text-dim)">No results found. Try the AI chatbot!</div>';
    } else {
        searchResults.innerHTML = matches.map(item =>
            `<div class="search-result-item" onclick="handleSearchClick('${item.name}')">
                <span class="sr-icon">${item.icon}</span>
                <span>${item.name}</span>
                <span class="sr-category">${item.category}</span>
            </div>`
        ).join('');
    }
    searchResults.classList.remove('hidden');
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('#smart-search-box')) searchResults.classList.add('hidden');
});

function handleSearchClick(name) {
    searchResults.classList.add('hidden');
    searchInput.value = '';
    // Scroll to relevant section based on category
    const item = SEARCH_DATA.find(d => d.name === name);
    if (!item) return;
    const sectionMap = { Department: 'academics', Faculty: 'academics', Facility: 'campus', Event: 'events', Info: 'support' };
    const targetSection = sectionMap[item.category] || 'home';
    document.getElementById(targetSection)?.scrollIntoView({ behavior: 'smooth' });
}

// ====================== TIMETABLE ======================
const ttDept = document.getElementById('timetable-dept');
const ttDay = document.getElementById('timetable-day');
const ttGrid = document.getElementById('timetable-grid');

function renderTimetable() {
    const dept = ttDept.value;
    const day = ttDay.value;
    const slots = TIMETABLE[dept]?.[day] || [];

    if (slots.length === 0) {
        ttGrid.innerHTML = '<div class="tt-slot" style="text-align:center;grid-column:1/-1">No classes scheduled for this day 🎉</div>';
        return;
    }

    ttGrid.innerHTML = slots.map(slot => `
        <div class="tt-slot">
            <div class="tt-time">${slot.time}</div>
            <div class="tt-subject">${slot.subject}</div>
            <div class="tt-teacher">👨‍🏫 ${slot.teacher}</div>
            <div class="tt-room">📍 ${slot.room}</div>
        </div>
    `).join('');
}

// Set the day dropdown to today's day
const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const today = days[new Date().getDay()];
if (ttDay.querySelector(`option[value="${today}"]`)) ttDay.value = today;
renderTimetable();
ttDept.addEventListener('change', renderTimetable);
ttDay.addEventListener('change', renderTimetable);

// Update section title when dept changes
ttDept.addEventListener('change', () => {
    const labels = { cse: 'CSE', ece: 'ECE', mech: 'Mech' };
    document.querySelector('#timetable-section .sub-title').innerHTML = `Today's <span class="accent">Timetable</span> — ${labels[ttDept.value] || ttDept.value.toUpperCase()} Sem 6`;
});

// ====================== CAMPUS MAP ======================
const mapBuildings = document.querySelectorAll('.map-building');
const mapTitle = document.getElementById('map-info-title');
const mapDesc = document.getElementById('map-info-desc');
const mapExtra = document.getElementById('map-info-extra');

mapBuildings.forEach(bldg => {
    bldg.addEventListener('click', () => {
        mapBuildings.forEach(b => b.classList.remove('active'));
        bldg.classList.add('active');
        mapTitle.textContent = bldg.dataset.name;
        const infoLines = bldg.dataset.info.split('. ');
        mapDesc.textContent = infoLines[0];
        mapExtra.innerHTML = infoLines.slice(1).map(line => `<p style="margin-top:6px">• ${line}</p>`).join('');
    });
});

// ====================== FAQ ACCORDION ======================
document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
        const answer = q.nextElementSibling;
        const toggle = q.querySelector('.faq-toggle');
        const isOpen = !answer.classList.contains('hidden');

        // Close all others
        document.querySelectorAll('.faq-a').forEach(a => a.classList.add('hidden'));
        document.querySelectorAll('.faq-toggle').forEach(t => { t.textContent = '+'; t.style.transform = 'rotate(0)'; });

        if (!isOpen) {
            answer.classList.remove('hidden');
            toggle.textContent = '−';
            toggle.style.transform = 'rotate(180deg)';
        }
    });
});

// ====================== GEMINI API CONFIG ======================
// 🔑 PASTE YOUR GEMINI API KEY BELOW (get one free at https://aistudio.google.com/apikey)
const GEMINI_API_KEY = 'AIzaSyDWB2H6CAtAxUCBaP3_VnN8d_CEISbO6l8';
const GEMINI_MODEL = 'gemini-2.0-flash';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

// System prompt that feeds ALL campus data to Gemini so it acts as NexusAI Assistant
const SYSTEM_PROMPT = `You are "NexusAI Assistant", the official AI chatbot for Nexus Smart Campus. You help students and faculty with campus information. Be friendly, concise, and use emojis. Format responses with bullet points and bold text using HTML tags (<strong>, <br>, •).

Here is all the campus data you must use to answer queries:

DEPARTMENTS (6 total):
• Computer Science & Engineering (CSE) — AI, ML, Data Science, Cybersecurity — 32 Faculty — Block A
• Electronics & Communication (ECE) — VLSI, IoT, Embedded Systems — 28 Faculty — Block B
• Mechanical Engineering — Robotics, Thermodynamics, CAD — 25 Faculty — Block B
• Civil Engineering — Structures, Environmental, Geo-tech — 22 Faculty — Block B
• Business Administration (BBA) — Marketing, Finance, HR — 18 Faculty — Block C
• Applied Sciences — Physics, Chemistry, Mathematics — 30 Faculty — Block A

KEY FACULTY:
• Dr. Rajesh Kumar — CSE — AI & Machine Learning
• Prof. Anita Sharma — ECE — VLSI Design
• Dr. Vikram Singh — Mechanical — Robotics & Automation
• Dr. Priya Patel — BBA — Digital Marketing
• Dr. Meena Gupta — CSE — Data Science
• Prof. Arun Joshi — CSE — Cybersecurity

FACILITIES:
• Central Library — 50,000+ books, 200+ e-journals, Open 8AM-10PM (24/7 during exams), near Block A
• Main Auditorium — Capacity 2000, A/C, used for events & seminars, West side of campus
• Sports Complex — Cricket, Football, Basketball, Gym (6AM-9PM), Swimming Pool, Southwest campus
• Cafeteria — 3 canteens (Veg & Non-Veg), Open 7AM-9PM, Southeast campus, Campus Special Thali ₹80
• Computer Labs — Block A Floor 3, 12 labs total
• Placement Cell — Admin Block (Block C), 2nd Floor, Room 204, Hours: 9AM-4PM, email: placement@nexuscampus.edu

UPCOMING EVENTS:
• Oct 15 — AI & Future Tech Symposium (Main Auditorium, 10AM, 500 seats)
• Oct 18 — Global Tech Placement Drive (Placement Cell, 9AM — Google, Microsoft, Amazon)
• Oct 20 — Hands-on ML with Python Workshop (Lab 301, 2PM, 60 seats)
• Oct 22 — TechnoFest Annual Gala Night (Open Air Theater, 6PM, 2000 seats)

ADMISSIONS:
• Deadline: October 30th
• Requirements: 12th grade certificate, minimum 60% marks
• JEE/State CET scores considered for merit-based admission
• Apply online through Student Portal

PLACEMENTS:
• Average package: ₹8.5 LPA, Highest: ₹42 LPA
• Top recruiters: Google, Microsoft, Amazon, TCS, Infosys

SCHOLARSHIPS:
• Merit Scholarships (top 10%), Need-Based Aid, Sports Scholarships, Govt Scholarships (SC/ST/OBC)
• Applications open August each year

CAMPUS WIFI: Network "Nexus_Secure", login with student ID, speed up to 1 Gbps

HOSTEL: Apply via Student Portal > Hostel Services. Fee: ₹60,000/year (includes meals). Applications open June.

CONTACT: Nexus Campus, Tech City - 400001 | Phone: +91 98765 43210 | Email: info@nexuscampus.edu

RULES: Only answer questions related to Nexus Smart Campus. If asked something unrelated, politely redirect to campus topics. Keep answers under 100 words.`;

// Conversation history for context
let conversationHistory = [];

// ====================== CHATBOT ======================
const chatToggle = document.getElementById('chatbot-toggle');
const chatPanel = document.getElementById('chatbot-panel');
const chatClose = document.getElementById('chatbot-close');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatMessages = document.getElementById('chat-messages');

chatToggle.addEventListener('click', () => {
    chatPanel.classList.remove('hidden');
    chatToggle.style.transform = 'scale(0)';
    setTimeout(() => chatInput.focus(), 300);
});

chatClose.addEventListener('click', () => {
    chatPanel.classList.add('hidden');
    chatToggle.style.transform = 'scale(1)';
});

// Suggestion chips
document.querySelectorAll('.suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        chatInput.value = chip.dataset.q;
        processChat();
    });
});

const API_KEY = "YOUR_API_KEY_HERE"; // Replace with your actual API key

async function getChatResponse(userInput) {
    const systemPrompt = `
        You are NexusAI Assistant with access to campus information.
        Here are some details to consider:
        1. ${CHATBOT_RESPONSES.map(r => r.response).join("\n2. ")} 
        Please answer the user's question based on the above information.
    `;

    const requestBody = {
        // Updated to use the correct v1beta contents array format for gemini-1.5-flash
        contents: [{
            parts: [{ text: systemPrompt + "\nUser: " + userInput + "\nAI:" }]
        }],
        generationConfig: {
            temperature: 0.5,
            maxOutputTokens: 150,
        }
    };

    try {
        const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + API_KEY, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            throw new Error('Failed to fetch response from Gemini API');
        }

        const data = await response.json();
        const aiMessage = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response received";
        return aiMessage;

    } catch (error) {
        console.error("Error fetching AI response:", error);
        return "Sorry, I'm having trouble connecting to the AI service. Please try again later.";
    }
}

// Static fallback (used when API key is missing or API call fails)
function getStaticResponse(text) {
    const lower = text.toLowerCase();
    for (const entry of CHATBOT_RESPONSES) {
        if (entry.keywords.some(kw => lower.includes(kw))) {
            return entry.response;
        }
    }
    return "🤔 I'm not sure about that! Try asking about **admissions, timetable, events, placements, library, campus map, scholarships, hostel, exams, departments,** or **faculty**.";
}

async function processChat() {
    const userInput = chatInput.value.trim();
    if (!userInput) return;

    chatInput.value = '';
    chatInput.disabled = true;

    // Display user message
    displayMessage(userInput, 'user');

    // Show loading indicator
    displayLoadingIndicator();

    let finalResponse = "";

    if (API_KEY === "YOUR_API_KEY_HERE") {
        // Automatically use fallback if API key isn't provided yet
        await new Promise(r => setTimeout(r, 600)); // simulate slight delay
        finalResponse = getStaticResponse(userInput);
    } else {
        // Get AI response
        const aiResponse = await getChatResponse(userInput);

        // If API fails, it returns the string "Sorry, I'm having trouble connecting..."
        if (aiResponse.includes("Sorry, I'm having trouble")) {
            finalResponse = "⚠️ AI connection failed. Here is an offline answer:\n\n" + getStaticResponse(userInput);
        } else {
            finalResponse = aiResponse;
        }
    }

    // Hide loading indicator
    hideLoadingIndicator();

    // Format & Display AI response
    const formatted = finalResponse.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>').replace(/\* /g, '• ');
    displayMessage(formatted, 'ai');

    chatInput.disabled = false;
    chatInput.focus();
}

function displayMessage(message, sender) {
    const msg = document.createElement('div');
    msg.classList.add('msg', `msg-${sender}`);
    msg.innerHTML = sender === 'ai'
        ? `<div class="msg-avatar">🤖</div><div class="msg-bubble">${message}</div>`
        : `<div class="msg-bubble">${message}</div>`;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function displayLoadingIndicator() {
    const typingIndicator = document.createElement('div');
    typingIndicator.classList.add('msg', 'msg-ai', 'typing');
    typingIndicator.innerHTML = '<div class="msg-avatar">🤖</div><div class="msg-bubble"><em>Typing...</em></div>';
    chatMessages.appendChild(typingIndicator);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideLoadingIndicator() {
    const typingIndicator = document.querySelector('.typing');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

chatSend.addEventListener('click', processChat);
chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') processChat(); });

// ====================== NOTIFICATIONS ======================
const notifBtn = document.getElementById('notif-btn');
const notifDropdown = document.getElementById('notif-dropdown');
const notifBadge = document.getElementById('notif-badge');

notifBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDropdown.classList.toggle('hidden');
    if (!notifDropdown.classList.contains('hidden')) {
        // Mark as read
        setTimeout(() => {
            notifBadge.style.display = 'none';
            document.querySelectorAll('.notif-item.unread').forEach(item => item.classList.remove('unread'));
        }, 2000);
    }
});
document.addEventListener('click', (e) => {
    if (!e.target.closest('.notification-wrapper')) notifDropdown.classList.add('hidden');
});

// ====================== THEME TOGGLE (with localStorage) ======================
const themeToggle = document.getElementById('theme-toggle');

// Restore saved theme on page load
if (localStorage.getItem('nexus_theme') === 'light') {
    document.documentElement.classList.add('light');
}

themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
    // Save preference to localStorage (browser database)
    const isLight = document.documentElement.classList.contains('light');
    localStorage.setItem('nexus_theme', isLight ? 'light' : 'dark');
});

// ====================== MOBILE MENU ======================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinksEl = document.getElementById('nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinksEl.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinksEl.classList.remove('active'));
});

// ====================== LOGIN / SESSION MANAGEMENT (localStorage DB) ======================
const loginBtn = document.getElementById('login-btn');
const loginModal = document.getElementById('login-modal');
const closeModal = document.getElementById('close-modal');

// Check if user is already logged in (session exists in localStorage)
function initSession() {
    const session = JSON.parse(localStorage.getItem('nexus_session'));
    if (session && session.token) {
        // User is logged in — update UI
        loginBtn.textContent = `✅ ${session.id}`;
        loginBtn.classList.remove('btn-outline');
        loginBtn.classList.add('btn-primary');
        loginBtn.dataset.loggedIn = 'true';
    } else {
        loginBtn.textContent = 'Portal Login';
        loginBtn.classList.add('btn-outline');
        loginBtn.classList.remove('btn-primary');
        loginBtn.dataset.loggedIn = 'false';
    }
}

// Run on page load — restore session from database
initSession();

// Handle login button click — either open modal or logout
loginBtn.addEventListener('click', () => {
    if (loginBtn.dataset.loggedIn === 'true') {
        // Already logged in — log out
        localStorage.removeItem('nexus_session');
        initSession();
    } else {
        // Not logged in — show modal
        loginModal.classList.remove('hidden');
    }
});

closeModal.addEventListener('click', () => loginModal.classList.add('hidden'));
window.addEventListener('click', (e) => { if (e.target === loginModal) loginModal.classList.add('hidden'); });

document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const studentId = document.getElementById('student-id').value.trim();
    if (!studentId) return;

    const btn = e.target.querySelector('button');
    btn.textContent = 'Authenticating...';
    btn.disabled = true;

    setTimeout(() => {
        // Save session to localStorage (browser database)
        const sessionData = {
            token: 'nexus-jwt-' + Math.random().toString(36).substring(2, 10),
            id: studentId,
            loginTime: new Date().toISOString(),
            role: 'student'
        };
        localStorage.setItem('nexus_session', JSON.stringify(sessionData));

        loginModal.classList.add('hidden');
        btn.textContent = 'Login via SSO';
        btn.disabled = false;
        e.target.reset();

        // Update UI from stored session
        initSession();
    }, 1500);
});

// ====================== EVENT REGISTRATION (localStorage DB) ======================
// Replace inline onclick handlers with localStorage tracking
function registerForEvent(eventName, buttonEl) {
    const registrations = JSON.parse(localStorage.getItem('nexus_registrations') || '[]');

    if (registrations.includes(eventName)) {
        alert('You are already registered for: ' + eventName);
        return;
    }

    registrations.push(eventName);
    localStorage.setItem('nexus_registrations', JSON.stringify(registrations));

    buttonEl.textContent = '✅ Registered';
    buttonEl.disabled = true;
    buttonEl.style.opacity = '0.7';
    alert('🎉 Successfully registered for: ' + eventName);
}

// Initialize event buttons — mark already registered events
document.querySelectorAll('.event-card .btn-primary').forEach(btn => {
    const eventName = btn.closest('.event-body')?.querySelector('h3')?.textContent || '';
    const registrations = JSON.parse(localStorage.getItem('nexus_registrations') || '[]');

    // Replace inline onclick with proper handler
    btn.removeAttribute('onclick');

    if (registrations.includes(eventName)) {
        btn.textContent = '✅ Registered';
        btn.disabled = true;
        btn.style.opacity = '0.7';
    }

    btn.addEventListener('click', () => registerForEvent(eventName, btn));
});

// ====================== ACTIVE NAV LINK ON SCROLL ======================
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[data-section="${id}"]`);
        if (link) {
            if (scrollY >= top && scrollY < top + height) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });

    // Navbar background on scroll
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,.15)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// ====================== SCROLL ANIMATIONS ======================
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.dept-card, .event-card, .faculty-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});



// ====================== AUTH TAB SWITCHING ======================
document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.tab;
        document.querySelectorAll('[data-panel]').forEach(panel => {
            panel.classList.toggle('hidden', panel.dataset.panel !== target);
        });
    });
});

// ====================== STUDENT REGISTRATION ======================
document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const dept = document.getElementById('reg-dept').value;
    const pass = document.getElementById('reg-pass').value;

    if (!name || !email || !dept || !pass) return;

    // Generate student ID
    const studentId = 'NX-2026-' + String(Math.floor(Math.random() * 900 + 100));

    // Get existing students from localStorage "database"
    const students = JSON.parse(localStorage.getItem('nexus_students') || '[]');

    // Check for existing email
    if (students.find(s => s.email === email)) {
        alert('⚠️ This email is already registered!');
        return;
    }

    // Save new student
    const newStudent = { id: studentId, name, email, dept, registeredAt: new Date().toISOString() };
    students.push(newStudent);
    localStorage.setItem('nexus_students', JSON.stringify(students));

    // Auto-login the new student
    const sessionData = {
        token: 'nexus-jwt-' + Math.random().toString(36).substring(2, 10),
        id: studentId,
        name: name,
        loginTime: new Date().toISOString(),
        role: 'student'
    };
    localStorage.setItem('nexus_session', JSON.stringify(sessionData));

    alert(`🎉 Welcome ${name}!\n\nYour Student ID: ${studentId}\n\nYou are now registered and logged in!`);
    loginModal.classList.add('hidden');
    e.target.reset();
    initSession();
});

// ====================== DEPARTMENT DETAIL MODALS ======================
const DEPT_DETAILS = {
    cse: {
        title: 'Computer Science & Engineering',
        img: './images/dept-cs.png',
        desc: 'The Department of CSE is the flagship department with cutting-edge AI and Data Science labs.',
        body: `<h4>🎯 Programs Offered</h4>
            <ul><li>B.Tech in Computer Science & Engineering</li><li>B.Tech in AI & Data Science</li><li>M.Tech in Machine Learning</li><li>Ph.D in Computer Science</li></ul>
            <h4>🔬 Key Labs</h4>
            <ul><li>AI & Deep Learning Lab</li><li>Cybersecurity Lab</li><li>Cloud Computing Lab</li><li>IoT & Embedded Systems Lab</li></ul>
            <h4>👨‍🏫 HOD: Dr. Rajesh Kumar</h4>
            <p>32 Faculty Members | 800+ Students | Block A, Floors 2-4</p>`
    },
    ece: {
        title: 'Electronics & Communication',
        img: './images/dept-ece.png',
        desc: 'The ECE department focuses on VLSI, IoT, and next-gen communication systems.',
        body: `<h4>🎯 Programs Offered</h4>
            <ul><li>B.Tech in Electronics & Communication</li><li>B.Tech in IoT</li><li>M.Tech in VLSI Design</li></ul>
            <h4>🔬 Key Labs</h4>
            <ul><li>VLSI Design Lab</li><li>Embedded Systems Lab</li><li>Communication Systems Lab</li><li>PCB Fabrication Lab</li></ul>
            <h4>👩‍🏫 HOD: Prof. Anita Sharma</h4>
            <p>28 Faculty Members | 650+ Students | Block B, Floors 1-3</p>`
    },
    mech: {
        title: 'Mechanical Engineering',
        img: './images/dept-mech.png',
        desc: 'Home to the Robotics Lab and advanced CAD/CAM facilities.',
        body: `<h4>🎯 Programs Offered</h4>
            <ul><li>B.Tech in Mechanical Engineering</li><li>B.Tech in Robotics & Automation</li><li>M.Tech in Manufacturing</li></ul>
            <h4>🔬 Key Labs</h4>
            <ul><li>Robotics & Automation Lab</li><li>CAD/CAM Lab</li><li>Fluid Mechanics Lab</li><li>3D Printing Workshop</li></ul>
            <h4>👨‍🔬 HOD: Dr. Vikram Singh</h4>
            <p>25 Faculty Members | 550+ Students | Block B, Floors 4-5</p>`
    },
    civil: {
        title: 'Civil Engineering',
        img: './images/campus-hero.png',
        desc: 'Building the future with sustainable structures and environmental engineering.',
        body: `<h4>🎯 Programs Offered</h4>
            <ul><li>B.Tech in Civil Engineering</li><li>M.Tech in Structural Engg.</li><li>M.Tech in Environmental Engg.</li></ul>
            <h4>🔬 Key Labs</h4>
            <ul><li>Structures & Materials Lab</li><li>Geotechnical Lab</li><li>Environmental Engineering Lab</li><li>Survey & GIS Lab</li></ul>
            <h4>👨‍🏫 HOD: Dr. Sunil Mehta</h4>
            <p>22 Faculty Members | 400+ Students | Block B, Floor 1</p>`
    },
    bba: {
        title: 'Business Administration',
        img: './images/campus-hero.png',
        desc: 'Preparing future business leaders with AI-powered analytics and digital marketing.',
        body: `<h4>🎯 Programs Offered</h4>
            <ul><li>BBA in General Management</li><li>BBA in Digital Marketing</li><li>MBA in Finance & HR</li></ul>
            <h4>🔬 Key Facilities</h4>
            <ul><li>Bloomberg Finance Lab</li><li>Digital Marketing Studio</li><li>Case Study Rooms</li><li>Incubation Center</li></ul>
            <h4>👩‍💼 HOD: Dr. Priya Patel</h4>
            <p>18 Faculty Members | 300+ Students | Block C, Floor 3</p>`
    },
    science: {
        title: 'Applied Sciences',
        img: './images/campus-hero.png',
        desc: 'Foundation sciences powering research across all engineering disciplines.',
        body: `<h4>🎯 Programs Offered</h4>
            <ul><li>B.Sc in Applied Physics</li><li>B.Sc in Applied Chemistry</li><li>M.Sc in Mathematics</li></ul>
            <h4>🔬 Key Labs</h4>
            <ul><li>Advanced Physics Lab</li><li>Organic Chemistry Lab</li><li>Computational Math Lab</li><li>Nanotechnology Lab</li></ul>
            <h4>👨‍🔬 HOD: Dr. Arvind Mishra</h4>
            <p>30 Faculty Members | 500+ Students | Block A, Floor 1</p>`
    }
};

const deptModal = document.getElementById('dept-modal');
const deptModalClose = document.getElementById('dept-modal-close');

document.querySelectorAll('.dept-card').forEach(card => {
    card.addEventListener('click', () => {
        const dept = card.dataset.dept;
        const data = DEPT_DETAILS[dept];
        if (!data) return;

        document.getElementById('dept-modal-img').src = data.img;
        document.getElementById('dept-modal-title').innerHTML = data.title;
        document.getElementById('dept-modal-desc').textContent = data.desc;
        document.getElementById('dept-modal-body').innerHTML = data.body;
        deptModal.classList.remove('hidden');
    });
});

deptModalClose.addEventListener('click', () => deptModal.classList.add('hidden'));
window.addEventListener('click', (e) => { if (e.target === deptModal) deptModal.classList.add('hidden'); });

