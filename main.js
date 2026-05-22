const chatHistory = document.getElementById('chat-history');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const quickBtns = document.querySelectorAll('.quick-btn');

const BOT_NAME = '日和甜點 Hiyori';

// Responses from the script
const RESPONSES = {
    welcome: `嗨！歡迎來到【日和甜點 Hiyori】🍰✨
這裡是用減糖配方包裹法式優雅的甜點空間。

💡 現在點選下方選單，可以更快速為您服務喔：
▫️ 想看今天有什麼甜點 👉 點擊【今日Menu】
▫️ 想訂購生日蛋糕/禮盒 👉 點擊【線上訂購】
▫️ 小編回覆時間：12:00-20:00（手工甜點製作中，若回覆較慢請見諒！）🌟`,

    menu: {
        text: `今天的甜點櫃非常精彩呢！😍

🍓 本季主打（草莓季限定）：
[草莓開心果法式塔] -$180
[經典法式千層] -$160
[伯爵茶戚風蛋糕 (4吋)] -$380

⚠️ 甜點皆為當日新鮮現做，數量有限，售完為止。
👇 快點擊下方按鈕預留，晚來就吃不到囉！`,
        img: './strawberry.png',
        cta: { text: '立刻預留今日甜點', action: 'reserve' }
    },

    order: `想帶走這份甜甜的幸福嗎？請選擇您的訂購類型：

📱 【當天內用/外帶預留】
請直接回覆：姓名 / 電話 / 預留品項與數量 / 預計取貨時間，小編看到會立刻幫您劃位/留單！

🎂 【生日蛋糕 / 節慶禮盒預購（需提前3天）】
請點擊專屬訂購官網，查看更多客製化款式與檔期：
👉 [https://hiyori-dessert.com/order]`,

    delivery: `📦 【取貨與配送說明】

📍 門市自取：
地址：台中市西區某某街 1 號（點擊看地圖）
取貨時間：13:00 - 19:00

🚚 黑貓低溫宅配（限部分品項）：
塔類、鮮奶油蛋糕因外觀容易損壞，僅限門市自取。
常溫瑪德蓮、達克瓦茲禮盒可宅配，運費 $160（滿 $2000 免運）。

宅配因物流狀況，無法指定『精準整點』送達，建議提早一天收件最保險喔！`,

    faq: `👩‍🍳 甜點大師的美味保存小秘密：

🍰 鮮奶油戚風/法式塔類： 務必冷藏！建議 2天內 食用完畢，塔皮口感最酥脆。

🍪 常溫燒菓子（瑪德蓮/費南雪）： 常溫可保存 5 天，享用前用烤箱 160°C 回烤 3 分鐘更好吃！

🌾 過敏原提示： 我們的甜點皆含有雞蛋、牛奶及麩質成分，部分品項含堅果，過敏者請斟酌挑選唷。`,

    strawberry_secret: {
        text: `嗨！這是妳引頸期盼的草莓季限定菜單與秘密配方細節 ✨
我們採用的是苗栗大湖直送的「雪兔白草莓」搭配義大利產開心果醬，口感層次豐富。

點擊下方連結查看詳細開賣時間與預約：
👉 [https://hiyori-dessert.com/strawberry-special]`,
        img: './strawberry.png'
    }
};

function addMessage(text, side = 'bot', image = null, cta = null) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message');
    msgDiv.classList.add(side === 'bot' ? 'bot-msg' : 'user-msg');
    
    // Replace newlines with <br>
    let formattedText = text.replace(/\n/g, '<br>');
    msgDiv.innerHTML = `<div>${formattedText}</div>`;

    if (image) {
        const img = document.createElement('img');
        img.src = image;
        img.classList.add('msg-image');
        msgDiv.appendChild(img);
    }

    if (cta) {
        const link = document.createElement('a');
        link.href = '#';
        link.textContent = cta.text;
        link.classList.add('msg-cta');
        link.onclick = (e) => {
            e.preventDefault();
            handleAction(cta.action);
        };
        msgDiv.appendChild(link);
    }

    chatHistory.appendChild(msgDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function handleAction(action) {
    switch (action) {
        case 'menu':
            addMessage('我想看今日Menu', 'user');
            setTimeout(() => addMessage(RESPONSES.menu.text, 'bot', RESPONSES.menu.img, RESPONSES.menu.cta), 500);
            break;
        case 'order':
            addMessage('我想訂購甜點', 'user');
            setTimeout(() => addMessage(RESPONSES.order, 'bot'), 500);
            break;
        case 'delivery':
            addMessage('有配送服務嗎？', 'user');
            setTimeout(() => addMessage(RESPONSES.delivery, 'bot'), 500);
            break;
        case 'faq':
            addMessage('甜點可以放多久？', 'user');
            setTimeout(() => addMessage(RESPONSES.faq, 'bot'), 500);
            break;
        case 'reserve':
            addMessage('我想預留今日甜點', 'user');
            setTimeout(() => addMessage("沒問題！請輸入：\n姓名 / 電話 / 預留品項與數量 / 預計取貨時間\n\n小編收到會立刻幫您留單喔！", 'bot'), 500);
            break;
    }
}

function handleUserInput() {
    const text = userInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    userInput.value = '';

    setTimeout(() => {
        if (text.includes('草莓')) {
            addMessage(RESPONSES.strawberry_secret.text, 'bot', RESPONSES.strawberry_secret.img);
        } else if (text.includes('Menu') || text.includes('菜單') || text.includes('口味')) {
            addMessage(RESPONSES.menu.text, 'bot', RESPONSES.menu.img, RESPONSES.menu.cta);
        } else if (text.includes('訂購') || text.includes('買') || text.includes('蛋糕')) {
            addMessage(RESPONSES.order, 'bot');
        } else if (text.includes('外送') || text.includes('拿') || text.includes('宅配')) {
            addMessage(RESPONSES.delivery, 'bot');
        } else if (text.includes('多久') || text.includes('保存') || text.includes('過敏')) {
            addMessage(RESPONSES.faq, 'bot');
        } else {
            addMessage("收到您的訊息了！小編正在製作手工甜點中，會盡快回覆您唷。🍰\n（您可以先點選下方選單快速查詢常見問題）", 'bot');
        }
    }, 800);
}

// Event Listeners
sendBtn.addEventListener('click', handleUserInput);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleUserInput();
});

quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        handleAction(btn.dataset.action);
    });
});

// Initial greeting
window.onload = () => {
    setTimeout(() => addMessage(RESPONSES.welcome, 'bot'), 500);
};
