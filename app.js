
// App State Variables
let currentLesson = loadLastLesson() || 1;
let wordsData = courseData[currentLesson];
let showingBookmarks = false;
let bookmarksSet = loadBookmarks();
let lastSearchResults = [];

// Game State Variables
let selectedGameLessons = new Set();
let gameSessionLength = 10;

function speak(text) {
    if (!('speechSynthesis' in window)) {
        showToast('Audio isn\'t supported on this browser.');
        return;
    }
    try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.85;
        utterance.onerror = () => showToast('Couldn\'t play audio. Try again.');
        window.speechSynthesis.speak(utterance);
    } catch (e) {
        showToast('Couldn\'t play audio. Try again.');
    }
}

// --- TOAST (lightweight feedback for things like audio failures) ---
let toastTimer = null;
function showToast(message) {
    let el = document.getElementById('app-toast');
    if (!el) {
        el = document.createElement('div');
        el.id = 'app-toast';
        el.className = 'app-toast';
        document.body.appendChild(el);
    }
    el.innerText = message;
    el.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('visible'), 2500);
}

function capitalize(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
}

function switchTab(tab) {
    // Bottom nav buttons + content sections
    document.querySelectorAll('.bottom-nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));

    const section = document.getElementById(`${tab}-section`);
    if (section) section.classList.add('active');

    // Search bar is only relevant on Learn and Vault
    const searchWrap = document.getElementById('search-bar-wrap');
    const searchResults = document.getElementById('search-results');
    const showSearch = (tab === 'learn' || tab === 'vault');
    if (searchWrap) searchWrap.style.display = showSearch ? '' : 'none';
    if (searchResults && !showSearch) searchResults.innerHTML = '';

    if (tab === 'game') {
        renderGameSetup(); // Load the Game Setup Menu
    }
    // 'vault' and 'profile' rendering will be wired up in later stages
}

function changeLesson(delta) {
    const newLesson = currentLesson + delta;
    if (courseData[newLesson]) {
        openLesson(newLesson);
    }
}

function updateLessonHeader() {
    const totalLessons = Object.keys(courseData).length;
    const meta = (typeof lessonMeta !== 'undefined' && lessonMeta[currentLesson]) || {};
    const title = meta.categoryTitle ? `Lesson ${currentLesson}: ${meta.title}` : `Lesson ${currentLesson}`;
    const sub = meta.wordCount
        ? `${meta.categoryIcon || ''} ${meta.categoryTitle || ''} · ${meta.wordCount} words`.trim()
        : '';

    document.getElementById('lesson-title').innerText = title;
    const subEl = document.getElementById('lesson-sub');
    if (subEl) subEl.innerText = sub;
    document.getElementById('lesson-indicator').innerText = `Lesson ${currentLesson}`;
    document.getElementById('prev-btn').disabled = (currentLesson === 1);
    document.getElementById('next-btn').disabled = (currentLesson === totalLessons);
}

// --- RESUME LAST LESSON (used only for the "Continue" shortcut card) ---
function loadLastLesson() {
    try {
        const saved = parseInt(localStorage.getItem('lastLesson'), 10);
        return (saved && courseData[saved]) ? saved : null;
    } catch (e) {
        return null;
    }
}

function saveLastLesson(lesson) {
    try { localStorage.setItem('lastLesson', String(lesson)); } catch (e) { /* fail silently */ }
}

// --- LEARN: 3-PAGE SLIDING NAVIGATION (categories -> category lessons -> lesson) ---
let activePage = 'page-categories';
let currentCategoryId = null;

function slidePages(fromId, toId, direction) {
    const container = document.getElementById('learn-pages');
    const fromEl = document.getElementById(fromId);
    const toEl = document.getElementById(toId);
    if (!container || !fromEl || !toEl || fromEl === toEl) return;

    const startHeight = fromEl.offsetHeight;
    container.style.height = startHeight + 'px';
    container.style.overflow = 'hidden';

    fromEl.style.position = 'absolute';
    fromEl.style.top = '0';
    fromEl.style.left = '0';
    fromEl.style.width = '100%';
    fromEl.style.transform = 'translateX(0)';
    fromEl.style.transition = 'none';

    toEl.style.display = 'block';
    toEl.classList.add('active');
    toEl.style.position = 'absolute';
    toEl.style.top = '0';
    toEl.style.left = '0';
    toEl.style.width = '100%';
    toEl.style.transform = direction === 'forward' ? 'translateX(100%)' : 'translateX(-100%)';
    toEl.style.transition = 'none';

    // force reflow so the starting transforms are applied before we animate
    void toEl.offsetWidth;

    fromEl.style.transition = 'transform 0.32s cubic-bezier(0.4,0,0.2,1)';
    toEl.style.transition = 'transform 0.32s cubic-bezier(0.4,0,0.2,1)';

    requestAnimationFrame(() => {
        container.style.height = toEl.scrollHeight + 'px';
        fromEl.style.transform = direction === 'forward' ? 'translateX(-100%)' : 'translateX(100%)';
        toEl.style.transform = 'translateX(0)';
    });

    setTimeout(() => {
        fromEl.classList.remove('active');
        fromEl.style.display = 'none';
        fromEl.style.position = '';
        fromEl.style.transform = '';
        fromEl.style.transition = '';
        toEl.style.position = '';
        toEl.style.transform = '';
        toEl.style.transition = '';
        container.style.height = '';
        container.style.overflow = '';
    }, 340);
}

function goToPage(newPageId, direction) {
    if (activePage === newPageId) return;
    slidePages(activePage, newPageId, direction);
    activePage = newPageId;
}

function renderCategoriesPage() {
    const continueWrap = document.getElementById('continue-card-wrap');
    const listEl = document.getElementById('category-list');
    if (!continueWrap || !listEl) return;

    const last = loadLastLesson();
    if (last && typeof lessonMeta !== 'undefined' && lessonMeta[last] && !isLessonComplete(last)) {
        const m = lessonMeta[last];
        continueWrap.innerHTML = `
            <div class="continue-card" onclick="resumeLastLesson(${last})">
                <div>
                    <div class="continue-card-label">Continue where you left off</div>
                    <div class="continue-card-title">${m.categoryIcon} ${m.title}</div>
                </div>
                <span class="continue-card-arrow">▶</span>
            </div>
        `;
    } else {
        continueWrap.innerHTML = '';
    }

    if (typeof categoryMeta === 'undefined') { listEl.innerHTML = ''; return; }

    let html = '';
    for (const catId in categoryMeta) {
        const cat = categoryMeta[catId];
        const doneCount = cat.lessons.filter(isLessonComplete).length;
        const allDone = doneCount === cat.lessons.length;
        html += `
            <div class="category-card" onclick="openCategoryDetail('${catId}')">
                <div class="category-card-main">
                    <span class="category-icon">${cat.icon}</span>
                    <div>
                        <div class="category-title">${cat.title}</div>
                        <div class="category-sub">${cat.wordCount} words · ${cat.lessons.length} lesson${cat.lessons.length > 1 ? 's' : ''}</div>
                        <div class="category-progress-track"><div class="category-progress-fill" style="width:${Math.round((doneCount / cat.lessons.length) * 100)}%"></div></div>
                    </div>
                </div>
                <span class="category-card-status">${allDone ? '✅' : `${doneCount}/${cat.lessons.length}`}</span>
            </div>
        `;
    }
    listEl.innerHTML = html;
}

function resumeLastLesson(lessonId) {
    if (typeof lessonMeta !== 'undefined' && lessonMeta[lessonId]) {
        currentCategoryId = lessonMeta[lessonId].category;
    }
    startLessonFlow(lessonId);
}

function goToCategories() {
    renderCategoriesPage();
    goToPage('page-categories', 'back');
}

function openCategoryDetail(catId) {
    currentCategoryId = catId;
    renderCategoryDetail(catId);
    goToPage('page-category-detail', 'forward');
}

function renderCategoryDetail(catId) {
    const cat = categoryMeta[catId];
    if (!cat) return;

    document.getElementById('category-detail-icon').innerText = cat.icon;
    document.getElementById('category-detail-title').innerText = cat.title;
    const doneCount = cat.lessons.filter(isLessonComplete).length;
    document.getElementById('category-detail-sub').innerText =
        `${cat.wordCount} words · ${cat.lessons.length} lesson${cat.lessons.length > 1 ? 's' : ''} · ${doneCount}/${cat.lessons.length} complete`;

    const listEl = document.getElementById('category-lesson-list');
    listEl.innerHTML = cat.lessons.map((lnum) => {
        const m = lessonMeta[lnum];
        const words = courseData[lnum];
        const complete = isLessonComplete(lnum);
        const previewRows = words.map(w => `
            <div class="lesson-preview-word">
                <span class="lpw-word">${w.word}</span>
                <span class="lpw-meaning">${w.meaning}</span>
            </div>
        `).join('');

        return `
            <div class="lesson-row ${complete ? 'is-complete' : ''}">
                <div class="lesson-row-main">
                    <span class="lesson-row-status">${complete ? '✅' : '⭕'}</span>
                    <div class="lesson-row-info">
                        <div class="lesson-row-title">Lesson ${lnum}</div>
                        <div class="lesson-row-sub">${m.wordCount} word${m.wordCount > 1 ? 's' : ''}</div>
                    </div>
                    <button class="lesson-preview-toggle" onclick="toggleLessonPreview(${lnum}, this)" aria-label="Preview words in this lesson">▼</button>
                </div>
                <div class="lesson-preview-panel" id="lesson-preview-${lnum}" style="display:none;">
                    ${previewRows}
                </div>
                <button class="lesson-row-start-btn" onclick="startLessonFlow(${lnum})">${complete ? 'Review' : 'Start'} ▶</button>
            </div>
        `;
    }).join('');
}

function toggleLessonPreview(lessonId, btn, forceOpen) {
    const panel = document.getElementById(`lesson-preview-${lessonId}`);
    if (!panel) return;
    const shouldOpen = forceOpen === true ? true : (panel.style.display === 'none');
    panel.style.display = shouldOpen ? 'block' : 'none';
    const toggleBtn = btn || (panel.previousElementSibling ? panel.previousElementSibling.querySelector('.lesson-preview-toggle') : null);
    if (toggleBtn) toggleBtn.classList.toggle('is-open', shouldOpen);
}

function goToCategoryDetail() {
    renderCategoryDetail(currentCategoryId);
    goToPage('page-category-detail', 'back');
}

function lessonPageBack() {
    if (showingBookmarks) {
        showingBookmarks = false;
        document.getElementById('bookmarks-toggle-btn').innerText = '⭐ My Bookmarks';
        document.getElementById('lesson-controls-wrap').style.display = '';
        goToCategories();
    } else {
        goToCategoryDetail();
    }
}

// --- QUIZ SHORTCUTS (Learn tab -> jump straight into an active Game session) ---
function quizLesson(lessonNum) {
    if (!courseData[lessonNum]) return;
    const pool = courseData[lessonNum].map(item => ({ ...item, lesson: lessonNum }));
    selectedGameLessons = new Set([Number(lessonNum)]);
    isMistakePracticeMode = false;
    switchTab('game');
    launchGame(pool);
}

function quizCategory(catId) {
    const cat = categoryMeta[catId];
    if (!cat) return;
    let pool = [];
    cat.lessons.forEach(lnum => {
        courseData[lnum].forEach(item => pool.push({ ...item, lesson: lnum }));
    });
    selectedGameLessons = new Set(cat.lessons);
    isMistakePracticeMode = false;
    switchTab('game');
    launchGame(pool);
}

function openLesson(lessonNum) {
    if (!courseData[lessonNum]) return;
    if (showingBookmarks) {
        showingBookmarks = false;
        document.getElementById('bookmarks-toggle-btn').innerText = '⭐ My Bookmarks';
        document.getElementById('lesson-controls-wrap').style.display = '';
    }
    currentLesson = lessonNum;
    wordsData = courseData[currentLesson];
    if (typeof lessonMeta !== 'undefined' && lessonMeta[lessonNum]) {
        currentCategoryId = lessonMeta[lessonNum].category;
    }
    saveLastLesson(currentLesson);
    updateLessonHeader();
    renderLearnSection();
    if (activePage !== 'page-lesson') {
        goToPage('page-lesson', 'forward');
    }
    window.scrollTo(0, 0);
}

function backToOverview() {
    goToCategories();
}

function renderLearnSection() {
    const list = document.getElementById('word-list');
    list.innerHTML = '';

    const dataSource = showingBookmarks
        ? getBookmarkList()
        : wordsData.map((item, i) => ({ ...item, lesson: currentLesson, _index: i }));

    if (showingBookmarks && dataSource.length === 0) {
        list.innerHTML = `<p style="color:var(--text-muted); text-align:center; margin-top:30px;">No bookmarks yet. Tap the ☆ on any word to save it here.</p>`;
        return;
    }

    dataSource.forEach((item) => {
        const key = `${item.lesson}-${item.word}`;
        const isBookmarked = bookmarksSet.has(key);
        const safeWord = item.word.replace(/'/g, "\\'");
        const card = document.createElement('div');
        card.className = 'word-card';
        if (!showingBookmarks) card.id = `word-card-${item._index}`;
        card.innerHTML = `
            <div class="word-header">
                <div>
                    <div class="english-word">${showingBookmarks ? '' : (item._index + 1) + '. '}${item.word}${item.pos ? `<span class="pos-tag">${item.pos}</span>` : ''}</div>
                    <div class="pronunciation">🗣️ ${item.pron}</div>
                    ${showingBookmarks ? `<div class="bookmark-lesson-tag">Lesson ${item.lesson}</div>` : ''}
                </div>
                <div style="display:flex; align-items:center; gap:2px;">
                    <button class="bookmark-btn" aria-label="${isBookmarked ? 'Remove bookmark' : 'Add bookmark'}" onclick="toggleBookmark('${item.lesson}', '${safeWord}', this)">${isBookmarked ? '⭐' : '☆'}</button>
                    <button class="audio-btn" aria-label="Listen to pronunciation" onclick="speak('${safeWord}')">🔊</button>
                </div>
            </div>
            <div class="meaning">👉 ${item.meaning}</div>
            <div class="sentence-box">
                <div class="sentence-en">"${item.senEn}"</div>
                <div class="sentence-hi">${item.senHi}</div>
            </div>
        `;
        list.appendChild(card);
    });
}

// --- BOOKMARKS ---

function loadBookmarks() {
    try {
        return new Set(JSON.parse(localStorage.getItem('bookmarks') || '[]'));
    } catch (e) {
        return new Set();
    }
}

function saveBookmarksToStorage() {
    try {
        localStorage.setItem('bookmarks', JSON.stringify([...bookmarksSet]));
    } catch (e) { /* storage unavailable, fail silently */ }
}

function toggleBookmark(lesson, word, btn) {
    const key = `${lesson}-${word}`;
    if (bookmarksSet.has(key)) {
        bookmarksSet.delete(key);
    } else {
        bookmarksSet.add(key);
    }
    saveBookmarksToStorage();

    if (showingBookmarks) {
        renderLearnSection(); // refresh so unbookmarked words disappear from this view
    } else if (btn) {
        const nowBookmarked = bookmarksSet.has(key);
        btn.innerText = nowBookmarked ? '⭐' : '☆';
        btn.setAttribute('aria-label', nowBookmarked ? 'Remove bookmark' : 'Add bookmark');
    }
}

function getBookmarkList() {
    let list = [];
    bookmarksSet.forEach(key => {
        const sep = key.indexOf('-');
        const lesson = parseInt(key.substring(0, sep));
        const word = key.substring(sep + 1);
        const lessonWords = courseData[lesson];
        if (lessonWords) {
            const found = lessonWords.find(w => w.word === word);
            if (found) list.push({ ...found, lesson });
        }
    });
    return list;
}

function toggleBookmarksView() {
    showingBookmarks = !showingBookmarks;
    const btn = document.getElementById('bookmarks-toggle-btn');
    if (showingBookmarks) {
        btn.innerText = '📖 Exit Bookmarks';
        document.getElementById('lesson-controls-wrap').style.display = 'none';
        renderLearnSection();
        if (activePage !== 'page-lesson') goToPage('page-lesson', 'forward');
    } else {
        btn.innerText = '⭐ My Bookmarks';
        document.getElementById('lesson-controls-wrap').style.display = '';
        goToCategories();
    }
}

function exitBookmarksView() {
    showingBookmarks = false;
    document.getElementById('bookmarks-toggle-btn').innerText = '⭐ My Bookmarks';
    document.getElementById('lesson-controls-wrap').style.display = '';
}

// --- THEME ---

function loadTheme() {
    try {
        return localStorage.getItem('theme') || 'dark';
    } catch (e) {
        return 'dark';
    }
}

function applyTheme(theme) {
    if (theme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
        btn.innerText = theme === 'light' ? '🌙' : '☀️';
        btn.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    }
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', next); } catch (e) { /* fail silently */ }
    applyTheme(next);
}

// --- SWIPE GESTURES (Learn tab: swipe left/right to change lesson) ---

function setupSwipeGestures() {
    const el = document.getElementById('word-list');
    if (!el) return;
    let touchStartX = 0;
    let touchStartY = 0;

    el.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    el.addEventListener('touchend', (e) => {
        if (showingBookmarks) return; // lesson navigation doesn't apply in bookmarks view

        const touchEndX = e.changedTouches[0].screenX;
        const touchEndY = e.changedTouches[0].screenY;
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;

        // Require a mostly-horizontal swipe of decent length to avoid clashing with scrolling
        if (Math.abs(deltaX) > 60 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
            if (deltaX < 0) {
                changeLesson(1); // swipe left -> next lesson
            } else {
                changeLesson(-1); // swipe right -> prev lesson
            }
        }
    }, { passive: true });
}

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// --- SEARCH LOGIC ---
function performSearch() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const resultsContainer = document.getElementById('search-results');
    const clearBtn = document.getElementById('search-clear-btn');
    resultsContainer.innerHTML = ''; 

    clearBtn.style.display = query.trim() === '' ? 'none' : 'block';

    if (query.trim() === '') { lastSearchResults = []; return; }

    let results = [];
        
    for (let lessonNumber in courseData) {
        courseData[lessonNumber].forEach((item, index) => {
            if (item.word.toLowerCase().includes(query) || item.meaning.toLowerCase().includes(query)) {
                results.push({
                    lesson: parseInt(lessonNumber),
                    index: index,
                    word: item.word,
                    meaning: item.meaning
                });
            }
        });
    }

    lastSearchResults = results;

    if (results.length === 0) {
        resultsContainer.innerHTML = '<p style="color: var(--text-muted); text-align: center;">No words found.</p>';
        return;
    }

    results.forEach(res => {
        const resCard = document.createElement('div');
        resCard.className = 'word-card search-result-item';
        resCard.innerHTML = `
            <div style="font-size: 20px; font-weight: bold; color: var(--primary-color);">${res.word}</div>
            <div>${res.meaning}</div>
            <div style="font-size: 14px; color: var(--success); margin-top: 10px;">
                👆 Tap to jump to Lesson ${res.lesson} (Word #${res.index + 1})
            </div>
        `;
        resCard.onclick = () => jumpToWord(res.lesson, res.index);
        resultsContainer.appendChild(resCard);
    });
}

function handleSearchKeydown(e) {
    if (e.key === 'Enter' && lastSearchResults && lastSearchResults.length > 0) {
        const first = lastSearchResults[0];
        jumpToWord(first.lesson, first.index);
    }
}

function clearSearch() {
    document.getElementById('search-input').value = '';
    document.getElementById('search-results').innerHTML = '';
    document.getElementById('search-clear-btn').style.display = 'none';
    lastSearchResults = [];
}

function jumpToWord(targetLesson, wordIndex) {
    switchTab('learn');
    const catId = (typeof lessonMeta !== 'undefined' && lessonMeta[targetLesson]) ? lessonMeta[targetLesson].category : null;
    if (catId) openCategoryDetail(catId);

    setTimeout(() => {
        toggleLessonPreview(targetLesson, null, true);
        const panel = document.getElementById(`lesson-preview-${targetLesson}`);
        const row = panel ? panel.closest('.lesson-row') : null;
        const wordEls = panel ? panel.querySelectorAll('.lesson-preview-word') : [];
        const targetEl = wordEls[wordIndex] || row;

        if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            targetEl.classList.add('jump-highlight');
            setTimeout(() => targetEl.classList.remove('jump-highlight'), 2000);
        }
    }, 320); // wait for the category-detail page slide transition
}

// --- GAME LOGIC (with localStorage-backed report + mistake bank) ---

function loadMistakeBank() {
    try {
        return JSON.parse(localStorage.getItem('mistakeBank') || '{}');
    } catch (e) {
        return {};
    }
}

function saveMistakeBank(bank) {
    try {
        localStorage.setItem('mistakeBank', JSON.stringify(bank));
    } catch (e) { /* storage unavailable, fail silently */ }
}

function loadWordStats() {
    try {
        return JSON.parse(localStorage.getItem('wordStats') || '{}');
    } catch (e) {
        return {};
    }
}

function saveWordStats(stats) {
    try {
        localStorage.setItem('wordStats', JSON.stringify(stats));
    } catch (e) { /* storage unavailable, fail silently */ }
}

function loadGameHistory() {
    try {
        return JSON.parse(localStorage.getItem('gameHistory') || '[]');
    } catch (e) {
        return [];
    }
}

function saveGameHistory(history) {
    try {
        localStorage.setItem('gameHistory', JSON.stringify(history));
    } catch (e) { /* storage unavailable, fail silently */ }
}

function renderGameSetup() {
    document.getElementById('game-setup-view').style.display = 'block';
    document.getElementById('game-active-view').style.display = 'none';

    // Mistake Bank card
    const bank = loadMistakeBank();
    const bankWords = Object.values(bank);
    const card = document.getElementById('mistake-bank-card');
    if (bankWords.length > 0) {
        card.style.display = 'flex';
        document.getElementById('mistake-bank-count').innerText =
            `${bankWords.length} word${bankWords.length > 1 ? 's' : ''} need practice`;
    } else {
        card.style.display = 'none';
    }

    renderGameCategoryList();
    updateGameStartBtn();
}

// Accordion: category header (tap to expand/collapse + a "select all" chip)
// with individual globally-numbered lesson chips underneath.
function renderGameCategoryList() {
    const listEl = document.getElementById('game-category-list');
    let html = '';
    for (const catId in categoryMeta) {
        const cat = categoryMeta[catId];
        const selectedInCat = cat.lessons.filter(l => selectedGameLessons.has(l)).length;
        const allSelected = selectedInCat === cat.lessons.length;

        const chips = cat.lessons.map(lnum => `
            <button class="game-lesson-chip ${selectedGameLessons.has(lnum) ? 'selected' : ''}"
                onclick="toggleLessonSelection(${lnum})" data-lesson="${lnum}">${lnum}</button>
        `).join('');

        html += `
            <div class="game-cat-row">
                <div class="game-cat-header">
                    <button class="game-cat-expand-btn" onclick="toggleGameCategoryPanel('${catId}', this)" aria-label="Expand ${cat.title}">
                        <span class="category-icon">${cat.icon}</span>
                        <span class="game-cat-title">${cat.title}</span>
                        <span class="game-cat-count">${selectedInCat}/${cat.lessons.length}</span>
                        <span class="lesson-preview-toggle">▼</span>
                    </button>
                    <button class="game-cat-select-all ${allSelected ? 'selected' : ''}" onclick="toggleCategorySelection('${catId}')">
                        ${allSelected ? '✓ All' : 'Select All'}
                    </button>
                </div>
                <div class="game-lesson-chip-wrap" id="game-cat-lessons-${catId}" style="display:none;">${chips}</div>
            </div>
        `;
    }
    listEl.innerHTML = html;
}

function toggleGameCategoryPanel(catId, btn) {
    const panel = document.getElementById(`game-cat-lessons-${catId}`);
    if (!panel) return;
    const open = panel.style.display === 'none';
    panel.style.display = open ? 'flex' : 'none';
    const arrow = btn.querySelector('.lesson-preview-toggle');
    if (arrow) arrow.classList.toggle('is-open', open);
}

function toggleCategorySelection(catId) {
    const cat = categoryMeta[catId];
    const allSelected = cat.lessons.every(l => selectedGameLessons.has(l));
    cat.lessons.forEach(l => allSelected ? selectedGameLessons.delete(l) : selectedGameLessons.add(l));
    renderGameCategoryList();
    updateGameStartBtn();
}

function toggleLessonSelection(lessonNum) {
    if (selectedGameLessons.has(lessonNum)) {
        selectedGameLessons.delete(lessonNum);
    } else {
        selectedGameLessons.add(lessonNum);
    }
    renderGameCategoryList();
    // Re-expand the panel this lesson belongs to, since renderGameCategoryList collapses all
    const catId = lessonMeta[lessonNum] ? lessonMeta[lessonNum].category : null;
    if (catId) {
        const panel = document.getElementById(`game-cat-lessons-${catId}`);
        const header = panel ? panel.previousElementSibling.querySelector('.game-cat-expand-btn') : null;
        if (panel) panel.style.display = 'flex';
        const arrow = header ? header.querySelector('.lesson-preview-toggle') : null;
        if (arrow) arrow.classList.add('is-open');
    }
    updateGameStartBtn();
}

function selectAllLessons() {
    selectedGameLessons = new Set(Object.keys(lessonMeta).map(Number));
    renderGameSetup();
}

function clearLessonSelection() {
    selectedGameLessons.clear();
    renderGameSetup();
}

function selectedWordCount() {
    let count = 0;
    selectedGameLessons.forEach(lid => { count += (courseData[lid] || []).length; });
    return count;
}

function updateGameStartBtn() {
    const btn = document.getElementById('game-start-btn');
    const wordCount = selectedWordCount();
    if (selectedGameLessons.size === 0) {
        btn.disabled = true;
        btn.innerText = 'Select Lessons to Start ▶';
    } else {
        btn.disabled = false;
        btn.innerText = `Start Game (${wordCount} word${wordCount > 1 ? 's' : ''}) ▶`;
    }
}

function setSessionLength(len, btn) {
    gameSessionLength = len;
    document.querySelectorAll('#game-length-options .choice-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
}

function startGame() {
    if (selectedGameLessons.size === 0) return;

    let words = [];
    selectedGameLessons.forEach(lessonId => {
        (courseData[lessonId] || []).forEach((w, i) => {
            words.push({ ...w, wordId: lessonId * 10 + i, lessonId });
        });
    });

    const stats = loadWordStats();
    const weights = words.map(w => 1 + (stats[`${w.lessonId}-${w.word}`]?.wrong || 0) * 2);
    const sessionSize = gameSessionLength === 'all' ? words.length : Math.min(gameSessionLength, words.length);
    const selectedWords = weightedSample(words, weights, sessionSize);

    const label = `Lessons: ${[...selectedGameLessons].sort((a, b) => a - b).join(', ')}`;
    startGameSession(selectedWords, label);
}

function startMistakeGame() {
    const bank = loadMistakeBank();
    const entries = Object.values(bank);
    if (entries.length === 0) return;

    const words = entries.map(e => {
        const lid = e.lesson;
        const idx = courseData[lid] ? courseData[lid].findIndex(w => w.word === e.word) : -1;
        return {
            word: e.word, pron: e.pron, meaning: e.meaning, senEn: e.senEn, senHi: e.senHi, pos: (courseData[lid] && idx >= 0) ? courseData[lid][idx].pos : '',
            wordId: lid * 10 + Math.max(idx, 0), lessonId: lid
        };
    });

    startGameSession(words, 'Mistake Practice');
}

// Weighted random sampling without replacement - words missed more often
// are more likely to be picked (lightweight "spaced repetition")
function weightedSample(pool, weights, n) {
    let items = pool.map((item, i) => ({ item, weight: weights[i] }));
    let result = [];
    for (let k = 0; k < n && items.length > 0; k++) {
        const totalWeight = items.reduce((sum, x) => sum + x.weight, 0);
        let r = Math.random() * totalWeight;
        let idx = 0;
        for (let i = 0; i < items.length; i++) {
            r -= items[i].weight;
            if (r <= 0) { idx = i; break; }
        }
        result.push(items[idx].item);
        items.splice(idx, 1);
    }
    return result;
}

function toggleGameReport() {
    const el = document.getElementById('game-report-view');
    const showing = el.style.display === 'block';
    el.style.display = showing ? 'none' : 'block';
    if (!showing) renderGameHistory();
}

function renderGameHistory() {
    const history = loadGameHistory();
    const list = document.getElementById('game-history-list');

    if (history.length === 0) {
        list.innerHTML = `<p style="color:var(--text-muted); text-align:center;">No game sessions yet. Play a game to see your report here.</p>`;
        return;
    }

    list.innerHTML = history.map(h => {
        const d = new Date(h.date);
        const dateStr = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) +
            ' · ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
        const pct = h.total > 0 ? Math.round((h.score / h.total) * 100) : 0;
        return `
            <div class="history-item">
                <div class="history-item-top">
                    <span class="history-mode">${h.mode}</span>
                    <span class="history-score">${h.score}/${h.total} (${pct}%)</span>
                </div>
                <div class="history-date">${dateStr}</div>
            </div>
        `;
    }).join('');
}

function clearGameHistory() {
    if (confirm('Clear all game history? This cannot be undone.')) {
        localStorage.removeItem('gameHistory');
        renderGameHistory();
    }
}

// --- ONBOARDING (first-time visitors only) ---
function maybeShowOnboarding() {
    let seen = false;
    try { seen = localStorage.getItem('hasSeenOnboarding') === 'true'; } catch (e) { /* ignore */ }
    if (seen) return;

    const overlay = document.createElement('div');
    overlay.className = 'onboarding-overlay';
    overlay.innerHTML = `
        <div class="onboarding-card">
            <h3>📚 Welcome!</h3>
            <p><strong>Learn</strong> tab: pick a category, then a lesson. Each lesson introduces 5 words one at a time, then quizzes you on them before marking it complete.</p>
            <p><strong>Game</strong> tab: free-play practice any time, picking whichever lessons you want. Wrong answers land in your Mistake Bank.</p>
            <p><strong>Vault</strong> tab: every word you've completed, with audio and bookmarking. <strong>Profile</strong> tab: your streak and overall progress.</p>
            <button class="nav-btn onboarding-dismiss" onclick="dismissOnboarding()">Got it, let's start ▶</button>
        </div>
    `;
    document.body.appendChild(overlay);
}

function dismissOnboarding() {
    try { localStorage.setItem('hasSeenOnboarding', 'true'); } catch (e) { /* ignore */ }
    const overlay = document.querySelector('.onboarding-overlay');
    if (overlay) overlay.remove();
}

// ============================================================
// LESSON FLOW ENGINE (merged from learn-flow.js)
// ============================================================
// ============================================================
// LESSON FLOW ENGINE
// 5-word intro -> 15 shuffled drills (3 types x 5 words) -> summary
// Slide count scales to the lesson's actual word count (short last
// lessons per category get fewer slides, not padded).
// ============================================================

// --- Lesson completion tracking ---
function loadLessonProgress() {
    try {
        return JSON.parse(localStorage.getItem('lessonProgress') || '{}');
    } catch (e) {
        return {};
    }
}

function saveLessonProgress(progress) {
    try {
        localStorage.setItem('lessonProgress', JSON.stringify(progress));
    } catch (e) { /* fail silently */ }
}

function isLessonComplete(lessonId) {
    const progress = loadLessonProgress();
    return !!progress[lessonId];
}

function markLessonComplete(lessonId) {
    const progress = loadLessonProgress();
    progress[lessonId] = { completedAt: Date.now() };
    saveLessonProgress(progress);
    bumpDailyStreak();
}

// --- Daily streak ---
function loadDailyStreak() {
    try {
        return JSON.parse(localStorage.getItem('dailyStreak') || '{"count":0,"lastDate":null}');
    } catch (e) {
        return { count: 0, lastDate: null };
    }
}

function bumpDailyStreak() {
    const streak = loadDailyStreak();
    const today = new Date().toDateString();
    if (streak.lastDate === today) {
        return streak; // already counted today
    }
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    streak.count = (streak.lastDate === yesterday) ? streak.count + 1 : 1;
    streak.lastDate = today;
    try { localStorage.setItem('dailyStreak', JSON.stringify(streak)); } catch (e) { /* fail silently */ }
    return streak;
}

// --- Simple synthesized feedback tones (no external audio files) ---
let sharedAudioCtx = null;
function getAudioCtx() {
    if (!sharedAudioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        sharedAudioCtx = new AC();
    }
    return sharedAudioCtx;
}

function playTone(freq, duration, delay = 0, type = 'sine', gainPeak = 0.14) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    osc.connect(gain);
    gain.connect(ctx.destination);
    const start = ctx.currentTime + delay;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(gainPeak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.start(start);
    osc.stop(start + duration + 0.02);
}

function playCorrectChime() {
    playTone(523.25, 0.14, 0);      // C5
    playTone(783.99, 0.18, 0.09);   // G5
}

function playWrongBuzz() {
    playTone(174.61, 0.22, 0, 'square', 0.08); // low F3, brief buzz
}

// --- Word helpers ---
function getWordById(wordId) {
    const lessonId = Math.floor(wordId / 10);
    const idx = wordId % 10;
    const w = courseData[lessonId] && courseData[lessonId][idx];
    if (!w) return null;
    return { ...w, wordId, lessonId };
}

// Pull distractor words from the same category (falls back gracefully for
// small categories), excluding duplicate meanings/words.
function getDistractors(word, count) {
    const catId = lessonMeta[word.lessonId] ? lessonMeta[word.lessonId].category : null;
    let pool = [];
    if (catId && categoryMeta[catId]) {
        categoryMeta[catId].lessons.forEach(lid => {
            (courseData[lid] || []).forEach((w, i) => {
                const candidateId = lid * 10 + i;
                if (candidateId !== word.wordId && w.word !== word.word && w.meaning !== word.meaning) {
                    pool.push({ ...w, wordId: candidateId, lessonId: lid });
                }
            });
        });
    }
    // Fallback: if a tiny category doesn't have enough, widen to the whole course
    if (pool.length < count) {
        for (const lid in courseData) {
            courseData[lid].forEach((w, i) => {
                const candidateId = lid * 10 + i;
                if (candidateId !== word.wordId && w.word !== word.word && w.meaning !== word.meaning &&
                    !pool.some(p => p.wordId === candidateId)) {
                    pool.push({ ...w, wordId: candidateId, lessonId: Number(lid) });
                }
            });
        }
    }
    return shuffle(pool).slice(0, count);
}

// ============================================================
// FLOW STATE
// Shared by two contexts:
//  - 'lesson' mode (Learn tab): fixed 5-word intro + drills, marks the
//    lesson complete, returns to the category-detail lesson list.
//  - 'game' mode (Game tab): free-play, drills only (no intro cards),
//    words can span many lessons, returns to the Game setup screen.
// ============================================================
let flowState = null;

function flowPrefix() {
    return (flowState && flowState.mode === 'game') ? 'game-flow' : 'lesson-flow';
}

function startLessonFlow(lessonId) {
    const rawWords = courseData[lessonId];
    if (!rawWords) return;

    const words = rawWords.map((w, i) => ({ ...w, wordId: lessonId * 10 + i, lessonId }));
    const drillQueue = buildDrillQueue(words);

    flowState = {
        mode: 'lesson',
        lessonId,
        words,
        stage: 'intro',
        introIndex: 0,
        drillQueue,
        drillIndex: 0,
        correctCount: 0,
        wrongWordIds: new Set(),
        totalSlides: words.length + drillQueue.length,
        dictationBubbles: null,
        dictationSlots: null
    };

    saveLastLesson(lessonId);
    if (activePage !== 'page-lesson') {
        goToPage('page-lesson', 'forward');
    }
    window.scrollTo(0, 0);
    renderFlowStage();
}

// Free-play Game session: same 3-activity-per-word drill engine, but no
// intro cards and no per-lesson completion - just a scored run.
function startGameSession(words, label) {
    if (!words || words.length === 0) return;
    const drillQueue = buildDrillQueue(words);

    flowState = {
        mode: 'game',
        words,
        stage: 'drills',
        introIndex: 0,
        drillQueue,
        drillIndex: 0,
        correctCount: 0,
        wrongWordIds: new Set(),
        totalSlides: drillQueue.length,
        dictationBubbles: null,
        dictationSlots: null,
        gameLabel: label
    };

    document.getElementById('game-setup-view').style.display = 'none';
    document.getElementById('game-active-view').style.display = 'block';
    window.scrollTo(0, 0);
    renderFlowStage();
}

function buildDrillQueue(words) {
    let queue = [];
    words.forEach(w => {
        queue.push({ type: 'meaning-mcq', wordId: w.wordId });
        queue.push({ type: 'reverse-mcq', wordId: w.wordId });
        queue.push({ type: 'dictation', wordId: w.wordId });
    });
    return shuffle(queue);
}

function currentSlideNumber() {
    if (!flowState) return 0;
    if (flowState.mode === 'game') return flowState.drillIndex + 1;
    return flowState.stage === 'intro'
        ? flowState.introIndex + 1
        : flowState.words.length + flowState.drillIndex + 1;
}

function updateFlowProgressBar() {
    const inner = document.getElementById(flowPrefix() + '-progress-inner');
    const counter = document.getElementById(flowPrefix() + '-counter');
    if (!flowState || flowState.stage === 'summary') {
        if (inner) inner.style.width = '100%';
        if (counter) counter.innerText = '';
        return;
    }
    const slideNum = currentSlideNumber();
    const pct = Math.round((slideNum / flowState.totalSlides) * 100);
    if (inner) inner.style.width = `${pct}%`;
    if (counter) counter.innerText = `${slideNum}/${flowState.totalSlides}`;
}

function quitFlow() {
    if (!flowState) return;
    if (flowState.stage !== 'summary') {
        if (!confirm('Leave now? Your progress on this session won\'t be saved.')) return;
    }
    const mode = flowState.mode;
    flowState = null;
    if (mode === 'game') {
        document.getElementById('game-active-view').style.display = 'none';
        renderGameSetup();
    } else {
        goToCategoryDetail();
    }
}

function renderFlowStage() {
    updateFlowProgressBar();
    if (!flowState) return;
    if (flowState.stage === 'intro') renderIntroSlide();
    else if (flowState.stage === 'drills') renderDrillSlide();
    else if (flowState.stage === 'summary') renderSummarySlide();
}

// ============================================================
// STAGE 1: WORD INTRO CARDS
// ============================================================
function renderIntroSlide() {
    const word = flowState.words[flowState.introIndex];
    const stage = document.getElementById(flowPrefix() + '-stage');
    const action = document.getElementById(flowPrefix() + '-action');
    const safeWord = word.word.replace(/'/g, "\\'");

    stage.innerHTML = `
        <div class="intro-card">
            <div class="intro-card-top">
                <span class="english-word">${word.word}</span>
                <span class="pos-tag">${word.pos}</span>
            </div>
            <button class="audio-btn intro-audio-btn" aria-label="Play pronunciation" onclick="speak('${safeWord}')">🔊</button>
            <div class="pronunciation">🗣️ ${word.pron}</div>
            <div class="meaning">👉 ${word.meaning}</div>
            <div class="sentence-box">
                <div class="sentence-en">${word.senEn}</div>
                <div class="sentence-hi">${word.senHi}</div>
            </div>
        </div>
    `;

    action.innerHTML = `<button class="flow-primary-btn" onclick="nextIntroSlide()">Next ▶</button>`;

    // Auto-play on entry, then it's tap-to-replay via the 🔊 button
    setTimeout(() => speak(word.word), 250);
}

function nextIntroSlide() {
    flowState.introIndex++;
    if (flowState.introIndex >= flowState.words.length) {
        flowState.stage = 'drills';
        flowState.drillIndex = 0;
    }
    renderFlowStage();
}

// ============================================================
// STAGE 2: DRILLS (3 types, shuffled)
// ============================================================
function renderDrillSlide() {
    const drill = flowState.drillQueue[flowState.drillIndex];
    const word = getWordById(drill.wordId);
    if (drill.type === 'meaning-mcq') renderMeaningMcq(word);
    else if (drill.type === 'reverse-mcq') renderReverseMcq(word);
    else if (drill.type === 'dictation') renderDictation(word);
}

function renderMeaningMcq(word) {
    const stage = document.getElementById(flowPrefix() + '-stage');
    const action = document.getElementById(flowPrefix() + '-action');
    const safeWord = word.word.replace(/'/g, "\\'");
    const distractors = getDistractors(word, 3);
    const options = shuffle([word.meaning, ...distractors.map(d => d.meaning)]);

    stage.innerHTML = `
        <div class="drill-card">
            <div class="drill-label">What does this mean?</div>
            <div class="drill-prompt-word">
                <span class="english-word">${word.word}</span>
                <button class="audio-btn" aria-label="Play pronunciation" onclick="speak('${safeWord}')">🔊</button>
            </div>
            <div class="pronunciation">🗣️ ${word.pron}</div>
            <div class="drill-options" id="drill-options"></div>
        </div>
    `;
    action.innerHTML = '';

    const optionsEl = document.getElementById('drill-options');
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'drill-option-btn';
        btn.innerText = opt;
        btn.onclick = () => checkDrillAnswer(btn, opt, word.meaning, word, optionsEl);
        optionsEl.appendChild(btn);
    });

    setTimeout(() => speak(word.word), 250);
}

function renderReverseMcq(word) {
    const stage = document.getElementById(flowPrefix() + '-stage');
    const action = document.getElementById(flowPrefix() + '-action');
    const distractors = getDistractors(word, 3);
    const options = shuffle([word.word, ...distractors.map(d => d.word)]);

    stage.innerHTML = `
        <div class="drill-card">
            <div class="drill-label">Which word means this?</div>
            <div class="meaning drill-prompt-meaning">👉 ${word.meaning}</div>
            <div class="drill-options" id="drill-options"></div>
            <div id="drill-reveal" class="drill-reveal"></div>
        </div>
    `;
    action.innerHTML = '';

    const optionsEl = document.getElementById('drill-options');
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'drill-option-btn';
        btn.innerText = opt;
        btn.onclick = () => checkDrillAnswer(btn, opt, word.word, word, optionsEl, true);
        optionsEl.appendChild(btn);
    });
}

function checkDrillAnswer(btn, selected, correct, word, optionsEl, revealAudio) {
    const allBtns = optionsEl.querySelectorAll('.drill-option-btn');
    allBtns.forEach(b => {
        b.disabled = true;
        if (b.innerText === correct) b.classList.add('correct');
    });

    const isCorrect = selected === correct;
    recordDrillResult(word, isCorrect);

    if (isCorrect) {
        playCorrectChime();
    } else {
        btn.classList.add('wrong');
        playWrongBuzz();
    }

    if (revealAudio) {
        const revealEl = document.getElementById('drill-reveal');
        if (revealEl) {
            const safeWord = word.word.replace(/'/g, "\\'");
            revealEl.innerHTML = `
                <span class="pronunciation">🗣️ ${word.pron}</span>
                <button class="audio-btn-small" aria-label="Listen to pronunciation" onclick="speak('${safeWord}')">🔊</button>
            `;
        }
        setTimeout(() => speak(word.word), 200);
    }

    showFlowContinueBtn();
}

function renderDictation(word) {
    const stage = document.getElementById(flowPrefix() + '-stage');
    const action = document.getElementById(flowPrefix() + '-action');
    const safeWord = word.word.replace(/'/g, "\\'");

    const chars = word.word.toUpperCase().split('');
    const bubbles = shuffle(chars.map((ch, i) => ({ id: `b${i}`, char: ch })));
    flowState.dictationBubbles = bubbles;
    flowState.dictationSlots = new Array(chars.length).fill(null);

    stage.innerHTML = `
        <div class="drill-card">
            <div class="drill-label">Listen and spell the word</div>
            <button class="audio-btn dictation-audio-btn" aria-label="Play word audio" onclick="speak('${safeWord}')">🔊</button>
            <div class="bubble-slots" id="bubble-slots"></div>
            <div class="bubble-pool" id="bubble-pool"></div>
            <div id="drill-feedback" class="drill-feedback"></div>
        </div>
    `;
    action.innerHTML = '';

    renderBubbleUI(word);
    setTimeout(() => speak(word.word), 250);
}

function renderBubbleUI(word) {
    const slotsEl = document.getElementById('bubble-slots');
    const poolEl = document.getElementById('bubble-pool');
    if (!slotsEl || !poolEl) return;

    slotsEl.innerHTML = flowState.dictationSlots.map((bubbleId, i) => {
        const bubble = bubbleId ? flowState.dictationBubbles.find(b => b.id === bubbleId) : null;
        const label = bubble ? (bubble.char === ' ' ? '␣' : bubble.char) : '';
        return `<button class="bubble-slot ${bubble ? 'filled' : ''}" onclick="clearBubbleSlot(${i})" ${bubble ? '' : 'disabled'}>${label}</button>`;
    }).join('');

    poolEl.innerHTML = flowState.dictationBubbles.map(b => {
        const placed = flowState.dictationSlots.includes(b.id);
        const label = b.char === ' ' ? '␣' : b.char;
        return `<button class="letter-bubble ${placed ? 'placed' : ''}" ${placed ? 'disabled' : ''} onclick="placeBubble('${b.id}', '${word.wordId}')">${label}</button>`;
    }).join('');
}

function placeBubble(bubbleId, wordIdStr) {
    const emptyIdx = flowState.dictationSlots.indexOf(null);
    if (emptyIdx === -1) return;
    flowState.dictationSlots[emptyIdx] = bubbleId;
    const word = getWordById(Number(wordIdStr));
    renderBubbleUI(word);

    if (!flowState.dictationSlots.includes(null)) {
        checkDictation(word);
    }
}

function clearBubbleSlot(slotIdx) {
    const bubbleId = flowState.dictationSlots[slotIdx];
    if (!bubbleId) return;
    flowState.dictationSlots[slotIdx] = null;
    const drill = flowState.drillQueue[flowState.drillIndex];
    renderBubbleUI(getWordById(drill.wordId));
}

function checkDictation(word) {
    const attempt = flowState.dictationSlots
        .map(id => flowState.dictationBubbles.find(b => b.id === id).char)
        .join('');
    const isCorrect = attempt === word.word.toUpperCase();

    document.querySelectorAll('.bubble-slot, .letter-bubble').forEach(el => el.disabled = true);

    recordDrillResult(word, isCorrect);

    const feedback = document.getElementById('drill-feedback');
    if (isCorrect) {
        playCorrectChime();
        if (feedback) feedback.innerHTML = `<span class="feedback-correct">✅ Correct!</span>`;
    } else {
        playWrongBuzz();
        if (feedback) feedback.innerHTML = `<span class="feedback-wrong">❌ It was: <b>${word.word}</b></span>`;
        document.querySelectorAll('.bubble-slot').forEach(el => el.classList.add('wrong'));
    }

    showFlowContinueBtn();
}

function recordDrillResult(word, isCorrect) {
    flowState.correctCount += isCorrect ? 1 : 0;
    if (!isCorrect) flowState.wrongWordIds.add(word.wordId);

    // Feed the shared mistake bank / word stats so a future Game rework can reuse it
    const bank = loadMistakeBank();
    const stats = loadWordStats();
    const key = `${word.lessonId}-${word.word}`;
    if (!stats[key]) stats[key] = { wrong: 0 };

    if (isCorrect) {
        stats[key].wrong = Math.max(0, stats[key].wrong - 1);
        if (bank[key]) { delete bank[key]; saveMistakeBank(bank); }
    } else {
        stats[key].wrong += 1;
        bank[key] = {
            word: word.word, pron: word.pron, meaning: word.meaning,
            senEn: word.senEn, senHi: word.senHi, lesson: word.lessonId
        };
        saveMistakeBank(bank);
    }
    saveWordStats(stats);
}

function showFlowContinueBtn() {
    const action = document.getElementById(flowPrefix() + '-action');
    action.innerHTML = `<button class="flow-primary-btn" onclick="nextDrillSlide()">Continue ▶</button>`;
}

function nextDrillSlide() {
    flowState.drillIndex++;
    if (flowState.drillIndex >= flowState.drillQueue.length) {
        finishFlow();
    } else {
        renderFlowStage();
    }
}

// ============================================================
// STAGE 3 / GAME RESULTS: SUMMARY
// ============================================================
function finishFlow() {
    if (flowState.mode === 'lesson') {
        markLessonComplete(flowState.lessonId);
    } else {
        saveGameSessionResult();
    }
    flowState.stage = 'summary';
    renderFlowStage();
}

function saveGameSessionResult() {
    const total = flowState.drillQueue.length;
    const history = loadGameHistory();
    history.unshift({
        date: new Date().toISOString(),
        mode: flowState.gameLabel,
        score: flowState.correctCount,
        total
    });
    saveGameHistory(history.slice(0, 30)); // keep the most recent 30 sessions
}

function renderSummarySlide() {
    if (flowState.mode === 'game') { renderGameSummary(); return; }

    const stage = document.getElementById(flowPrefix() + '-stage');
    const action = document.getElementById(flowPrefix() + '-action');
    const total = flowState.drillQueue.length;
    const accuracy = total > 0 ? Math.round((flowState.correctCount / total) * 100) : 100;
    const streak = loadDailyStreak();

    const wordRows = flowState.words.map(w => `
        <div class="summary-word-row">
            <span>${w.word}</span>
            <span class="text-muted">${w.meaning}</span>
        </div>
    `).join('');

    stage.innerHTML = `
        <div class="summary-card">
            <div class="summary-emoji">${accuracy >= 80 ? '🎉' : accuracy >= 50 ? '👍' : '💪'}</div>
            <h2 class="summary-accuracy">${accuracy}% Accuracy</h2>
            <p class="text-muted">${flowState.correctCount}/${total} drills correct</p>
            <div class="summary-streak">🔥 Streak: ${streak.count} day${streak.count === 1 ? '' : 's'}</div>
            <div class="summary-word-list">${wordRows}</div>
        </div>
    `;
    action.innerHTML = `<button class="flow-primary-btn" onclick="finishAndReturn()">Done</button>`;
}

function renderGameSummary() {
    const stage = document.getElementById('game-flow-stage');
    const action = document.getElementById('game-flow-action');
    const total = flowState.drillQueue.length;
    const score = flowState.correctCount;
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;

    let emoji = '💪';
    if (pct === 100) emoji = '🏆';
    else if (pct >= 80) emoji = '🎉';
    else if (pct >= 50) emoji = '👍';

    const wrongWords = [...flowState.wrongWordIds].map(id => getWordById(id)).filter(Boolean);
    const wrongListHtml = wrongWords.length > 0
        ? `<h4 class="game-summary-missed-title">Missed words (saved to your Mistake Bank):</h4>` +
          wrongWords.map(w => `
                <div class="wrong-item">
                    <div class="wrong-item-word">${w.word} <span class="wrong-item-lesson">(Lesson ${w.lessonId})</span></div>
                    <div class="wrong-item-answer">Correct answer: <b>${w.meaning}</b></div>
                </div>
          `).join('')
        : `<h4 class="game-summary-perfect">Perfect score! 🎉</h4>`;

    stage.innerHTML = `
        <div class="summary-card">
            <div class="summary-emoji">${emoji}</div>
            <h2 class="summary-accuracy">${score} / ${total} (${pct}%)</h2>
            <p class="text-muted">${flowState.gameLabel}</p>
            <div class="summary-word-list game-summary-wrong-list">${wrongListHtml}</div>
        </div>
    `;
    action.innerHTML = `<button class="flow-primary-btn" onclick="finishAndReturn()">Done</button>`;
}

function finishAndReturn() {
    const mode = flowState.mode;
    flowState = null;
    if (mode === 'game') {
        document.getElementById('game-active-view').style.display = 'none';
        renderGameSetup();
    } else {
        goToCategoryDetail();
    }
}

// Initialize App
applyTheme(loadTheme());
renderCategoriesPage();
setupSwipeGestures();
maybeShowOnboarding();
