/**
 * Snake Monopoly
 * Game Engine
 * Version 0.1.0
 */

export default class Game {

    constructor() {

        this.version = "0.1.0";

        this.started = false;

        this.players = [];

        this.currentPlayer = 0;

        this.logElement = document.getElementById("log");

    }

    init() {

        this.writeLog("🎮 Snake Monopoly запущена");

        this.writeLog("Версия " + this.version);

        this.bindEvents();

    }

    bindEvents() {

        const newGameButton =
            document.getElementById("new-game-btn");

        if (newGameButton) {

            newGameButton.addEventListener(
                "click",
                () => this.newGame()
            );

        }

        const rollButton =
            document.getElementById("roll-btn");

        if (rollButton) {

            rollButton.addEventListener(
                "click",
                () => this.rollDice()
            );

        }

    }

    newGame() {

        this.started = true;

        this.players = [];

        this.currentPlayer = 0;

        this.writeLog("");

        this.writeLog("━━━━━━━━━━━━━━━━━━━━");

        this.writeLog("🟢 Новая игра");

        this.writeLog("Ожидание настройки игроков...");

    }

    rollDice() {

        if (!this.started) {

            this.writeLog("⚠ Сначала начните новую игру.");

            return;

        }

        this.writeLog("🎲 Бросок кубиков пока не реализован.");

    }

    writeLog(text) {

        if (!this.logElement) return;

        const row =
            document.createElement("div");

        row.className = "log-entry";

        row.textContent = text;

        this.logElement.prepend(row);

    }

}