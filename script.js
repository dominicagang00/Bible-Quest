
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


});
