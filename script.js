
/* =========================================
   BIBLE QUEST 2.0 - DIVINE RPG
   Complete Game System
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const STORAGE_KEY = "bibleQuestDivineRPG";

    const lessons = [
        {
            id: 1,
            title: "The Beginning of Creation",
            category: "OLD TESTAMENT",
            reference: "Genesis 1:1-31",
            description: "Explore the biblical account of the beginning of creation.",
            readTime: "5 min",
            sections: [
                {
                    heading: "In the Beginning",
                    text: "Genesis opens with the statement that God created the heavens and the earth. The chapter presents creation as an ordered account, describing light, sky, land, vegetation, celestial lights, living creatures, and humanity."
                },
                {
                    heading: "Humanity in God's Image",
                    text: "Genesis 1:26-27 describes humanity as created in the image of God. Both male and female are included in this description. Humanity is given responsibility to care for the earth."
                },
                {
                    heading: "The Seventh Day",
                    text: "Genesis 2:1-3 describes God resting on the seventh day after completing the work of creation. The day is blessed and made holy."
                }
            ],
            facts: [
                "Genesis is the first book of the Bible.",
                "Genesis 1 describes the creation of the world.",
                "Humanity is described as created in God's image."
            ],
            question: "According to Genesis 1:26-27, how is humanity described?",
            options: [
                "Created in the image of God",
                "Created before the heavens",
                "Created as angels",
                "Created without responsibility"
            ],
            answer: 0,
            explanation: "Genesis 1:26-27 describes humanity as created in the image and likeness of God."
        },
        {
            id: 2,
            title: "The Story of Noah",
            category: "OLD TESTAMENT",
            reference: "Genesis 6-9",
            description: "Learn about Noah, the ark, the flood, and God's covenant.",
            readTime: "6 min",
            sections: [
                {
                    heading: "Noah's Story",
                    text: "Genesis describes Noah as a righteous man in his generation who walked with God. The account takes place during a time when violence and corruption had spread across the earth."
                },
                {
                    heading: "The Ark",
                    text: "God instructed Noah to build an ark. Noah, his family, and the animals entered it before the flood described in the narrative."
                },
                {
                    heading: "The Covenant",
                    text: "After the flood, Genesis 9 describes God's covenant with Noah and every living creature. The rainbow is given as the sign of this covenant."
                }
            ],
            facts: [
                "Noah's story is found in Genesis.",
                "Noah built an ark according to God's instructions.",
                "The rainbow is the sign of God's covenant in Genesis 9."
            ],
            question: "What sign did God give as a reminder of the covenant with Noah?",
            options: [
                "A burning bush",
                "A rainbow",
                "A pillar of fire",
                "A star"
            ],
            answer: 1,
            explanation: "Genesis 9:12-17 identifies the rainbow as the sign of God's covenant."
        },
        {
            id: 3,
            title: "Abraham: A Journey of Faith",
            category: "OLD TESTAMENT",
            reference: "Genesis 12, 15, 17",
            description: "Discover Abraham's calling and the promises made to him.",
            readTime: "6 min",
            sections: [
                {
                    heading: "The Call",
                    text: "In Genesis 12, God called Abram to leave his country, his relatives, and his father's household and go to a land that God would show him."
                },
                {
                    heading: "The Promise",
                    text: "God promised to make Abram into a great nation and to bless him. The promise also included blessing for all the families of the earth through him."
                },
                {
                    heading: "A New Name",
                    text: "Genesis 17 records God changing Abram's name to Abraham and Sarai's name to Sarah. Abraham is also told that Sarah will bear a son named Isaac."
                }
            ],
            facts: [
                "Abraham was originally named Abram.",
                "God called Abraham to leave his homeland.",
                "Isaac was the son promised to Abraham and Sarah."
            ],
            question: "What was Abraham's original name?",
            options: [
                "Jacob",
                "Isaac",
                "Abram",
                "Joseph"
            ],
            answer: 2,
            explanation: "Genesis 17:5 records that God changed Abram's name to Abraham."
        },
        {
            id: 4,
            title: "Moses and the Exodus",
            category: "OLD TESTAMENT",
            reference: "Exodus 3, 12-14",
            description: "Learn how Moses led the Israelites out of Egypt.",
            readTime: "7 min",
            sections: [
                {
                    heading: "The Calling of Moses",
                    text: "In Exodus 3, God called Moses through the burning bush and sent him to lead the Israelites out of slavery in Egypt."
                },
                {
                    heading: "The Passover",
                    text: "Exodus 12 describes the first Passover. Israelite households followed God's instructions, and the event became a lasting memorial of their deliverance from Egypt."
                },
                {
                    heading: "Crossing the Sea",
                    text: "Exodus 14 describes the Israelites crossing the sea as God made a way for them to escape the Egyptian army."
                }
            ],
            facts: [
                "Moses was called through the burning bush.",
                "The Passover is described in Exodus 12.",
                "The crossing of the sea is described in Exodus 14."
            ],
            question: "How did God first call Moses in Exodus 3?",
            options: [
                "Through a dream",
                "Through a burning bush",
                "Through an angel in a cave",
                "Through a letter"
            ],
            answer: 1,
            explanation: "Exodus 3 describes God speaking to Moses from a burning bush."
        },
        {
            id: 5,
            title: "David: The Shepherd King",
            category: "OLD TESTAMENT",
            reference: "1 Samuel 16-17",
            description: "Explore David's early life and his encounter with Goliath.",
            readTime: "6 min",
            sections: [
                {
                    heading: "David Is Chosen",
                    text: "In 1 Samuel 16, Samuel anointed David, the youngest son of Jesse. David was a shepherd before he became king of Israel."
                },
                {
                    heading: "David and Goliath",
                    text: "In 1 Samuel 17, David faced Goliath, a Philistine warrior. David trusted in the Lord rather than relying on conventional weapons or armor."
                },
                {
                    heading: "A King of Israel",
                    text: "David eventually became king of Israel. The biblical books of Samuel, Kings, and Chronicles describe different parts of his life and reign."
                }
            ],
            facts: [
                "David was the son of Jesse.",
                "David was a shepherd before becoming king.",
                "The encounter with Goliath is recorded in 1 Samuel 17."
            ],
            question: "Who was David's father?",
            options: [
                "Saul",
                "Samuel",
                "Jesse",
                "Solomon"
            ],
            answer: 2,
            explanation: "1 Samuel 16 identifies Jesse as David's father."
        },
        {
            id: 6,
            title: "Jesus and the Kingdom of God",
            category: "NEW TESTAMENT",
            reference: "Matthew 4:17; Mark 1:14-15",
            description: "Understand the central message of Jesus' public ministry.",
            readTime: "7 min",
            sections: [
                {
                    heading: "The Beginning of His Ministry",
                    text: "The Gospels describe Jesus beginning his public ministry after his baptism and temptation in the wilderness."
                },
                {
                    heading: "The Message",
                    text: "Matthew 4:17 records Jesus calling people to repent because the kingdom of heaven had drawn near. Mark 1:15 also records his message about the kingdom of God."
                },
                {
                    heading: "Following Jesus",
                    text: "Jesus called disciples to follow him. His ministry included teaching, healing, proclaiming God's kingdom, and calling people to a changed life."
                }
            ],
            facts: [
                "Jesus began his public ministry in Galilee.",
                "Jesus called people to repent and believe the good news.",
                "The Gospels record his teaching, healing, death, and resurrection."
            ],
            question: "According to Mark 1:15, what did Jesus call people to do?",
            options: [
                "Build a temple",
                "Repent and believe the good news",
                "Become Roman citizens",
                "Travel to Egypt"
            ],
            answer: 1,
            explanation: "Mark 1:15 records Jesus calling people to repent and believe the good news."
        },
        {
            id: 7,
            title: "The Parable of the Good Samaritan",
            category: "NEW TESTAMENT",
            reference: "Luke 10:25-37",
            description: "Discover the meaning of Jesus' teaching about loving your neighbor.",
            readTime: "6 min",
            sections: [
                {
                    heading: "A Question About Neighborly Love",
                    text: "In Luke 10, a lawyer asked Jesus what he must do to inherit eternal life. Jesus discussed loving God and loving one's neighbor."
                },
                {
                    heading: "The Story",
                    text: "Jesus told a story about a man who was attacked by robbers. A priest and a Levite passed by, but a Samaritan stopped to help the injured man."
                },
                {
                    heading: "The Lesson",
                    text: "Jesus asked which person had acted as a neighbor. The answer was the one who showed mercy. Jesus then told the listener to go and do likewise."
                }
            ],
            facts: [
                "The parable is recorded in Luke 10.",
                "A Samaritan helped the injured traveler.",
                "Jesus taught the listener to show mercy."
            ],
            question: "Who helped the injured man in Jesus' parable?",
            options: [
                "A priest",
                "A Levite",
                "A Samaritan",
                "A Roman soldier"
            ],
            answer: 2,
            explanation: "Luke 10:33-35 describes the Samaritan stopping to care for the injured man."
        },
        {
            id: 8,
            title: "The Resurrection of Jesus",
            category: "NEW TESTAMENT",
            reference: "Matthew 28; Luke 24; John 20",
            description: "Study the Gospel accounts of the resurrection.",
            readTime: "7 min",
            sections: [
                {
                    heading: "The Empty Tomb",
                    text: "The four Gospels record that Jesus' followers found the tomb empty on the first day of the week after his crucifixion."
                },
                {
                    heading: "The Announcement",
                    text: "In Matthew 28, an angel announced that Jesus had risen. The women who visited the tomb were instructed to tell the disciples."
                },
                {
                    heading: "The Christian Message",
                    text: "The resurrection is central to Christian belief. In 1 Corinthians 15, Paul connects the resurrection of Jesus with the hope of resurrection for believers."
                }
            ],
            facts: [
                "The resurrection accounts appear in all four Gospels.",
                "The women who visited the tomb were among the first witnesses described.",
                "Paul discusses the resurrection in 1 Corinthians 15."
            ],
            question: "Which Gospel records the empty tomb and the angel's announcement that Jesus had risen?",
            options: [
                "Matthew",
                "Romans",
                "Genesis",
                "Exodus"
            ],
            answer: 0,
            explanation: "Matthew 28 records the empty tomb and the angel's announcement."
        }
    ];

    const defaultPlayer = {
        xp: 0,
        level: 1,
        completedLessons: [],
        passedQuizzes: [],
        favorites: [],
        completedQuests: 0,
        journal: [],
        dailyClaims: [],
        lastVisit: "",
        streak: 0
    };

    let player = loadPlayer();
    let currentLessonId = null;
    let selectedAnswer = null;
    let quizAnswered = false;
    let currentFilter = "all";
    let toastTimer = null;

    function loadPlayer() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (!saved) return { ...defaultPlayer };

            const data = JSON.parse(saved);

            return {
                ...defaultPlayer,
                ...data,
                completedLessons: Array.isArray(data.completedLessons) ? data.completedLessons : [],
                passedQuizzes: Array.isArray(data.passedQuizzes) ? data.passedQuizzes : [],
                favorites: Array.isArray(data.favorites) ? data.favorites : [],
                journal: Array.isArray(data.journal) ? data.journal : [],
                dailyClaims: Array.isArray(data.dailyClaims) ? data.dailyClaims : []
            };
        } catch (error) {
            console.error("Could not load saved progress:", error);
            return { ...defaultPlayer };
        }
    }

    function savePlayer() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(player));
        } catch (error) {
            console.error("Could not save progress:", error);
            showToast("Unable to save. Check your browser storage.");
        }
    }

    function todayKey() {
        const date = new Date();
        return date.getFullYear() + "-" +
            String(date.getMonth() + 1).padStart(2, "0") + "-" +
            String(date.getDate()).padStart(2, "0");
    }

    function updateStreak() {
        const today = todayKey();

        if (player.lastVisit === today) return;

        const yesterdayDate = new Date();
        yesterdayDate.setDate(yesterdayDate.getDate() - 1);

        const yesterday =
            yesterdayDate.getFullYear() + "-" +
            String(yesterdayDate.getMonth() + 1).padStart(2, "0") + "-" +
            String(yesterdayDate.getDate()).padStart(2, "0");

        if (player.lastVisit === yesterday) {
            player.streak++;
        } else {
            player.streak = 1;
        }

        player.lastVisit = today;
        savePlayer();
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[character];
        });
    }

    function showToast(message) {
        const toast = document.getElementById("toast");
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 2600);
    }

    function showPage(pageId) {
        document.querySelectorAll(".page").forEach(page => {
            page.classList.remove("active");
        });

        const target = document.getElementById(pageId);

        if (target) target.classList.add("active");

        document.querySelectorAll(".nav-button").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.page === pageId
            );
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function levelForXP(xp) {
        return Math.floor(xp / 100) + 1;
    }

    function rankForLevel(level) {
        if (level >= 20) return "WISDOM KEEPER";
        if (level >= 15) return "SCRIPTURE MASTER";
        if (level >= 10) return "FAITHFUL SCHOLAR";
        if (level >= 5) return "BIBLE EXPLORER";
        if (level >= 3) return "LEARNER";
        return "SEEKER";
    }

    function rankDescription(level) {
        if (level >= 20) return "Your journey has reached a great milestone.";
        if (level >= 15) return "You have gained deep learning experience.";
        if (level >= 10) return "You are building strong Bible knowledge.";
        if (level >= 5) return "Your knowledge continues to grow.";
        if (level >= 3) return "You are making steady progress.";
        return "Your adventure is just beginning.";
    }

    function addXP(amount) {
        const oldLevel = levelForXP(player.xp);

        player.xp += amount;
        player.level = levelForXP(player.xp);

        savePlayer();
        renderDashboard();
        renderAchievements();

        if (player.level > oldLevel) {
            showLevelUp();
        } else {
            showToast("+" + amount + " XP earned!");
        }
    }

    function showLevelUp() {
        const popup = document.getElementById("level-up-popup");
        document.getElementById("new-level").textContent =
            "LEVEL " + player.level;

        popup.classList.add("show");

        createParticles();
    }

    function closeLevelUp() {
        document.getElementById("level-up-popup").classList.remove("show");
    }

    function createParticles() {
        const popup = document.getElementById("level-up-popup");

        for (let i = 0; i < 24; i++) {
            const particle = document.createElement("div");
            particle.textContent = "✦";
            particle.style.position = "fixed";
            particle.style.left = "50%";
            particle.style.top = "50%";
            particle.style.color = i % 2 === 0 ? "#f2d99b" : "#8bdcff";
            particle.style.fontSize = (10 + Math.random() * 13) + "px";
            particle.style.pointerEvents = "none";
            particle.style.zIndex = "550";

            const angle = Math.random() * Math.PI * 2;
            const distance = 80 + Math.random() * 150;

            particle.animate([
                {
                    transform: "translate(-50%, -50%) scale(0.4)",
                    opacity: 1
                },
                {
                    transform:
                        "translate(" +
                        (Math.cos(angle) * distance - 50) + "px, " +
                        (Math.sin(angle) * distance - 50) + "px) scale(1.3)",
                    opacity: 0
                }
            ], {
                duration: 1000,
                easing: "ease-out"
            });

            popup.appendChild(particle);
            setTimeout(() => particle.remove(), 1050);
        }
    }

    function isUnlocked(lessonId) {
        if (lessonId === 1) return true;

        return player.completedLessons.includes(lessonId - 1);
    }

    function getLesson(id) {
        return lessons.find(lesson => lesson.id === Number(id));
    }

    function getNextLesson() {
        return lessons.find(lesson =>
            isUnlocked(lesson.id) &&
            !player.completedLessons.includes(lesson.id)
        ) || lessons[0];
    }

    function dailyQuestClaimed(id) {
        return player.dailyClaims.some(claim =>
            claim.date === todayKey() && claim.id === id
        );
    }

    function claimDailyQuest(id) {
        if (dailyQuestClaimed(id)) return false;

        player.dailyClaims.push({
            id: id,
            date: todayKey()
        });

        player.completedQuests++;
        savePlayer();
        addXP(10);

        return true;
    }

    function renderDashboard() {
        const level = levelForXP(player.xp);
        const currentLevelXP = player.xp % 100;

        player.level = level;

        document.getElementById("top-level").textContent = level;
        document.getElementById("player-level").textContent = level;
        document.getElementById("player-xp").textContent =
            currentLevelXP + " / 100 XP";

        document.getElementById("xp-progress").style.width =
            currentLevelXP + "%";

        document.getElementById("player-rank").textContent =
            rankForLevel(level);

        document.getElementById("rank-description").textContent =
            rankDescription(level);

        document.getElementById("completed-count").textContent =
            player.completedLessons.length;

        document.getElementById("quiz-count").textContent =
            player.passedQuizzes.length;

        document.getElementById("streak-count").textContent =
            player.streak;

        document.getElementById("quest-date").textContent =
            new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric"
            }).toUpperCase();

        renderDailyQuests();
        renderContinueLesson();
        renderDashboardAchievements();
    }

    function renderDailyQuests() {
        const container = document.getElementById("daily-quest-list");

        const quests = [
            {
                id: "read",
                title: "Read a Bible Lesson",
                description: "Complete one lesson in the Bible Library.",
                action: "go-library"
            },
            {
                id: "quiz",
                title: "Test Your Knowledge",
                description: "Pass a Bible lesson quiz.",
                action: "go-library"
            },
            {
                id: "reflect",
                title: "Write a Reflection",
                description: "Save one personal journal entry.",
                action: "go-journal"
            }
        ];

        container.innerHTML = quests.map(quest => {
            const done = dailyQuestClaimed(quest.id);

            return `
                <div class="quest-item">
                    <div class="quest-top">
                        <div>
                            <h3>${escapeHTML(quest.title)}</h3>
                            <p>${escapeHTML(quest.description)}</p>
                        </div>
                        <span class="quest-reward">+10 XP</span>
                    </div>
                    <button
                        data-action="${quest.action}"
                        ${done ? "disabled" : ""}
                    >
                        ${done ? "COMPLETED ✓" : "START QUEST"}
                    </button>
                </div>
            `;
        }).join("");
    }

    function renderContinueLesson() {
        const container = document.getElementById("continue-lesson");
        const lesson = getNextLesson();

        if (!lesson) {
            container.innerHTML = '<p class="empty-state">No lessons available.</p>';
            return;
        }

        container.innerHTML = `
            <div class="lesson-card">
                <div class="lesson-category">${escapeHTML(lesson.category)}</div>
                <h3>${escapeHTML(lesson.title)}</h3>
                <p>${escapeHTML(lesson.description)}</p>
                <div class="lesson-meta">
                    <span>${escapeHTML(lesson.reference)}</span>
                    <span>${escapeHTML(lesson.readTime)}</span>
                </div>
                <div class="lesson-card-actions">
                    <button data-open-lesson="${lesson.id}">CONTINUE LEARNING →</button>
                </div>
            </div>
        `;
    }

    const achievements = [
        {
            id: "first_lesson",
            icon: "📖",
            title: "First Steps",
            description: "Complete your first Bible lesson.",
            condition: () => player.completedLessons.length >= 1
        },
        {
            id: "first_quiz",
            icon: "🧠",
            title: "Knowledge Seeker",
            description: "Pass your first quiz.",
            condition: () => player.passedQuizzes.length >= 1
        },
        {
            id: "three_lessons",
            icon: "📚",
            title: "Book Explorer",
            description: "Complete three lessons.",
            condition: () => player.completedLessons.length >= 3
        },
        {
            id: "five_lessons",
            icon: "🏅",
            title: "Dedicated Learner",
            description: "Complete five lessons.",
            condition: () => player.completedLessons.length >= 5
        },
        {
            id: "all_lessons",
            icon: "👑",
            title: "Bible Scholar",
            description: "Complete all available lessons.",
            condition: () => player.completedLessons.length >= lessons.length
        },
        {
            id: "level_five",
            icon: "✨",
            title: "Rising Adventurer",
            description: "Reach Level 5.",
            condition: () => levelForXP(player.xp) >= 5
        },
        {
            id: "streak_three",
            icon: "🔥",
            title: "Faithful Steps",
            description: "Reach a three-day streak.",
            condition: () => player.streak >= 3
        },
        {
            id: "journal_one",
            icon: "✍️",
            title: "Reflective Heart",
            description: "Save your first journal entry.",
            condition: () => player.journal.length >= 1
        },
        {
            id: "favorite_one",
            icon: "⭐",
            title: "Favorite Finder",
            description: "Save a favorite lesson.",
            condition: () => player.favorites.length >= 1
        }
    ];

    function renderAchievementItem(achievement, large = false) {
        const unlocked = achievement.condition();

        return `
            <div class="achievement-item ${unlocked ? "unlocked" : ""}">
                <span class="achievement-icon">${achievement.icon}</span>
                <div>
                    <strong>${escapeHTML(achievement.title)}</strong>
                    <p>${escapeHTML(achievement.description)}</p>
                    <p>${unlocked ? "UNLOCKED ✓" : "LOCKED"}</p>
                </div>
            </div>
        `;
    }

    function renderAchievements() {
        const container = document.getElementById("achievement-list");
        container.innerHTML = achievements.map(item =>
            renderAchievementItem(item, true)
        ).join("");
    }

    function renderDashboardAchievements() {
        const container = document.getElementById("dashboard-achievements");
        const unlocked = achievements.filter(item => item.condition());

        if (unlocked.length === 0) {
            container.innerHTML =
                '<p class="empty-state">Your first achievement is waiting!</p>';
            return;
        }

        container.innerHTML = unlocked.slice(0, 3).map(item =>
            renderAchievementItem(item)
        ).join("");
    }

    function renderLibrary() {
        const container = document.getElementById("lesson-list");
        const search = document.getElementById("lesson-search").value
            .trim().toLowerCase();

        const filtered = lessons.filter(lesson => {
            const completed = player.completedLessons.includes(lesson.id);
            const unlocked = isUnlocked(lesson.id);
            const favorite = player.favorites.includes(lesson.id);

            const matchesFilter =
                currentFilter === "all" ||
                (currentFilter === "available" && unlocked && !completed) ||
                (currentFilter === "completed" && completed) ||
                (currentFilter === "favorites" && favorite);

            const searchable =
                lesson.title + " " +
                lesson.category + " " +
                lesson.reference + " " +
                lesson.description + " " +
                lesson.facts.join(" ");

            return matchesFilter &&
                searchable.toLowerCase().includes(search);
        });

        if (filtered.length === 0) {
            container.innerHTML =
                '<div class="empty-state">No lessons found. Try another search.</div>';
            return;
        }

        container.innerHTML = filtered.map(lesson => {
            const completed = player.completedLessons.includes(lesson.id);
            const unlocked = isUnlocked(lesson.id);
            const favorite = player.favorites.includes(lesson.id);

            return `
                <div class="lesson-card ${unlocked ? "" : "locked-card"}">
                    <div class="lesson-card-top">
                        <div>
                            <div class="lesson-category">
                                ${escapeHTML(lesson.category)}
                            </div>
                            <h3>${escapeHTML(lesson.title)}</h3>
                        </div>
                        <span class="completed-tag">
                            ${completed ? "COMPLETED ✓" : unlocked ? "" : "🔒 LOCKED"}
                        </span>
                    </div>
                    <p>${escapeHTML(lesson.description)}</p>
                    <div class="lesson-meta">
                        <span>📖 ${escapeHTML(lesson.reference)}</span>
                        <span>◷ ${escapeHTML(lesson.readTime)}</span>
                    </div>
                    <div class="lesson-card-actions">
                        <button
                            data-open-lesson="${lesson.id}"
                            ${unlocked ? "" : "disabled"}
                        >
                            ${completed ? "REVIEW LESSON" : unlocked ? "OPEN LESSON" : "LOCKED"}
                        </button>
                        <button
                            class="favorite-button"
                            data-favorite="${lesson.id}"
                            aria-label="Toggle favorite"
                        >
                            ${favorite ? "★" : "☆"}
                        </button>
                    </div>
                </div>
            `;
        }).join("");
    }

    function openLesson(id) {
        const lesson = getLesson(id);

        if (!lesson || !isUnlocked(lesson.id)) {
            showToast("Complete the previous lesson to unlock this one.");
            return;
        }

        currentLessonId = lesson.id;

        const completed = player.completedLessons.includes(lesson.id);
        const container = document.getElementById("lesson-content");

        container.innerHTML = `
            <div class="lesson-category">${escapeHTML(lesson.category)}</div>
            <h2>${escapeHTML(lesson.title)}</h2>
            <span class="lesson-reference">${escapeHTML(lesson.reference)}</span>
            <p>${escapeHTML(lesson.description)}</p>

            ${lesson.sections.map(section => `
                <h3>${escapeHTML(section.heading)}</h3>
                <p>${escapeHTML(section.text)}</p>
            `).join("")}

            <div class="lesson-callout">
                <p><strong>Key Facts to Remember</strong></p>
                ${lesson.facts.map(fact =>
                    `<p>• ${escapeHTML(fact)}</p>`
                ).join("")}
            </div>

            <p class="tiny-note">
                Read the full biblical passages in your preferred Bible translation
                for more context.
            </p>

            <button
                class="primary-button full-button"
                data-action="start-quiz"
            >
                TAKE THE QUIZ →
            </button>

            <button
                class="secondary-button full-button"
                data-action="complete-lesson"
                ${completed ? "disabled" : ""}
            >
                ${completed ? "LESSON COMPLETED ✓" : "MARK LESSON AS COMPLETE (+20 XP)"}
            </button>
        `;

        showPage("lesson");
    }

    function markLessonComplete() {
        if (!currentLessonId) return;

        if (player.completedLessons.includes(currentLessonId)) {
            showToast("You already completed this lesson.");
            return;
        }

        player.completedLessons.push(currentLessonId);
        savePlayer();

        addXP(20);
        claimDailyQuest("read");

        renderLibrary();
        openLesson(currentLessonId);
        renderDashboard();
        renderAchievements();

        showToast("Lesson completed!");
    }

    function startQuiz() {
        const lesson = getLesson(currentLessonId);
        if (!lesson) return;

        selectedAnswer = null;
        quizAnswered = false;

        renderQuiz();
        showPage("quiz");
    }

    function renderQuiz() {
        const lesson = getLesson(currentLessonId);
        const container = document.getElementById("quiz-content");

        if (!lesson) return;

        container.innerHTML = `
            <p class="eyebrow">KNOWLEDGE CHALLENGE</p>
            <h2>${escapeHTML(lesson.title)}</h2>
            <p class="muted">Choose the correct answer below.</p>

            <p class="quiz-question">
                ${escapeHTML(lesson.question)}
            </p>

            <div id="quiz-options">
                ${lesson.options.map((option, index) => `
                    <button
                        class="quiz-option"
                        data-answer="${index}"
                    >
                        ${String.fromCharCode(65 + index)}. ${escapeHTML(option)}
                    </button>
                `).join("")}
            </div>

            <div id="quiz-feedback"></div>

            <button
                class="primary-button full-button"
                data-action="submit-quiz"
            >
                SUBMIT ANSWER
            </button>
        `;
    }

    function selectQuizAnswer(index) {
        if (quizAnswered) return;

        selectedAnswer = Number(index);

        document.querySelectorAll(".quiz-option").forEach(button => {
            button.classList.toggle(
                "selected",
                Number(button.dataset.answer) === selectedAnswer
            );
        });
    }

    function submitQuiz() {
        if (quizAnswered) return;

        if (selectedAnswer === null) {
            showToast("Choose an answer first.");
            return;
        }

        const lesson = getLesson(currentLessonId);
        if (!lesson) return;

        quizAnswered = true;

        const correct = selectedAnswer === lesson.answer;

        document.querySelectorAll(".quiz-option").forEach(button => {
            const answer = Number(button.dataset.answer);

            button.disabled = true;

            if (answer === lesson.answer) {
                button.classList.add("correct");
            } else if (answer === selectedAnswer) {
                button.classList.add("incorrect");
            }
        });

        const feedback = document.getElementById("quiz-feedback");

        if (correct) {
            const alreadyPassed = player.passedQuizzes.includes(lesson.id);

            if (!alreadyPassed) {
                player.passedQuizzes.push(lesson.id);
                savePlayer();
                addXP(25);
                claimDailyQuest("quiz");
            } else {
                showToast("Correct! You already earned XP for this quiz.");
            }

            feedback.className = "quiz-feedback good";
            feedback.innerHTML =
                "<strong>Correct answer!</strong><br>" +
                escapeHTML(lesson.explanation);

        } else {
            feedback.className = "quiz-feedback bad";
            feedback.innerHTML =
                "<strong>Not quite. Keep learning!</strong><br>" +
                escapeHTML(lesson.explanation);
        }

        const submitButton = document.querySelector(
            '[data-action="submit-quiz"]'
        );

        if (submitButton) {
            submitButton.textContent = "RETURN TO LESSON";
            submitButton.dataset.action = "back-lesson";
        }

        renderDashboard();
        renderAchievements();
    }

    function toggleFavorite(id) {
        id = Number(id);

        if (player.favorites.includes(id)) {
            player.favorites = player.favorites.filter(item => item !== id);
            showToast("Removed from favorites.");
        } else {
            player.favorites.push(id);
            showToast("Added to favorites!");
        }

        savePlayer();
        renderLibrary();
        renderAchievements();
        renderDashboardAchievements();
    }

    function saveJournal() {
        const title = document.getElementById("journal-title").value.trim();
        const reference = document.getElementById("journal-reference").value.trim();
        const content = document.getElementById("journal-text").value.trim();

        if (!title || !content) {
            showToast("Please enter a title and reflection.");
            return;
        }

        player.journal.unshift({
            id: Date.now(),
            title: title,
            reference: reference,
            content: content,
            date: new Date().toLocaleString()
        });

        savePlayer();

        document.getElementById("journal-title").value = "";
        document.getElementById("journal-reference").value = "";
        document.getElementById("journal-text").value = "";

        if (!dailyQuestClaimed("reflect")) {
            claimDailyQuest("reflect");
        } else {
            showToast("Reflection saved!");
        }

        renderJournal();
        renderDashboard();
        renderAchievements();
    }

    function renderJournal() {
        const container = document.getElementById("journal-list");

        document.getElementById("journal-count").textContent =
            player.journal.length + " ENTRIES";

        if (player.journal.length === 0) {
            container.innerHTML =
                '<p class="empty-state">Your journal is empty. Save your first reflection above.</p>';
            return;
        }

        container.innerHTML = player.journal.map(entry => `
            <div class="journal-entry">
                <h3>${escapeHTML(entry.title)}</h3>
                <p class="journal-date">
                    ${escapeHTML(entry.date)}
                    ${entry.reference ? " · " + escapeHTML(entry.reference) : ""}
                </p>
                <p>${escapeHTML(entry.content)}</p>
                <button data-delete-journal="${entry.id}">
                    DELETE ENTRY
                </button>
            </div>
        `).join("");
    }

    function deleteJournalEntry(id) {
        if (!confirm("Delete this journal entry?")) return;

        player.journal = player.journal.filter(entry =>
            String(entry.id) !== String(id)
        );

        savePlayer();
        renderJournal();
        renderAchievements();
        showToast("Journal entry deleted.");
    }

    function exportProgress() {
        const data = JSON.stringify(player, null, 2);
        const blob = new Blob([data], { type: "application/json" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "bible-quest-progress.json";
        link.click();

        URL.revokeObjectURL(url);
        showToast("Progress export created.");
    }

    function resetProgress() {
        const confirmed = confirm(
            "Are you sure? This will erase all Bible Quest progress and journal entries on this device."
        );

        if (!confirmed) return;

        localStorage.removeItem(STORAGE_KEY);

        player = { ...defaultPlayer };
        currentLessonId = null;

        updateStreak();
        savePlayer();

        renderAll();
        showPage("dashboard");

        showToast("Your adventure has been reset.");
    }

    function renderAll() {
        renderDashboard();
        renderLibrary();
        renderJournal();
        renderAchievements();
    }

    /* =====================================
       BUTTON AND PAGE EVENTS
    ===================================== */

    document.addEventListener("click", function (event) {

        const pageButton = event.target.closest("[data-page]");

        if (pageButton) {
            showPage(pageButton.dataset.page);

            if (pageButton.dataset.page === "library") {
                renderLibrary();
            }

            if (pageButton.dataset.page === "journal") {
                renderJournal();
            }

            if (pageButton.dataset.page === "achievements") {
                renderAchievements();
            }
            return;
        }

        const openButton = event.target.closest("[data-open-lesson]");

        if (openButton) {
            openLesson(openButton.dataset.openLesson);
            return;
        }

        const favoriteButton = event.target.closest("[data-favorite]");

        if (favoriteButton) {
            toggleFavorite(favoriteButton.dataset.favorite);
            return;
        }

        const deleteButton = event.target.closest("[data-delete-journal]");

        if (deleteButton) {
            deleteJournalEntry(deleteButton.dataset.deleteJournal);
            return;
        }

        const answerButton = event.target.closest("[data-answer]");

        if (answerButton) {
            selectQuizAnswer(answerButton.dataset.answer);
            return;
        }

        const actionButton = event.target.closest("[data-action]");

        if (!actionButton || actionButton.disabled) return;

        const action = actionButton.dataset.action;

        switch (action) {

            case "go-library":
                showPage("library");
                renderLibrary();
                break;

            case "go-journal":
                showPage("journal");
                renderJournal();
                break;

            case "back-library":
                showPage("library");
                renderLibrary();
                break;

            case "back-lesson":
                openLesson(currentLessonId);
                break;

            case "start-quiz":
                startQuiz();
                break;

            case "complete-lesson":
                markLessonComplete();
                break;

            case "submit-quiz":
                submitQuiz();
                break;

            case "save-journal":
                saveJournal();
                break;

            case "close-levelup":
                closeLevelUp();
                break;

            case "export-data":
                exportProgress();
                break;

            case "reset-data":
                resetProgress();
                break;
        }
    });

    document.getElementById("lesson-search").addEventListener(
        "input",
        renderLibrary
    );

    document.querySelectorAll("[data-filter]").forEach(button => {
        button.addEventListener("click", function () {
            currentFilter = this.dataset.filter;

            document.querySelectorAll("[data-filter]").forEach(item => {
                item.classList.toggle("active", item === this);
            });

            renderLibrary();
        });
    });

    /* =====================================
       INITIALIZE GAME
    ===================================== */

    updateStreak();
    renderAll();

    console.log("Bible Quest 2.0 successfully loaded!");

});
