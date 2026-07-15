// ==========================================
// 1. 初始化預設假資料 (FR-01, FR-03, FR-04, FR-08)
// ==========================================

// 預設的 3-5 位假學生名片及匿名評語 (FR-03, FR-04, NFR-01)
const studentsData = {
    stu_01: {
        codename: "資工系 藍色小精靈 (匿名)",
        avatar: "🧞‍♂️",
        skills: ["#會寫網頁", "#擅長Python", "#熟悉Tailwind"],
        intro: "希望能找到好溝通、會主動分配報告進度的神隊友！",
        rating: 4.8,
        reviews: [
            { rating: 5, content: "程式碼寫得超快，幾乎一個人搞定前端，神隊友！" },
            { rating: 4.5, content: "很準時交差，溝通非常理性客氣。" }
        ]
    },
    stu_02: {
        codename: "企管系 大眼仔 (匿名)",
        avatar: "👁️",
        skills: ["#PPT排版極美", "#擅長報告控時", "#文獻收集"],
        intro: "分組討厭拖拖拉拉的人，大家一起提早做完開心過期末。",
        rating: 4.5,
        reviews: [
            { rating: 5, content: "簡報排版精美到教授讚不絕口！上台報告也超穩。" },
            { rating: 4, content: "對美感要求很高，跟著他做報告學到很多。" }
        ]
    },
    stu_03: {
        codename: "英文系 消失的房客 (匿名)",
        avatar: "👻",
        skills: ["#會做英文翻譯", "#基本文書處理"],
        intro: "希望大家能和平相處，一起順利拿到學分就好～",
        rating: 2.2, // 歷史雷組員預警 (FR-04)
        reviews: [
            { rating: 1, content: "期末報告前一天突然退群組直接消失，打電話也不接，超級大雷包！" },
            { rating: 2, content: "分配的工作一直拖延，做出來的英文翻譯整篇都是機翻，慘不忍睹。" },
            { rating: 3.5, content: "人蠻好相處的，但真的太少回覆訊息了，好焦慮。" }
        ]
    }
};

// 預設的招募卡片假資料列表 (FR-01, FR-02, FR-08)
let recruitCards = [
    {
        id: "card_1",
        courseName: "系統分析與設計",
        reportTopic: "面向校內課程之組員尋找與合作評價模擬系統",
        demandTags: ["#徵前端排版", "#徵網頁開發", "#擅長報告者"],
        status: "徵募中", // 招募狀態 (FR-02)
        initiatorId: "stu_01", // 發起人
        currentMembers: 2,
        maxMembers: 3,
        applied: false // 當前使用者是否已申請過
    },
    {
        id: "card_2",
        courseName: "科技與社會通識課",
        reportTopic: "探討生成式AI對大學生分組與期末報告的影響",
        demandTags: ["#徵文獻收集", "#PPT排版"],
        status: "招滿", // 招募狀態 (FR-02)
        initiatorId: "stu_02",
        currentMembers: 3,
        maxMembers: 3,
        applied: false
    },
    {
        id: "card_3",
        courseName: "網路行銷與社群經營",
        reportTopic: "淡水地區文創商家IG粉專規劃與實戰推廣",
        demandTags: ["#徵文案寫手", "#短影音剪輯"],
        status: "已成隊", // 招募狀態 (FR-02)
        initiatorId: "stu_03",
        currentMembers: 4,
        maxMembers: 4,
        applied: false
    }
];

// ==========================================
// 2. 模擬角色切換機制 (FR-07, CON-01)
// ==========================================
let currentRole = "stuA"; // 預設為 A 同學

const roleProfiles = {
    stuA: {
        name: "陳同學 (尋求組隊)",
        avatar: "👨‍🎓",
        desc: "大三學生，目前正在尋找 SA&D 課程的組員，害怕期末遇到擺爛隊友。"
    },
    leadB: {
        name: "林組長 (招募組長)",
        avatar: "👑",
        desc: "期末組長，希望能快速發布貼文與技能標籤，招募到網頁前端的高手。"
    }
};

function switchRole(roleId) {
    currentRole = roleId;
    
    // UI 按鈕樣式切換
    document.querySelectorAll('.role-btn').forEach(btn => {
        btn.classList.remove('bg-white', 'text-blue-600', 'shadow-sm');
        btn.classList.add('text-slate-600', 'hover:bg-slate-200/50');
    });
    
    const activeBtn = document.getElementById(`btn-${roleId}`);
    activeBtn.classList.remove('text-slate-600', 'hover:bg-slate-200/50');
    activeBtn.classList.add('bg-white', 'text-blue-600', 'shadow-sm');

    renderActiveProfile();
    renderBoard(); // 重新渲染看板 (確保申請狀態等配合切換)
}

function renderActiveProfile() {
    const profile = roleProfiles[currentRole];
    const container = document.getElementById('active-profile');
    container.innerHTML = `
        <div class="text-3xl">${profile.avatar}</div>
        <div>
            <h4 class="font-bold text-slate-800 text-sm">${profile.name}</h4>
            <p class="text-xs text-slate-500 mt-0.5">${profile.desc}</p>
        </div>
    `;
}

// ==========================================
// 3. 渲染招募看板卡片 (FR-01, FR-02, FR-03, FR-05)
// ==========================================
function renderBoard() {
    const listContainer = document.getElementById('recruitList');
    listContainer.innerHTML = '';
    
    document.getElementById('card-count').innerText = `共 ${recruitCards.length} 個招募中專案`;

    recruitCards.forEach(card => {
        const student = studentsData[card.initiatorId];
        
        // 根據招募狀態設定標籤顏色 (FR-02)
        let statusBadge = '';
        if (card.status === "徵募中") {
            statusBadge = `<span class="bg-green-50 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full border border-green-100 flex items-center gap-1"><span class="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>徵募中</span>`;
        } else if (card.status === "招滿") {
            statusBadge = `<span class="bg-amber-50 text-amber-700 text-xs font-bold px-2.5 py-1 rounded-full border border-amber-100 flex items-center gap-1">招滿</span>`;
        } else {
            statusBadge = `<span class="bg-red-50 text-red-700 text-xs font-bold px-2.5 py-1 rounded-full border border-red-100 flex items-center gap-1">已成隊</span>`;
        }

        // 申請按鈕狀態控制 (FR-05 / AC-04)
        let applyBtnHtml = '';
        if (card.status !== "徵募中") {
            applyBtnHtml = `<button disabled class="bg-slate-100 text-slate-400 font-bold px-4 py-2 rounded-xl text-sm w-full cursor-not-allowed">🚫 看板已關閉申請</button>`;
        } else if (card.applied) {
            applyBtnHtml = `
                <button onclick="toggleApply('${card.id}')" class="bg-amber-500 hover:bg-amber-600 text-white font-bold px-4 py-2 rounded-xl text-sm w-full shadow-sm transition-all flex items-center justify-center gap-1">
                    <i class="fa-solid fa-spinner animate-spin text-xs"></i> ⏳ 申請中...點擊取消
                </button>`;
        } else {
            applyBtnHtml = `
                <button onclick="toggleApply('${card.id}')" class="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-sm w-full shadow-sm transition-all">
                    ➕ 一鍵申請加入隊伍
                </button>`;
        }

        // 渲染卡片 HTML (FR-03: 假學生名片及評價入口)
        const cardHtml = `
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div class="flex items-start justify-between gap-4 mb-3">
                    <div>
                        <span class="text-xs text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">${card.courseName}</span>
                        <h3 class="font-bold text-slate-900 text-base mt-2">${card.reportTopic}</h3>
                    </div>
                    ${statusBadge}
                </div>

                <div class="flex flex-wrap gap-1.5 mb-4">
                    ${card.demandTags.map(tag => `<span class="text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded-md font-medium">${tag}</span>`).join('')}
                </div>

                <div class="border-t border-slate-100 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div onclick="openRatingModal('${card.initiatorId}')" class="flex items-center gap-2.5 cursor-pointer hover:bg-slate-50 p-1.5 rounded-xl transition-colors group">
                        <div class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-xl border border-slate-200 group-hover:scale-105 transition-transform">
                            ${student.avatar}
                        </div>
                        <div>
                            <div class="flex items-center gap-1.5">
                                <span class="font-bold text-slate-800 text-xs">${student.codename}</span>
                                <span class="text-amber-500 text-xs flex items-center gap-0.5">
                                    <i class="fa-solid fa-star"></i> ${student.rating}
                                </span>
                            </div>
                            <p class="text-[10px] text-slate-400 group-hover:text-blue-500 transition-colors">點擊查看 歷史匿名評價 <i class="fa-solid fa-angle-right text-[8px]"></i></p>
                        </div>
                    </div>

                    <div class="flex items-center gap-3 w-full sm:w-auto">
                        <span class="text-xs text-slate-500 font-medium whitespace-nowrap">
                            👥 目前人數: <strong class="text-slate-800">${card.currentMembers}</strong> / ${card.maxMembers}
                        </span>
                        <div class="w-full sm:w-48">
                            ${applyBtnHtml}
                        </div>
                    </div>
                </div>
            </div>
        `;
        listContainer.insertAdjacentHTML('beforeend', cardHtml);
    });
}

// ==========================================
// 4. 一鍵申請加入控制 (FR-05 / AC-04)
// ==========================================
function toggleApply(cardId) {
    const card = recruitCards.find(c => c.id === cardId);
    if (!card) return;

    if (card.applied) {
        card.applied = false;
        card.currentMembers -= 1; // 模擬人數減小
    } else {
        card.applied = true;
        card.currentMembers += 1; // 模擬人數增加
    }

    renderBoard();
}

// ==========================================
// 5. 匿名評價彈窗控制 (FR-04 / NFR-01 / AC-03)
// ==========================================
function openRatingModal(studentId) {
    const student = studentsData[studentId];
    if (!student) return;

    document.getElementById('modal-avatar').innerText = student.avatar;
    document.getElementById('modal-codename').innerText = student.codename;

    // 渲染星星 (FR-04)
    const starsContainer = document.getElementById('modal-stars');
    starsContainer.innerHTML = `<span>評分：${student.rating}</span>`;
    const fullStars = Math.floor(student.rating);
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsContainer.insertAdjacentHTML('beforeend', `<i class="fa-solid fa-star text-amber-500"></i>`);
        } else {
            starsContainer.insertAdjacentHTML('beforeend', `<i class="fa-regular fa-star text-slate-300"></i>`);
        }
    }

    // 渲染技能標籤 (FR-03)
    const skillsContainer = document.getElementById('modal-skills');
    skillsContainer.innerHTML = student.skills.map(skill => `
        <span class="text-xs bg-blue-50 text-blue-600 border border-blue-100 font-bold px-2 py-0.5 rounded-md">${skill}</span>
    `).join('');

    // 渲染匿名歷史評語 (NFR-01 / AC-03)
    const reviewsContainer = document.getElementById('modal-reviews');
    reviewsContainer.innerHTML = student.reviews.map(rev => `
        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div class="flex items-center gap-1 mb-1 text-amber-500 text-xs">
                ${Array(rev.rating).fill('<i class="fa-solid fa-star"></i>').join('')}
                ${Array(5 - rev.rating).fill('<i class="fa-regular fa-star text-slate-300"></i>').join('')}
            </div>
            <p class="text-xs text-slate-600 leading-relaxed">${rev.content}</p>
        </div>
    `).join('');

    // 顯示彈窗
    const modal = document.getElementById('ratingModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeRatingModal() {
    const modal = document.getElementById('ratingModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// 點擊背景可關閉彈窗
window.onclick = function(event) {
    const modal = document.getElementById('ratingModal');
    if (event.target === modal) {
        closeRatingModal();
    }
};

// ==========================================
// 6. 提交並動態新增招募卡片 (FR-06 / AC-05)
// ==========================================
function handleCreateCard(event) {
    event.preventDefault();

    const courseName = document.getElementById('courseName').value.trim();
    const reportTopic = document.getElementById('reportTopic').value.trim();
    const rawTags = document.getElementById('demandTags').value.trim();
    const status = document.getElementById('recruitStatus').value;

    // 將使用者輸入的標籤切開，並自動補上 "#" 符號
    const demandTags = rawTags.split(/[\s,，]+/).filter(Boolean).map(tag => tag.startsWith('#') ? tag : `#${tag}`);

    // 動態新增到假資料的最上方 (FR-06)
    const newCard = {
        id: `card_${Date.now()}`,
        courseName: courseName,
        reportTopic: reportTopic,
        demandTags: demandTags,
        status: status,
        initiatorId: "stu_01", // 預設新卡片發起人為 A 同學
        currentMembers: 1,
        maxMembers: 3,
        applied: false
    };

    recruitCards.unshift(newCard); // 放在首位
    renderBoard(); // 重新渲染看板

    // 表單重設與提示
    document.getElementById('recruitForm').reset();
    alert("🎉 發布招募成功！新卡片已成功加入看板最上方。");
}

// ==========================================
// 7. 初始化載入 (AC-01)
// ==========================================
window.onload = function() {
    switchRole('stuA'); // 預設使用陳同學載入
};