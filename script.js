
/* =========================================
   BIBLE QUEST 3.0 - DIVINE RPG
   ESV BIBLE EDITION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const STORAGE_KEY = "bibleQuestDivineRPG";
    const ESV_PROXY_URL = "https://bible-quest-esv.dominicagang00.workers.dev";

    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => [...document.querySelectorAll(selector)];

    const BOOKS = [
        ["Genesis", 50], ["Exodus", 40], ["Leviticus", 27],
        ["Numbers", 36], ["Deuteronomy", 34], ["Joshua", 24],
        ["Judges", 21], ["Ruth", 4], ["1 Samuel", 31],
        ["2 Samuel", 24], ["1 Kings", 22], ["2 Kings", 25],
        ["1 Chronicles", 29], ["2 Chronicles", 36], ["Ezra", 10],
        ["Nehemiah", 13], ["Esther", 10], ["Job", 42],
        ["Psalms", 150], ["Proverbs", 31], ["Ecclesiastes", 12],
        ["Song of Solomon", 8], ["Isaiah", 66], ["Jeremiah", 52],
        ["Lamentations", 5], ["Ezekiel", 48], ["Daniel", 12],
        ["Hosea", 14], ["Joel", 3], ["Amos", 9],
        ["Obadiah", 1], ["Jonah", 4], ["Micah", 7],
        ["Nahum", 3], ["Habakkuk", 3], ["Zephaniah", 3],
        ["Haggai", 2], ["Zechariah", 14], ["Malachi", 4],
        ["Matthew", 28], ["Mark", 16], ["Luke", 24],
        ["John", 21], ["Acts", 28], ["Romans", 16],
        ["1 Corinthians", 16], ["2 Corinthians", 13],
        ["Galatians", 6], ["Ephesians", 6], ["Philippians", 4],
        ["Colossians", 4], ["1 Thessalonians", 5],
        ["2 Thessalonians", 3], ["1 Timothy", 6],
        ["2 Timothy", 4], ["Titus", 3], ["Philemon", 1],
        ["Hebrews", 13], ["James", 5], ["1 Peter", 5],
        ["2 Peter", 3], ["1 John", 5], ["2 John", 1],
        ["3 John", 1], ["Jude", 1], ["Revelation", 22]
    ];

    const LESSONS = [
        {
            id: "faith",
            title: "Understanding Faith",
            category: "Foundations",
            description: "Discover what biblical faith means and how to live by it.",
            reference: "Hebrews 11:1",
            content: "Faith is more than believing that God exists. It means trusting Him, relying on His promises, and living according to His Word even when we cannot see the outcome.",
            question: "According to Hebrews 11:1, faith is the assurance of what?",
            choices: [
                "Things hoped for",
                "Earthly success",
                "Personal achievements",
                "Material possessions"
            ],
            answer: 0,
            explanation: "Hebrews 11:1 describes faith as the assurance of things hoped for and the conviction of things not seen."
        },
        {
            id: "prayer",
            title: "The Power of Prayer",
            category: "Spiritual Growth",
            description: "Learn why prayer is an essential part of your relationship with God.",
            reference: "Philippians 4:6-7",
            content: "Prayer is an opportunity to communicate with God. We bring our requests, concerns, gratitude, and worship to Him. Prayer is not just asking for things. It is also learning to trust Him.",
            question: "What should we do instead of being anxious?",
            choices: [
                "Ignore every problem",
                "Pray with thanksgiving",
                "Rely only on ourselves",
                "Avoid difficult situations"
            ],
            answer: 1,
            explanation: "Philippians 4:6 encourages believers to bring their requests to God through prayer and thanksgiving."
        },
        {
            id: "obedience",
            title: "Walking in Obedience",
            category: "Christian Living",
            description: "Understand the importance of obeying God's Word.",
            reference: "John 14:15",
            content: "Obedience is an expression of love for God. It means taking His instructions seriously and allowing His Word to shape our decisions, actions, and character.",
            question: "According to John 14:15, what does Jesus connect with loving Him?",
            choices: [
                "Fame",
                "Wealth",
                "Keeping His commandments",
                "Popularity"
            ],
            answer: 2,
            explanation: "Jesus teaches that love for Him is connected with keeping His commandments."
        },
        {
            id: "forgiveness",
            title: "Learning to Forgive",
            category: "Christian Living",
            description: "Explore the biblical teaching about forgiveness.",
            reference: "Ephesians 4:32",
            content: "Forgiveness reflects the grace God has shown us. It does not mean pretending that hurt never happened. It means choosing not to hold on to bitterness and seeking to respond with grace.",
            question: "What attitude does Ephesians 4:32 encourage?",
            choices: [
                "Kindness and forgiveness",
                "Revenge",
                "Pride",
                "Resentment"
            ],
            answer: 0,
            explanation: "Ephesians 4:32 encourages kindness, tenderheartedness, and forgiveness."
        },
        {
            id: "humility",
            title: "The Heart of Humility",
            category: "Character",
            description: "Learn how humility shapes our relationship with God and others.",
            reference: "James 4:10",
            content: "Humility means recognizing our dependence on God. It is not thinking that we have no value. It is choosing to put God first and treating others with genuine respect.",
            question: "What does James 4:10 teach us to do?",
            choices: [
                "Promote ourselves",
                "Humble ourselves before the Lord",
                "Seek recognition",
                "Compare ourselves with others"
            ],
            answer: 1,
            explanation: "James 4:10 teaches us to humble ourselves before the Lord."
        }
    ];

    const EXPLORER = [
        {
            title: "Faith",
            category: "Biblical Concepts",
            reference: "Hebrews 11:1",
            description: "Trusting God and His promises even when the outcome is not yet visible."
        },
        {
            title: "Grace",
            category: "Biblical Concepts",
            reference: "Ephesians 2:8-9",
            description: "God's undeserved favor, received through faith and not earned through our works."
        },
        {
            title: "Repentance",
            category: "Biblical Concepts",
            reference: "Acts 3:19",
            description: "Turning away from sin and turning toward God."
        },
        {
            title: "Wisdom",
            category: "Biblical Concepts",
            reference: "Proverbs 9:10",
            description: "Living with understanding that begins with reverence for the Lord."
        },
        {
            title: "Love",
            category: "Biblical Concepts",
            reference: "1 Corinthians 13:4-7",
            description: "A love marked by patience, kindness, humility, and endurance."
        },
        {
            title: "Salvation",
            category: "Biblical Concepts",
            reference: "Romans 10:9",
            description: "God's saving work through Jesus Christ."
        }
    ];

    const TIMELINE = [
        ["Creation", "God creates the heavens and the earth.", "Genesis 1-2"],
        ["The Fall", "Humanity disobeys God and sin enters the world.", "Genesis 3"],
        ["The Flood", "God preserves Noah and his family.", "Genesis 6-9"],
        ["Abraham", "God makes a covenant with Abraham.", "Genesis 12, 15, 17"],
        ["Exodus", "God delivers Israel from slavery in Egypt.", "Exodus 1-14"],
        ["The Kingdom", "Israel experiences the reign of kings including David and Solomon.", "1 Samuel - 1 Kings"],
        ["The Exile", "Judah is taken into exile.", "2 Kings 24-25"],
        ["Jesus Christ", "Jesus comes, teaches, dies, and rises again.", "Matthew - John"],
        ["The Early Church", "The gospel spreads through the work of the apostles.", "Acts"],
        ["The New Creation", "Scripture describes the final restoration of all things.", "Revelation 21-22"]
    ];

    const CODEX = [
        {
            title: "The Bible",
            description: "The collection of Old Testament and New Testament writings that form Christian Scripture.",
            details: "The Bible contains 66 books in the Protestant canon: 39 in the Old Testament and 27 in the New Testament."
        },
        {
            title: "Covenant",
            description: "A solemn promise or relationship established by God.",
            details: "Biblical covenants show God's faithfulness and His unfolding plan throughout Scripture."
        },
        {
            title: "Gospel",
            description: "The good news about Jesus Christ.",
            details: "The gospel centers on Jesus' life, death, resurrection, and the salvation offered through Him."
        },
        {
            title: "Disciple",
            description: "A learner and follower of Jesus.",
            details: "A disciple follows Jesus, learns His teachings, and seeks to live according to His example."
        },
        {
            title: "Holy Spirit",
            description: "The Spirit of God, who works in and among believers.",
            details: "The New Testament describes the Holy Spirit as our helper, teacher, and guide."
        },
        {
            title: "Kingdom of God",
            description: "God's reign and rule.",
            details: "Jesus frequently taught about the Kingdom of God and called people to respond to it."
        }
    ];

    const DAILY_STUDIES = [
        {
            title: "Trusting God",
            reference: "Proverbs 3:5-6",
            focus: "Trust God with your decisions instead of relying only on your own understanding.",
            reflection: "What is one area of your life where you need to trust God more?",
            prayer: "Lord, help me trust You with my decisions and acknowledge You in everything I do."
        },
        {
            title: "Finding Strength in God",
            reference: "Isaiah 40:31",
            focus: "God gives strength to those who wait upon Him.",
            reflection: "Where do you feel tired or discouraged, and how can you bring that to God?",
            prayer: "Father, renew my strength and teach me to depend on You."
        },
        {
            title: "A Heart of Gratitude",
            reference: "1 Thessalonians 5:18",
            focus: "Practice gratitude in every circumstance.",
            reflection: "What are three things you can thank God for today?",
            prayer: "Lord, give me a grateful heart even during difficult seasons."
        },
        {
            title: "Walking in Love",
            reference: "1 Corinthians 13:4-7",
            focus: "Let love shape how you treat the people around you.",
            reflection: "How can you show patience and kindness to someone today?",
            prayer: "God, help me reflect Your love through my words and actions."
        },
        {
            title: "Peace in Difficult Times",
            reference: "Philippians 4:6-7",
            focus: "Bring your worries to God through prayer.",
            reflection: "What concern can you surrender to God today?",
            prayer: "Lord, guard my heart and mind with Your peace."
        },
        {
            title: "Choosing Humility",
            reference: "James 4:10",
            focus: "Put God first and approach others with humility.",
            reflection: "Is there an area where pride is affecting your decisions?",
            prayer: "Father, teach me to walk humbly before You."
        },
        {
            title: "Living with Purpose",
            reference: "Colossians 3:23",
            focus: "Do your work wholeheartedly as an act of service to the Lord.",
            reflection: "How can you honor God through your responsibilities today?",
            prayer: "Lord, help me serve You faithfully in everything I do."
        }
    ];

    const DEFAULT_PLAYER = {
        name: "Bible Explorer",
        xp: 0,
        level: 1,
        streak: 0,
        lastStudyDate: "",
        bookmarks: [],
        journal: [],
        completedLessons: [],
        completedQuizzes: [],
        completedDaily: [],
        readChapters: [],
        achievements: []
    };

    function loadPlayer() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
            return {
                ...DEFAULT_PLAYER,
                ...saved,
                bookmarks: Array.isArray(saved.bookmarks) ? saved.bookmarks : [],
                journal: Array.isArray(saved.journal) ? saved.journal : [],
                completedLessons: Array.isArray(saved.completedLessons) ? saved.completedLessons : [],
                completedQuizzes: Array.isArray(saved.completedQuizzes) ? saved.completedQuizzes : [],
                completedDaily: Array.isArray(saved.completedDaily) ? saved.completedDaily : [],
                readChapters: Array.isArray(saved.readChapters) ? saved.readChapters : [],
                achievements: Array.isArray(saved.achievements) ? saved.achievements : []
            };
        } catch (error) {
            console.error("Could not load saved progress:", error);
            return { ...DEFAULT_PLAYER };
        }
    }

    let player = loadPlayer();
    let currentBook = "Genesis";
    let currentChapter = 1;
    let activeLesson = null;
    let activeQuiz = null;

    function savePlayer() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(player));
        updateDashboard();
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    function todayKey() {
        const date = new Date();
        return [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
        ].join("-");
    }

    function awardXP(amount) {
        player.xp += amount;
        let newLevel = Math.floor(player.xp / 100) + 1;

        if (newLevel > player.level) {
            player.level = newLevel;
            alert(`Level Up! You are now Level ${player.level}.`);
        }

        savePlayer();
        checkAchievements();
    }

    function updateStreak() {
        const today = todayKey();

        if (player.lastStudyDate === today) return;

        if (player.lastStudyDate) {
            const previous = new Date(player.lastStudyDate + "T00:00:00");
            const current = new Date(today + "T00:00:00");
            const difference = Math.round((current - previous) / 86400000);

            player.streak = difference === 1 ? player.streak + 1 : 1;
        } else {
            player.streak = 1;
        }

        player.lastStudyDate = today;
        savePlayer();
    }

    function navigate(viewName) {
        const views = $$(".view");
        views.forEach(view => view.classList.remove("active"));

        const target = $(`#${viewName}-view`);
        if (!target) return;

        target.classList.add("active");

        $$(".nav-link").forEach(link => {
            link.classList.toggle("active", link.dataset.view === viewName);
        });

        const titles = {
            dashboard: "Dashboard",
            bible: "Bible Reader",
            daily: "Daily Devotion",
            lessons: "Lessons",
            explorer: "Bible Explorer",
            timeline: "Bible Timeline",
            codex: "Bible Codex",
            bookmarks: "Bookmarks",
            journal: "My Journal",
            achievements: "Achievements",
            settings: "Settings"
        };

        $("#page-title").textContent = titles[viewName] || "Bible Quest";

        $("#sidebar")?.classList.remove("open");
        window.scrollTo({ top: 0, behavior: "smooth" });

        if (viewName === "dashboard") updateDashboard();
        if (viewName === "bookmarks") renderBookmarks();
        if (viewName === "journal") renderJournal();
        if (viewName === "achievements") renderAchievements();
    }

    function populateBibleBooks() {
        const select = $("#bible-book");
        if (!select) return;

        select.innerHTML = BOOKS.map(([name]) =>
            `<option value="${escapeHTML(name)}">${escapeHTML(name)}</option>`
        ).join("");

        select.value = currentBook;
        populateChapters();
    }

    function populateChapters() {
        const select = $("#bible-chapter");
        if (!select) return;

        const book = BOOKS.find(item => item[0] === currentBook);
        const count = book ? book[1] : 1;

        select.innerHTML = Array.from({ length: count }, (_, index) =>
            `<option value="${index + 1}">${index + 1}</option>`
        ).join("");

        select.value = String(currentChapter);
    }

    function getReference(book, chapter) {
        return `${book} ${chapter}`;
    }

    async function loadChapter(book = currentBook, chapter = currentChapter) {
        const loading = $("#bible-loading");
        const errorBox = $("#bible-error");
        const content = $("#bible-content");
        const copyright = $("#bible-copyright");

        if (!content) return;

        currentBook = book;
        currentChapter = Number(chapter);

        const bookData = BOOKS.find(item => item[0] === currentBook);

        if (!bookData || currentChapter < 1 || currentChapter > bookData[1]) {
            if (errorBox) {
                errorBox.textContent = "Please select a valid Bible book and chapter.";
                errorBox.hidden = false;
            }
            return;
        }

        populateBibleBooks();

        if (loading) loading.hidden = false;
        if (errorBox) errorBox.hidden = true;

        content.innerHTML = "";

        const reference = getReference(currentBook, currentChapter);
        if ($("#current-reference")) {
            $("#current-reference").textContent = reference;
        }

        try {
            const response = await fetch(
                `${ESV_PROXY_URL}?q=${encodeURIComponent(reference)}`
            );

            if (!response.ok) {
                throw new Error(`Bible service returned status ${response.status}.`);
            }

            const data = await response.json();

            if (data.error) throw new Error(data.error);

            const passage = data.passages?.[0] || data.text || data.content;

            if (!passage || !String(passage).trim()) {
                throw new Error("No passage was returned. Please check the reference.");
            }

            const safePassage = escapeHTML(String(passage));
            content.innerHTML = `
                <div class="verse">
                    ${safePassage.replace(/\n{2,}/g, "</p><p>").replace(/\n/g, "<br>")}
                </div>
                <div style="margin-top:20px">
                    <button class="secondary-button" data-action="bookmark-chapter">
                        ☆ Bookmark Chapter
                    </button>
                </div>
            `;

            if (copyright) {
                copyright.textContent =
                    data.short_copyright ||
                    data.copyright ||
                    "Scripture quotations are from the ESV Bible. Copyright notice supplied by the ESV API.";
            }

            const chapterKey = `${currentBook} ${currentChapter}`;

            if (!player.readChapters.includes(chapterKey)) {
                player.readChapters.push(chapterKey);
                awardXP(10);
            } else {
                savePlayer();
            }

            updateStreak();
            updateDashboard();

        } catch (error) {
            console.error("Bible loading error:", error);

            if (errorBox) {
                errorBox.textContent =
                    "Unable to load this passage. Please check your internet connection and try again. " +
                    error.message;
                errorBox.hidden = false;
            }
        } finally {
            if (loading) loading.hidden = true;
        }
    }

    function parseReference(input) {
        const value = input.trim();
        const match = value.match(/^(.+?)\s+(\d+)(?::(\d+)(?:-(\d+))?)?$/);

        if (!match) return null;

        const enteredBook = match[1].toLowerCase();
        const book = BOOKS.find(item => item[0].toLowerCase() === enteredBook);

        if (!book) return null;

        const chapter = Number(match[2]);

        if (chapter < 1 || chapter > book[1]) return null;

        return {
            book: book[0],
            chapter
        };
    }

    function searchBible() {
        const input = $("#bible-search");
        if (!input || !input.value.trim()) return;

        const parsed = parseReference(input.value);

        if (!parsed) {
            alert("Enter a valid reference, such as John 3 or Psalm 23.");
            return;
        }

        navigate("bible");
        loadChapter(parsed.book, parsed.chapter);
    }

    function changeChapter(direction) {
        const bookIndex = BOOKS.findIndex(item => item[0] === currentBook);
        const book = BOOKS[bookIndex];

        currentChapter += direction;

        if (currentChapter > book[1]) {
            if (bookIndex < BOOKS.length - 1) {
                currentBook = BOOKS[bookIndex + 1][0];
                currentChapter = 1;
            } else {
                currentChapter = book[1];
            }
        }

        if (currentChapter < 1) {
            if (bookIndex > 0) {
                currentBook = BOOKS[bookIndex - 1][0];
                currentChapter = BOOKS[bookIndex - 1][1];
            } else {
                currentChapter = 1;
            }
        }

        loadChapter(currentBook, currentChapter);
    }

    function bookmarkCurrentChapter() {
        const reference = getReference(currentBook, currentChapter);

        if (player.bookmarks.some(item => item.reference === reference)) {
            alert("This chapter is already bookmarked.");
            return;
        }

        player.bookmarks.push({
            reference,
            date: new Date().toISOString()
        });

        awardXP(5);
        savePlayer();
        alert(`${reference} added to your bookmarks.`);
    }

    function renderBookmarks() {
        const container = $("#bookmarks-list");
        if (!container) return;

        if (!player.bookmarks.length) {
            container.innerHTML = `<p class="empty-message">No bookmarks yet. Save a chapter from the Bible Reader.</p>`;
            return;
        }

        container.innerHTML = player.bookmarks.map((item, index) => `
            <div class="content-card">
                <h3>${escapeHTML(item.reference)}</h3>
                <p>Saved to your personal Bible collection.</p>
                <button class="primary-button" data-action="open-bookmark" data-index="${index}">Open Passage</button>
                <button class="secondary-button" data-action="remove-bookmark" data-index="${index}">Remove</button>
            </div>
        `).join("");
    }

    function renderDailyStudy() {
        const container = $("#daily-study-content");
        if (!container) return;

        const day = Math.floor(Date.now() / 86400000) % DAILY_STUDIES.length;
        const study = DAILY_STUDIES[day];
        const completed = player.completedDaily.includes(todayKey());

        container.innerHTML = `
            <div class="daily-study-panel">
                <span class="eyebrow">TODAY'S DEVOTION</span>
                <h2>${escapeHTML(study.title)}</h2>
                <p><strong>Scripture:</strong> ${escapeHTML(study.reference)}</p>
                <p><strong>Today's focus:</strong> ${escapeHTML(study.focus)}</p>
                <h3>Reflect</h3>
                <p>${escapeHTML(study.reflection)}</p>
                <h3>Prayer</h3>
                <p>${escapeHTML(study.prayer)}</p>
                <button class="secondary-button" data-action="open-daily-reference"
                    data-reference="${escapeHTML(study.reference)}">
                    Read Scripture
                </button>
                <p class="helper-text">${completed ? "You have completed today's devotion." : "Take a moment to read, reflect, and pray."}</p>
            </div>
        `;

        const completeButton = $("#complete-daily-study");
        if (completeButton) {
            completeButton.disabled = completed;
            completeButton.textContent = completed ? "Completed Today ✓" : "Complete Daily Devotion";
        }
    }

    function completeDailyStudy() {
        const today = todayKey();

        if (player.completedDaily.includes(today)) {
            alert("You have already completed today's devotion.");
            return;
        }

        player.completedDaily.push(today);
        updateStreak();
        awardXP(20);
        renderDailyStudy();
        alert("Daily devotion completed! You earned 20 XP.");
    }

    function renderDashboard() {
        const name = escapeHTML(player.name || "Bible Explorer");

        if ($("#sidebar-player-name")) $("#sidebar-player-name").textContent = name;
        if ($("#sidebar-player-level")) $("#sidebar-player-level").textContent = `Level ${player.level}`;
        if ($("#header-xp")) $("#header-xp").textContent = `${player.xp} XP`;
        if ($("#header-streak")) $("#header-streak").textContent = `${player.streak} Day Streak`;

        if ($("#dashboard-xp")) $("#dashboard-xp").textContent = player.xp;
        if ($("#dashboard-level")) $("#dashboard-level").textContent = player.level;
        if ($("#dashboard-streak")) $("#dashboard-streak").textContent = player.streak;
        if ($("#dashboard-chapters")) $("#dashboard-chapters").textContent = player.readChapters.length;

        const currentLevelXP = player.xp % 100;
        const percentage = currentLevelXP;

        if ($("#level-progress-label")) {
            $("#level-progress-label").textContent = `${currentLevelXP} / 100 XP`;
        }

        if ($("#level-progress-bar")) {
            $("#level-progress-bar").style.width = `${percentage}%`;
        }

        if ($("#level-progress-message")) {
            $("#level-progress-message").textContent =
                `${100 - currentLevelXP} XP until your next level.`;
        }

        const quests = $("#dashboard-quests");

        if (quests) {
            const completedToday = player.completedDaily.includes(todayKey());
            quests.innerHTML = `
                <div class="content-card">
                    <h3>${completedToday ? "✓" : "○"} Daily Devotion</h3>
                    <p>Complete your daily Bible reflection.</p>
                </div>
                <div class="content-card">
                    <h3>○ Read Scripture</h3>
                    <p>Explore a chapter from God's Word.</p>
                </div>
                <div class="content-card">
                    <h3>○ Learn Something New</h3>
                    <p>Complete a Bible lesson or quiz.</p>
                </div>
            `;
        }

        const verse = $("#verse-of-day");
        if (verse) {
            verse.innerHTML = `
                <h3>Proverbs 3:5-6</h3>
                <p>Today's Scripture reading</p>
                <button class="secondary-button" data-action="open-daily-reference"
                    data-reference="Proverbs 3:5-6">Read Passage</button>
            `;
        }
    }

    function updateDashboard() {
        renderDashboard();
    }

    function renderLessons() {
        const container = $("#lessons-list");
        if (!container) return;

        container.innerHTML = LESSONS.map(lesson => {
            const completed = player.completedLessons.includes(lesson.id);

            return `
                <div class="content-card">
                    <span class="eyebrow">${escapeHTML(lesson.category)}</span>
                    <h3>${escapeHTML(lesson.title)} ${completed ? "✓" : ""}</h3>
                    <p>${escapeHTML(lesson.description)}</p>
                    <button class="primary-button" data-action="open-lesson" data-id="${lesson.id}">
                        ${completed ? "Review Lesson" : "Start Lesson"}
                    </button>
                </div>
            `;
        }).join("");
    }

    function openLesson(id) {
        const lesson = LESSONS.find(item => item.id === id);
        if (!lesson) return;

        activeLesson = lesson;

        const detail = $("#lesson-detail");
        const quiz = $("#quiz-container");

        if (detail) {
            detail.innerHTML = `
                <div class="panel">
                    <span class="eyebrow">${escapeHTML(lesson.category)}</span>
                    <h2>${escapeHTML(lesson.title)}</h2>
                    <p>${escapeHTML(lesson.content)}</p>
                    <p><strong>Read:</strong> ${escapeHTML(lesson.reference)}</p>
                    <button class="secondary-button" data-action="open-daily-reference"
                        data-reference="${escapeHTML(lesson.reference)}">Read Bible Passage</button>
                    <button class="primary-button" data-action="start-quiz">Take Quiz</button>
                </div>
            `;
        }

        if (quiz) quiz.innerHTML = "";
        detail?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function startQuiz() {
        if (!activeLesson) return;

        activeQuiz = activeLesson;
        const container = $("#quiz-container");
        if (!container) return;

        container.innerHTML = `
            <div class="panel">
                <h3>${escapeHTML(activeQuiz.question)}</h3>
                <div class="quest-list">
                    ${activeQuiz.choices.map((choice, index) => `
                        <button class="secondary-button"
                            data-action="answer-quiz"
                            data-answer="${index}">
                            ${escapeHTML(choice)}
                        </button>
                    `).join("")}
                </div>
                <div id="quiz-result"></div>
            </div>
        `;
    }

    function answerQuiz(answer) {
        if (!activeQuiz) return;

        const container = $("#quiz-container");
        const result = $("#quiz-result");

        if (!result || !container) return;

        const buttons = container.querySelectorAll('[data-action="answer-quiz"]');
        buttons.forEach(button => button.disabled = true);

        const correct = Number(answer) === activeQuiz.answer;

        if (correct) {
            result.innerHTML = `
                <p style="color:var(--green);margin-top:15px">Correct! Well done.</p>
                <p>${escapeHTML(activeQuiz.explanation)}</p>
            `;

            if (!player.completedQuizzes.includes(activeQuiz.id)) {
                player.completedQuizzes.push(activeQuiz.id);
                player.completedLessons.push(activeQuiz.id);
                awardXP(25);
            }

            renderLessons();
        } else {
            result.innerHTML = `
                <p style="color:var(--red);margin-top:15px">Not quite. Try reviewing the lesson.</p>
                <p>${escapeHTML(activeQuiz.explanation)}</p>
            `;
        }

        savePlayer();
    }

    function renderExplorer() {
        const container = $("#explorer-list");
        if (!container) return;

        container.innerHTML = EXPLORER.map((item, index) => `
            <div class="content-card">
                <span class="eyebrow">${escapeHTML(item.category)}</span>
                <h3>${escapeHTML(item.title)}</h3>
                <p>${escapeHTML(item.description)}</p>
                <button class="secondary-button" data-action="open-explorer" data-index="${index}">
                    Explore
                </button>
            </div>
        `).join("");
    }

    function openExplorer(index) {
    const item = EXPLORER[index];
    const container = $("#explorer-detail");

    if (!item || !container) {
        console.error("Explorer item or detail container not found.");
        return;
    }

    container.innerHTML = `
        <div class="panel">
            <h2>${escapeHTML(item.title)}</h2>
            <p>${escapeHTML(item.description)}</p>
            <p><strong>Related Scripture:</strong> ${escapeHTML(item.reference)}</p>
            <button class="primary-button" data-action="open-daily-reference"
                data-reference="${escapeHTML(item.reference)}">
                Read Scripture
            </button>
        </div>
    `;
           container.removeAttribute("hidden");
    container.style.display = "block";
    container.style.visibility = "visible";
    container.style.opacity = "1";

    container.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
    }

    container.removeAttribute("hidden");
    container.style.display = "block";
    container.style.visibility = "visible";
    container.style.opacity = "1";

    container.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
    }

    function renderTimeline() {
        const container = $("#timeline-list");
        if (!container) return;

        container.innerHTML = `
            <div class="timeline-container">
                ${TIMELINE.map((item, index) => `
                    <div class="timeline-item">
                        <span class="eyebrow">EVENT ${index + 1}</span>
                        <h3>${escapeHTML(item[0])}</h3>
                        <p>${escapeHTML(item[1])}</p>
                        <p><strong>Scripture:</strong> ${escapeHTML(item[2])}</p>
                        <button class="text-button" data-action="open-daily-reference"
                            data-reference="${escapeHTML(item[2].split(",")[0])}">
                            Explore Scripture
                        </button>
                    </div>
                `).join("")}
            </div>
        `;
    }

    function renderCodex() {
        const container = $("#codex-list");
        if (!container) return;

        container.innerHTML = CODEX.map((item, index) => `
            <div class="content-card">
                <h3>${escapeHTML(item.title)}</h3>
                <p>${escapeHTML(item.description)}</p>
                <button class="secondary-button" data-action="open-codex" data-index="${index}">
                    Learn More
                </button>
            </div>
        `).join("");
    }

function openCodex(index) {
    const item = CODEX[index];
    const container = document.querySelector("#codex-detail");

    if (!item || !container) {
        console.error("Codex item or detail container not found.");
        return;
    }

    container.innerHTML = `
        <div class="panel">
            <h2>${escapeHTML(item.title)}</h2>
            <p>${escapeHTML(item.description)}</p>
            <p>${escapeHTML(item.details)}</p>
        </div>
    `;

    container.removeAttribute("hidden");
    container.style.display = "block";
    container.style.visibility = "visible";
    container.style.opacity = "1";

    container.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


    function saveJournal() {
        const title = $("#journal-title")?.value.trim() || "";
        const reference = $("#journal-reference")?.value.trim() || "";
        const content = $("#journal-content")?.value.trim() || "";

        if (!content) {
            alert("Write something in your journal first.");
            return;
        }

        player.journal.unshift({
            id: Date.now(),
            title: title || "My Reflection",
            reference,
            content,
            date: new Date().toLocaleString()
        });

        $("#journal-title").value = "";
        $("#journal-reference").value = "";
        $("#journal-content").value = "";

        awardXP(10);
        savePlayer();
        renderJournal();

        alert("Your journal entry has been saved.");
    }

    function renderJournal() {
        const container = $("#journal-list");
        if (!container) return;

        if (!player.journal.length) {
            container.innerHTML = `<p class="empty-message">Your journal is empty. Start writing your reflections.</p>`;
            return;
        }

        container.innerHTML = player.journal.map((entry, index) => `
            <div class="content-card">
                <h3>${escapeHTML(entry.title)}</h3>
                <p>${escapeHTML(entry.date)}</p>
                ${entry.reference ? `<p><strong>Scripture:</strong> ${escapeHTML(entry.reference)}</p>` : ""}
                <p>${escapeHTML(entry.content).replace(/\n/g, "<br>")}</p>
                <button class="danger-button" data-action="delete-journal" data-index="${index}">
                    Delete Entry
                </button>
            </div>
        `).join("");
    }

    function checkAchievements() {
        const achievements = [
            {
                id: "first-chapter",
                title: "First Steps",
                description: "Read your first Bible chapter.",
                unlocked: player.readChapters.length >= 1
            },
            {
                id: "five-chapters",
                title: "Growing in the Word",
                description: "Read five Bible chapters.",
                unlocked: player.readChapters.length >= 5
            },
            {
                id: "ten-chapters",
                title: "Scripture Seeker",
                description: "Read ten Bible chapters.",
                unlocked: player.readChapters.length >= 10
            },
            {
                id: "first-devotion",
                title: "Daily Devotion",
                description: "Complete your first daily devotion.",
                unlocked: player.completedDaily.length >= 1
            },
            {
                id: "three-day-streak",
                title: "Faithful and Consistent",
                description: "Reach a three-day study streak.",
                unlocked: player.streak >= 3
            },
            {
                id: "first-lesson",
                title: " eager Learner",
                description: "Complete your first lesson quiz.",
                unlocked: player.completedQuizzes.length >= 1
            }
        ];

        achievements.forEach(item => {
            if (item.unlocked && !player.achievements.includes(item.id)) {
                player.achievements.push(item.id);
            }
        });

        savePlayer();
    }

    function renderAchievements() {
        const container = $("#achievements-list");
        if (!container) return;

        const achievements = [
            ["first-chapter", "First Steps", "Read your first Bible chapter.", "📖"],
            ["five-chapters", "Growing in the Word", "Read five Bible chapters.", "🌱"],
            ["ten-chapters", "Scripture Seeker", "Read ten Bible chapters.", "🔎"],
            ["first-devotion", "Daily Devotion", "Complete your first daily devotion.", "🙏"],
            ["three-day-streak", "Faithful and Consistent", "Reach a three-day study streak.", "🔥"],
            ["first-lesson", "Eager Learner", "Complete your first lesson quiz.", "🎓"]
        ];

        container.innerHTML = achievements.map(item => {
            const unlocked = player.achievements.includes(item[0]);

            return `
                <div class="content-card">
                    <span>${item[3]}</span>
                    <h3>${escapeHTML(item[1])}</h3>
                    <p>${escapeHTML(item[2])}</p>
                    <p style="color:${unlocked ? "var(--green)" : "var(--muted)"}">
                        ${unlocked ? "Unlocked ✓" : "Locked"}
                    </p>
                </div>
            `;
        }).join("");
    }

    function saveSettings() {
        const name = $("#player-name")?.value.trim();

        if (!name) {
            alert("Please enter a player name.");
            return;
        }

        player.name = name;
        savePlayer();
        alert("Settings saved successfully.");
    }

    function openSettings() {
        navigate("settings");
        if ($("#player-name")) {
            $("#player-name").value = player.name || "";
        }
    }

    function resetProgress() {
        const confirmed = confirm(
            "Are you sure you want to reset all Bible Quest progress? This cannot be undone."
        );

        if (!confirmed) return;

        localStorage.removeItem(STORAGE_KEY);
        player = { ...DEFAULT_PLAYER };
        savePlayer();

        renderDailyStudy();
        renderLessons();
        renderBookmarks();
        renderJournal();
        renderAchievements();

        alert("Your Bible Quest progress has been reset.");
        navigate("dashboard");
    }

    function handleAction(action, element) {
        const index = Number(element.dataset.index);

        switch (action) {
            case "bookmark-chapter":
                bookmarkCurrentChapter();
                break;

            case "open-bookmark": {
                const item = player.bookmarks[index];
                if (!item) return;

                const parsed = parseReference(item.reference);
                if (parsed) {
                    navigate("bible");
                    loadChapter(parsed.book, parsed.chapter);
                }
                break;
            }

            case "remove-bookmark":
                if (confirm("Remove this bookmark?")) {
                    player.bookmarks.splice(index, 1);
                    savePlayer();
                    renderBookmarks();
                }
                break;

            case "open-daily-reference": {
                const reference = element.dataset.reference;
                const parsed = parseReference(reference || "");

                if (parsed) {
                    navigate("bible");
                    loadChapter(parsed.book, parsed.chapter);
                } else {
                    alert("Please open this reference manually in the Bible Reader.");
                }
                break;
            }

            case "open-lesson":
                openLesson(element.dataset.id);
                break;

            case "start-quiz":
                startQuiz();
                break;

            case "answer-quiz":
                answerQuiz(element.dataset.answer);
                break;

            case "open-explorer":
    alert("EXPLORER BUTTON WORKING!");
    openExplorer(index);
    break;

case "open-codex":
    openCodex(index);
    break;

            case "delete-journal":
                if (confirm("Delete this journal entry?")) {
                    player.journal.splice(index, 1);
                    savePlayer();
                    renderJournal();
                }
                break;
        }
    }

    // NAVIGATION EVENTS

    $$(".nav-link").forEach(link => {
        link.addEventListener("click", () => navigate(link.dataset.view));
    });

    $$("[data-go]").forEach(button => {
        button.addEventListener("click", () => navigate(button.dataset.go));
    });

    $("#settings-button")?.addEventListener("click", openSettings);

    $("#menu-toggle")?.addEventListener("click", () => {
        $("#sidebar")?.classList.toggle("open");
    });

    // BIBLE READER EVENTS

    $("#bible-book")?.addEventListener("change", event => {
        currentBook = event.target.value;
        currentChapter = 1;
        populateChapters();
    });

    $("#bible-chapter")?.addEventListener("change", event => {
        currentChapter = Number(event.target.value);
    });

    $("#load-chapter")?.addEventListener("click", () => {
        loadChapter($("#bible-book").value, $("#bible-chapter").value);
    });

    $("#bible-search-button")?.addEventListener("click", searchBible);

    $("#bible-search")?.addEventListener("keydown", event => {
        if (event.key === "Enter") searchBible();
    });

    $("#previous-chapter")?.addEventListener("click", () => changeChapter(-1));
    $("#next-chapter")?.addEventListener("click", () => changeChapter(1));

    // DAILY STUDY EVENTS

    $("#complete-daily-study")?.addEventListener("click", completeDailyStudy);

    // JOURNAL AND SETTINGS EVENTS

    $("#save-journal")?.addEventListener("click", saveJournal);
    $("#save-settings")?.addEventListener("click", saveSettings);
    $("#reset-progress")?.addEventListener("click", resetProgress);

    // DYNAMIC BUTTON EVENTS

    document.addEventListener("click", event => {
        const button = event.target.closest("[data-action]");
        if (!button) return;

        handleAction(button.dataset.action, button);
    });

    // INITIALIZE APPLICATION

    populateBibleBooks();
    renderDashboard();
    renderDailyStudy();
    renderLessons();
    renderExplorer();
    renderTimeline();
    renderCodex();
    renderBookmarks();
    renderJournal();
    renderAchievements();

    if ($("#player-name")) {
        $("#player-name").value = player.name || "";
    }

    alert("LATEST SCRIPT LOADED!");
console.log("Bible Quest 3.0 initialized successfully.");
