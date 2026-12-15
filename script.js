
// BIBLE QUEST - MAIN JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    console.log("Bible Quest successfully loaded!");

    let player = {
        xp: 0,
        level: 1,
        completedQuests: 0
    };

    function savePlayer() {
        localStorage.setItem("bibleQuestPlayer", JSON.stringify(player));
    }

    function loadPlayer() {
        const savedData = localStorage.getItem("bibleQuestPlayer");

        if (savedData) {
            player = JSON.parse(savedData);
        }
    }

    function showLevelUp() {
        const popup = document.getElementById("level-up-popup");
        const levelText = document.getElementById("new-level");

        if (!popup || !levelText) return;

        levelText.textContent = player.level;
        popup.classList.add("show");

        createDivineParticles();
    }

    function createDivineParticles() {
        for (let i = 0; i < 25; i++) {
            const particle = document.createElement("div");
            particle.className = "divine-particle";

            const angle = Math.random() * Math.PI * 2;
            const distance = 80 + Math.random() * 120;

            particle.style.setProperty("--x", Math.cos(angle) * distance + "px");
            particle.style.setProperty("--y", Math.sin(angle) * distance + "px");

            particle.style.left = "50%";
            particle.style.top = "50%";

            document.body.appendChild(particle);

            setTimeout(() => particle.remove(), 1000);
        }
    }

    window.closeLevelUp = function () {
        const popup = document.getElementById("level-up-popup");

        if (popup) {
            popup.classList.remove("show");
        }
    };

    function addXP(amount) {
        player.xp += amount;

        while (player.xp >= 100) {
            player.level++;
            player.xp -= 100;
            showLevelUp();
        }

        savePlayer();
        updatePlayerStatus();
    }

    loadPlayer();

    if (!Array.isArray(player.completedToday)) {
        player.completedToday = [];
    }

    const questRewards = {
        read: 20,
        learn: 15,
        reflect: 15
    };

    const today = new Date();

    const todayKey = today.getFullYear() + "-" +
        (today.getMonth() + 1) + "-" +
        today.getDate();

    if (player.questDate !== todayKey) {
        player.completedToday = [];
        player.questDate = todayKey;
        savePlayer();
    }

    function updatePlayerStatus() {
        document.getElementById("player-level").textContent = player.level;

        document.getElementById("player-xp").textContent =
            player.xp + " / 100 XP";

        document.getElementById("xp-progress").style.width =
            player.xp + "%";

        document.getElementById("quests-completed").textContent =
            player.completedQuests;
    }

    window.completeQuest = function (questId) {
        if (!(questId in questRewards)) return;

        if (player.completedToday.includes(questId)) return;

        player.completedToday.push(questId);
        player.completedQuests++;

        addXP(questRewards[questId]);
        savePlayer();

        const button = document.querySelector(
            'button[onclick="completeQuest(\'' + questId + '\')"]'
        );

        if (button) {
            button.textContent = "Completed ✓";
            button.disabled = true;
        }
    };
    const testButton = document.getElementById("test-xp-button");

if (testButton) {
    testButton.addEventListener("click", function () {
        addXP(50);
    });
}

    document.querySelectorAll(".quest-card button").forEach(button => {
        const onclick = button.getAttribute("onclick");

        if (!onclick) return;

        const match = onclick.match(/'([^']+)'/);

        if (match && player.completedToday.includes(match[1])) {
            button.textContent = "Completed ✓";
            button.disabled = true;
        }
    });

    updatePlayerStatus();

});
