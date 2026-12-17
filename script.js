
/* =========================================
   BIBLE QUEST 3.0 - DIVINE RPG
   ESV BIBLE EDITION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const STORAGE_KEY = "bibleQuestDivineRPG";

    // Replace this with your Cloudflare Worker URL later.
    const ESV_PROXY_URL = "YOUR_CLOUDFLARE_WORKER_URL";

    const $ = id => document.getElementById(id);

    const books = [
        ["Genesis","gen",50],["Exodus","exod",40],["Leviticus","lev",27],
        ["Numbers","num",36],["Deuteronomy","deut",34],["Joshua","josh",24],
        ["Judges","judg",21],["Ruth","ruth",4],["1 Samuel","1sam",31],
        ["2 Samuel","2sam",24],["1 Kings","1kgs",22],["2 Kings","2kgs",25],
        ["1 Chronicles","1chr",29],["2 Chronicles","2chr",36],["Ezra","ezra",10],
        ["Nehemiah","neh",13],["Esther","esth",10],["Job","job",42],
        ["Psalms","ps",150],["Proverbs","prov",31],["Ecclesiastes","eccl",12],
        ["Song of Solomon","song",8],["Isaiah","isa",66],["Jeremiah","jer",52],
        ["Lamentations","lam",5],["Ezekiel","ezek",48],["Daniel","dan",12],
        ["Hosea","hos",14],["Joel","joel",3],["Amos","amos",9],
        ["Obadiah","obad",1],["Jonah","jonah",4],["Micah","mic",7],
        ["Nahum","nah",3],["Habakkuk","hab",3],["Zephaniah","zeph",3],
        ["Haggai","hag",2],["Zechariah","zech",14],["Malachi","mal",4],
        ["Matthew","matt",28],["Mark","mark",16],["Luke","luke",24],
        ["John","john",21],["Acts","acts",28],["Romans","rom",16],
        ["1 Corinthians","1cor",16],["2 Corinthians","2cor",13],
        ["Galatians","gal",6],["Ephesians","eph",6],["Philippians","phil",4],
        ["Colossians","col",4],["1 Thessalonians","1thess",5],
        ["2 Thessalonians","2thess",3],["1 Timothy","1tim",6],
        ["2 Timothy","2tim",4],["Titus","titus",3],["Philemon","phlm",1],
        ["Hebrews","heb",13],["James","jas",5],["1 Peter","1pet",5],
        ["2 Peter","2pet",3],["1 John","1john",5],["2 John","2john",1],
        ["3 John","3john",1],["Jude","jude",1],["Revelation","rev",22]
    ].map(([name,slug,chapters]) => ({name,slug,chapters}));

    const lessons = [
        {
            id:1, title:"The Beginning of Creation",
            category:"OLD TESTAMENT", reference:"Genesis 1",
            description:"Discover how God created the heavens and the earth.",
            content:"Genesis opens with the account of creation. God creates light, the sky, land, plants, heavenly lights, animals, and humanity. The chapter presents God as the Creator of all things.",
            question:"According to Genesis 1, who created the heavens and the earth?",
            answers:["Moses","God","Abraham","Noah"], correct:1,
            explanation:"Genesis 1:1 identifies God as the Creator."
        },
        {
            id:2, title:"The Story of Noah",
            category:"OLD TESTAMENT", reference:"Genesis 6–9",
            description:"Learn about Noah, the ark, and God's covenant.",
            content:"Noah obeyed God's instructions to build an ark. After the flood, God established a covenant with Noah and gave the rainbow as its sign.",
            question:"What was the sign of God's covenant with Noah?",
            answers:["A burning bush","A rainbow","A dove","A star"], correct:1,
            explanation:"The rainbow was given as the sign of God's covenant."
        },
        {
            id:3, title:"The Call of Abraham",
            category:"OLD TESTAMENT", reference:"Genesis 12",
            description:"Explore Abraham's journey of faith.",
            content:"God called Abram to leave his country and go to a land God would show him. God promised to make him a great nation and bless the families of the earth through him.",
            question:"What did God ask Abram to leave?",
            answers:["His country and family home","His sheep only","His friends at the market","His tent"], correct:0,
            explanation:"God called Abram to leave his country, his kindred, and his father's house."
        },
        {
            id:4, title:"Moses and the Exodus",
            category:"OLD TESTAMENT", reference:"Exodus 3–14",
            description:"Learn how God delivered Israel from Egypt.",
            content:"God called Moses to lead the Israelites out of slavery in Egypt. Through Moses, God confronted Pharaoh and led the people toward freedom.",
            question:"Who led the Israelites out of Egypt?",
            answers:["Aaron","Joshua","Moses","David"], correct:2,
            explanation:"God appointed Moses to lead Israel out of Egypt."
        },
        {
            id:5, title:"David and Goliath",
            category:"OLD TESTAMENT", reference:"1 Samuel 17",
            description:"A young shepherd faces a giant warrior.",
            content:"David trusted God when he faced Goliath. Though others feared the giant, David believed that the battle belonged to the Lord.",
            question:"Who defeated Goliath?",
            answers:["Saul","David","Jonathan","Samuel"], correct:1,
            explanation:"David defeated Goliath while trusting in the Lord."
        },
        {
            id:6, title:"The Birth of Jesus",
            category:"NEW TESTAMENT", reference:"Luke 2",
            description:"Read about the birth of Jesus Christ.",
            content:"Jesus was born in Bethlehem. Angels announced his birth to shepherds, who went to see the child and praised God.",
            question:"Where was Jesus born?",
            answers:["Nazareth","Jerusalem","Bethlehem","Capernaum"], correct:2,
            explanation:"Jesus was born in Bethlehem."
        },
        {
            id:7, title:"The Good Samaritan",
            category:"NEW TESTAMENT", reference:"Luke 10:25–37",
            description:"Understand what it means to love your neighbor.",
            content:"Jesus told a story about a Samaritan who helped an injured man when others passed by. The story teaches compassion through action.",
            question:"Who helped the injured man?",
            answers:["A priest","A Levite","A Samaritan","A soldier"], correct:2,
            explanation:"The Samaritan stopped and cared for the injured man."
        },
        {
            id:8, title:"The Resurrection",
            category:"NEW TESTAMENT", reference:"Luke 24",
            description:"Discover the message of the empty tomb.",
            content:"The women who went to Jesus' tomb found it empty. They heard the announcement that Jesus had risen.",
            question:"What did the women find at Jesus' tomb?",
            answers:["A sealed tomb","An empty tomb","A new temple","A written law"], correct:1,
            explanation:"Jesus had risen, and the tomb was empty."
        }
    ];

    const explorerData = [
        ["Adam","PERSON","The first man in the biblical account.","Genesis 2"],
        ["Eve","PERSON","The first woman in the biblical account.","Genesis 2"],
        ["Noah","PERSON","Built the ark and survived the flood.","Genesis 6"],
        ["Abraham","PERSON","Received God's promises and became the father of a nation.","Genesis 12"],
        ["Moses","PERSON","Led Israel out of Egypt.","Exodus 3"],
        ["David","PERSON","King of Israel who defeated Goliath.","1 Samuel 17"],
        ["Solomon","PERSON","King known for wisdom.","1 Kings 3"],
        ["Mary","PERSON","Mother of Jesus.","Luke 1"],
        ["Peter","PERSON","One of Jesus' disciples.","Matthew 4"],
        ["Paul","PERSON","Apostle who carried the gospel to many places.","Acts 9"],
        ["Jerusalem","PLACE","A central city in biblical history.","2 Samuel 5"],
        ["Bethlehem","PLACE","The birthplace of Jesus.","Luke 2"],
        ["Nazareth","PLACE","The town where Jesus grew up.","Luke 4"],
        ["Egypt","PLACE","The land where the Israelites lived in slavery.","Exodus 1"],
        ["Mount Sinai","PLACE","The place where Moses received God's commandments.","Exodus 19"],
        ["Creation","EVENT","The beginning of the heavens and the earth.","Genesis 1"],
        ["The Exodus","EVENT","Israel's departure from Egypt.","Exodus 12"],
        ["The Resurrection","EVENT","Jesus rises from the dead.","Luke 24"]
    ];

    const timelineData = [
        ["Creation","God creates the heavens and the earth.","Genesis 1"],
        ["The Fall","Adam and Eve disobey God.","Genesis 3"],
        ["The Flood","Noah and his family enter the ark.","Genesis 6–9"],
        ["Abraham's Call","God calls Abram and makes promises to him.","Genesis 12"],
        ["Joseph in Egypt","Joseph rises to leadership in Egypt.","Genesis 37–50"],
        ["The Exodus","God delivers Israel from Egypt.","Exodus 12–14"],
        ["The Ten Commandments","Moses receives God's commandments.","Exodus 20"],
        ["The Kingdom of David","David becomes king over Israel.","2 Samuel 5"],
        ["The Exile","Judah is taken into exile in Babylon.","2 Kings 25"],
        ["The Birth of Jesus","Jesus is born in Bethlehem.","Luke 2"],
        ["The Ministry of Jesus","Jesus teaches, heals, and proclaims God's kingdom.","Matthew 4"],
        ["The Crucifixion","Jesus is crucified.","Luke 23"],
        ["The Resurrection","Jesus rises from the dead.","Luke 24"],
        ["Pentecost","The Holy Spirit comes upon the disciples.","Acts 2"],
        ["Paul's Missionary Journeys","Paul travels to share the gospel.","Acts 13–28"]
    ];

    const codexData = [
        ["Covenant","A solemn promise or agreement.","Genesis 9"],
        ["Faith","Trust and confidence in God.","Hebrews 11"],
        ["Grace","God's undeserved favor.","Ephesians 2"],
        ["Prayer","Speaking and communicating with God.","Matthew 6"],
        ["Salvation","Deliverance from sin through Jesus Christ.","Romans 10"],
        ["Repentance","Turning away from sin and turning toward God.","Acts 3"],
        ["Forgiveness","Releasing a debt or offense.","Matthew 6"],
        ["Worship","Honoring and praising God.","John 4"],
        ["Wisdom","Understanding and living according to God's truth.","Proverbs 1"],
        ["Discipleship","Following Jesus and learning from him.","Luke 9"],
        ["Holy Spirit","God's Spirit who helps and guides believers.","John 14"],
        ["Resurrection","The raising of the dead to life.","1 Corinthians 15"],
        ["Kingdom of God","God's reign and rule.","Mark 1"],
        ["Love","The greatest commandment and the way of Christ.","1 Corinthians 13"]
    ];

    const dailyStudies = [
        ["Knowing God","Read about God's creation and power.","Genesis 1"],
        ["Learning to Trust","Explore Abraham's journey of faith.","Genesis 12"],
        ["Courage in Faith","Read about David and Goliath.","1 Samuel 17"],
        ["The Teachings of Jesus","Read the Sermon on the Mount.","Matthew 5"],
        ["Love Your Neighbor","Discover the Good Samaritan.","Luke 10"],
        ["The Power of Prayer","Read what Jesus taught about prayer.","Matthew 6"],
        ["Hope in the Resurrection","Read the account of the empty tomb.","Luke 24"]
    ];

    function freshPlayer() {
        return {
            xp:0, level:1, readCount:0, streak:0,
            lastVisit:null, lastRead:null,
            bookmarks:[], journal:[], completedLessons:[],
            completedQuizzes:[], completedDaily:[],
            readChapters:[], achievements:[]
        };
    }

    let player;

    function loadPlayer() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
            player = Object.assign(freshPlayer(), saved || {});
        } catch {
            player = freshPlayer();
        }

        [
            "bookmarks","journal","completedLessons","completedQuizzes",
            "completedDaily","readChapters","achievements"
        ].forEach(key => {
            if (!Array.isArray(player[key])) player[key] = [];
        });

        player.xp = Number(player.xp) || 0;
        player.readCount = Number(player.readCount) || 0;
        player.level = Math.max(1, Math.floor(player.xp / 100) + 1);
    }

    function savePlayer() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(player));
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&":"&amp;","<":"&lt;",">":"&gt;",
            '"':"&quot;","'":"&#039;"
        })[char]);
    }

    function toast(message) {
        const el = $("toast");
        if (!el) return;
        el.textContent = message;
        el.classList.add("show");
        clearTimeout(toast.timer);
        toast.timer = setTimeout(() => el.classList.remove("show"), 2600);
    }

    function showPage(page) {
        document.querySelectorAll(".page").forEach(section => {
            section.classList.toggle("active", section.id === page);
        });

        document.querySelectorAll("[data-page]").forEach(button => {
            button.classList.toggle("active", button.dataset.page === page);
        });

        window.scrollTo({top:0, behavior:"smooth"});
    }

    function currentBook() {
        return books.find(book => book.slug === current.slug) || books[0];
    }

    let current = {slug:"gen", chapter:1, verses:[]};
    let activeLesson = null;

    function fillBookSelect() {
        const select = $("book-select");
        if (!select) return;

        select.innerHTML = books.map(book =>
            `<option value="${book.slug}">${escapeHTML(book.name)}</option>`
        ).join("");

        select.value = current.slug;
        fillChapterSelect();
    }

    function fillChapterSelect() {
        const select = $("chapter-select");
        if (!select) return;

        const book = currentBook();
        select.innerHTML = Array.from({length:book.chapters}, (_,i) =>
            `<option value="${i+1}">${i+1}</option>`
        ).join("");

        select.value = String(current.chapter);
    }

    async function loadChapter(bookSlug, chapter, targetVerse = null) {
        const book = books.find(item => item.slug === bookSlug);
        if (!book) return;

        current.slug = book.slug;
        current.chapter = Math.min(Math.max(1, Number(chapter) || 1), book.chapters);

        if ($("book-select")) $("book-select").value = book.slug;
        fillChapterSelect();

        const title = $("reader-title");
        const content = $("bible-content");

        if (title) title.textContent = `${book.name} ${current.chapter} · ESV`;
        if (content) content.innerHTML = `<p>Loading ESV Scripture...</p>`;

        if (!ESV_PROXY_URL || ESV_PROXY_URL.includes("YOUR_CLOUDFLARE")) {
            if (content) content.innerHTML =
                `<p>ESV connection is not configured yet. We will connect your secure Cloudflare Worker next.</p>`;
            return;
        }

        try {
            const reference = `${book.name} ${current.chapter}`;
            const response = await fetch(
                `${ESV_PROXY_URL}?reference=${encodeURIComponent(reference)}`
            );

            if (!response.ok) throw new Error(`Request failed (${response.status})`);

            const data = await response.json();
            const passage = data.passages?.[0] || data.text || data.content;

            if (!passage) throw new Error("No passage text was returned.");

            if (Array.isArray(passage)) {
                current.verses = passage.map((text,index) => ({
                    verse:index+1, text:String(text)
                }));
            } else {
                current.verses = [{
                    verse:null, text:String(passage)
                }];
            }

            if (content) {
                content.innerHTML = current.verses.map(item => `
                    <div class="verse-row" id="verse-${item.verse || 1}">
                        ${item.verse ? `<span class="verse-number">${item.verse}</span>` : ""}
                        <span>${escapeHTML(item.text)}</span>
                    </div>
                `).join("");
            }

            player.lastRead = {
                slug:book.slug, book:book.name, chapter:current.chapter
            };

            const chapterKey = `${book.slug}-${current.chapter}`;
            if (!player.readChapters.includes(chapterKey)) {
                player.readChapters.push(chapterKey);
                player.readCount = player.readChapters.length;
                addXP(10, "Chapter read");
            }

            savePlayer();
            renderDashboard();

            if (targetVerse) {
                setTimeout(() => {
                    const target = document.getElementById(`verse-${targetVerse}`);
                    target?.scrollIntoView({behavior:"smooth",block:"center"});
                    target?.classList.add("highlight");
                }, 200);
            }

        } catch (error) {
            console.error(error);
            if (content) content.innerHTML =
                `<p>Unable to load the ESV passage. Check your connection and try again.</p>`;
            toast("Could not load Scripture.");
        }
    }

    function addXP(amount, reason = "Quest completed") {
        const oldLevel = player.level;
        player.xp += amount;
        player.level = Math.floor(player.xp / 100) + 1;
        savePlayer();

        if (player.level > oldLevel) {
            const popup = $("level-up-popup");
            if (popup) {
                if ($("new-level")) $("new-level").textContent = player.level;
                popup.classList.add("active");
            }
            toast(`Level up! You reached Level ${player.level}.`);
        } else {
            toast(`+${amount} XP · ${reason}`);
        }
        renderDashboard();
        renderAchievements();
    }

    function getRank(level) {
        if (level >= 30) return ["Faithful Servant","A life devoted to God's Word."];
        if (level >= 20) return ["Scripture Master","Growing in wisdom and understanding."];
        if (level >= 10) return ["Bible Scholar","A committed student of Scripture."];
        if (level >= 5) return ["Disciple","Growing through daily study."];
        return ["Beginner","Your journey through Scripture begins."];
    }

    function renderDashboard() {
        const rank = getRank(player.level);

        if ($("player-level")) $("player-level").textContent = player.level;
        if ($("top-level")) $("top-level").textContent = player.level;
        if ($("player-rank")) $("player-rank").textContent = rank[0];
        if ($("rank-description")) $("rank-description").textContent = rank[1];
        if ($("player-xp")) $("player-xp").textContent = player.xp;
        if ($("xp-progress")) $("xp-progress").style.width = `${player.xp % 100}%`;
        if ($("read-count")) $("read-count").textContent = player.readCount;
        if ($("bookmark-count")) $("bookmark-count").textContent = player.bookmarks.length;
        if ($("streak-count")) $("streak-count").textContent = player.streak;

        const continueButton = $("continue-reading");
        if (continueButton) {
            continueButton.textContent = player.lastRead
                ? `Continue ${player.lastRead.book} ${player.lastRead.chapter}`
                : "Start Reading";
        }

        renderDailyQuests();
        renderDashboardAchievements();
    }

    function renderDailyQuests() {
        const list = $("daily-quest-list");
        if (!list) return;

        const today = new Date().toISOString().slice(0,10);
        const done = player.completedDaily.includes(today);

        list.innerHTML = `
            <div class="quest-card">
                <h3>Daily Scripture Reading</h3>
                <p>Read today's selected Bible passage.</p>
                <button class="secondary-button" data-action="open-daily">Open Study</button>
                <button class="primary-button" data-action="complete-daily" ${done?"disabled":""}>
                    ${done?"Completed":"Complete Quest · 20 XP"}
                </button>
            </div>
            <div class="quest-card">
                <h3>Explore the Bible</h3>
                <p>Discover a person, place, or event.</p>
                <button class="secondary-button" data-page="explorer">Explore</button>
            </div>`;
    }

    function renderDashboardAchievements() {
        const target = $("dashboard-achievements");
        if (!target) return;

        const unlocked = player.achievements.slice(0,3);
        target.innerHTML = unlocked.length
            ? unlocked.map(name => `<div class="achievement-card">${escapeHTML(name)}</div>`).join("")
            : `<p>Your achievements will appear here.</p>`;
    }

    function renderBookmarks() {
        const target = $("bookmark-list");
        if (!target) return;

        if (!player.bookmarks.length) {
            target.innerHTML = "<p>No bookmarks yet. Save a passage while reading.</p>";
            return;
        }

        target.innerHTML = player.bookmarks.map((item,index) => `
            <div class="entry-card">
                <h3>${escapeHTML(item.reference)}</h3>
                <p>${escapeHTML(item.text || "")}</p>
                <button class="secondary-button" data-open-bookmark="${index}">Open</button>
                <button class="danger-button" data-remove-bookmark="${index}">Remove</button>
            </div>
        `).join("");
    }

    function renderExplorer(query = "") {
        const target = $("explorer-list");
        if (!target) return;

        const results = explorerData.filter(item =>
            item.join(" ").toLowerCase().includes(query.toLowerCase())
        );

        target.innerHTML = results.map(item => `
            <div class="explorer-card">
                <small>${escapeHTML(item[1])}</small>
                <h3>${escapeHTML(item[0])}</h3>
                <p>${escapeHTML(item[2])}</p>
                <button class="secondary-button" data-reference="${escapeHTML(item[3])}">Read Scripture</button>
            </div>
        `).join("") || "<p>No results found.</p>";
    }

    function renderTimeline() {
        const target = $("timeline-list");
        if (!target) return;

        target.innerHTML = timelineData.map(item => `
            <div class="timeline-item">
                <h3>${escapeHTML(item[0])}</h3>
                <p>${escapeHTML(item[1])}</p>
                <button class="secondary-button" data-reference="${escapeHTML(item[2])}">${escapeHTML(item[2])}</button>
            </div>
        `).join("");
    }

    function renderCodex(query = "") {
        const target = $("codex-list");
        if (!target) return;

        const results = codexData.filter(item =>
            item.join(" ").toLowerCase().includes(query.toLowerCase())
        );

        target.innerHTML = results.map(item => `
            <div class="codex-card">
                <h3>${escapeHTML(item[0])}</h3>
                <p>${escapeHTML(item[1])}</p>
                <button class="secondary-button" data-reference="${escapeHTML(item[2])}">${escapeHTML(item[2])}</button>
            </div>
        `).join("") || "<p>No results found.</p>";
    }

    function renderDailyStudy() {
        const day = Math.floor(Date.now() / 86400000) % dailyStudies.length;
        const study = dailyStudies[day];

        if ($("daily-reading-title")) $("daily-reading-title").textContent = study[0];
        if ($("daily-reading-description")) $("daily-reading-description").textContent =
            `${study[1]} Reference: ${study[2]}`;
    }

    function renderLessons(query = "") {
        const target = $("lesson-list");
        if (!target) return;

        const results = lessons.filter(lesson =>
            `${lesson.title} ${lesson.category} ${lesson.reference}`
                .toLowerCase().includes(query.toLowerCase())
        );

        target.innerHTML = results.map(lesson => `
            <div class="lesson-card">
                <small>${escapeHTML(lesson.category)}</small>
                <h3>${escapeHTML(lesson.title)}</h3>
                <p>${escapeHTML(lesson.description)}</p>
                <p>${escapeHTML(lesson.reference)}</p>
                <button class="primary-button" data-open-lesson="${lesson.id}">Start Lesson</button>
                ${player.completedLessons.includes(lesson.id) ? "<span>✓ Completed</span>" : ""}
            </div>
        `).join("") || "<p>No lessons found.</p>";
    }

    function openLesson(id) {
        activeLesson = lessons.find(item => item.id === Number(id));
        if (!activeLesson) return;

        showPage("lesson");

        if ($("lesson-content")) {
            $("lesson-content").innerHTML = `
                <div class="content-card">
                    <small>${escapeHTML(activeLesson.category)}</small>
                    <h2>${escapeHTML(activeLesson.title)}</h2>
                    <p>${escapeHTML(activeLesson.content)}</p>
                    <p><strong>Read:</strong> ${escapeHTML(activeLesson.reference)}</p>
                    <button class="primary-button" data-start-quiz="${activeLesson.id}">Take Quiz</button>
                </div>`;
        }
    }

    function openQuiz(id) {
        activeLesson = lessons.find(item => item.id === Number(id));
        if (!activeLesson) return;

        showPage("quiz");

        const target = $("quiz-content");
        if (!target) return;

        target.innerHTML = `
            <div class="content-card">
                <h2>${escapeHTML(activeLesson.question)}</h2>
                ${activeLesson.answers.map((answer,index) => `
                    <button class="quiz-option" data-answer="${index}">${escapeHTML(answer)}</button>
                `).join("")}
                <div id="quiz-feedback"></div>
            </div>`;
    }

    function answerQuiz(index) {
        if (!activeLesson) return;

        const feedback = $("quiz-feedback");
        const correct = Number(index) === activeLesson.correct;

        document.querySelectorAll("[data-answer]").forEach(button => {
            button.disabled = true;
            if (Number(button.dataset.answer) === activeLesson.correct) {
                button.classList.add("correct");
            } else if (Number(button.dataset.answer) === Number(index)) {
                button.classList.add("incorrect");
            }
        });

        if (feedback) {
            feedback.innerHTML = `
                <p>${correct ? "Correct!" : "Not quite."}</p>
                <p>${escapeHTML(activeLesson.explanation)}</p>
                <button class="primary-button" data-action="finish-quiz">Continue</button>`;
        }

        if (correct && !player.completedQuizzes.includes(activeLesson.id)) {
            player.completedQuizzes.push(activeLesson.id);
            addXP(20, "Quiz passed");
        }
    }

    function finishQuiz() {
        if (activeLesson && !player.completedLessons.includes(activeLesson.id)) {
            player.completedLessons.push(activeLesson.id);
            addXP(20, "Lesson completed");
        }
        savePlayer();
        renderLessons();
        showPage("library");
    }

    function renderJournal() {
        const target = $("journal-list");
        if (!target) return;

        if ($("journal-count")) $("journal-count").textContent = player.journal.length;

        target.innerHTML = player.journal.map((entry,index) => `
            <div class="entry-card">
                <h3>${escapeHTML(entry.title)}</h3>
                <small>${escapeHTML(entry.reference || "")}</small>
                <p>${escapeHTML(entry.text)}</p>
                <button class="danger-button" data-delete-journal="${index}">Delete</button>
            </div>
        `).join("") || "<p>Your journal entries will appear here.</p>";
    }

    function renderAchievements() {
        const target = $("achievement-list");
        if (!target) return;

        const achievements = [
            ["First Chapter","Read your first Bible chapter.",player.readCount >= 1],
            ["Book Explorer","Read 10 chapters.",player.readCount >= 10],
            ["Bookmark Keeper","Save your first bookmark.",player.bookmarks.length >= 1],
            ["Student of Scripture","Complete your first lesson.",player.completedLessons.length >= 1],
            ["Quiz Starter","Pass your first quiz.",player.completedQuizzes.length >= 1],
            ["Journal Keeper","Write your first journal entry.",player.journal.length >= 1],
            ["Level Five","Reach Level 5.",player.level >= 5],
            ["Bible Explorer","Read 25 chapters.",player.readCount >= 25]
        ];

        achievements.forEach(item => {
            if (item[2] && !player.achievements.includes(item[0])) {
                player.achievements.push(item[0]);
            }
        });

        savePlayer();

        target.innerHTML = achievements.map(item => `
            <div class="achievement-card">
                <h3>${item[2] ? "✓ " : "🔒 "}${escapeHTML(item[0])}</h3>
                <p>${escapeHTML(item[1])}</p>
                <small>${item[2] ? "Unlocked" : "Locked"}</small>
            </div>
        `).join("");
    }

    function parseReference(reference) {
        const input = reference.trim();
        const match = input.match(/^(.+?)\s+(\d+)(?::(\d+))?$/);
        if (!match) return null;

        const bookName = match[1].toLowerCase().replace(/\s+/g," ");
        const book = books.find(item =>
            item.name.toLowerCase() === bookName
        );

        if (!book) return null;

        return {
            book,
            chapter:Number(match[2]),
            verse:match[3] ? Number(match[3]) : null
        };
    }

    async function searchBible() {
        const input = $("bible-search");
        if (!input || !input.value.trim()) return;

        const parsed = parseReference(input.value);
        if (!parsed) {
            toast("Try a reference like John 3 or John 3:16.");
            return;
        }

        showPage("bible");
        await loadChapter(parsed.book.slug,parsed.chapter,parsed.verse);
    }

    function changeChapter(direction) {
        let bookIndex = books.findIndex(book => book.slug === current.slug);
        let chapter = current.chapter + direction;

        if (chapter > currentBook().chapters) {
            if (bookIndex < books.length - 1) {
                bookIndex++;
                chapter = 1;
            } else return;
        }

        if (chapter < 1) {
            if (bookIndex > 0) {
                bookIndex--;
                chapter = books[bookIndex].chapters;
            } else return;
        }

        loadChapter(books[bookIndex].slug,chapter);
    }

    function saveBookmark(verseElement) {
        const verse = verseElement.dataset.verse;
        const text = verseElement.dataset.text || verseElement.textContent.trim();
        const book = currentBook();
        const reference = `${book.name} ${current.chapter}${verse ? ":" + verse : ""}`;

        if (player.bookmarks.some(item => item.reference === reference)) {
            toast("Already bookmarked.");
            return;
        }

        player.bookmarks.push({
            reference, slug:book.slug, chapter:current.chapter,
            verse:verse ? Number(verse) : null, text
        });

        savePlayer();
        renderBookmarks();
        renderDashboard();
        addXP(5,"Bookmark saved");
    }

    function completeDaily() {
        const today = new Date().toISOString().slice(0,10);
        if (player.completedDaily.includes(today)) {
            toast("Daily study already completed.");
            return;
        }

        player.completedDaily.push(today);
        addXP(20,"Daily study completed");
        renderDailyQuests();
    }

    function updateStreak() {
        const today = new Date().toISOString().slice(0,10);
        const yesterday = new Date(Date.now()-86400000).toISOString().slice(0,10);

        if (player.lastVisit !== today) {
            player.streak = player.lastVisit === yesterday
                ? player.streak + 1 : 1;
            player.lastVisit = today;
            savePlayer();
        }
    }

    function exportData() {
        const blob = new Blob([JSON.stringify(player,null,2)], {
            type:"application/json"
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "bible-quest-save.json";
        link.click();
        URL.revokeObjectURL(url);
        toast("Player data exported.");
    }

    function resetProgress() {
        if (!confirm("Are you sure you want to reset all Bible Quest progress? Export your data first if you want a backup.")) return;
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
    }

    // Event handling
    document.addEventListener("click", event => {
        const pageButton = event.target.closest("[data-page]");
        if (pageButton) {
            showPage(pageButton.dataset.page);
            return;
        }

        const actionButton = event.target.closest("[data-action]");
        if (actionButton) {
            const action = actionButton.dataset.action;

            if (action === "open-daily") {
                showPage("daily");
            } else if (action === "complete-daily") {
                completeDaily();
            } else if (action === "finish-quiz") {
                finishQuiz();
            } else if (action === "export") {
                exportData();
            } else if (action === "reset") {
                resetProgress();
            } else if (action === "close-level") {
                $("level-up-popup")?.classList.remove("active");
            }
            return;
        }

        const lessonButton = event.target.closest("[data-open-lesson]");
        if (lessonButton) {
            openLesson(lessonButton.dataset.openLesson);
            return;
        }

        const quizButton = event.target.closest("[data-start-quiz]");
        if (quizButton) {
            openQuiz(quizButton.dataset.startQuiz);
            return;
        }

        const answerButton = event.target.closest("[data-answer]");
        if (answerButton) {
            answerQuiz(answerButton.dataset.answer);
            return;
        }

        const referenceButton = event.target.closest("[data-reference]");
        if (referenceButton) {
            const parsed = parseReference(referenceButton.dataset.reference);
            if (parsed) {
                showPage("bible");
                loadChapter(parsed.book.slug,parsed.chapter,parsed.verse);
            } else {
                toast("Could not understand that Bible reference.");
            }
            return;
        }

        const openBookmark = event.target.closest("[data-open-bookmark]");
        if (openBookmark) {
            const item = player.bookmarks[Number(openBookmark.dataset.openBookmark)];
            if (item) {
                showPage("bible");
                loadChapter(item.slug,item.chapter,item.verse);
            }
            return;
        }

        const removeBookmark = event.target.closest("[data-remove-bookmark]");
        if (removeBookmark) {
            player.bookmarks.splice(Number(removeBookmark.dataset.removeBookmark),1);
            savePlayer();
            renderBookmarks();
            renderDashboard();
            return;
        }

        const deleteJournal = event.target.closest("[data-delete-journal]");
        if (deleteJournal) {
            player.journal.splice(Number(deleteJournal.dataset.deleteJournal),1);
            savePlayer();
            renderJournal();
            return;
        }

        const verseButton = event.target.closest("[data-bookmark]");
        if (verseButton) {
            saveBookmark(verseButton);
        }
    });

    $("book-select")?.addEventListener("change", event => {
        loadChapter(event.target.value,1);
    });

    $("chapter-select")?.addEventListener("change", event => {
        loadChapter(current.slug,Number(event.target.value));
    });

    $("load-chapter")?.addEventListener("click", () => {
        loadChapter(current.slug,Number($("chapter-select")?.value || 1));
    });

    $("previous-chapter")?.addEventListener("click", () => changeChapter(-1));
    $("next-chapter")?.addEventListener("click", () => changeChapter(1));
    $("search-bible")?.addEventListener("click", searchBible);

    $("bible-search")?.addEventListener("keydown", event => {
        if (event.key === "Enter") searchBible();
    });

    $("explorer-search")?.addEventListener("input", event => {
        renderExplorer(event.target.value);
    });

    $("codex-search")?.addEventListener("input", event => {
        renderCodex(event.target.value);
    });

    $("lesson-search")?.addEventListener("input", event => {
        renderLessons(event.target.value);
    });

    $("continue-reading")?.addEventListener("click", () => {
        const last = player.lastRead;
        showPage("bible");
        loadChapter(last?.slug || "gen",last?.chapter || 1);
    });

    $("open-daily-reading")?.addEventListener("click", () => {
        const day = Math.floor(Date.now() / 86400000) % dailyStudies.length;
        const parsed = parseReference(dailyStudies[day][2]);
        if (parsed) {
            showPage("bible");
            loadChapter(parsed.book.slug,parsed.chapter,parsed.verse);
        }
    });

    $("complete-daily-reading")?.addEventListener("click", completeDaily);

    $("journal-form")?.addEventListener("submit", event => {
        event.preventDefault();
        const title = $("journal-title")?.value.trim();
        const reference = $("journal-reference")?.value.trim();
        const text = $("journal-text")?.value.trim();

        if (!text) {
            toast("Write something before saving.");
            return;
        }

        player.journal.unshift({
            title:title || "My Reflection",
            reference:reference || "",
            text,
            date:new Date().toISOString()
        });

        if ($("journal-title")) $("journal-title").value = "";
        if ($("journal-reference")) $("journal-reference").value = "";
        if ($("journal-text")) $("journal-text").value = "";

        savePlayer();
        renderJournal();
        addXP(10,"Journal entry saved");
    });

    $("export-data")?.addEventListener("click",exportData);
    $("reset-progress")?.addEventListener("click",resetProgress);

    // Start application
    loadPlayer();
    updateStreak();
    fillBookSelect();
    renderDashboard();
    renderBookmarks();
    renderExplorer();
    renderTimeline();
    renderCodex();
    renderDailyStudy();
    renderLessons();
    renderJournal();
    renderAchievements();

    console.log("Bible Quest 3.0 initialized.");
});
