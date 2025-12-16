// 1. ASOSIY RO'YXAT (O'zgarmas ma'lumot)
const originalNames = [
    "Akbarov Kamronbek Oybek O‘G‘Li",
    "Axrorova Madina Anvar Qizi",
    "Azizqulova Shaydo Ramziddinovna",
    "Hamidova Gavhar Orifjon qizi",
    "Hasanov Istam Ilyos O‘G‘Li",
    "Ismatullayev Ismoil Isroil o‘g‘li",
    "Izzatullayev Mirziyo Yoqubjon O'g'li",
    "Ishmurodov Oybekjon Otabekovich",
    "Keldiyorov Kamronbek Nurbekovich",
    "Mansurov Umidjon Mirjon O'g'li",
    "Manyapova Dinara Rinatovna",
    "Namozova Asal Olmosovna",
    "Ne'matullayeva Durdona Sherali Qizi",
    "Noridinov Murodbek Namoz o'g'li",
    "Normurotov Jur'at Bekmurodovich",
    "Norqulova Begoyim Navro’Z Qizi",
    "Orolov Sobidjon Tojimalik O`G`Li",
    "Ochilova Munisa Muxiddin qizi",
    "Radjabov Muslimbek Rustamovich",
    "Rozimurodov Quvonchbek Asliddin O‘G‘Li",
    "Safarova Dilnura Nurali Qizi",
    "Samadova Saodat Sohib qizi",
    "Sobirova Barchinoy Avaz qizi",
    "Temirova Umida Xusanovna",
    "Toshpulatova Malika Alisher qizi",
    "Turdiyev Ulug’Bek Nodirbek O’Gli",
    "Xakimova Xonzodabegim Otabekovna",
    "Xasanov Temurbek Alisher o`g`li",
    "Yo'ldoshev Firdavs Ismatullayevich",
    "Shavkatov Behruz Bekzodovich",
    "Shokirova Kumush Sharifovna"
];

// 2. JORIY RO'YXAT va CHIQIB KETGANLAR ro'yxati
let currentNames = [...originalNames]; // Har bir aylanishda ishlatiladigan ro'yxat
let removedNames = []; // Bir martalik tushgan ismlar shu yerda saqlanadi

// Ranglarni dinamik generatsiya qilish funksiyasi
const generateColors = (count) => {
    const generatedColors = [];
    for(let i=0; i<count; i++) {
        const hue = Math.floor((i * 360) / count); 
        generatedColors.push(`hsl(${hue}, 80%, 50%)`);
    }
    return generatedColors;
};

let currentColors = generateColors(currentNames.length);


function drawWheel() {
    const canvas = document.getElementById('wheelCanvas');
    const ctx = canvas.getContext('2d');
    const radius = canvas.width / 2;
    // Ro'yxatdagi ismlar soniga qarab burchakni hisoblash
    const sliceAngle = (2 * Math.PI) / currentNames.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    currentColors = generateColors(currentNames.length); 

    currentNames.forEach((name, index) => {
        const startAngle = index * sliceAngle;
        const endAngle = (index + 1) * sliceAngle;

        // 1. Dilimni chizish
        ctx.beginPath();
        ctx.moveTo(radius, radius);
        ctx.arc(radius, radius, radius, startAngle, endAngle);
        ctx.fillStyle = currentColors[index];
        ctx.fill();

        // 2. Chegarani chizish
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1;
        ctx.stroke();

        // 3. Matnni yozish
        ctx.save();
        ctx.translate(radius, radius);
        ctx.rotate(startAngle + sliceAngle / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#fff";
        ctx.font = "bold 13px Arial";
        
        // Ismni qisqartirish
        const parts = name.split(' ');
        const displayName = parts[0] + ' ' + (parts[1] ? parts[1].charAt(0) + '.' : '');
        ctx.fillText(displayName, radius - 20, 5);
        ctx.restore();
    });
}

let currentRotation = 0;

function spinWheel() {
    const spinBtn = document.getElementById('spinBtn');
    if (spinBtn.disabled) return;
    spinBtn.disabled = true;

    // Har yangi aylanishdan oldin ro'yxatni tiklash (agar butun ro'yxat tugamagan bo'lsa)
    if (currentNames.length === 0) {
        // Hamma ism tushgan bo'lsa, ro'yxatni to'liq tiklaymiz
        currentNames = [...originalNames];
        removedNames = [];
        drawWheel(); // Charxni 31 ta ism bilan qayta chizish
        console.log("Ro'yxat to'liq qayta tiklandi.");
    }
    
    // 1. G'olibni oldindan aniqlash
    const winnerIndex = Math.floor(Math.random() * currentNames.length);
    const winnerName = currentNames[winnerIndex];
    
    // 2. Matematik hisob-kitob (O'zgarmagan)
    const sliceDeg = 360 / currentNames.length;
    const offset = 270; 
    const targetAngle = offset - (winnerIndex * sliceDeg) - (sliceDeg / 2);

    const extraSpins = 360 * 10;
    
    let newRotation = currentRotation + extraSpins + (targetAngle - (currentRotation % 360));
    
    if (newRotation < currentRotation) {
        newRotation += 360;
    }
    
    // Burilish
    const canvas = document.getElementById('wheelCanvas');
    const duration = 5000;
    
    canvas.style.transition = `transform ${duration}ms cubic-bezier(0.1, 0.7, 0.1, 1)`;
    canvas.style.transform = `rotate(${newRotation}deg)`;

    // 3. Aylanish tugagach natijani chiqarish
    setTimeout(() => {
        showResult(winnerName);
        
        // **MUHIM QISM: G'olibni "Zaxira" ga olish (joriy ro'yxatdan o'chirish)**
        removeWinnerFromCurrentList(winnerIndex, winnerName);
        
        spinBtn.disabled = false;
        currentRotation = newRotation;
    }, duration);
}

function removeWinnerFromCurrentList(index, name) {
    // 1. Zaxiraga o'tkazamiz
    removedNames.push(name);
    
    // 2. Joriy ro'yxatdan o'chiramiz
    currentNames.splice(index, 1); 
    
    // 3. O'chirilgandan so'ng charxni qolgan ismlar bilan qayta chizamiz
    drawWheel(); 
}

function showResult(fullName) {
    document.getElementById('fullWinnerName').textContent = fullName;
    document.getElementById('winnerModal').style.display = 'flex';

    confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
    });
}

// Hodisalar
document.getElementById('spinBtn').addEventListener('click', spinWheel);
document.getElementById('closeBtn').addEventListener('click', () => {
    document.getElementById('winnerModal').style.display = 'none';
});

// Chizish
drawWheel();