const rarityRates = [
    { rarity: "N", rate: 50 },
    { rarity: "R", rate: 30 },
    { rarity: "SR", rate: 15 },
    { rarity: "SSR", rate: 4 },
    { rarity: "UR", rate: 1 }
];

const trains = {
    N: [
        { name: "6000系", image: "images/6000.png" },
        { name: "30000系 スマイルトレイン", image: "images/30000.png" },
        { name: "20000系", image: "images/20000.png" }
    ],

    R: [
        { name: "2000系", image: "images/2000.png" },
        { name: "10000系 ニューレッドアロー", image: "images/10000.png" }
    ],

    SR: [
        { name: "40000系", image: "images/40000.png" },
        { name: "001系 Laview", image: "images/001.png" },
        { name: "2000系 昭和100年 デハ5560形塗装", image: "images/showa.png" },
        { name: "6000系 1次車(トプナン銀6)", image: "images/gin6.png" }
    ],

    SSR: [
        { name: "10000系 レッドアロークラシック", image: "images/clare.png" }
    ],

    UR: [
        { name: "30000系 飯能信用金庫つながりす号", image: "images/tsunagarisu.png" }
    ]
};

const gachaButton = document.getElementById("gachaButton");
const result = document.getElementById("result");
const trainImage = document.getElementById("trainImage");
const trainName = document.getElementById("trainName");

const wait = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

gachaButton.addEventListener("click", async () => {

    // 連打防止
    gachaButton.disabled = true;

    const random = Math.random() * 100;
    let total = 0;
    let selectedRarity = "";

    for (const item of rarityRates) {
        total += item.rate;

        if (random < total) {
            selectedRarity = item.rarity;
            break;
        }
    }

    // 前回の結果を隠す
    trainImage.style.visibility = "hidden";
    trainName.textContent = "";

    result.style.color = "black";
    result.textContent = "抽選中...";

    // 抽選中の揺れ＋光
    const drawingEffect = result.animate(
        [
            {
                transform: "translateX(-4px) scale(1)",
                textShadow: "0 0 5px white"
            },
            {
                transform: "translateX(4px) scale(1.08)",
                textShadow: "0 0 15px yellow, 0 0 25px orange"
            },
            {
                transform: "translateX(-4px) scale(1)",
                textShadow: "0 0 5px white"
            }
        ],
        {
            duration: 300,
            iterations: Infinity,
            easing: "ease-in-out"
        }
    );

    // レア度ごとの待ち時間
    const delays = {
        N: 300,
        R: 700,
        SR: 1300,
        SSR: 2000,
        UR: 3000
    };

    await wait(delays[selectedRarity]);

    drawingEffect.cancel();
    result.style.transform = "";
    result.style.textShadow = "";

    // レア度を表示
    result.textContent = selectedRarity;

    if (selectedRarity === "N") {
        result.style.color = "gray";
    } else if (selectedRarity === "R") {
        result.style.color = "blue";
    } else if (selectedRarity === "SR") {
        result.style.color = "purple";
    } else if (selectedRarity === "SSR") {
        result.style.color = "goldenrod";
    } else if (selectedRarity === "UR") {
        result.style.color = "red";
    }

    // そのレア度の車両からランダム抽選
    const candidates = trains[selectedRarity];

    if (candidates.length > 0) {

        const randomIndex = Math.floor(Math.random() * candidates.length);

        const selectedTrain = candidates[randomIndex];

        trainImage.src = selectedTrain.image;
        trainName.textContent = selectedTrain.name;

        trainImage.style.visibility = "visible";

        // レア度によって画像演出を変える
        let size = 1.15;
        let duration = 500;

        if (selectedRarity === "R") {
            size = 1.2;
            duration = 600;
        }

        if (selectedRarity === "SR") {
            size = 1.3;
            duration = 800;
        }

        if (selectedRarity === "SSR") {
            size = 1.4;
            duration = 1000;
        }

        if (selectedRarity === "UR") {
            size = 1.6;
            duration = 1300;
        }

        trainImage.animate(
            [
                {
                    transform: "scale(0)",
                    opacity: 0
                },
                {
                    transform: `scale(${size})`,
                    opacity: 1
                },
                {
                    transform: "scale(1)",
                    opacity: 1
                }
            ],
            {
                duration: duration,
                easing: "ease-out"
            }
        );
    }

    // またガチャを押せるようにする
    gachaButton.disabled = false;
});