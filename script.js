
// BIBLE QUEST - MAIN JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    console.log("Bible Quest successfully loaded!");

    let player = {
        xp: 0,
        level: 1,
        completedQuests: 0
    };

    function savePlayer() {
        localStorage.setItem(
            "bibleQuestPlayer",
            JSON.stringify(player)
        );
    }

    function loadPlayer() {
        const savedData = localStorage.getItem(
            "bibleQuestPlayer"
        );

        if (savedData) {
            player = JSON.parse(savedData);
        }
    }

    function addXP(amount) {
        player.xp += amount;

        if (player.xp >= 100) {
            player.level++;
            player.xp -= 100;
        }

        savePlayer();
    }

    loadPlayer();

    console.log("Welcome to Bible Quest!");
    console.log("Player Level:", player.level);
    console.log("Player XP:", player.xp);
    
function updatePlayerStatus() {
    document.getElementById("player-level").textContent = player.level;

    document.getElementById("player-xp").textContent =
        player.xp + " / 100 XP";

    document.getElementById("xp-progress").style.width =
        player.xp + "%";

    document.getElementById("quests-completed").textContent =
        player.completedQuests;
}

updatePlayerStatus();


// DAILY QUEST REWARDS

const questRewards = {
    read: 20,
    learn: 15,
    reflect: 15
};

const today = new Date();
const todayKey = today.getFullYear() + "-" +
    (today.getMonth() + 1) + "-" +
    today.getDate();

if (!Array.isArray(player.completedToday)) {
    player.completedToday = [];
}

if (player.questDate !== todayKey) {
    player.completedToday = [];
    player.questDate = todayKey;
    savePlayer();
}

window.completeQuest = function(questId) {
    if (!(questId in questRewards)) return;

    if (player.completedToday.includes(questId)) {
        return;
    }

    player.completedToday.push(questId);
    player.completedQuests++;

    addXP(questRewards[questId]);

    updatePlayerStatus();

    const button = document.querySelector(
        'button[onclick="completeQuest(\'' + questId + '\')"]'
    );

    if (button) {
        button.textContent = "Completed ✓";
        button.disabled = true;
    }
};

// Restore completed quest buttons
document.querySelectorAll(".quest-card button").forEach(button => {
    const match = button.getAttribute("onclick").match(/'([^']+)'/);

    if (match && player.completedToday.includes(match[1])) {
        button.textContent = "Completed ✓";
        button.disabled = true;
    }
});

updatePlayerStatus();

});
