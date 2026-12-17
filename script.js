/* =========================================================
   BIBLE QUEST 3.0 - DIVINE RPG
   ESV EDITION | Stable single-file application script
   Keeps existing localStorage key and Cloudflare Worker URL.
========================================================= */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "bibleQuestDivineRPG";
    const ESV_PROXY_URL = "https://bible-quest-esv.dominicagang00.workers.dev";
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

    const BOOKS = [
      ["Genesis",50],["Exodus",40],["Leviticus",27],["Numbers",36],["Deuteronomy",34],
      ["Joshua",24],["Judges",21],["Ruth",4],["1 Samuel",31],["2 Samuel",24],
      ["1 Kings",22],["2 Kings",25],["1 Chronicles",29],["2 Chronicles",36],["Ezra",10],
      ["Nehemiah",13],["Esther",10],["Job",42],["Psalms",150],["Proverbs",31],
      ["Ecclesiastes",12],["Song of Solomon",8],["Isaiah",66],["Jeremiah",52],
      ["Lamentations",5],["Ezekiel",48],["Daniel",12],["Hosea",14],["Joel",3],
      ["Amos",9],["Obadiah",1],["Jonah",4],["Micah",7],["Nahum",3],["Habakkuk",3],
      ["Zephaniah",3],["Haggai",2],["Zechariah",14],["Malachi",4],["Matthew",28],
      ["Mark",16],["Luke",24],["John",21],["Acts",28],["Romans",16],
      ["1 Corinthians",16],["2 Corinthians",13],["Galatians",6],["Ephesians",6],
      ["Philippians",4],["Colossians",4],["1 Thessalonians",5],["2 Thessalonians",3],
      ["1 Timothy",6],["2 Timothy",4],["Titus",3],["Philemon",1],["Hebrews",13],
      ["James",5],["1 Peter",5],["2 Peter",3],["1 John",5],["2 John",1],
      ["3 John",1],["Jude",1],["Revelation",22]
    ];

    const DEFAULT_PLAYER = {
      name: "Bible Explorer", xp: 0, level: 1, streak: 0, lastStudyDate: "",
      bookmarks: [], journal: [], completedLessons: [], completedQuizzes: [],
      completedDaily: [], readChapters: [], achievements: []
    };

    const DAILY_STUDIES = [
      {title:"Trusting God",reference:"Proverbs 3:5-6",description:"Trust in the Lord with all your heart. Learn to depend on God's wisdom instead of relying only on your own understanding.",reflection:"What area of your life do you need to surrender to God today?"},
      {title:"Finding Strength in God",reference:"Isaiah 40:31",description:"God gives strength to those who wait on Him. Even when you feel tired, He can renew your strength.",reflection:"Where do you need God's strength in your life right now?"},
      {title:"A Heart of Gratitude",reference:"1 Thessalonians 5:18",description:"Gratitude helps us recognize God's goodness in every season, even when life is difficult.",reflection:"What are three things you can thank God for today?"},
      {title:"Walking in Love",reference:"1 Corinthians 13:4-7",description:"Biblical love is patient, kind, and selfless. We are called to show this kind of love to others.",reflection:"How can you show genuine love to someone today?"},
      {title:"Peace in Difficult Times",reference:"Philippians 4:6-7",description:"Bring your concerns to God through prayer and thanksgiving instead of being consumed by worry.",reflection:"What worry can you bring to God in prayer today?"},
      {title:"Choosing Humility",reference:"James 4:10",description:"Humility means recognizing our need for God and treating others with grace and respect.",reflection:"How can you practice humility in your words and actions?"},
      {title:"Living with Purpose",reference:"Colossians 3:23",description:"Whatever you do, do it wholeheartedly as an act of service to the Lord.",reflection:"How can you honor God through your responsibilities today?"}
    ];

    const LESSONS = [
      {title:"Understanding Faith",category:"Foundations",description:"Discover what biblical faith means and why it matters.",reference:"Hebrews 11:1",content:"Faith is trusting God's character and believing His promises even when we cannot see the outcome. Biblical faith is confidence in who God is and what He has said.",question:"According to Hebrews 11:1, what is faith?",choices:["Believing only what we can see","Confidence in what we hope for and assurance about what we do not see","Never experiencing difficulties","Depending only on ourselves"],answer:1,explanation:"Hebrews 11:1 describes faith as confidence in what we hope for and assurance about what we do not see."},
      {title:"The Power of Prayer",category:"Spiritual Growth",description:"Learn why prayer is essential in our relationship with God.",reference:"Philippians 4:6-7",content:"Prayer is communication with God. We bring our requests, gratitude, fears, and questions to Him. Prayer is also worship, listening, and building a relationship with God.",question:"What should we bring to God in prayer?",choices:["Only our successes","Only our biggest problems","Our requests with thanksgiving","Nothing unless we are perfect"],answer:2,explanation:"Philippians 4:6 encourages us to present our requests to God with thanksgiving."},
      {title:"Walking in Obedience",category:"Christian Living",description:"Understand how obedience reflects our love for God.",reference:"John 14:15",content:"Obedience is responding to God's Word with trust and action. We do not obey to earn God's love. We obey because we love Him and trust His wisdom.",question:"According to John 14:15, what does love for Jesus lead us to do?",choices:["Ignore His teachings","Keep His commandments","Depend on our own wisdom","Avoid serving others"],answer:1,explanation:"Jesus said that those who love Him will keep His commandments."},
      {title:"Learning to Forgive",category:"Christian Living",description:"Explore the importance of extending forgiveness to others.",reference:"Ephesians 4:32",content:"God calls us to be kind, compassionate, and forgiving. Forgiveness does not mean pretending wrong actions never happened. It means releasing bitterness and reflecting the grace God has shown us.",question:"Why should Christians forgive others?",choices:["Because God has forgiven us","Because wrongdoing does not matter","Because we should never have boundaries","Because forgiveness makes us superior"],answer:0,explanation:"Ephesians 4:32 tells us to forgive one another, just as God forgave us in Christ."},
      {title:"The Heart of Humility",category:"Character",description:"Learn to put pride aside and recognize our dependence on God.",reference:"James 4:10",content:"Humility is not thinking that we have no value. It is recognizing that everything we have comes from God. A humble person is willing to learn, serve, admit mistakes, and give God the glory.",question:"What does James 4:10 teach us to do?",choices:["Seek attention","Exalt ourselves","Humble ourselves before the Lord","Compare ourselves with others"],answer:2,explanation:"James 4:10 teaches that when we humble ourselves before the Lord, He will lift us up."}
    ];

    const EXPLORER = [
      {title:"Faith",category:"Christian Foundations",description:"Faith means trusting God's character and promises, even when we cannot see the complete picture.",reference:"Hebrews 11:1"},
      {title:"Grace",category:"The Gospel",description:"Grace is God's undeserved favor. Salvation is a gift received through faith, not something we earn through good works.",reference:"Ephesians 2:8-9"},
      {title:"Repentance",category:"Spiritual Growth",description:"Repentance involves turning away from sin and turning toward God with a changed heart and direction.",reference:"Acts 3:19"},
      {title:"Wisdom",category:"Christian Living",description:"True wisdom begins with reverence for the Lord and shapes the way we live.",reference:"Proverbs 9:10"},
      {title:"Love",category:"Christian Character",description:"Biblical love is patient, kind, humble, and committed to what is good.",reference:"1 Corinthians 13:4-7"},
      {title:"Salvation",category:"The Gospel",description:"Salvation is God's gift through Jesus Christ. We respond to the good news with faith and confession.",reference:"Romans 10:9"}
    ];

    const TIMELINE = [
      ["Creation","God creates the heavens and the earth.","Genesis 1-2"],
      ["The Fall","Humanity disobeys God and sin enters the world.","Genesis 3"],
      ["The Flood","God judges the earth and preserves Noah and his family.","Genesis 6-9"],
      ["Abraham","God calls Abraham and makes a covenant with him.","Genesis 12"],
      ["The Exodus","God delivers Israel from slavery in Egypt.","Exodus 1-14"],
      ["The Kingdom","Israel becomes a kingdom under its appointed kings.","1 Samuel 8"],
      ["The Exile","Judah is taken into exile after persistent disobedience.","2 Kings 24-25"],
      ["Jesus Christ","Jesus comes, teaches, dies, and rises again.","Matthew 1"],
      ["The Early Church","The gospel spreads through the work of the apostles.","Acts 2"],
      ["The New Creation","The Bible concludes with the promise of a new heaven and earth.","Revelation 21-22"]
    ];

    const CODEX = [
      {title:"The Bible",description:"The collection of books that make up God's written Word.",details:"The Bible contains 66 books divided into the Old Testament and New Testament. It tells the story of God's relationship with humanity and points to His work of redemption."},
      {title:"Covenant",description:"A committed relationship established by God.",details:"A covenant is a solemn commitment. Throughout Scripture, God makes covenants that reveal His promises, faithfulness, and plan for His people."},
      {title:"Gospel",description:"The good news about Jesus Christ.",details:"The gospel is the good news that Jesus Christ died for our sins and was raised from the dead. Through Him, forgiveness and reconciliation with God are offered."},
      {title:"Disciple",description:"A follower and learner of Jesus.",details:"A disciple follows Jesus, learns from His teaching, grows in obedience, and seeks to reflect His character in everyday life."},
      {title:"Holy Spirit",description:"The Spirit of God who works in believers.",details:"The Holy Spirit teaches, guides, strengthens, and transforms believers. He helps God's people grow in faith and live according to His Word."},
      {title:"Kingdom of God",description:"God's rule and reign.",details:"The Kingdom of God refers to God's sovereign rule. Jesus taught about the Kingdom and called people to repent, believe, and live under God's reign."}
    ];

    const TITLES = {dashboard:"Dashboard",bible:"Bible Reader",daily:"Daily Devotion",lessons:"Lessons",explorer:"Bible Explorer",timeline:"Bible Timeline",codex:"Bible Codex",bookmarks:"Bookmarks",journal:"Journal",achievements:"Achievements",settings:"Settings"};

    function safeArray(value) { return Array.isArray(value) ? value : []; }
    function loadPlayer() {
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
        if (!saved || typeof saved !== "object") return {...DEFAULT_PLAYER};
        return {
          ...DEFAULT_PLAYER, ...saved,
          xp: Math.max(0, Number(saved.xp) || 0),
          level: Math.max(1, Number(saved.level) || 1),
          streak: Math.max(0, Number(saved.streak) || 0),
          bookmarks: safeArray(saved.bookmarks), journal: safeArray(saved.journal),
          completedLessons: safeArray(saved.completedLessons), completedQuizzes: safeArray(saved.completedQuizzes),
          completedDaily: safeArray(saved.completedDaily), readChapters: safeArray(saved.readChapters),
          achievements: safeArray(saved.achievements)
        };
      } catch (error) { console.warn("Saved progress could not be read.", error); return {...DEFAULT_PLAYER}; }
    }

    let player = loadPlayer();
    let currentBook = "Genesis";
    let currentChapter = 1;
    let currentReference = "Genesis 1";
    let activeDailyIndex = -1;
    let bibleRequestNumber = 0;

    function savePlayer() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(player)); }
      catch (error) { console.error("Progress could not be saved:", error); }
    }
    function escapeHTML(value) {
      return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
    }
    function todayKey(date = new Date()) {
      return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
    }
    function yesterdayKey() { const d = new Date(); d.setDate(d.getDate()-1); return todayKey(d); }
    function updateStudyStreak() {
      const today = todayKey();
      if (player.lastStudyDate === today) return;
      player.streak = player.lastStudyDate === yesterdayKey() ? player.streak + 1 : 1;
      player.lastStudyDate = today;
    }
    function awardXP(amount, reason = "") {
      const points = Math.max(0, Number(amount) || 0);
      if (!points) return;
      player.xp += points;
      player.level = Math.floor(player.xp / 100) + 1;
      savePlayer();
      updateDashboard();
      checkAchievements();
      if (reason) console.info(`Bible Quest: +${points} XP (${reason})`);
    }

    function navigate(view) {
      const target = $(`#${view}-view`);
      if (!target) { console.warn(`View not found: ${view}`); return; }
      $$(".view").forEach(section => section.classList.toggle("active", section === target));
      $$(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.view === view));
      const title = $("#page-title");
      if (title) title.textContent = TITLES[view] || "Bible Quest";
      const sidebar = $("#sidebar");
      if (sidebar && window.innerWidth <= 900) sidebar.classList.remove("open");
      if (view === "dashboard") renderDashboard();
      if (view === "bookmarks") renderBookmarks();
      if (view === "journal") renderJournal();
      if (view === "achievements") renderAchievements();
      if (view === "settings") loadSettings();
    }

    function populateBibleBooks() {
      const select = $("#bible-book");
      if (!select) return;
      select.innerHTML = BOOKS.map(([name]) => `<option value="${escapeHTML(name)}">${escapeHTML(name)}</option>`).join("");
      select.value = currentBook;
      populateChapters();
    }
    function populateChapters() {
      const select = $("#bible-chapter");
      const book = BOOKS.find(([name]) => name === currentBook);
      if (!select || !book) return;
      select.innerHTML = Array.from({length:book[1]}, (_,i) => `<option value="${i+1}">${i+1}</option>`).join("");
      select.value = String(currentChapter);
         }     function getReference() { return `${currentBook} ${currentChapter}`; }

    function parseReference(reference) {
      const input = String(reference || "").trim().replace(/\s+/g," ");
      const match = input.match(/^(.+?)\s+(\d+)(?::\d+(?:-\d+)?)?$/);
      if (!match) return null;
      const found = BOOKS.find(([name]) => name.toLowerCase() === match[1].toLowerCase());
      if (!found) return null;
      const chapter = Number(match[2]);
      if (chapter < 1 || chapter > found[1]) return null;
      return {book:found[0],chapter};
    }

    function showBibleError(message) {
      const error = $("#bible-error");
      if (error) { error.textContent = message; error.hidden = false; }
    }

    function cleanESVText(text) {
      return String(text || "").replace(/\r/g,"").trim();
    }

    async function loadChapter(reference = getReference()) {
      const query = String(reference || "").trim();
      if (!query) return;
      const requestId = ++bibleRequestNumber;
      const loading = $("#bible-loading");
      const error = $("#bible-error");
      const content = $("#bible-content");
      const heading = $("#current-reference");
      const copyright = $("#bible-copyright");
      if (!content) return;

      if (loading) { loading.hidden = false; loading.textContent = "Loading Scripture..."; }
      if (error) { error.hidden = true; error.textContent = ""; }
      content.innerHTML = "";
      if (heading) heading.textContent = query;

      try {
        const url = `${ESV_PROXY_URL}/?q=${encodeURIComponent(query)}`;
        const response = await fetch(url, {method:"GET",headers:{Accept:"application/json"}});
        let data;

        try { data = await response.json(); }
        catch (_) { throw new Error("The Bible service returned an unreadable response."); }

        if (!response.ok) {
          const message = data?.error?.message || data?.error || `Request failed (${response.status}).`;
          throw new Error(typeof message === "string" ? message : `Request failed (${response.status}).`);
        }

        if (data?.error) throw new Error(typeof data.error === "string" ? data.error : (data.error.message || "Bible API error."));

        const passageList = Array.isArray(data.passages) ? data.passages : [];
        const passage = cleanESVText(passageList.join("\n\n") || data.text || data.content || "");
        if (!passage) throw new Error("No passage was returned. Check the reference and try again.");
        if (requestId !== bibleRequestNumber) return;

        const canonical = data.canonical || data.query || query;
        currentReference = canonical;

        const parsed = parseReference(canonical) || parseReference(query);
        if (parsed) {
          currentBook = parsed.book;
          currentChapter = parsed.chapter;
          populateBibleBooks();
        }

        content.innerHTML = `<div class="bible-passage"><h2>${escapeHTML(canonical)}</h2><div class="scripture-text">${escapeHTML(passage).replace(/\n/g,"<br>")}</div></div><button class="secondary-button" data-action="bookmark-chapter" data-reference="${escapeHTML(canonical)}">Bookmark Scripture</button>`;

        if (heading) heading.textContent = canonical;

        if (copyright) {
          copyright.textContent = data.copyright || data.copyrights || "Scripture quotations are from the ESV® Bible (The Holy Bible, English Standard Version®), copyright © 2001 by Crossway, a publishing ministry of Good News Publishers. Used by permission. All rights reserved.";
          if (!copyright.querySelector("a")) {
            copyright.innerHTML = `${escapeHTML(copyright.textContent)} <a href="https://www.esv.org" target="_blank" rel="noopener noreferrer">ESV.org</a>`;
          }
        }

        if (!player.readChapters.includes(canonical)) {
          player.readChapters.push(canonical);
          savePlayer();
          awardXP(5,"Read Scripture");
        }

        updateDashboard();
      } catch (err) {
        if (requestId !== bibleRequestNumber) return;
        console.error("Bible Reader error:", err);
        showBibleError(`Unable to load ${query}. ${err.message || "Please try again."}`);
      } finally {
        if (requestId === bibleRequestNumber && loading) loading.hidden = true;
      }
    }

    function searchBible() {
      const input = $("#bible-search");
      const query = input?.value.trim();

      if (!query) {
        showBibleError("Enter a Bible reference, such as John 3:16.");
        return;
      }

      const parsed = parseReference(query);
      if (!parsed) {
        showBibleError("Enter a valid Bible reference, such as John 3 or John 3:16. Use the full book name.");
        return;
      }

      currentBook = parsed.book;
      currentChapter = parsed.chapter;
      populateBibleBooks();
      navigate("bible");
      loadChapter(query);
    }

    function changeChapter(step) {
      let index = BOOKS.findIndex(([name]) => name === currentBook);
      if (index < 0) index = 0;

      currentChapter += step;

      if (currentChapter > BOOKS[index][1]) {
        if (index === BOOKS.length-1) {
          currentChapter = BOOKS[index][1];
          return;
        }
        index++;
        currentBook = BOOKS[index][0];
        currentChapter = 1;
      } else if (currentChapter < 1) {
        if (index === 0) {
          currentChapter = 1;
          return;
        }
        index--;
        currentBook = BOOKS[index][0];
        currentChapter = BOOKS[index][1];
      }

      populateBibleBooks();
      loadChapter(getReference());
    }

    function addBookmark(reference) {
      const ref = String(reference || currentReference).trim();
      if (!ref) return;

      if (player.bookmarks.some(item => item.reference === ref)) {
        alert("This passage is already bookmarked.");
        return;
      }

      player.bookmarks.unshift({reference:ref,date:todayKey()});
      savePlayer();
      renderBookmarks();
      updateDashboard();
      awardXP(5,"Bookmark saved");
    }

    function renderBookmarks() {
      const container = $("#bookmarks-list");
      if (!container) return;

      if (!player.bookmarks.length) {
        container.innerHTML = `<p class="empty-message">No bookmarks yet. Save a Scripture passage to find it here.</p>`;
        return;
      }

      container.innerHTML = player.bookmarks.map((item,index) => `
        <div class="content-card">
          <h3>${escapeHTML(item.reference)}</h3>
          <p><span class="eyebrow">Saved ${escapeHTML(item.date || "")}</span></p>
          <button class="primary-button" data-action="open-bookmark" data-index="${index}">Read Passage</button>
          <button class="secondary-button" data-action="remove-bookmark" data-index="${index}">Remove</button>
        </div>
      `).join("");
    }

    function dailyIndex() {
      const now = new Date();
      const start = new Date(now.getFullYear(),0,0);
      const day = Math.floor((now-start)/86400000);
      return (day-1) % DAILY_STUDIES.length;
    }

    function renderDailyStudy() {
      const container = $("#daily-study-content");
      if (!container) return;

      activeDailyIndex = dailyIndex();
      const study = DAILY_STUDIES[activeDailyIndex];
      const done = player.completedDaily.includes(todayKey());

      container.innerHTML = `
        <div class="panel">
          <span class="eyebrow">TODAY'S DEVOTION</span>
          <h2>${escapeHTML(study.title)}</h2>
          <p><strong>Scripture:</strong> ${escapeHTML(study.reference)}</p>
          <p>${escapeHTML(study.description)}</p>
          <h3>Reflect</h3>
          <p>${escapeHTML(study.reflection)}</p>
          ${done?`<p class="success-message">You completed today's devotion.</p>`:""}
          <button class="secondary-button" data-action="open-daily-reference" data-reference="${escapeHTML(study.reference)}">Read Scripture</button>
        </div>`;

      const button = $("#complete-daily-study");
      if (button) {
        button.disabled = done;
        button.textContent = done ? "Completed Today" : "Complete Daily Study";
      }
    }

    function completeDailyStudy() {
      const today = todayKey();
      if (player.completedDaily.includes(today)) return;

      player.completedDaily.push(today);
      updateStudyStreak();
      savePlayer();
      awardXP(20,"Daily devotion completed");
      renderDailyStudy();
      renderDashboard();
      renderAchievements();
    }

    function renderDashboard() {
      updateDashboard();
      renderDashboardQuests();
      renderVerseOfDay();
    }

    function updateDashboard() {
      player.level = Math.floor(player.xp/100)+1;
      const progress = player.xp % 100;

      const values = {
        "#sidebar-player-name":player.name,
        "#sidebar-player-level":`Level ${player.level}`,
        "#dashboard-xp":player.xp,
        "#dashboard-level":player.level,
        "#dashboard-streak":player.streak,
        "#dashboard-chapters":player.readChapters.length,
        "#header-xp":`${player.xp} XP`,
        "#header-streak":`${player.streak} day streak`,
        "#level-progress-label":`${progress}/100 XP`,
        "#level-progress-message":`Level ${player.level} progress`
      };

      Object.entries(values).forEach(([selector,value]) => {
        const el=$(selector);
        if(el) el.textContent=String(value);
      });

      const bar=$("#level-progress-bar");
      if(bar) {
        bar.style.width=`${progress}%`;
        bar.setAttribute("aria-valuenow",String(progress));
      }

      savePlayer();
    }

    function renderDashboardQuests() {
      const container=$("#dashboard-quests");
      if(!container)return;

      const quests=[
        ["Read Scripture","Read a Bible passage.",player.readChapters.length>0],
        ["Daily Devotion","Complete today's devotion.",player.completedDaily.includes(todayKey())],
        ["Learn a Lesson","Complete a Bible lesson.",player.completedLessons.length>0],
        ["Write a Journal Entry","Record a reflection.",player.journal.length>0]
      ];

      container.innerHTML=quests.map(([title,description,done])=>`
        <div class="content-card">
          <h3>${title}</h3>
          <p>${description}</p>
          <span class="eyebrow">${done?"COMPLETED":"IN PROGRESS"}</span>
        </div>
      `).join("");
    }

    function renderVerseOfDay() {
      const container=$("#verse-of-day");
      if(!container)return;

      const verses=[
        ["Proverbs 3:5-6","Trust in the Lord with all your heart."],
        ["Isaiah 41:10","Do not fear, for I am with you."],
        ["Psalm 23:1","The Lord is my shepherd."],
        ["Philippians 4:13","I can do all things through him who strengthens me."],
        ["Joshua 1:9","Be strong and courageous. Do not be frightened."]
      ];

      const i=dailyIndex()%verses.length;
      const [ref,excerpt]=verses[i];

      container.innerHTML=`
        <div class="panel">
          <span class="eyebrow">VERSE OF THE DAY</span>
          <h3>${ref}</h3>
          <p>${excerpt}</p>
          <button class="text-button" data-action="open-daily-reference" data-reference="${ref}">Read in Bible</button>
        </div>`;
    }

    function renderLessons() {
      const container=$("#lessons-list");
      if(!container)return;

      container.innerHTML=LESSONS.map((lesson,index)=>{
        const done=player.completedLessons.includes(index);
        return `
          <div class="content-card">
            <span class="eyebrow">${escapeHTML(lesson.category)}</span>
            <h3>${escapeHTML(lesson.title)}</h3>
            <p>${escapeHTML(lesson.description)}</p>
            <p><strong>Scripture:</strong> ${escapeHTML(lesson.reference)}</p>
            <button class="primary-button" data-action="open-lesson" data-index="${index}">${done?"Review Lesson":"Start Lesson"}</button>
            ${done?`<span class="eyebrow">COMPLETED</span>`:""}
          </div>`;
      }).join("");
    }

    function openLesson(index) {
      const lesson=LESSONS[index];
      const detail=$("#lesson-detail");
      const quiz=$("#quiz-container");
      if(!lesson||!detail)return;

      if(quiz) {
        quiz.innerHTML="";
        quiz.hidden=true;
      }

      detail.hidden=false;
      detail.innerHTML=`
        <div class="panel">
          <span class="eyebrow">${escapeHTML(lesson.category)}</span>
          <h2>${escapeHTML(lesson.title)}</h2>
          <p><strong>Scripture:</strong> ${escapeHTML(lesson.reference)}</p>
          <p>${escapeHTML(lesson.content)}</p>
          <button class="primary-button" data-action="start-quiz" data-index="${index}">Take Lesson Quiz</button>
          <button class="text-button" data-action="open-daily-reference" data-reference="${escapeHTML(lesson.reference)}">Read Scripture</button>
        </div>`;

      detail.scrollIntoView({behavior:"smooth",block:"start"});
    }

    function startQuiz(index) {
      const lesson=LESSONS[index];
      const container=$("#quiz-container");
      if(!lesson||!container)return;

      const detail=$("#lesson-detail");
      if(detail)detail.hidden=true;

      container.hidden=false;
      container.innerHTML=`
        <div class="panel">
          <span class="eyebrow">LESSON QUIZ</span>
          <h2>${escapeHTML(lesson.question)}</h2>
          <div class="quiz-choices">
            ${lesson.choices.map((choice,i)=>`
              <button class="secondary-button" data-action="answer-quiz" data-index="${i}" data-lesson="${index}">${escapeHTML(choice)}</button>
            `).join("")}
          </div>
          <div id="quiz-feedback" aria-live="polite"></div>
        </div>`;

      container.scrollIntoView({behavior:"smooth",block:"start"});
    }

    function answerQuiz(choiceIndex,lessonIndex) {
      const lesson=LESSONS[lessonIndex];
      const feedback=$("#quiz-feedback");
      const container=$("#quiz-container");
      if(!lesson||!feedback||!container)return;

      const correct=Number(choiceIndex)===lesson.answer;

      if(correct) {
        feedback.innerHTML=`
          <p class="success-message"><strong>Correct!</strong></p>
          <p>${escapeHTML(lesson.explanation)}</p>
          <button class="primary-button" data-action="finish-lesson" data-index="${lessonIndex}">Complete Lesson</button>`;
      } else {
        feedback.innerHTML=`
          <p class="error-message"><strong>Not quite. Try again.</strong></p>
          <p>Review the lesson and choose another answer.</p>`;
      }
    }

    function finishLesson(index) {
      const first=!player.completedLessons.includes(index);
      if(first)player.completedLessons.push(index);
      if(!player.completedQuizzes.includes(index))player.completedQuizzes.push(index);

      savePlayer();
      if(first)awardXP(25,"Lesson completed");
      renderLessons();
      renderAchievements();

      const detail=$("#lesson-detail");
      const quiz=$("#quiz-container");
      if(detail)detail.hidden=true;

      if(quiz) {
        quiz.hidden=false;
        quiz.innerHTML=`
          <div class="panel">
            <h2>Lesson Completed!</h2>
            <p>Well done. Keep growing in God's Word.</p>
            <button class="primary-button" data-action="back-to-lessons">Back to Lessons</button>
          </div>`;
      }
         }    function renderExplorer() {
      const container=$("#explorer-list");
      if(!container)return;

      container.innerHTML=EXPLORER.map((item,index)=>`
        <div class="content-card">
          <span class="eyebrow">${escapeHTML(item.category)}</span>
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.description)}</p>
          <button class="secondary-button" data-action="open-explorer" data-index="${index}">Explore Topic</button>
        </div>
      `).join("");
    }

    function openExplorer(index) {
      const item=EXPLORER[index];
      const container=$("#explorer-detail");
      if(!item||!container)return;

      container.hidden=false;
      container.innerHTML=`
        <div class="panel">
          <h2>${escapeHTML(item.title)}</h2>
          <p>${escapeHTML(item.description)}</p>
          <p><strong>Related Scripture:</strong> ${escapeHTML(item.reference)}</p>
          <button class="primary-button" data-action="open-daily-reference" data-reference="${escapeHTML(item.reference)}">Read Scripture</button>
        </div>`;

      container.scrollIntoView({behavior:"smooth",block:"start"});
    }

    function renderTimeline() {
      const container=$("#timeline-list");
      if(!container)return;

      container.innerHTML=`
        <div class="timeline-container">
          ${TIMELINE.map((item,index)=>`
            <div class="timeline-item">
              <span class="eyebrow">EVENT ${index+1}</span>
              <h3>${escapeHTML(item[0])}</h3>
              <p>${escapeHTML(item[1])}</p>
              <p><strong>Scripture:</strong> ${escapeHTML(item[2])}</p>
              <button class="text-button" data-action="open-daily-reference" data-reference="${escapeHTML(item[2].split("-")[0].trim())}">Explore Scripture</button>
            </div>
          `).join("")}
        </div>`;
    }

    function renderCodex() {
      const container=$("#codex-list");
      if(!container)return;

      container.innerHTML=CODEX.map((item,index)=>`
        <div class="content-card">
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.description)}</p>
          <button class="secondary-button" data-action="open-codex" data-index="${index}">Learn More</button>
        </div>
      `).join("");
    }

    function openCodex(index) {
      const item=CODEX[index];
      const container=$("#codex-detail");
      if(!item||!container)return;

      container.hidden=false;
      container.innerHTML=`
        <div class="panel">
          <h2>${escapeHTML(item.title)}</h2>
          <p>${escapeHTML(item.description)}</p>
          <p>${escapeHTML(item.details)}</p>
        </div>`;

      container.scrollIntoView({behavior:"smooth",block:"start"});
    }

    function saveJournal() {
      const title=$("#journal-title");
      const reference=$("#journal-reference");
      const body=$("#journal-content");
      if(!title||!body)return;

      const t=title.value.trim();
      const c=body.value.trim();
      const r=reference?reference.value.trim():"";

      if(!t||!c) {
        alert("Please enter a title and your journal reflection.");
        return;
      }

      player.journal.unshift({
        title:t,
        reference:r,
        content:c,
        date:todayKey()
      });

      title.value="";
      body.value="";
      if(reference)reference.value="";

      savePlayer();
      awardXP(10,"Journal entry saved");
      renderJournal();
    }

    function renderJournal() {
      const container=$("#journal-list");
      if(!container)return;

      if(!player.journal.length) {
        container.innerHTML=`<p class="empty-message">Your journal is empty. Write your first reflection.</p>`;
        return;
      }

      container.innerHTML=player.journal.map((entry,index)=>`
        <div class="content-card">
          <span class="eyebrow">${escapeHTML(entry.date||"")}</span>
          <h3>${escapeHTML(entry.title)}</h3>
          ${entry.reference?`<p><strong>Scripture:</strong> ${escapeHTML(entry.reference)}</p>`:""}
          <p>${escapeHTML(entry.content).replace(/\n/g,"<br>")}</p>
          <button class="secondary-button" data-action="delete-journal" data-index="${index}">Delete Entry</button>
        </div>
      `).join("");
    }

    const ACHIEVEMENTS=[
      {id:"first_read",title:"First Steps",description:"Read your first Scripture passage.",test:()=>player.readChapters.length>=1},
      {id:"ten_reads",title:"Growing in the Word",description:"Read 10 Scripture references.",test:()=>player.readChapters.length>=10},
      {id:"first_lesson",title:"Eager Learner",description:"Complete your first lesson.",test:()=>player.completedLessons.length>=1},
      {id:"first_quiz",title:"Knowledge Check",description:"Complete your first lesson quiz.",test:()=>player.completedQuizzes.length>=1},
      {id:"first_journal",title:"Reflective Heart",description:"Write your first journal entry.",test:()=>player.journal.length>=1},
      {id:"ten_bookmarks",title:"Scripture Collector",description:"Save 10 bookmarks.",test:()=>player.bookmarks.length>=10},
      {id:"seven_day_streak",title:"Faithful and Steady",description:"Reach a 7-day study streak.",test:()=>player.streak>=7},
      {id:"level_five",title:"Growing Strong",description:"Reach Level 5.",test:()=>player.level>=5}
    ];

    function checkAchievements() {
      let changed=false;

      ACHIEVEMENTS.forEach(item=>{
        if(item.test()&&!player.achievements.includes(item.id)) {
          player.achievements.push(item.id);
          changed=true;
        }
      });

      if(changed)savePlayer();
    }

    function renderAchievements() {
      const container=$("#achievements-list");
      if(!container)return;

      checkAchievements();

      container.innerHTML=ACHIEVEMENTS.map(item=>{
        const unlocked=player.achievements.includes(item.id);
        return `
          <div class="content-card">
            <span class="eyebrow">${unlocked?"UNLOCKED":"LOCKED"}</span>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.description)}</p>
          </div>`;
      }).join("");
    }

    function loadSettings() {
      const input=$("#player-name");
      if(input)input.value=player.name;
    }

    function saveSettings() {
      const input=$("#player-name");
      if(!input)return;

      const name=input.value.trim();
      if(!name) {
        alert("Please enter a player name.");
        return;
      }

      player.name=name;
      savePlayer();
      updateDashboard();
      alert("Settings saved.");
    }

    function resetProgress() {
      if(!confirm("Are you sure you want to reset all Bible Quest progress? This cannot be undone."))return;

      player={
        ...DEFAULT_PLAYER,
        bookmarks:[],
        journal:[],
        completedLessons:[],
        completedQuizzes:[],
        completedDaily:[],
        readChapters:[],
        achievements:[]
      };

      savePlayer();
      currentBook="Genesis";
      currentChapter=1;
      currentReference="Genesis 1";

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
      loadSettings();
      navigate("dashboard");
      loadChapter("Genesis 1");
    }

    document.addEventListener("click",event=>{
      const nav=event.target.closest(".nav-link[data-view]");
      if(nav) {
        event.preventDefault();
        navigate(nav.dataset.view);
        return;
      }

      const go=event.target.closest("[data-go]");
      if(go) {
        navigate(go.dataset.go);
        return;
      }

      const settings=event.target.closest("#settings-button");
      if(settings) {
        navigate("settings");
        return;
      }

      const button=event.target.closest("[data-action]");
      if(!button)return;

      const action=button.dataset.action;
      const index=Number(button.dataset.index);

      switch(action) {
        case "bookmark-chapter":
          addBookmark(button.dataset.reference);
          break;

        case "open-bookmark": {
          const item=player.bookmarks[index];
          if(item) {
            navigate("bible");
            loadChapter(item.reference);
          }
          break;
        }

        case "remove-bookmark":
          if(player.bookmarks[index]) {
            player.bookmarks.splice(index,1);
            savePlayer();
            renderBookmarks();
            updateDashboard();
            renderAchievements();
          }
          break;

        case "open-daily-reference":
          if(button.dataset.reference) {
            navigate("bible");
            loadChapter(button.dataset.reference);
          }
          break;

        case "open-lesson":
          openLesson(index);
          break;

        case "start-quiz":
          startQuiz(index);
          break;

        case "answer-quiz":
          answerQuiz(button.dataset.index,Number(button.dataset.lesson));
          break;

        case "finish-lesson":
          finishLesson(index);
          break;

        case "back-to-lessons": {
          const detail=$("#lesson-detail");
          const quiz=$("#quiz-container");
          if(detail)detail.hidden=true;
          if(quiz)quiz.hidden=true;
          navigate("lessons");
          break;
        }

        case "open-explorer":
          openExplorer(index);
          break;

        case "open-codex":
          openCodex(index);
          break;

        case "delete-journal":
          if(player.journal[index]&&confirm("Delete this journal entry?")) {
            player.journal.splice(index,1);
            savePlayer();
            renderJournal();
            updateDashboard();
            renderAchievements();
          }
          break;
      }
    });

    const on=(selector,event,handler)=>{
      const element=$(selector);
      if(element)element.addEventListener(event,handler);
    };

    on("#load-chapter","click",()=>{
      const book=$("#bible-book");
      const chapter=$("#bible-chapter");
      if(!book||!chapter)return;
      currentBook=book.value;
      currentChapter=Number(chapter.value);
      loadChapter(getReference());
    });

    on("#bible-book","change",event=>{
      currentBook=event.target.value;
      currentChapter=1;
      populateChapters();
    });

    on("#bible-chapter","change",event=>{
      currentChapter=Number(event.target.value);
    });

    on("#bible-search-button","click",searchBible);

    on("#bible-search","keydown",event=>{
      if(event.key==="Enter") {
        event.preventDefault();
        searchBible();
      }
    });

    on("#previous-chapter","click",()=>changeChapter(-1));
    on("#next-chapter","click",()=>changeChapter(1));
    on("#complete-daily-study","click",completeDailyStudy);
    on("#save-journal","click",saveJournal);
    on("#save-settings","click",saveSettings);
    on("#reset-progress","click",resetProgress);

    on("#menu-toggle","click",()=>{
      const sidebar=$("#sidebar");
      if(sidebar)sidebar.classList.toggle("open");
    });

    function initialize() {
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
      loadSettings();
      navigate("dashboard");
      loadChapter("Genesis 1");
    }

    initialize();
  });
})();
