class Area {
    constructor(id, min, max, unit, payout) {
        this.id = id;
        this.box = document.getElementById(id);
        this.wager = 0;
        this.min = min;
        this.max = max;
        this.unit = unit;
        if (this.box === null) {
            console.error("could not find element: " + id);
        }
        this.payout = payout;

        const activate = () => {
            const hoverValue = this.box.dataset.hoverValue;
            if (hoverValue == null || hoverValue == NaN) return;
            this.box.getElementsByTagName("tspan")[0].innerHTML = hoverValue;
            this.box.classList.add("result-correct");
        }
        const deactivate = () => {
            this.box.getElementsByTagName("tspan")[0].innerHTML = this.wager;
            this.box.classList.remove("result-correct");
        }

        this.box.addEventListener("mouseenter", activate);
        this.box.addEventListener("mouseleave", deactivate);
        this.box.addEventListener("touchstart", () => {
            activate();
        }, { passive: true });

        this.box.addEventListener("touchend", () => {
            deactivate();
        });

        this.box.addEventListener("touchcancel", () => {
            deactivate();
        });
    }

    setWager(amount) {
        this.wager = amount;
        this.box.getElementsByTagName("tspan")[0].innerHTML = amount;
        if (amount == 0) {
            this.box.style = "display: none;";
        } else {
            this.box.style = "display: block;";
        }
    }

    clearHoverable() {
        this.box.dataset.hoverValue = null;
    }

    setHoverable(value) {
        this.box.dataset.hoverValue = value;
    }
}

const areas = [
    new Area("any-seven", 10, 1000, 5, (d1, d2, wager) => {
        if (d1 + d2 == 7) {
            return 4 * wager;
        }
        return -1 * wager;
    } ),
    new Area("any-crap", 10, 400, 5, (d1, d2, wager) => {
        if (d1 + d2 == 2 || d1 + d2 == 3 || d1 + d2 == 12) {
            return 7.5 * wager;
        }
        return -1 * wager;
    } ),
    new Area("hard-6", 10, 400, 5, (d1, d2, wager) => {
        if (d1 + d2 == 6 && d1 == d2) {
            return 9.5 * wager;
        } else if (d1 + d2 == 6 || d1 + d2 == 7) {
            return -1 * wager;
        }
        return 0;
    } ),
    new Area("hard-8", 10, 400, 5, (d1, d2, wager) => {
        if (d1 + d2 == 8 && d1 == d2) {
            return 9.5 * wager;
        } else if (d1 + d2 == 8 || d1 + d2 == 7) {
            return -1 * wager;
        }
        return 0;
    } ),
    new Area("hard-4", 10, 600, 5, (d1, d2, wager) => {
        if (d1 + d2 == 4 && d1 == d2) {
            return 7.5 * wager;
        } else if (d1 + d2 == 4 || d1 + d2 == 7) {
            return -1 * wager;
        }
        return 0;
    } ),
    new Area("hard-10", 10, 600, 5, (d1, d2, wager) => {
        if (d1 + d2 == 10 && d1 == d2) {
            return 7.5 * wager;
        } else if (d1 + d2 == 10 || d1 + d2 == 7) {
            return -1 * wager;
        }
        return 0;
    } ),
    new Area("hh-11", 25, 400, 25, (d1, d2, wager) => {
        if (d1 + d2 == 2 || d1 + d2 == 12 || d1 + d2 == 11) {
            return 145 * wager / 25;
        } else if (d1 + d2 == 3) {
            return 60 * wager / 25;
        }
        return -1 * wager;
    } ),
    new Area("hh-3", 25, 400, 25, (d1, d2, wager) => {
        if (d1 + d2 == 2 || d1 + d2 == 12 || d1 + d2 == 3) {
            return 145 * wager / 25;
        } else if (d1 + d2 == 11) {
            return 60 * wager / 25;
        }
        return -1 * wager;
    } ),
    new Area("hh-12", 25, 400, 25, (d1, d2, wager) => {
        if (d1 + d2 == 12) {
            return 315 * wager / 25;
        } else if (d1 + d2 == 2) {
            return 145 * wager / 25;
        } else if (d1 + d2 == 11 || d1 + d2 == 3) {
            return 60 * wager / 25;
        }
        return -1 * wager;
    } ),
    new Area("hh-2", 25, 400, 25, (d1, d2, wager) => {
        if (d1 + d2 == 2) {
            return 315 * wager / 25;
        } else if (d1 + d2 == 12) {
            return 145 * wager / 25;
        } else if (d1 + d2 == 11 || d1 + d2 == 3) {
            return 60 * wager / 25;
        }
        return -1 * wager;
    } ),
    new Area("crap-12", 5, 100, 5, (d1, d2, wager) => {
        if (d1 + d2 == 12) {
            return 33 * wager;
        }
        return -1 * wager;
    } ),
    new Area("crap-2", 5, 100, 5, (d1, d2, wager) => {
        if (d1 + d2 == 2) {
            return 33 * wager;
        }
        return -1 * wager;
    } ),
    new Area("crap-11", 5, 100, 5, (d1, d2, wager) => {
        if (d1 + d2 == 11) {
            return 16 * wager;
        }
        return -1 * wager;
    } ),
    new Area("crap-3", 5, 100, 5, (d1, d2, wager) => {
        if (d1 + d2 == 3) {
            return 16 * wager;
        }
        return -1 * wager;
    } ),
    new Area("horn", 20, 400, 20, (d1, d2, wager) => {
        if (d1 + d2 == 2 || d1 + d2 == 12) {
            return 150 * wager / 20;
        } else if (d1 + d2 == 3 || d1 + d2 == 11) {
            return 65 * wager / 20;
        }
        return -1 * wager;
    } ),
];

function randomDivisible(min, max, x) {
    const start = Math.ceil(min / x) * x;
    const end = Math.floor(max / x) * x;

    if (start > end) return null;

    const count = ((end - start) / x) + 1;
    const index = Math.floor(Math.random() * count);

    return start + index * x;
}

const D1 = document.getElementById("D1");
const D2 = document.getElementById("D2");
let D1Value = 1;
let D2Value = 1;

const IDS = [
    "ONE",
    "TWO",
    "THREE",
    "FOUR",
    "FIVE",
    "SIX",
];

function setDiceElement(element, value) {
    for (let i = 0; i < 6; i++) {
        const die = element.getElementById(IDS[i]);
        if (i + 1 == value) {
            die.style = "display: block;";
        } else {
            die.style = "display: none;";
        }
    }
}

function setDice(d1, d2) {
    setDiceElement(D1, d1);
    D1Value = d1;
    setDiceElement(D2, d2);
    D2Value = d2;
}

function rollDice() {
    const d1 = randomDivisible(1, 6, 1);
    const d2 = randomDivisible(1, 6, 1);
    setDice(d1, d2);
    return {d1, d2};
}

function calcPayout(d1, d2) {
    let sum = 0;
    areas.forEach(area => {
        const payout = area.payout(d1, d2, area.wager);
        console.log(`${area.id}: ${payout}`);
        sum += payout;
    });
    return sum;
}

function addCardListeners(card) {
    const slider = card.querySelector("#card-slider");
    const value = card.querySelector("#card-slider-value");
    const state = card.querySelector("#card-state");

    card.addEventListener("click", (e) => {
        // prevent slider dragging from toggling card
        if (e.target === slider) return;
        card.classList.toggle("enabled");
        state.textContent = card.classList.contains("enabled") ? "On" : "Off";
        reset();
    });

    // update displayed value
    slider.addEventListener("input", () => {
        value.textContent = slider.value;
        reset();
    });
}

const settingsContainer = document.getElementById("area-toggles");

function addSettingsSlider(id, min, max, start, step, on) {
    // <div class="toggle-card" id="two-crap">
    //     <div class="card-header">
    //         <span class="card-title">Two Crap</span>
    //         <span class="state" id="card-state">Off</span>
    //     </div>
    //     <div class="slider-wrap">
    //         <label for="card-slider">Max bet</label>
    //         <input type="range" min="5" max="100" step="5" value="5" id="card-slider">
    //         <span class="slider-value" id="card-slider-value">5</span>
    //     </div>
    // </div>

    const name = Names[id];
    if (name == null) {
        return;
    }


    const card = document.createElement("div");
    card.className = "toggle-card";
    card.id = id;
    settingsContainer.appendChild(card);

    const header = document.createElement("div");
    header.className = "card-header";
    card.appendChild(header);

    const title = document.createElement("span");
    title.className = "card-title";
    title.innerHTML = name;
    header.appendChild(title);

    const state = document.createElement("span");
    state.className = "state";
    state.id = "card-state";
    state.innerHTML = on ? "On" : "Off";
    if (on) card.classList.add("enabled");
    header.appendChild(state);
    
    const sliderWrap = document.createElement("div");
    sliderWrap.className = "slider-wrap";
    card.appendChild(sliderWrap);

    const label = document.createElement("label");
    label.for = "card-slider";
    label.innerHTML = "Max bet";
    sliderWrap.appendChild(label);

    const input = document.createElement("input");
    input.id = "card-slider";
    input.type = "range";
    input.min = min;
    input.max = max;
    input.step = step;
    input.value = start;
    sliderWrap.appendChild(input);

    const value = document.createElement("span");
    value.className = "slider-value";
    value.id = "card-slider-value";
    value.innerHTML = start;
    sliderWrap.appendChild(value);

    addCardListeners(card);
    return card;
}

for (const card of document.getElementsByClassName("toggle-card")) {
    addCardListeners(card);
};

const Names = {
    "any-seven": "Any Seven",
    "any-crap": "Any Crap",
    "crap-11": "Crap 11",
    "crap-12": "Crap 12",
    "crap-2": "Crap 2",
    "crap-3": "Crap 3",
    "horn": "Horn",
    "hh-2": "Horn High 2",
    "hh-3": "Horn High 3",
    "hh-11": "Horn High 11",
    "hh-12": "Horn High 12",
    // "hard-4": "Hard 4",
    // "hard-6": "Hard 6",
    // "hard-8": "Hard 8",
    // "hard-10": "Hard 10",
}

const horns = document.getElementById("horns");
const hardways = document.getElementById("hardways");
horns.addEventListener("click", reset);
hardways.addEventListener("click", reset);

let settings = {};

areas.forEach(area => {
    const card = addSettingsSlider(area.id, area.min, area.max, area.min, area.unit, false);
    settings[area.id] = card;
});

function reset() {
    if (showingResult) {
        submitButton.click();
    }
    areas.forEach(area => area.setWager(0));
    if (horns.checked) {
        const results = [2, 3, 11, 12];
        const result = results[randomDivisible(0,3,1)];
        if (result % 2 == 0) {
            setDice(result / 2, result / 2);
        } else {
            const even = result - 1;
            setDice(even / 2, even / 2 + 1);
        }

        areas.forEach(area => {
            const card = settings[area.id];
            if (card == null) return;

            const enabled = card.classList.contains("enabled");
            if (!enabled) return;

            const slider = card.querySelector("#card-slider");
            const max = slider.value;
            if (max == null) {
                console.error("value is null");
            }

            const wager = randomDivisible(area.min, max, area.unit);
            area.setWager(wager);
        });
    } else if (hardways.checked) {
        const result = randomDivisible(4, 10, 2);
        console.log(result)
        const area = areas.filter((area) => area.id == "hard-" + result)[0];
        console.log(area);
        const wager = randomDivisible(area.min, area.max, area.unit);
        setDice(result / 2, result / 2);
        area.setWager(wager);
    }
}

document.getElementById("payout-bar")
let showingResult = false;
const submitButton = document.getElementById("submit-button");
const payoutInput = document.getElementById("payout-input");
const payoutBar = document.getElementById("payout-bar");

payoutBar.addEventListener("submit", (e) => {
    e.preventDefault();
    submitButton.click();
});

submitButton.addEventListener("click", () => {
    if (!showingResult) {
        showingResult = true;
        submitButton.innerText = "Continue";
        const value = payoutInput.value;
        const correct = calcPayout(D1Value, D2Value);
        if (value == correct) {
            payoutInput.classList.add("result-correct");
        } else {
            payoutInput.classList.add("result-incorrect");
        }
        payoutInput.classList.add("result-disabled");
        payoutInput.value = correct;

        areas.forEach((area) => {
            const payout = area.payout(D1Value, D2Value, area.wager);
            area.setHoverable(payout);
        });

    } else {
        showingResult = false;
        payoutInput.classList.remove("result-disabled");
        payoutInput.classList.remove("result-correct");
        payoutInput.classList.remove("result-incorrect");
        payoutInput.value = null;
        submitButton.innerText = "Submit";
        areas.forEach((area) => area.clearHoverable());
        reset();
    }

});

reset();
