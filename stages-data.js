// 香港教育局小三人文化與公民科（PSHE）：5 大互動探險關卡題庫（30 個混合 RPG・互動分類・圖解挑戰）

export const STAGES = [
  {
    id: 'stage1',
    num: 1,
    title: '小小公民 RPG',
    subtitle: '公德心・港鐵讓座・拾金不昧・愛護公物',
    icon: '🤝',
    badgeName: '小小公民徽章',
    color: '#c2410c',
    bg: 'linear-gradient(135deg, #ffedd5, #fef3c7)'
  },
  {
    id: 'stage2',
    num: 2,
    title: '環保回收站',
    subtitle: '香港三色回收桶・乾淨回收・減廢 4R',
    icon: '♻️',
    badgeName: '環保小尖兵徽章',
    color: '#0f766e',
    bg: 'linear-gradient(135deg, #ccfbf1, #dcfce7)'
  },
  {
    id: 'stage3',
    num: 3,
    title: '健康小衛士',
    subtitle: '飲食金字塔・個人衞生・情緒管理',
    icon: '🥗',
    badgeName: '健康小衛士徽章',
    color: '#15803d',
    bg: 'linear-gradient(135deg, #dcfce7, #fef9c3)'
  },
  {
    id: 'stage4',
    num: 4,
    title: '中華傳統節日',
    subtitle: '新年・端午・中秋・重陽・傳統美德',
    icon: '🏮',
    badgeName: '文化小博士徽章',
    color: '#b91c1c',
    bg: 'linear-gradient(135deg, #fee2e2, #ffedd5)'
  },
  {
    id: 'stage5',
    num: 5,
    title: '認識香港社區',
    subtitle: '香港地標・公共交通・999 求助・社區人物',
    icon: '🏙️',
    badgeName: '香港小嚮導徽章',
    color: '#0369a1',
    bg: 'linear-gradient(135deg, #e0f2fe, #ccfbf1)'
  }
];

// ==================== 內嵌 SVG 插圖庫 ====================
function svgMtrScene() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>
      <rect x="18" y="18" width="244" height="72" rx="10" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
      <rect x="34" y="30" width="76" height="34" rx="6" fill="#ffffff" stroke="#94a3b8"/>
      <rect x="170" y="30" width="76" height="34" rx="6" fill="#ffffff" stroke="#94a3b8"/>
      <rect x="122" y="24" width="36" height="60" rx="4" fill="#cbd5e1"/>
      <line x1="140" y1="24" x2="140" y2="84" stroke="#64748b" stroke-width="2"/>
      <rect x="34" y="72" width="76" height="12" rx="4" fill="#ef4444"/>
      <text x="72" y="81" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">關愛座</text>
      <text x="140" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#9a3412">🚇 港鐵車廂・禮讓有需要人士</text>
    </svg>
  `;
}

function svgWalletScene() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#fefce8" stroke="#fcd34d" stroke-width="2"/>
      <rect x="85" y="24" width="110" height="62" rx="12" fill="#b45309"/>
      <rect x="145" y="44" width="56" height="22" rx="6" fill="#d97706" stroke="#fef3c7" stroke-width="2"/>
      <circle cx="160" cy="55" r="4" fill="#fef3c7"/>
      <text x="115" y="60" text-anchor="middle" font-size="22">💳</text>
      <text x="140" y="106" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">👛 公園長椅上遺留的銀包</text>
    </svg>
  `;
}

function svgQueueScene() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#ecfeff" stroke="#67e8f9" stroke-width="2"/>
      <rect x="26" y="78" width="228" height="10" rx="5" fill="#94a3b8"/>
      <circle cx="65" cy="50" r="14" fill="#0d9488"/>
      <circle cx="115" cy="50" r="14" fill="#0284c7"/>
      <circle cx="165" cy="50" r="14" fill="#d97706"/>
      <rect x="210" y="26" width="38" height="52" rx="6" fill="#dc2626"/>
      <text x="229" y="57" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">BUS</text>
      <text x="140" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#0f766e">🚏 巴士站排隊候車</text>
    </svg>
  `;
}

function svgParkBenchScene() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>
      <rect x="55" y="42" width="170" height="16" rx="5" fill="#b45309"/>
      <rect x="55" y="64" width="170" height="12" rx="4" fill="#d97706"/>
      <rect x="72" y="76" width="10" height="18" fill="#475569"/>
      <rect x="198" y="76" width="10" height="18" fill="#475569"/>
      <text x="140" y="110" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">🪑 愛護公園與學校公物</text>
    </svg>
  `;
}

function svgLibraryQuiet() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
      <rect x="36" y="22" width="52" height="64" rx="6" fill="#2563eb"/>
      <rect x="96" y="28" width="44" height="58" rx="6" fill="#0d9488"/>
      <rect x="148" y="22" width="48" height="64" rx="6" fill="#d97706"/>
      <circle cx="228" cy="54" r="24" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>
      <text x="228" y="62" text-anchor="middle" font-size="22">🤫</text>
      <text x="140" y="107" text-anchor="middle" font-size="13" font-weight="800" fill="#1e40af">📚 公共圖書館守則</text>
    </svg>
  `;
}

function svgCrosswalk() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="20" y="54" width="240" height="44" rx="6" fill="#334155"/>
      ${[34, 74, 114, 154, 194, 234].map(x => `<rect x="${x}" y="62" width="22" height="28" rx="2" fill="#ffffff"/>`).join('')}
      <rect x="115" y="12" width="50" height="36" rx="8" fill="#1e293b"/>
      <circle cx="131" cy="30" r="9" fill="#ef4444"/>
      <circle cx="149" cy="30" r="9" fill="#22c55e"/>
      <text x="140" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">🚦 綠公仔閃動時點算好？</text>
    </svg>
  `;
}

function svgThreeBins() {
  return `
    <svg viewBox="0 0 280 125" class="pshe-svg">
      <rect width="280" height="125" rx="14" fill="#f0fdfa" stroke="#5eead4" stroke-width="2"/>
      <rect x="30" y="24" width="60" height="70" rx="8" fill="#2563eb"/>
      <text x="60" y="56" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">廢紙</text>
      <text x="60" y="76" text-anchor="middle" font-size="11" fill="#dbeafe">藍色</text>
      <rect x="110" y="24" width="60" height="70" rx="8" fill="#eab308"/>
      <text x="140" y="56" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">金屬</text>
      <text x="140" y="76" text-anchor="middle" font-size="11" fill="#422006">黃色</text>
      <rect x="190" y="24" width="60" height="70" rx="8" fill="#92400e"/>
      <text x="220" y="56" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">塑膠</text>
      <text x="220" y="76" text-anchor="middle" font-size="11" fill="#fef3c7">啡色</text>
      <text x="140" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">♻️ 香港三色分類回收桶</text>
    </svg>
  `;
}

function svgCleanBottle() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#ecfeff" stroke="#67e8f9" stroke-width="2"/>
      <rect x="116" y="20" width="48" height="68" rx="10" fill="#38bdf8" opacity="0.85"/>
      <rect x="128" y="12" width="24" height="10" rx="3" fill="#0284c7"/>
      <text x="68" y="60" text-anchor="middle" font-size="28">💧</text>
      <text x="212" y="60" text-anchor="middle" font-size="28">♻️</text>
      <text x="140" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">🧴 乾淨回收小步驟</text>
    </svg>
  `;
}

function svgSaveEnergy() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#fefce8" stroke="#fde047" stroke-width="2"/>
      <circle cx="95" cy="52" r="24" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
      <text x="95" y="60" text-anchor="middle" font-size="24">💡</text>
      <circle cx="185" cy="52" r="24" fill="#38bdf8" stroke="#0284c7" stroke-width="3"/>
      <text x="185" y="60" text-anchor="middle" font-size="24">🚰</text>
      <text x="140" y="106" text-anchor="middle" font-size="13" font-weight="800" fill="#854d0e">🌍 節約用電與珍惜食水</text>
    </svg>
  `;
}

function svgFoodPyramid() {
  return `
    <svg viewBox="0 0 280 130" class="pshe-svg">
      <rect width="280" height="130" rx="14" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>
      <polygon points="140,14 108,42 172,42" fill="#f87171"/>
      <polygon points="104,46 176,46 198,70 82,70" fill="#fbbf24"/>
      <polygon points="78,74 202,74 224,96 56,96" fill="#4ade80"/>
      <polygon points="52,100 228,100 246,120 34,120" fill="#d97706"/>
      <text x="140" y="36" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">油糖鹽</text>
      <text x="140" y="62" text-anchor="middle" font-size="10" font-weight="900" fill="#78350f">肉蛋豆奶類</text>
      <text x="140" y="89" text-anchor="middle" font-size="11" font-weight="900" fill="#14532d">蔬菜及水果類</text>
      <text x="140" y="114" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">穀物類（最底層・吃最多）</text>
    </svg>
  `;
}

function svgWashHands() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
      <circle cx="95" cy="52" r="26" fill="#bae6fd"/>
      <text x="95" y="62" text-anchor="middle" font-size="28">🧼</text>
      <circle cx="185" cy="52" r="26" fill="#dcfce7"/>
      <text x="185" y="60" text-anchor="middle" font-size="20" font-weight="900" fill="#15803d">20秒</text>
      <text x="140" y="106" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">🫧 正確潔手防病菌</text>
    </svg>
  `;
}

function svgEmotionCalm() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>
      <circle cx="82" cy="52" r="24" fill="#fecaca"/>
      <text x="82" y="61" text-anchor="middle" font-size="26">😠</text>
      <text x="140" y="59" text-anchor="middle" font-size="22" font-weight="900" fill="#d97706">➜</text>
      <circle cx="198" cy="52" r="24" fill="#bbf7d0"/>
      <text x="198" y="61" text-anchor="middle" font-size="26">😌</text>
      <text x="140" y="106" text-anchor="middle" font-size="13" font-weight="800" fill="#9a3412">🌬️ 情緒管理・冷靜深呼吸</text>
    </svg>
  `;
}

function svgDragonBoat() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#fef2f2" stroke="#fca5a5" stroke-width="2"/>
      <path d="M 35 74 Q 140 96 245 74 L 230 62 Q 140 78 50 62 Z" fill="#dc2626"/>
      <path d="M 20 88 Q 55 78 90 88 T 160 88 T 230 88 T 265 88" fill="none" stroke="#0284c7" stroke-width="4"/>
      <text x="140" y="52" text-anchor="middle" font-size="30">🐉</text>
      <text x="140" y="110" text-anchor="middle" font-size="13" font-weight="800" fill="#991b1b">🛶 端午節・農曆五月初五</text>
    </svg>
  `;
}

function svgMidAutumn() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
      <circle cx="80" cy="48" r="24" fill="#fde047"/>
      <text x="165" y="58" text-anchor="middle" font-size="30">🏮</text>
      <text x="218" y="58" text-anchor="middle" font-size="28">🥮</text>
      <text x="140" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#fef08a">🌕 中秋節・人月兩團圓</text>
    </svg>
  `;
}

function svgChungYeung() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="2"/>
      <polygon points="30,90 105,28 180,90" fill="#15803d"/>
      <polygon points="110,90 185,36 255,90" fill="#16a34a"/>
      <circle cx="220" cy="28" r="14" fill="#f59e0b"/>
      <text x="140" y="110" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">⛰️ 重陽節・農曆九月初九</text>
    </svg>
  `;
}

function svgEmergency999() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#fef2f2" stroke="#f87171" stroke-width="2"/>
      <rect x="70" y="20" width="140" height="58" rx="14" fill="#dc2626"/>
      <text x="140" y="62" text-anchor="middle" font-size="36" font-weight="900" fill="#ffffff">999</text>
      <text x="140" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#991b1b">🚨 香港緊急求助熱線</text>
    </svg>
  `;
}

function svgHkTransport() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
      <rect x="82" y="20" width="116" height="64" rx="10" fill="#0f766e" stroke="#0d9488" stroke-width="2"/>
      <rect x="94" y="28" width="92" height="20" rx="4" fill="#fef9c3"/>
      <rect x="94" y="54" width="92" height="20" rx="4" fill="#fef9c3"/>
      <line x1="60" y1="88" x2="220" y2="88" stroke="#475569" stroke-width="4"/>
      <text x="140" y="109" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">🚋 香港特色雙層電車「叮叮」</text>
    </svg>
  `;
}

function svgVictoriaHarbour() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#0c4a6e" stroke="#38bdf8" stroke-width="2"/>
      <rect x="34" y="34" width="24" height="44" fill="#38bdf8"/>
      <rect x="66" y="20" width="28" height="58" fill="#fbbf24"/>
      <rect x="102" y="28" width="26" height="50" fill="#f97316"/>
      <rect x="136" y="16" width="30" height="62" fill="#2dd4bf"/>
      <rect x="174" y="30" width="26" height="48" fill="#a78bfa"/>
      <rect x="208" y="38" width="32" height="40" fill="#fb7185"/>
      <rect x="10" y="78" width="260" height="16" rx="4" fill="#0284c7"/>
      <text x="140" y="110" text-anchor="middle" font-size="13" font-weight="800" fill="#e0f2fe">🌃 維多利亞港兩岸夜景</text>
    </svg>
  `;
}

function svgHkFlag() {
  return `
    <svg viewBox="0 0 280 120" class="pshe-svg">
      <rect width="280" height="120" rx="14" fill="#fff1f2" stroke="#fda4af" stroke-width="2"/>
      <rect x="55" y="16" width="170" height="78" rx="8" fill="#de2910"/>
      <circle cx="140" cy="55" r="22" fill="#ffffff" opacity="0.95"/>
      <text x="140" y="63" text-anchor="middle" font-size="24">🌸</text>
      <text x="140" y="111" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">🇭🇰 香港特別行政區區旗</text>
    </svg>
  `;
}

// ==================== 30 題完整挑戰題庫（5 島 × 6 題） ====================
export const CHALLENGES = [
  // ==================== STAGE 1: 🤝 小小公民 RPG (4 RPG + 2 SVG Choice) ====================
  {
    id: 'p1',
    stageId: 'stage1',
    type: 'rpg_scenario',
    topic: '情景 RPG・港鐵讓座',
    sceneBadge: '📍 場景：港鐵車廂',
    svg: () => svgMtrScene(),
    prompt: '🤝 小小公民任務 1：你搭港鐵放學時坐喺座位上，突然見到一位拎住拐杖嘅公公上車，車廂已經冇晒空位。你會點做？',
    story: '列車準備開出，公公雙手扶實扶手企得有啲搖晃。你望一望身邊嘅座位，應該點樣行動？',
    actions: [
      {
        id: 'ignore',
        icon: '🙈',
        label: '合埋眼扮瞓覺，當自己睇唔到',
        consequence: '公公喺車廂入面站得好辛苦，其他乘客見到你扮瞓，覺得好可惜。禮讓長者係小公民嘅重要美德呀！',
        isBest: false
      },
      {
        id: 'yield',
        icon: '🙋',
        label: '主動起身微笑話：「公公，請坐呢度！」',
        consequence: '公公開心咁笑住講「多謝你，小朋友真係乖！」，成個車廂都充滿溫暖！你獲得「愛心小公民」稱讚！',
        isBest: true
      },
      {
        id: 'shout',
        icon: '📢',
        label: '大聲叫隔籬個乘客起身讓座',
        consequence: '大聲喧嘩會騷擾其他乘客，而且我哋應該以身作則，先由自己主動關愛有需要人士！',
        isBest: false
      }
    ],
    explanation: '乘搭公共交通工具時，主動讓座給長者、孕婦、傷健人士或抱嬰兒的乘客，展現了關愛與禮讓的公民美德！'
  },
  {
    id: 'p2',
    stageId: 'stage1',
    type: 'rpg_scenario',
    topic: '情景 RPG・拾金不昧',
    sceneBadge: '📍 場景：屋邨公園長椅',
    svg: () => svgWalletScene(),
    prompt: '🤝 小小公民任務 2：你喺公園長椅執到一個跌咗喺地下嘅銀包，入面有八達通同學生證。你會點做？',
    story: '四周暫時見唔到失主，但銀包入面有重要證件，失主一定好心急！你會選擇邊個行動？',
    actions: [
      {
        id: 'keep',
        icon: '🎒',
        label: '偷偷袋入書包，當作自己嘅幸運獎品',
        consequence: '失主唔見咗八達通同證件好焦急，而且據為己有係唔誠實、亦違反法例嘅行為！',
        isBest: false
      },
      {
        id: 'leave',
        icon: '🚶',
        label: '踢落草叢入面，快啲行開當無見過',
        consequence: '咁樣做只會令失主更加搵唔返銀包，唔係負責任嘅做法呀。',
        isBest: false
      },
      {
        id: 'return',
        icon: '👮',
        label: '交給公園管理員、大人陪同交去警署或失物認領處',
        consequence: '管理員好快根據資料聯絡到失主，失主好感激你拾金不昧、誠實可靠！你成為咗大家嘅好榜樣！',
        isBest: true
      }
    ],
    explanation: '「拾金不昧」代表執到別人遺失的財物不會據為己有，而是盡力歸還或交給職員／警署處理，展現誠實的美德。'
  },
  {
    id: 'p3',
    stageId: 'stage1',
    type: 'rpg_scenario',
    topic: '情景 RPG・排隊守秩序',
    sceneBadge: '📍 場景：巴士站候車區',
    svg: () => svgQueueScene(),
    prompt: '🤝 小小公民任務 3：巴士就快到站，巴士站排咗一條長龍。呢個時候你發現前面有個好朋友排緊隊，你會點做？',
    story: '後面仲有好多上班族同同學耐心地排緊隊，你應該點做先合乎公德心？',
    actions: [
      {
        id: 'lineup',
        icon: '🚶‍♂️',
        label: '同朋友揮手打招呼，自己行去隊尾乖乖排隊',
        consequence: '大家井然有序咁上車，後面嘅乘客都讚你守秩序、有禮貌，巴士準時又安全咁開出！',
        isBest: true
      },
      {
        id: 'cut',
        icon: '🏃',
        label: '即刻衝去前面插隊企喺朋友身邊',
        consequence: '插隊對後面耐心等候嘅人好唔公平，仲容易引起爭執或推撞危險呀！',
        isBest: false
      },
      {
        id: 'push',
        icon: '💥',
        label: '等車門一開就從旁邊擠上車',
        consequence: '爭先恐後好容易令其他人跌倒受傷，違反乘車安全與公德！',
        isBest: false
      }
    ],
    explanation: '在公共場所（如巴士站、港鐵、小食部）遵守秩序排隊，既公平又安全，是文明香港小公民的基本禮儀！'
  },
  {
    id: 'p4',
    stageId: 'stage1',
    type: 'rpg_scenario',
    topic: '情景 RPG・愛護公物',
    sceneBadge: '📍 場景：學校操場與公園',
    svg: () => svgParkBenchScene(),
    prompt: '🤝 小小公民任務 4：小息時，你見到有同學拎住箱頭筆準備喺公園長椅同學校牆壁上面畫公仔。你會點做？',
    story: '長椅同牆壁係大家共用嘅公共設施，如果俾人畫花咗就會變到好唔整潔。你會點做？',
    actions: [
      {
        id: 'join',
        icon: '🖍️',
        label: '覺得好好玩，一齊喺長椅上面寫自己個名',
        consequence: '清潔姐姐要花好多時間先抹得甩，破壞公物會令大家無乾淨嘅環境可以用！',
        isBest: false
      },
      {
        id: 'advise',
        icon: '💬',
        label: '禮貌勸止同學：「公物係大家共用嘅，不如我哋用畫紙畫啦！」',
        consequence: '同學聽完覺得你好有道理，收返支筆同你一齊用畫紙畫畫，公園同校園繼續保持乾淨靚靚！',
        isBest: true
      },
      {
        id: 'laugh',
        icon: '😆',
        label: '企喺旁邊拍手笑，鼓勵佢畫大啲',
        consequence: '鼓勵別人破壞公物同樣唔啱，愛護公物人人有責！',
        isBest: false
      }
    ],
    explanation: '公共設施和校園公物屬於全體市民和師生共同使用，愛護公物、不塗鴉破壞，才能讓每個人都享有整潔美好的環境。'
  },
  {
    id: 'p5',
    stageId: 'stage1',
    type: 'choice',
    topic: '公共場所禮儀',
    svg: () => svgLibraryQuiet(),
    prompt: '在公共圖書館看書時，以下哪一項是正確又有公德心的行為？',
    options: [
      '大聲講電話和奔跑',
      '保持安靜，愛護圖書並準時歸還',
      '把零食帶進去一邊吃一邊看書',
      '在書頁上用原子筆畫記號'
    ],
    answer: '保持安靜，愛護圖書並準時歸還',
    explanation: '圖書館是大家共同閱讀和學習的地方，保持安靜、不飲食、不塗寫圖書並準時還書，才能尊重其他讀者！'
  },
  {
    id: 'p6',
    stageId: 'stage1',
    type: 'choice',
    topic: '道路安全與守法',
    svg: () => svgCrosswalk(),
    prompt: '在馬路邊等候過馬路時，如果交通燈的「綠色人像」已經開始閃動，你應該怎樣做？',
    options: [
      '加速衝過去',
      '一邊看手機一邊慢慢行過去',
      '停在行人路上，等待下一次綠色人像亮起才過馬路',
      '從車輛中間穿過去'
    ],
    answer: '停在行人路上，等待下一次綠色人像亮起才過馬路',
    explanation: '綠色人像閃動代表紅燈快將亮起，未開始橫過馬路的行人切勿衝出馬路，應耐心等待下一次綠燈！'
  },

  // ==================== STAGE 2: ♻️ 環保回收站 (3 Sort Bins + 3 SVG Choice) ====================
  {
    id: 'p7',
    stageId: 'stage2',
    type: 'sort_bins',
    topic: '互動分類・香港三色回收桶',
    prompt: '♻️ 環保回收站任務：請將下面 5 件乾淨回收物，正確放入香港三色回收桶（🟦 藍色廢紙、🟨 黃色金屬、🟫 啡色塑膠）！',
    bins: [
      { id: 'paper', label: '🟦 藍色（廢紙）', colorClass: 'bin-blue' },
      { id: 'metal', label: '🟨 黃色（金屬）', colorClass: 'bin-yellow' },
      { id: 'plastic', label: '🟫 啡色（塑膠）', colorClass: 'bin-brown' }
    ],
    items: [
      { id: 'newspaper', label: '報紙', emoji: '📰', bin: 'paper' },
      { id: 'soda_can', label: '汽水罐', emoji: '🥫', bin: 'metal' },
      { id: 'plastic_bottle', label: '膠水樽', emoji: '🧴', bin: 'plastic' },
      { id: 'cardboard', label: '紙皮箱', emoji: '📦', bin: 'paper' },
      { id: 'alu_can', label: '鋁罐', emoji: '🥤', bin: 'metal' }
    ],
    explanation: '好犀利！記住口訣：「藍紙、黃鋁（金屬）、啡膠」！報紙同紙皮箱放藍色，汽水罐同鋁罐放黃色，膠水樽放啡色！'
  },
  {
    id: 'p8',
    stageId: 'stage2',
    type: 'choice',
    topic: '三色回收桶顏色',
    svg: () => svgThreeBins(),
    prompt: '在香港的「三色分類回收桶」中，啡色回收桶專門用來回收哪一類物品？',
    options: ['廢紙', '金屬', '塑膠', '玻璃樽'],
    answer: '塑膠',
    explanation: '香港三色回收桶的分工是：藍色＝廢紙、黃色＝金屬、啡色＝塑膠！'
  },
  {
    id: 'p9',
    stageId: 'stage2',
    type: 'sort_bins',
    topic: '互動分類・乾淨回收',
    prompt: '🧹 乾淨回收分類員：唔係所有紙同膠都可以回收㗎！將下面 4 件物品分成「♻️ 可放三色回收桶」同「🗑️ 一般垃圾」！',
    bins: [
      { id: 'recycle', label: '♻️ 可放三色回收桶' },
      { id: 'trash', label: '🗑️ 一般垃圾（不可回收）' }
    ],
    items: [
      { id: 'clean_pet', label: '洗淨的膠水樽', emoji: '🧴', bin: 'recycle' },
      { id: 'oily_box', label: '沾滿油污的飯盒', emoji: '🍱', bin: 'trash' },
      { id: 'old_book', label: '乾淨舊書報', emoji: '📚', bin: 'recycle' },
      { id: 'used_tissue', label: '用過的紙巾', emoji: '🧻', bin: 'trash' }
    ],
    explanation: '完全正確！用過的紙巾和沾滿油污的食物盒會污染其他回收物，不能放進三色回收桶喔！'
  },
  {
    id: 'p10',
    stageId: 'stage2',
    type: 'choice',
    topic: '乾淨回收步驟',
    svg: () => svgCleanBottle(),
    prompt: '把喝完的膠樽放進啡色回收桶之前，應該先做什麼步驟？',
    options: [
      '把剩下的飲品一起連樽掉進去',
      '先倒清飲品並簡單沖洗乾淨、壓扁膠樽',
      '把膠樽剪碎撒在地上',
      '用膠袋包住十層才掉進去'
    ],
    answer: '先倒清飲品並簡單沖洗乾淨、壓扁膠樽',
    explanation: '「乾淨回收」好重要！先清空並沖洗乾淨、壓扁節省空間，回收物才能真正再生利用，不會發臭招惹蚊蟲。'
  },
  {
    id: 'p11',
    stageId: 'stage2',
    type: 'sort_bins',
    topic: '互動分類・環保 4R 行動',
    prompt: '🌱 環保 4R 配對：將下面 4 個環保習慣分成「💧 減少使用 (Reduce)」同「🔄 循環再用 (Reuse)」！',
    bins: [
      { id: 'reduce', label: '💧 減少使用 (Reduce)' },
      { id: 'reuse', label: '🔄 循環再用 (Reuse)' }
    ],
    items: [
      { id: 'eco_bag', label: '購物自備環保袋，不拿膠袋', emoji: '🛍️', bin: 'reduce' },
      { id: 'both_sides', label: '草稿紙用完一面再寫另一面', emoji: '📄', bin: 'reuse' },
      { id: 'tin_box', label: '用舊月餅罐收納文具', emoji: '🎁', bin: 'reuse' },
      { id: 'own_bottle', label: '自備水樽，少買即棄樽裝水', emoji: '🚰', bin: 'reduce' }
    ],
    explanation: '好叻呀！「減少使用」係從源頭減少浪費（如少用膠袋、即棄水樽）；「循環再用」係把舊物賦予新用途！'
  },
  {
    id: 'p12',
    stageId: 'stage2',
    type: 'choice',
    topic: '節約能源與食水',
    svg: () => svgSaveEnergy(),
    prompt: '以下哪一個日常習慣最能幫助我們節約用電和保護地球？',
    options: [
      '離開課室或房間時隨手關燈和關冷氣',
      '開著冷氣同時打開所有窗戶',
      '刷牙時一直開著水龍頭不停流水',
      '把電視和電腦整晚開著不關機'
    ],
    answer: '離開課室或房間時隨手關燈和關冷氣',
    explanation: '隨手關燈、把冷氣調校至攝氏 25.5 度及刷牙時關水龍頭，都是保護地球資源的好習慣！'
  },

  // ==================== STAGE 3: 🥗 健康小衛士 (3 Sort Bins + 3 SVG Choice) ====================
  {
    id: 'p13',
    stageId: 'stage3',
    type: 'sort_bins',
    topic: '互動分類・健康飲食選擇',
    prompt: '🥗 健康餐盤大挑戰：將下面 5 種食物，分類放入「✅ 多吃健康食物」同「⚠️ 少吃高油糖食物」！',
    bins: [
      { id: 'healthy', label: '✅ 多吃健康食物' },
      { id: 'limit', label: '⚠️ 少吃高油糖食物' }
    ],
    items: [
      { id: 'rice', label: '米飯', emoji: '🍚', bin: 'healthy' },
      { id: 'broccoli', label: '西蘭花', emoji: '🥦', bin: 'healthy' },
      { id: 'apple', label: '蘋果', emoji: '🍎', bin: 'healthy' },
      { id: 'fries', label: '炸薯條', emoji: '🍟', bin: 'limit' },
      { id: 'soda', label: '汽水', emoji: '🥤', bin: 'limit' }
    ],
    explanation: '營養滿分！米飯提供能量、西蘭花同蘋果富含維他命同膳食纖維；炸薯條高油高鹽、汽水高糖，只宜少吃！'
  },
  {
    id: 'p14',
    stageId: 'stage3',
    type: 'choice',
    topic: '健康飲食金字塔',
    svg: () => svgFoodPyramid(),
    prompt: '在「健康飲食金字塔」最底層、每天應該「吃最多」的是哪一類食物？',
    options: ['油、糖、鹽類', '肉、魚、蛋及代替品', '穀物類（如米飯、全麥麵包、粉麵）', '糖果及汽水'],
    answer: '穀物類（如米飯、全麥麵包、粉麵）',
    explanation: '健康飲食金字塔由底至頂依次是：穀物類（吃最多）→ 蔬菜水果類（吃多些）→ 肉魚蛋豆奶類（吃適量）→ 油糖鹽類（吃最少）。'
  },
  {
    id: 'p15',
    stageId: 'stage3',
    type: 'sort_bins',
    topic: '互動分類・金字塔三層配對',
    prompt: '🍱 營養分類師：把下面 6 種食物放入對應嘅食物金字塔分層！',
    bins: [
      { id: 'grain', label: '🌾 穀物類（吃最多）' },
      { id: 'veg', label: '🥦 蔬果類（吃多些）' },
      { id: 'protein', label: '🍖 肉蛋豆奶類（吃適量）' }
    ],
    items: [
      { id: 'brown_rice', label: '糙米飯', emoji: '🍚', bin: 'grain' },
      { id: 'bread', label: '全麥麵包', emoji: '🍞', bin: 'grain' },
      { id: 'carrot', label: '紅蘿蔔', emoji: '🥕', bin: 'veg' },
      { id: 'banana', label: '香蕉', emoji: '🍌', bin: 'veg' },
      { id: 'egg', label: '烚雞蛋', emoji: '🥚', bin: 'protein' },
      { id: 'milk', label: '低脂牛奶', emoji: '🥛', bin: 'protein' }
    ],
    explanation: '好精準！均衡攝取穀物、蔬果同適量肉蛋豆奶類，身體先會健康強壯！'
  },
  {
    id: 'p16',
    stageId: 'stage3',
    type: 'choice',
    topic: '個人衞生・正確洗手',
    svg: () => svgWashHands(),
    prompt: '為了有效清除手上的病菌，用梘液搓手時最少應該搓洗多久？',
    options: ['3 秒', '20 秒（約唱兩次《生日歌》的時間）', '1 秒沖水就可以', '完全不用梘液'],
    answer: '20 秒（約唱兩次《生日歌》的時間）',
    explanation: '香港衞生防護中心建議：用梘液搓洗手掌、手背、指縫、指背、拇指、指尖及手腕最少 20 秒，再用清水沖洗及抹乾！'
  },
  {
    id: 'p17',
    stageId: 'stage3',
    type: 'sort_bins',
    topic: '互動分類・身心健康習慣',
    prompt: '💪 健康小衛士檢查：將下面 4 個日常行為分成「🌟 健康好習慣」同「🚫 要改善的習慣」！',
    bins: [
      { id: 'good', label: '🌟 健康好習慣' },
      { id: 'bad', label: '🚫 要改善的習慣' }
    ],
    items: [
      { id: 'wash20', label: '飯前用梘液洗手 20 秒', emoji: '🧼', bin: 'good' },
      { id: 'breathe', label: '生氣時深呼吸讓自己冷靜', emoji: '🌬️', bin: 'good' },
      { id: 'rub_eye', label: '雙手未洗就經常揉眼睛', emoji: '👀', bin: 'bad' },
      { id: 'late_game', label: '熬夜打機不肯早睡', emoji: '📱', bin: 'bad' }
    ],
    explanation: '做得好！充足睡眠、勤洗手同妥善管理情緒，對小學生嘅身心成長都非常關鍵！'
  },
  {
    id: 'p18',
    stageId: 'stage3',
    type: 'choice',
    topic: '情緒管理小秘訣',
    svg: () => svgEmotionCalm(),
    prompt: '當你因為測驗成績未如理想而感到難過或生氣時，以下哪一個是健康的處理方法？',
    options: [
      '把憤怒發洩在家人或同學身上',
      '把書本撕爛並大哭大鬧',
      '先深呼吸冷靜下來，向父母或老師傾訴並找出改善方法',
      '以後再也不溫習功課'
    ],
    answer: '先深呼吸冷靜下來，向父母或老師傾訴並找出改善方法',
    explanation: '每個人都會有唔開心或生氣嘅時候，學識深呼吸冷靜、表達感受同尋求師長協助，就係成熟嘅情緒管理！'
  },

  // ==================== STAGE 4: 🏮 中華傳統節日 (3 Sort Bins + 3 SVG Choice) ====================
  {
    id: 'p19',
    stageId: 'stage4',
    type: 'sort_bins',
    topic: '互動分類・節日習俗配對（一）',
    prompt: '🏮 節日習俗大配對：將下面 4 個中華傳統習俗，分別配對到「🧧 農曆新年」同「🌕 中秋節」！',
    bins: [
      { id: 'cny', label: '🧧 農曆新年' },
      { id: 'mid', label: '🌕 中秋節' }
    ],
    items: [
      { id: 'fai_chun', label: '貼揮春、向長輩拜年', emoji: '🧧', bin: 'cny' },
      { id: 'mooncake', label: '吃月餅、賞明月', emoji: '🥮', bin: 'mid' },
      { id: 'lai_see', label: '派利是、逛花市', emoji: '🌸', bin: 'cny' },
      { id: 'lantern', label: '點燈籠、猜燈謎', emoji: '🏮', bin: 'mid' }
    ],
    explanation: '完全正確！農曆新年會貼揮春、拜年、派利是；中秋節會賞月、吃月餅、玩燈籠，寓意一家團圓！'
  },
  {
    id: 'p20',
    stageId: 'stage4',
    type: 'sort_bins',
    topic: '互動分類・節日習俗配對（二）',
    prompt: '🐉 節日習俗大配對：將下面 4 個習俗配對到「🐉 端午節」同「⛰️ 重陽節」！',
    bins: [
      { id: 'dragon', label: '🐉 端午節' },
      { id: 'chung', label: '⛰️ 重陽節' }
    ],
    items: [
      { id: 'boat', label: '划龍舟競賽', emoji: '🛶', bin: 'dragon' },
      { id: 'hike', label: '秋季登高遠足', emoji: '⛰️', bin: 'chung' },
      { id: 'zongzi', label: '包糭子、吃糭子', emoji: '🍙', bin: 'dragon' },
      { id: 'elder', label: '敬老孝親、掃墓祭祖', emoji: '💐', bin: 'chung' }
    ],
    explanation: '太棒喇！端午節係農曆五月初五（划龍舟、吃糭子）；重陽節係農曆九月初九（登高、掃墓、敬老）！'
  },
  {
    id: 'p21',
    stageId: 'stage4',
    type: 'choice',
    topic: '端午節由來',
    svg: () => svgDragonBoat(),
    prompt: '農曆五月初五的「端午節」，主要是為了紀念中國古代哪一位愛國詩人？',
    options: ['李白', '屈原', '孔子', '杜甫'],
    answer: '屈原',
    explanation: '端午節相傳是為了紀念楚國愛國詩人屈原，人們划龍舟、把糭子投入江中，成為流傳至今的傳統習俗！'
  },
  {
    id: 'p22',
    stageId: 'stage4',
    type: 'choice',
    topic: '中秋節日期與意義',
    svg: () => svgMidAutumn(),
    prompt: '「中秋節」在農曆哪一天舉行？這個節日象徵著什麼？',
    options: [
      '農曆正月初一，象徵迎春納福',
      '農曆五月初五，象徵驅邪避疫',
      '農曆八月十五，象徵一家團圓',
      '農曆九月初九，象徵登高祈福'
    ],
    answer: '農曆八月十五，象徵一家團圓',
    explanation: '農曆八月十五晚上的月亮最圓最亮，所以中秋節又稱「團圓節」，寓意人月兩團圓！'
  },
  {
    id: 'p23',
    stageId: 'stage4',
    type: 'sort_bins',
    topic: '互動分類・中華傳統美德',
    prompt: '❤️ 中華美德分類：將下面 4 個好行為分成「❤️ 孝順敬老」同「🤝 誠實守信」！',
    bins: [
      { id: 'filial', label: '❤️ 孝順敬老' },
      { id: 'honest', label: '🤝 誠實守信' }
    ],
    items: [
      { id: 'huang_xiang', label: '古人黃香溫席，貼心照顧父親', emoji: '🛏️', bin: 'filial' },
      { id: 'admit_mistake', label: '打爛花瓶後主動向家人認錯', emoji: '🏺', bin: 'honest' },
      { id: 'help_grandma', label: '幫長輩遞茶、扶婆婆過馬路', emoji: '🍵', bin: 'filial' },
      { id: 'return_book', label: '答應同學的事必定做到並準時還書', emoji: '📖', bin: 'honest' }
    ],
    explanation: '孝順敬老與誠實守信都是寶貴的中華傳統美德，值得我們在日常生活中身體力行！'
  },
  {
    id: 'p24',
    stageId: 'stage4',
    type: 'choice',
    topic: '重陽節與敬老',
    svg: () => svgChungYeung(),
    prompt: '因為「九九」與「久久」諧音，寓意長壽，所以重陽節又被稱為哪一個節日？',
    options: ['兒童節', '敬老節（長者節）', '元宵節', '清明節'],
    answer: '敬老節（長者節）',
    explanation: '農曆九月初九重陽節寓意長久長壽，提醒我們要多關心和孝敬家中長輩！'
  },

  // ==================== STAGE 5: 🏙️ 認識香港社區 (2 Sort Bins + 4 SVG Choice) ====================
  {
    id: 'p25',
    stageId: 'stage5',
    type: 'sort_bins',
    topic: '互動分類・香港社區設施',
    prompt: '🏙️ 社區設施分類：將下面 4 個香港常見社區設施，分成「📚 學習與康樂設施」同「🚨 醫療與安全設施」！',
    bins: [
      { id: 'leisure', label: '📚 學習與康樂設施' },
      { id: 'safety', label: '🚨 醫療與安全設施' }
    ],
    items: [
      { id: 'lib', label: '公共圖書館', emoji: '📚', bin: 'leisure' },
      { id: 'fire', label: '消防局', emoji: '🚒', bin: 'safety' },
      { id: 'park', label: '郊野公園', emoji: '🌳', bin: 'leisure' },
      { id: 'hosp', label: '公立醫院', emoji: '🏥', bin: 'safety' }
    ],
    explanation: '好清楚！香港社區配套完善，公共圖書館同郊野公園豐富我哋嘅課餘生活，消防局同醫院守護市民生命安全！'
  },
  {
    id: 'p26',
    stageId: 'stage5',
    type: 'choice',
    topic: '香港緊急求助熱線',
    svg: () => svgEmergency999(),
    prompt: '在香港遇到火警、嚴重意外或需要警察／救護車緊急救援時，應該致電哪個免費緊急電話號碼？',
    options: ['1083', '999', '1823', '1878200'],
    answer: '999',
    explanation: '香港的緊急求助電話是「999」，撥打時要保持冷靜，清楚說出事發地點和情況，而且切勿虛報或當作惡作劇！'
  },
  {
    id: 'p27',
    stageId: 'stage5',
    type: 'sort_bins',
    topic: '互動分類・感謝社區人物',
    prompt: '👷 社區英雄配對：將下面 4 位社區服務人員分成「🚒 緊急救援人員」同「📮 日常社區服務員」！',
    bins: [
      { id: 'rescue', label: '🚒 緊急救援人員' },
      { id: 'daily', label: '📮 日常社區服務員' }
    ],
    items: [
      { id: 'firefighter', label: '消防員（撲滅火警、救援）', emoji: '🧑‍🚒', bin: 'rescue' },
      { id: 'postman', label: '郵差（派遞信件與包裹）', emoji: '📮', bin: 'daily' },
      { id: 'paramedic', label: '救護員（搶救傷病者）', emoji: '🚑', bin: 'rescue' },
      { id: 'librarian', label: '圖書館管理員（管理借閱圖書）', emoji: '👩‍🏫', bin: 'daily' }
    ],
    explanation: '每一位社區服務人員都在默默為香港付出，無論是前線救援還是日常服務，都值得我們尊重和感謝！'
  },
  {
    id: 'p28',
    stageId: 'stage5',
    type: 'choice',
    topic: '香港特色公共交通',
    svg: () => svgHkTransport(),
    prompt: '只在香港島北岸行駛、車身瘦長而且會發出「叮叮」聲響的百年歷史雙層交通工具是什麼？',
    options: ['山頂纜車', '香港電車', '天星小輪', '輕鐵'],
    answer: '香港電車',
    explanation: '香港電車自 1904 年投入服務，是全球唯一全雙層電車車隊，市民親切地稱它為「叮叮」！'
  },
  {
    id: 'p29',
    stageId: 'stage5',
    type: 'choice',
    topic: '香港著名地標',
    svg: () => svgVictoriaHarbour(),
    prompt: '分隔「香港島」與「九龍半島」、以璀璨夜景和天星小輪聞名世界的著名海港叫什麼名字？',
    options: ['吐露港', '維多利亞港', '大潭灣', '赤柱灣'],
    answer: '維多利亞港',
    explanation: '維多利亞港位於香港島與九龍之間，是香港最具代表性的世界級海港和地標！'
  },
  {
    id: 'p30',
    stageId: 'stage5',
    type: 'choice',
    topic: '認識香港區旗',
    svg: () => svgHkFlag(),
    prompt: '香港特別行政區的區旗是紅底配上一朵白色的五瓣花，這朵代表香港的花是什麼？',
    options: ['荷花', '玫瑰花', '洋紫荊花', '牡丹花'],
    answer: '洋紫荊花',
    explanation: '香港區旗以紅色為底色，中央繪有白色動態五瓣洋紫荊花，每片花瓣中有一顆紅色五角星！'
  }
];

// ==================== 香港探索角：6 大社區地標 ====================
export const HK_LANDMARKS = [
  {
    id: 'mtr',
    emoji: '🚇',
    name: '港鐵站',
    tag: '公共交通',
    title: '🚇 港鐵站（MTR）',
    facts: [
      '港鐵連接香港島、九龍同新界，係香港市民每日最常用嘅集體運輸系統之一。',
      '搭港鐵記住「先落後上」、唔好飲食，仲要主動讓座俾有需要嘅乘客！',
      '入閘可以用八達通、感應式信用卡或二維碼車票，非常方便快捷。'
    ],
    tts: '港鐵站係香港好重要嘅公共交通設施，連接港島、九龍同新界。搭港鐵要記住先落後上、車廂內唔可以飲食，同埋主動讓座俾長者同有需要人士！'
  },
  {
    id: 'fire',
    emoji: '🚒',
    name: '消防局',
    tag: '緊急救援',
    title: '🚒 香港消防局',
    facts: [
      '消防員同救護員全年 24 小時當值，負責撲滅火警、攀山拯救同緊急救護服務。',
      '遇到火警或嚴重意外，要即刻保持冷靜並致電 999 求助！',
      '消防車出動時會響起警號，路上其他車輛同途人都應該禮讓佢哋先行。'
    ],
    tts: '消防局嘅消防員同救護員日夜守護市民安全，負責救火同緊急救援。遇到火警記得即刻打 999 求助，千祈唔可以貪玩虛報！'
  },
  {
    id: 'library',
    emoji: '📚',
    name: '公共圖書館',
    tag: '學習閱讀',
    title: '📚 香港公共圖書館',
    facts: [
      '全港各區都有公共圖書館（例如香港中央圖書館），市民可以免費借閱圖書同參加故事工作坊。',
      '喺圖書館入面要保持安靜、將手機較至靜音，亦唔可以喺館內飲食。',
      '借返屋企嘅圖書要小心愛護，唔好摺角或者塗鴉，並要喺到期日前準時歸還。'
    ],
    tts: '香港各區都有公共圖書館，免費俾大家借書同溫習。去圖書館記住要保持安靜、愛護書本，睇完仲要準時還書呀！'
  },
  {
    id: 'hospital',
    emoji: '🏥',
    name: '醫院',
    tag: '醫療健康',
    title: '🏥 公立醫院與診所',
    facts: [
      '醫生、護士同藥劑師喺醫院照顧生病或受傷嘅市民，急症室 24 小時運作。',
      '探病時要保持安靜，進出醫院記得用酒精搓手液或梘液徹底清潔雙手。',
      '珍惜急症室資源：如果只係輕微傷風感冒，可以先睇普通科門診或家庭醫生。'
    ],
    tts: '醫院嘅醫生同護士細心照顧病人，守護社區健康。去醫院探病要保持安靜，進出都要勤洗手預防病菌！'
  },
  {
    id: 'park',
    emoji: '🌳',
    name: '郊野公園',
    tag: '自然保育',
    title: '🌳 香港郊野公園',
    facts: [
      '香港有超過四成土地係郊野公園同自然保護區，例如獅子山、麥理浩徑、大帽山等！',
      '行山遠足要遵守「自己垃圾自己帶走」，唔好餵飼野生動物（如猴子同野豬）。',
      '切勿喺郊野隨意生火或亂拋煙蒂，齊心預防山火，保護香港美麗嘅大自然！'
    ],
    tts: '香港有好靚嘅郊野公園，係一家人行山親近大自然嘅好地方。去郊遊要記得自己垃圾自己帶走，唔好餵野生動物，愛護大自然！'
  },
  {
    id: 'post',
    emoji: '📮',
    name: '郵政局',
    tag: '社區通訊',
    title: '📮 香港郵政局',
    facts: [
      '香港郵政嘅綠色郵筒同郵局遍布各區，幫市民寄送本地同世界各地嘅信件與包裹。',
      '寄信前記得貼上足夠郵票，並喺信封寫清楚收件人同寄件人嘅地址。',
      '郵差叔叔阿姨日曬雨淋為大家派信，係社區好重要嘅無名英雄！'
    ],
    tts: '香港郵政局幫我哋寄信同包裹去本地同世界各地，街頭綠色嘅郵筒好易認。記得多謝辛苦派信嘅郵差哥哥姐姐！'
  }
];

// ==================== 每日好習慣打卡板 ====================
export const DAILY_HABITS = [
  { id: 'h1', icon: '♻️', text: '把廢紙、金屬罐同膠樽洗淨再放三色回收桶' },
  { id: 'h2', icon: '🥗', text: '均衡飲食，多吃蔬菜水果、少喝高糖汽水' },
  { id: 'h3', icon: '🧼', text: '飯前便後用梘液認真洗手最少 20 秒' },
  { id: 'h4', icon: '🤝', text: '乘車排隊守秩序，主動讓座給有需要人士' },
  { id: 'h5', icon: '💡', text: '離開房間隨手關燈，刷牙時關好水龍頭' },
  { id: 'h6', icon: '❤️', text: '關心長輩家人，有禮貌地說「唔該」同「多謝」' }
];
