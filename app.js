// ============================
// 考卷完整題庫資料（校對自 5 頁考卷）
// ============================

const frac = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
const ov = (s) => `<span class="overline">${s}</span>`;
const sysEq = (r1, r2) => `
  <span class="sys-eq math">
    <span class="sys-brace">{</span>
    <span class="sys-rows"><span>${r1}</span><span>${r2}</span></span>
  </span>`;

const svgMathQ5 = `
<svg width="230" height="190" viewBox="-20 -10 230 190" aria-label="直線 L 通過 (3,0) 與 (0,-3)">
  <defs>
    <marker id="arrow5" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
      <polygon points="0 0, 7 3.5, 0 7" fill="currentColor"/>
    </marker>
  </defs>
  <g stroke="currentColor" stroke-width="1.4" fill="currentColor" font-size="12">
    <!-- x軸與y軸 -->
    <line x1="0" y1="85" x2="185" y2="85" marker-end="url(#arrow5)"/>
    <line x1="85" y1="165" x2="85" y2="10" marker-end="url(#arrow5)"/>
    <text x="188" y="89" stroke="none">x</text>
    <text x="89" y="14" stroke="none">y</text>
    <text x="72" y="99" stroke="none">O</text>
    <!-- 直線 L: 過 (3,0)->(130,85) 與 (0,-3)->(85,130) -->
    <line x1="35" y1="180" x2="175" y2="40" stroke="#2563eb" stroke-width="2.4"/>
    <text x="165" y="34" fill="#2563eb" stroke="none" font-weight="bold">L</text>
    <circle cx="130" cy="85" r="3.5" fill="#dc2626" stroke="none"/>
    <text x="132" y="102" stroke="none">(3, 0)</text>
    <circle cx="85" cy="130" r="3.5" fill="#dc2626" stroke="none"/>
    <text x="92" y="136" stroke="none">(0, -3)</text>
  </g>
</svg>`;

const svgMathQ10 = `
<svg width="260" height="200" viewBox="0 0 260 200" aria-label="五條直線斜率比較圖">
  <defs>
    <marker id="arrow10" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
      <polygon points="0 0, 7 3.5, 0 7" fill="currentColor"/>
    </marker>
  </defs>
  <g stroke="currentColor" stroke-width="1.4" fill="currentColor" font-size="12">
    <!-- x軸與y軸 -->
    <line x1="15" y1="130" x2="245" y2="130" marker-end="url(#arrow10)"/>
    <line x1="95" y1="190" x2="95" y2="12" marker-end="url(#arrow10)"/>
    <text x="247" y="134" stroke="none">x</text>
    <text x="99" y="16" stroke="none">y</text>
    <text x="82" y="145" stroke="none">O</text>
    <!-- L3 水平線 y=70 -->
    <line x1="25" y1="70" x2="225" y2="70" stroke="#dc2626" stroke-width="2"/>
    <text x="228" y="74" fill="#dc2626" stroke="none" font-weight="bold">L₃ (m₃=0)</text>
    <!-- L1 較陡正斜率 -->
    <line x1="65" y1="180" x2="185" y2="18" stroke="#2563eb" stroke-width="2"/>
    <text x="188" y="24" fill="#2563eb" stroke="none" font-weight="bold">L₁</text>
    <!-- L2 較緩正斜率 -->
    <line x1="30" y1="148" x2="215" y2="48" stroke="#0891b2" stroke-width="2"/>
    <text x="218" y="52" fill="#0891b2" stroke="none" font-weight="bold">L₂</text>
    <!-- L4 較緩負斜率 -->
    <line x1="35" y1="60" x2="215" y2="178" stroke="#7c3aed" stroke-width="2"/>
    <text x="217" y="182" fill="#7c3aed" stroke="none" font-weight="bold">L₄</text>
    <!-- L5 較陡負斜率 -->
    <line x1="80" y1="22" x2="178" y2="182" stroke="#d97706" stroke-width="2"/>
    <text x="180" y="186" fill="#d97706" stroke="none" font-weight="bold">L₅</text>
  </g>
</svg>`;

const svgMathCalc9 = `
<svg width="240" height="140" viewBox="0 0 240 140" aria-label="平行四邊形 ABCD 示意圖">
  <g stroke="currentColor" stroke-width="1.6" fill="currentColor" font-size="12">
    <polygon points="65,30 165,24 195,95 95,101" fill="rgba(37,99,235,0.08)" stroke="#2563eb" stroke-width="2"/>
    <text x="25" y="30" stroke="none">A(5, 4)</text>
    <text x="168" y="22" stroke="none">B(-3, 5)</text>
    <text x="182" y="116" stroke="none">C(-1, -1)</text>
    <text x="72" y="120" stroke="none">D</text>
  </g>
</svg>`;

const svgMathCalc10 = `
<svg width="230" height="150" viewBox="0 0 230 150" aria-label="三角形 ABC 與 BC 中線示意圖">
  <g stroke="currentColor" stroke-width="1.6" fill="currentColor" font-size="12">
    <polygon points="115,25 45,120 185,120" fill="rgba(22,163,74,0.08)" stroke="#16a34a" stroke-width="2"/>
    <line x1="115" y1="25" x2="115" y2="120" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
    <circle cx="115" cy="120" r="3.5" fill="#dc2626" stroke="none"/>
    <text x="90" y="17" stroke="none">A(1, -3)</text>
    <text x="10" y="138" stroke="none">C(-4, -5)</text>
    <text x="165" y="138" stroke="none">B(2, 9)</text>
    <text x="96" y="140" fill="#dc2626" stroke="none" font-weight="bold">M(-1, 2)</text>
  </g>
</svg>`;

const QUESTIONS = [
  // ==========================
  // 數位科技概論 — 一、選擇題 (1-35)
  // ==========================
  {
    id: "dt-1",
    subject: "digitech",
    part: "part1",
    num: "選擇 1",
    topic: "電腦五大單元",
    stem: "下列對於電腦硬體五大單元的敘述何者有誤？",
    options: [
      { key: "A", text: "輸入單元：待處理的資料須經由此單元進入電腦" },
      { key: "B", text: "輸出單元：處理完成之資料由此單元送出" },
      { key: "C", text: "算術邏輯單元：所有的算術運算均在此單元完成" },
      { key: "D", text: "記憶單元：僅儲存輸入待處理之資料" }
    ],
    answer: "D",
    studentWrong: null,
    explanation: "記憶單元除了儲存「輸入待處理之資料」外，還負責儲存「程式指令」、「運算過程中的中間結果」以及「處理完成待輸出的資料」。"
  },
  {
    id: "dt-2",
    subject: "digitech",
    part: "part1",
    num: "選擇 2",
    topic: "連接埠與週邊",
    stem: "電腦連接外部裝置的 USB 介面適合連接下列哪一種設備？",
    options: [
      { key: "A", text: "電源供應器" },
      { key: "B", text: "隨身碟" },
      { key: "C", text: "RAM" },
      { key: "D", text: "CPU" }
    ],
    answer: "B",
    studentWrong: null,
    explanation: "USB（通用序列匯流排）用於連接外部週邊設備，如隨身碟、鍵盤、滑鼠；CPU 與 RAM 安裝於主機板專用插槽，電源供應器則供應主機內部電源。"
  },
  {
    id: "dt-3",
    subject: "digitech",
    part: "part1",
    num: "選擇 3",
    topic: "連接埠與介面",
    stem: "下列連接埠中，何者無法用來傳輸視訊訊號？",
    options: [
      { key: "A", text: "DVI" },
      { key: "B", text: "HDMI" },
      { key: "C", text: "RJ-45" },
      { key: "D", text: "VGA" }
    ],
    answer: "C",
    studentWrong: null,
    explanation: "RJ-45 是有線網路（乙太網路）接頭，用來傳輸網路封包訊號；DVI、HDMI（含音訊）、VGA 皆屬於顯示器視訊傳輸介面。"
  },
  {
    id: "dt-4",
    subject: "digitech",
    part: "part1",
    num: "選擇 4",
    topic: "CPU 運作原理",
    stem: "請問 CPU 執行一個指令的過程稱為",
    options: [
      { key: "A", text: "機器週期（machine cycle）" },
      { key: "B", text: "擷取週期（fetch cycle）" },
      { key: "C", text: "執行週期（execution cycle）" },
      { key: "D", text: "等待週期（wait cycle）" }
    ],
    answer: "A",
    studentWrong: null,
    explanation: "CPU 執行一個指令的完整過程稱為「機器週期（Machine Cycle）」，包含「擷取週期（取指令＋解碼）」與「執行週期（執行＋回存）」兩大部分。"
  },
  {
    id: "dt-5",
    subject: "digitech",
    part: "part1",
    num: "選擇 5",
    topic: "電腦效能",
    stem: "一般衡量電腦執行速率，主要是比較下列哪一個單元？",
    options: [
      { key: "A", text: "輸入單元" },
      { key: "B", text: "輸出單元" },
      { key: "C", text: "記憶單元" },
      { key: "D", text: "中央處理單元" }
    ],
    answer: "D",
    studentWrong: null,
    explanation: "中央處理單元（CPU，結合控制單元與算術邏輯單元）負責指令解碼與運算，其時脈頻率與核心效能是衡量電腦執行速率的核心指標。"
  },
  {
    id: "dt-6",
    subject: "digitech",
    part: "part1",
    num: "選擇 6",
    topic: "快取記憶體",
    stem: "為了減少對主記憶體的存取次數，以提昇電腦整體執行速，個人電腦的快取記憶體（cache memory）通常以下列何者為材質？",
    options: [
      { key: "A", text: "DRAM" },
      { key: "B", text: "EPROM" },
      { key: "C", text: "ROM" },
      { key: "D", text: "SRAM" }
    ],
    answer: "D",
    studentWrong: null,
    explanation: "SRAM（靜態隨機存取記憶體）讀寫速度極快且不需頻繁充電更新，最適合作為 CPU 與主記憶體之間的快取記憶體（Cache）。"
  },
  {
    id: "dt-7",
    subject: "digitech",
    part: "part1",
    num: "選擇 7",
    topic: "DRAM 與 SRAM",
    stem: "下列關於 DRAM 與 SRAM 的敘述，何者不正確？",
    options: [
      { key: "A", text: "DRAM 須經常充電更新" },
      { key: "B", text: "DRAM 常用來製成快取記憶體" },
      { key: "C", text: "SRAM 存取速度較快" },
      { key: "D", text: "SRAM 的製作成本較高" }
    ],
    answer: "B",
    studentWrong: null,
    explanation: "快取記憶體使用「SRAM」製成；「DRAM」因構造簡單、容量大、成本較低，常用於電腦的「主記憶體」。"
  },
  {
    id: "dt-8",
    subject: "digitech",
    part: "part1",
    num: "選擇 8",
    topic: "記憶體特性",
    stem: "下列何種記憶體屬於非揮發性記憶體，具有可重複讀寫，以及電源關閉時資料仍保留的特性？",
    options: [
      { key: "A", text: "DRAM" },
      { key: "B", text: "SRAM" },
      { key: "C", text: "flash memory" },
      { key: "D", text: "register" }
    ],
    answer: "C",
    studentWrong: "B",
    wrongReason: "考卷誤選 (B) SRAM。注意：SRAM 雖然不必像 DRAM 頻繁刷新，但它仍屬於「揮發性記憶體」，斷電資料就會消失！",
    explanation: "Flash memory（快閃記憶體）為非揮發性記憶體，斷電後資料依然保留且可重複讀寫；DRAM、SRAM 與暫存器（register）均為揮發性記憶體。"
  },
  {
    id: "dt-9",
    subject: "digitech",
    part: "part1",
    num: "選擇 9",
    topic: "BIOS 與快閃記憶體",
    stem: "下列哪一種記憶體屬於非揮發性記憶體，不會因電源關閉而使其中的資料消失，但是可以透過電壓的方式重複抹除資料，可用於基本輸入／輸出系統（Basic Input / Output System, BIOS）中？",
    options: [
      { key: "A", text: "隨機存取記憶體（RAM）" },
      { key: "B", text: "靜態隨機存取記憶體（SRAM）" },
      { key: "C", text: "快閃記憶體（Flash Memory）" },
      { key: "D", text: "快取記憶體（Cache Memory）" }
    ],
    answer: "C",
    studentWrong: "D",
    wrongReason: "考卷誤選 (D) 快取記憶體（Cache）。Cache 是由揮發性的 SRAM 製成，斷電資料即消失；BIOS 需在斷電後保留開機程式！",
    explanation: "現代電腦的 BIOS 儲存於「快閃記憶體（Flash Memory，屬 EEPROM 技術）」中，兼具非揮發性與可用電氣訊號重複抹除更新的特性。"
  },
  {
    id: "dt-10",
    subject: "digitech",
    part: "part1",
    num: "選擇 10",
    topic: "儲存裝置原理",
    stem: "下列哪一種電腦週邊裝置利用一圈圈的磁軌儲存資料？",
    options: [
      { key: "A", text: "行動電源" },
      { key: "B", text: "硬式磁碟" },
      { key: "C", text: "隨身碟" },
      { key: "D", text: "固態硬碟 SSD" }
    ],
    answer: "B",
    studentWrong: "D",
    wrongReason: "題目卷上寫 (B) 正確，但畫卡答案卷第 10 格誤填成 (D)！考試填卡務必對齊檢查。",
    explanation: "傳統硬式磁碟（HDD）靠磁性碟片高速旋轉，在同心圓的「磁軌（Track）」與「磁區（Sector）」上儲存資料；隨身碟與 SSD 則使用快閃記憶體晶片。"
  },
  {
    id: "dt-11",
    subject: "digitech",
    part: "part1",
    num: "選擇 11",
    topic: "記憶體階層",
    stem: "下列有關快取記憶體（Cache Memory）的描述，何者正確？",
    options: [
      { key: "A", text: "是一種動態隨機存取記憶體（DRAM）" },
      { key: "B", text: "主要功能是做為電腦開機時，儲存基礎輸入輸出系統（BIOS）內的程式之用，以加速開機" },
      { key: "C", text: "是 EEPROM 的一種，存取速度高於一般 EEPROM，且電腦電源關閉之後，其內容仍然會被保存" },
      { key: "D", text: "在一般的個人電腦中，其存取的速度低於中央處理器內部暫存器的速度，但高於主記憶體的速度" }
    ],
    answer: "D",
    studentWrong: null,
    explanation: "記憶體存取速度由快至慢為：暫存器（Register） > 快取記憶體（Cache） > 主記憶體（RAM） > 輔助記憶體（SSD/HDD）。"
  },
  {
    id: "dt-12",
    subject: "digitech",
    part: "part1",
    num: "選擇 12",
    topic: "主記憶體規格",
    stem: "個人電腦購買傳單上所標示的記憶體規格，通常是指下列哪一種記憶體？",
    options: [
      { key: "A", text: "ROM" },
      { key: "B", text: "DRAM" },
      { key: "C", text: "SRAM" },
      { key: "D", text: "EEPROM" }
    ],
    answer: "B",
    studentWrong: null,
    explanation: "電腦規格表上常寫的「16GB DDR4 / DDR5 記憶體」即指主記憶體，材質為動態隨機存取記憶體（DRAM）。"
  },
  {
    id: "dt-13",
    subject: "digitech",
    part: "part1",
    num: "選擇 13",
    topic: "印表機類型",
    stem: "銀行的存摺補登機在補登資料時，經常會發出較大的聲響。由此我們可推測補登機應該是使用下列哪一種類型的印表機來列印資料？",
    options: [
      { key: "A", text: "噴墨印表機" },
      { key: "B", text: "點矩陣印表機" },
      { key: "C", text: "雷射印表機" },
      { key: "D", text: "熱昇華印表機" }
    ],
    answer: "B",
    studentWrong: null,
    explanation: "點矩陣印表機為撞擊式印表機，利用印字頭撞擊色帶在紙上成像，聲音較大，能承受較厚存摺與複寫聯單列印。"
  },
  {
    id: "dt-14",
    subject: "digitech",
    part: "part1",
    num: "選擇 14",
    topic: "印表機原理",
    stem: "兆君發現學校更換的印表機是利用加熱加壓的方式，將碳粉壓印到紙上，以列印出文字及影像。請問學校更換的印表機最可能為下列何者？",
    options: [
      { key: "A", text: "點矩陣印表機" },
      { key: "B", text: "噴墨印表機" },
      { key: "C", text: "雷射印表機" },
      { key: "D", text: "3D 印表機" }
    ],
    answer: "C",
    studentWrong: null,
    explanation: "「碳粉 ＋ 加熱加壓定著」是雷射印表機的典型列印機制（噴墨印表機使用液態墨水）。"
  },
  {
    id: "dt-15",
    subject: "digitech",
    part: "part1",
    num: "選擇 15",
    topic: "記憶體分類",
    stem: "下列有關電腦記憶體的敘述，何者正確？",
    options: [
      { key: "A", text: "固態硬碟是一種輔助記憶體" },
      { key: "B", text: "暫存器是一種主記憶體" },
      { key: "C", text: "記憶卡通常使用快取記憶體儲存資料" },
      { key: "D", text: "ROM 是一種揮發性記憶體" }
    ],
    answer: "A",
    studentWrong: null,
    explanation: "(A) 正確；(B) 暫存器位於 CPU 內部，不屬於主記憶體；(C) 記憶卡使用快閃記憶體；(D) ROM 為非揮發性記憶體。"
  },
  {
    id: "dt-16",
    subject: "digitech",
    part: "part1",
    num: "選擇 16",
    topic: "軟體分類",
    stem: "下列何者屬於應用軟體？",
    options: [
      { key: "A", text: "作業系統（Operating System）" },
      { key: "B", text: "語言編譯程式（Programming Language Translators）" },
      { key: "C", text: "公用服務程式（Utilities）" },
      { key: "D", text: "文書處理軟體" }
    ],
    answer: "D",
    studentWrong: null,
    explanation: "系統軟體包含：作業系統、公用服務程式、語言編譯程式、驅動程式；文書處理軟體（如 Word）是解決使用者特定需求的「應用軟體」。"
  },
  {
    id: "dt-17",
    subject: "digitech",
    part: "part1",
    num: "選擇 17",
    topic: "應用軟體取得方式",
    stem: "台灣高鐵的網路訂位系統是屬於",
    options: [
      { key: "A", text: "專案開發軟體" },
      { key: "B", text: "套裝軟體" },
      { key: "C", text: "驅動程式" },
      { key: "D", text: "作業系統" }
    ],
    answer: "A",
    studentWrong: null,
    explanation: "依機構業務流程量身訂做開發的專屬系統（如高鐵訂票、銀行帳務系統）屬於「專案開發軟體（客製化軟體）」。"
  },
  {
    id: "dt-18",
    subject: "digitech",
    part: "part1",
    num: "選擇 18",
    topic: "作業系統辨識",
    stem: "下列何者不屬於作業系統？",
    options: [
      { key: "A", text: "Chrome" },
      { key: "B", text: "Windows" },
      { key: "C", text: "UNIX" },
      { key: "D", text: "macOS" }
    ],
    answer: "A",
    studentWrong: null,
    explanation: "Chrome 是網頁瀏覽器（應用軟體）；Google 推出的筆電作業系統才叫做 ChromeOS。"
  },
  {
    id: "dt-19",
    subject: "digitech",
    part: "part1",
    num: "選擇 19",
    topic: "開放原始碼",
    stem: "下列關於開放原始碼的敘述，何者錯誤？",
    options: [
      { key: "A", text: "開放原始碼是指開放軟體程式碼的授權" },
      { key: "B", text: "開放原始碼可供他人複製、修改、使用" },
      { key: "C", text: "作業系統 Linux 是屬於開放原始碼" },
      { key: "D", text: "開放原始碼修改後的程式可不公開" }
    ],
    answer: "D",
    studentWrong: "A",
    wrongReason: "考卷誤選 (A)。老師特別在答案卷下方抄寫訂正：開放原始碼的核心授權（如 GPL）要求修改後的衍生程式也必須公開原始碼，不可閉源不公開！",
    explanation: "開放原始碼（Open Source）允許他人檢視、複製、修改與散布程式碼，而以 GPL 等 Copyleft 授權為主的規則中，修改再散布後的程式碼也須公開，故 (D) 錯誤。"
  },
  {
    id: "dt-20",
    subject: "digitech",
    part: "part1",
    num: "選擇 20",
    topic: "Windows 系統維護",
    stem: "個人電腦使用 Windows 作業系統，使用一段時間後儲存大檔案的效率逐漸變差，為改善效率，適合針對原磁碟機做下列何種合理的處理？",
    options: [
      { key: "A", text: "磁碟清理" },
      { key: "B", text: "重組並最佳化磁碟機" },
      { key: "C", text: "磁碟檢查錯誤" },
      { key: "D", text: "修復磁碟機" }
    ],
    answer: "B",
    studentWrong: null,
    explanation: "當傳統硬碟重複寫入刪除後，檔案會分散在不連續的磁區（碎片化），執行「重組並最佳化磁碟機」可重新集中排列檔案，加速讀寫效能。"
  },
  {
    id: "dt-21",
    subject: "digitech",
    part: "part1",
    num: "選擇 21",
    topic: "作業系統分類",
    stem: "下列作業系統中，何者不屬於多人多工作業系統？",
    options: [
      { key: "A", text: "iOS" },
      { key: "B", text: "UNIX" },
      { key: "C", text: "Linux" },
      { key: "D", text: "Windows Server" }
    ],
    answer: "A",
    studentWrong: null,
    explanation: "iOS（以及 Android、Windows 桌機版、macOS）屬於「單人多工」作業系統；UNIX、Linux、Windows Server 屬於「多人多工」作業系統。"
  },
  {
    id: "dt-22",
    subject: "digitech",
    part: "part1",
    num: "選擇 22",
    topic: "電腦網路規模",
    stem: "下列 3 種電腦網路，請依據其規模（涵蓋的範圍）由大到小排列順序　a. 區域網路　b. 網際網路　c. 廣域網路",
    options: [
      { key: "A", text: "abc" },
      { key: "B", text: "bca" },
      { key: "C", text: "acb" },
      { key: "D", text: "cab" }
    ],
    answer: "B",
    studentWrong: null,
    explanation: "涵蓋範圍由大到小為：網際網路（b, Internet，全球性） > 廣域網路（c, WAN，跨城市／國家） > 區域網路（a, LAN，單一建築或校園），故順序為 bca。"
  },
  {
    id: "dt-23",
    subject: "digitech",
    part: "part1",
    num: "選擇 23",
    topic: "Linux 特性",
    stem: "下列關於 Linux 作業系統的敘述何者最正確？",
    options: [
      { key: "A", text: "不具備記憶體管理的功能" },
      { key: "B", text: "是一個單人多工的作業系統" },
      { key: "C", text: "屬於開放原始碼（open source）的軟體，可自行依需求修改核心" },
      { key: "D", text: "所有版本皆沒有圖形化使用者介面，只能以文字命令與其溝通" }
    ],
    answer: "C",
    studentWrong: null,
    explanation: "Linux 是開放原始碼、多人多工的作業系統，具備完整記憶體管理能力，且如 Ubuntu 等版本皆提供圖形化使用者介面（GUI）。"
  },
  {
    id: "dt-24",
    subject: "digitech",
    part: "part1",
    num: "選擇 24",
    topic: "作業系統定義",
    stem: "能控制與協調在電腦中運作的程式，並提供使用者介面、分配與管理資源、服務與保護等功能的系統，與下列哪項最相關？",
    options: [
      { key: "A", text: "檔案系統（File System）" },
      { key: "B", text: "文書系統（Office System）" },
      { key: "C", text: "作業系統（Operating System）" },
      { key: "D", text: "程式系統（Programming System）" }
    ],
    answer: "C",
    studentWrong: null,
    explanation: "作業系統（OS）是電腦硬體與使用者／應用程式之間的橋樑，掌管資源分配、程式協調與系統安全保護。"
  },
  {
    id: "dt-25",
    subject: "digitech",
    part: "part1",
    num: "選擇 25",
    topic: "雲端運算概念",
    stem: "下列關於雲端的敘述，何者錯誤？",
    options: [
      { key: "A", text: "雲端資源可分為基礎建設、開發平台、應用軟體" },
      { key: "B", text: "甲骨文公司的 Oracle Cloud 屬於雲端資源中的 PaaS" },
      { key: "C", text: "雲端服務可在離線狀態使用" },
      { key: "D", text: "YouTube 屬於雲端資源組成架構中的 SaaS" }
    ],
    answer: "C",
    studentWrong: null,
    explanation: "雲端服務的核心特性是透過網際網路存取遠端運算與儲存資源，因此必須在連網狀態下才能使用雲端服務。"
  },
  {
    id: "dt-26",
    subject: "digitech",
    part: "part1",
    num: "選擇 26",
    topic: "雲端服務模式",
    stem: "Google Map 地圖服務屬於下列何種雲端服務模式？",
    options: [
      { key: "A", text: "IaaS" },
      { key: "B", text: "MaaS" },
      { key: "C", text: "PaaS" },
      { key: "D", text: "SaaS" }
    ],
    answer: "D",
    studentWrong: null,
    explanation: "終端使用者直接開啟瀏覽器或 App 即可使用現成軟體功能（如 Google 地圖、Gmail、YouTube），屬於「軟體即服務（SaaS）」。"
  },
  {
    id: "dt-27",
    subject: "digitech",
    part: "part1",
    num: "選擇 27",
    topic: "PaaS 平台即服務",
    stem: "下列關於平台即服務（PaaS）的敘述，何者錯誤？",
    options: [
      { key: "A", text: "儲存設備、網路建設、資安設備屬於 PaaS" },
      { key: "B", text: "開發平台通常會提供作業系統、資料庫供開發者使用" },
      { key: "C", text: "Microsoft Azure 屬於 PaaS" },
      { key: "D", text: "PaaS 為 Platform as a Service 的縮寫" }
    ],
    answer: "A",
    studentWrong: null,
    explanation: "儲存設備、實體伺服器、網路與資安基礎硬體設施屬於「基礎建設即服務（IaaS）」，而非 PaaS。"
  },
  {
    id: "dt-28",
    subject: "digitech",
    part: "part1",
    num: "選擇 28",
    topic: "SaaS 辨識",
    stem: "下列何者不屬於雲端資源組成架構中的應用軟體？",
    options: [
      { key: "A", text: "LINE" },
      { key: "B", text: "YouTube" },
      { key: "C", text: "Windows" },
      { key: "D", text: "Facebook" }
    ],
    answer: "C",
    studentWrong: null,
    explanation: "Windows 是安裝於個人電腦本機端的系統軟體（作業系統）；LINE、YouTube、Facebook 皆為雲端應用軟體服務（SaaS）。"
  },
  {
    id: "dt-29",
    subject: "digitech",
    part: "part1",
    num: "選擇 29",
    topic: "IaaS 基礎建設即服務",
    stem: "甲公司興建海底光纖纜線，提供跨國網路更佳的傳輸品質，請問甲公司所興建的工程屬於下列哪一種雲端資源組成架構？",
    options: [
      { key: "A", text: "Paas" },
      { key: "B", text: "Iaas" },
      { key: "C", text: "SaaS" },
      { key: "D", text: "BaaS" }
    ],
    answer: "B",
    studentWrong: null,
    explanation: "海底光纖纜線、機房、伺服器與網路骨幹屬於底層硬體設施，即「基礎建設即服務（IaaS）」。"
  },
  {
    id: "dt-30",
    subject: "digitech",
    part: "part1",
    num: "選擇 30",
    topic: "作業系統功能",
    stem: "在作業系統中，管理每項工作的處理順序，稱之為？",
    options: [
      { key: "A", text: "程序管理" },
      { key: "B", text: "通訊管理" },
      { key: "C", text: "檔案管理" },
      { key: "D", text: "輸出／輸入管理" }
    ],
    answer: "A",
    studentWrong: null,
    explanation: "管理各項工作（Process）進入 CPU 的排程與處理順序，稱為「程序管理（工作排程）」。"
  },
  {
    id: "dt-31",
    subject: "digitech",
    part: "part1",
    num: "選擇 31",
    topic: "作業系統功能",
    stem: "管理「使用者帳號」、「密碼」與「使用權限」等功能，是多工作業系統的哪一項功能？",
    options: [
      { key: "A", text: "輸入管理" },
      { key: "B", text: "效能監督" },
      { key: "C", text: "系統保護" },
      { key: "D", text: "記憶體管理" }
    ],
    answer: "C",
    studentWrong: null,
    explanation: "透過帳號密碼驗證及存取權限控管，防止未授權存取或系統破壞，屬於「系統保護」功能。"
  },
  {
    id: "dt-32",
    subject: "digitech",
    part: "part1",
    num: "選擇 32",
    topic: "檔案屬性",
    stem: "如果希望電腦中的資料檔案不被任意修改，應該將資料檔案的屬性設為",
    options: [
      { key: "A", text: "讀寫" },
      { key: "B", text: "保存" },
      { key: "C", text: "唯讀" },
      { key: "D", text: "隱藏" }
    ],
    answer: "C",
    studentWrong: null,
    explanation: "設定「唯讀（Read-only）」屬性後，使用者只能開啟閱讀該檔案內容，無法直接修改或覆寫儲存。"
  },
  {
    id: "dt-33",
    subject: "digitech",
    part: "part1",
    num: "選擇 33",
    topic: "作業系統功能",
    stem: "由於電腦的主記憶體容量有限，作業系統必須協調主記憶體的分配與利用，讓程式執行完成後，釋放記憶體，再讓其他程式使用。以上說明作業系統的何項功能？",
    options: [
      { key: "A", text: "檔案管理" },
      { key: "B", text: "輸出／輸入管理" },
      { key: "C", text: "使用者管理" },
      { key: "D", text: "記憶體管理" }
    ],
    answer: "D",
    studentWrong: null,
    explanation: "協調配置主記憶體空間給各個程式，並在結束時回收釋放空間，即為「記憶體管理」。"
  },
  {
    id: "dt-34",
    subject: "digitech",
    part: "part1",
    num: "選擇 34",
    topic: "Windows 快捷鍵",
    stem: "在 Windows 作業系統中，透過按下下列哪一組組合鍵，可開啟「工作管理員」？",
    options: [
      { key: "A", text: "Shift + Enter" },
      { key: "B", text: "Ctrl + Alt + Delete" },
      { key: "C", text: "Ctrl + Shift + Delete" },
      { key: "D", text: "Enter + Delete" }
    ],
    answer: "B",
    studentWrong: null,
    explanation: "在 Windows 中按下 Ctrl + Alt + Delete 可開啟安全選項畫面並點選「工作管理員」（若為 Ctrl + Shift + Esc 則可直接開啟，題目選項選 B）。"
  },
  {
    id: "dt-35",
    subject: "digitech",
    part: "part1",
    num: "選擇 35",
    topic: "套裝軟體應用",
    stem: "下列哪一種套裝軟體最適合用來進行財務分析的工作？",
    options: [
      { key: "A", text: "GIMP" },
      { key: "B", text: "Excel" },
      { key: "C", text: "Word" },
      { key: "D", text: "Impress" }
    ],
    answer: "B",
    studentWrong: null,
    explanation: "Excel 為試算表軟體，提供公式函數與圖表分析，最適合財務報表與數據統計；GIMP 為影像處理、Word 為文書處理、Impress 為簡報軟體。"
  },

  // ==========================
  // 數位科技概論 — 二、填充題 (36-42，共 15 格)
  // ==========================
  {
    id: "dt-f36",
    subject: "digitech",
    part: "part2",
    num: "填充 36 (格 1~4)",
    topic: "電腦五大單元",
    stem: "電腦的 5 大單元：輸入單元、___(1)___、___(2)___、___(3)___、___(4)___。",
    blanks: [
      { idx: 1, ans: "輸出單元", accept: ["輸出單元"] },
      { idx: 2, ans: "記憶單元", accept: ["記憶單元"] },
      { idx: 3, ans: "算術邏輯單元", accept: ["算術邏輯單元", "算術/邏輯單元"] },
      { idx: 4, ans: "控制單元", accept: ["控制單元"] }
    ],
    answerText: "(1) 輸出單元　(2) 記憶單元　(3) 算術邏輯單元　(4) 控制單元",
    studentWrong: null,
    explanation: "電腦硬體五大單元為：輸入單元、輸出單元、記憶單元、算術邏輯單元（ALU）、控制單元（CU）。其中 ALU + CU 合稱中央處理單元（CPU）。"
  },
  {
    id: "dt-f37",
    subject: "digitech",
    part: "part2",
    num: "填充 37 (格 5~6)",
    topic: "生活中的記憶體",
    stem: "生活中常見的悠遊卡是使用 ___(5)___ 作為記憶體；智慧型手機是使用 ___(6)___ 作為記憶體。",
    blanks: [
      { idx: 5, ans: "EEPROM", accept: ["EEPROM", "電子式可抹除可程式唯讀記憶體"] },
      { idx: 6, ans: "Flash Memory", accept: ["Flash Memory", "Flash", "快閃記憶體"] }
    ],
    answerText: "(5) EEPROM　(6) Flash Memory（快閃記憶體）",
    studentWrong: null,
    explanation: "悠遊卡、晶片卡容量小且需局部改寫交易紀錄，常使用 EEPROM；智慧型手機、隨身碟、記憶卡則使用容量大的 Flash Memory（快閃記憶體）。"
  },
  {
    id: "dt-f38",
    subject: "digitech",
    part: "part2",
    num: "填充 38 (格 7~8)",
    topic: "CPU 暫存器",
    stem: "在 CPU 中有多種不同功能的暫存器，其中用來存放運算結果的是 ___(7)___；用來存放下一個要執行的位址的是 ___(8)___。",
    blanks: [
      { idx: 7, ans: "累加器", accept: ["累加器", "AC", "Accumulator"] },
      { idx: 8, ans: "程式計數器", accept: ["程式計數器", "PC", "Program Counter"] }
    ],
    answerText: "(7) 累加器　(8) 程式計數器",
    studentWrong: "(8) 誤寫成「指令暫存器」",
    wrongReason: "極易混淆！指令暫存器（IR）存放「正在執行的指令內容」；程式計數器（PC）才是存放「下一個要執行指令的記憶體位址」！",
    explanation: "累加器（Accumulator）存放算術邏輯運算的暫時或最終結果；程式計數器（Program Counter, PC）記錄下一個要擷取指令的記憶體位址。"
  },
  {
    id: "dt-f39",
    subject: "digitech",
    part: "part2",
    num: "填充 39 (格 9~10)",
    topic: "常見作業系統類別",
    stem: `常見作業系統的類別：
      <table class="blank-table">
        <tr><th>作業系統類別</th><th>常見的作業系統</th></tr>
        <tr><td>單人單工</td><td>MS-DOS</td></tr>
        <tr><td>___(9)___</td><td>Windows、macOS、Android、iOS</td></tr>
        <tr><td>___(10)___</td><td>Unix、Linux</td></tr>
      </table>`,
    blanks: [
      { idx: 9, ans: "單人多工", accept: ["單人多工"] },
      { idx: 10, ans: "多人多工", accept: ["多人多工"] }
    ],
    answerText: "(9) 單人多工　(10) 多人多工",
    studentWrong: null,
    explanation: "MS-DOS 一次只能單人操作單一程式（單人單工）；個人電腦與手機系統為單人多工；伺服器等級的 Unix、Linux 支援多位使用者同時連線多工執行（多人多工）。"
  },
  {
    id: "dt-f40",
    subject: "digitech",
    part: "part2",
    num: "填充 40 (格 11~12)",
    topic: "雲端資源三大架構",
    stem: "雲端資源的組成架構可概略分為 ___(11)___（IaaS）、平台即服務（PaaS）、___(12)___（SaaS）。",
    blanks: [
      { idx: 11, ans: "基礎建設即服務", accept: ["基礎建設即服務", "基礎設施即服務"] },
      { idx: 12, ans: "軟體即服務", accept: ["軟體即服務"] }
    ],
    answerText: "(11) 基礎建設即服務　(12) 軟體即服務",
    studentWrong: null,
    explanation: "IaaS = Infrastructure as a Service（基礎建設即服務）、PaaS = Platform as a Service（平台即服務）、SaaS = Software as a Service（軟體即服務）。"
  },
  {
    id: "dt-f41",
    subject: "digitech",
    part: "part2",
    num: "填充 41 (格 13)",
    topic: "作業系統角色",
    stem: "___(13)___ 是一套用來指揮與協調電腦系統運作的軟體程式，通常具有工作排程、資源管理、系統保護與網路控管等 3 大類功能。",
    blanks: [
      { idx: 13, ans: "作業系統", accept: ["作業系統", "OS"] }
    ],
    answerText: "(13) 作業系統",
    studentWrong: "(13) 誤寫成「驅動程式」",
    wrongReason: "驅動程式只負責特定硬體與 OS 的溝通；負責指揮協調整台電腦、進行工作排程與資源管理的核心是「作業系統」！",
    explanation: "作業系統（Operating System）負責統籌電腦軟硬體資源，主要功能包含程序／工作排程、記憶體與檔案資源管理、系統保護與網路控管。"
  },
  {
    id: "dt-f42",
    subject: "digitech",
    part: "part2",
    num: "填充 42 (格 14~15)",
    topic: "CPU 工作排程演算法",
    stem: `在作業系統中，常見 3 種工作排程演算法：<br/>
      • ___(14)___：先進入 CPU 工作排程的程序就先執行，一個程序執行完才執行下一個。<br/>
      • 最短工作優先（SJF）：先判斷 CPU 處理程序所需的時間，處理時間愈短，愈優先處理。<br/>
      • ___(15)___：每個程序都事先安排了一個優先順序，優先順序愈高的程序愈先處理。`,
    blanks: [
      { idx: 14, ans: "先來先服務", accept: ["先來先服務", "先到先服務", "FCFS"] },
      { idx: 15, ans: "優先排程", accept: ["優先排程", "優先權排程", "優先順序排程"] }
    ],
    answerText: "(14) 先來先服務　(15) 優先排程",
    studentWrong: null,
    explanation: "三種常見排程演算法：先來先服務（FCFS）、最短工作優先（SJF）、優先排程（Priority Scheduling）。"
  },

  // ==========================
  // 數學 — 一、單選題 (1-10)
  // ==========================
  {
    id: "m-1",
    subject: "math",
    part: "part1",
    num: "單選 1",
    topic: "直線截距",
    stem: `<span class="math">直線 5x + 2y = 10 在 y 截距為</span>`,
    options: [
      { key: "A", text: `<span class="math">-5</span>` },
      { key: "B", text: `<span class="math">2</span>` },
      { key: "C", text: `<span class="math">5</span>` },
      { key: "D", text: `<span class="math">-2</span>` }
    ],
    answer: "C",
    studentWrong: null,
    explanation: `求 <span class="math">y</span> 截距時，令 <span class="math">x = 0</span> 代入方程式：<br/>
      <span class="math">5(0) + 2y = 10 ⇒ 2y = 10 ⇒ y = 5</span>。`
  },
  {
    id: "m-2",
    subject: "math",
    part: "part1",
    num: "單選 2",
    topic: "點斜式",
    stem: `<span class="math">已知直線 L 通過 (1, -6)，且斜率為 -3，則 L 的方程式為何？</span>`,
    options: [
      { key: "A", text: `<span class="math">3x + y + 3 = 0</span>` },
      { key: "B", text: `<span class="math">6x - y - 3 = 0</span>` },
      { key: "C", text: `<span class="math">3x - y - 9 = 0</span>` },
      { key: "D", text: `<span class="math">x - 6y + 3 = 0</span>` }
    ],
    answer: "A",
    studentWrong: null,
    explanation: `使用點斜式 <span class="math">y - y₁ = m(x - x₁)</span>：<br/>
      <span class="math">y - (-6) = -3(x - 1)</span><br/>
      <span class="math">y + 6 = -3x + 3</span><br/>
      移項得 <span class="math">3x + y + 3 = 0</span>。`
  },
  {
    id: "m-3",
    subject: "math",
    part: "part1",
    num: "單選 3",
    topic: "兩點斜率公式",
    stem: `<span class="math">設直線 L 通過 A(5, a)、B(1 - a, 3) 兩點，且斜率為 2，則 a =</span>`,
    options: [
      { key: "A", text: `<span class="math">-11</span>` },
      { key: "B", text: `<span class="math">11</span>` },
      { key: "C", text: `<span class="math">-5</span>` },
      { key: "D", text: `<span class="math">5</span>` }
    ],
    answer: "A",
    studentWrong: null,
    explanation: `由兩點斜率公式 <span class="math">m = ${frac("y₂ - y₁", "x₂ - x₁")}</span>：<br/>
      <span class="math">${frac("3 - a", "(1 - a) - 5")} = 2 ⇒ ${frac("3 - a", "-4 - a")} = 2</span><br/>
      <span class="math">3 - a = -8 - 2a ⇒ a = -11</span>。`
  },
  {
    id: "m-4",
    subject: "math",
    part: "part1",
    num: "單選 4",
    topic: "平行線方程式",
    stem: `<span class="math">試求過點 P(0, -2)，且與 4x - y - 6 = 0 平行的直線方程式為何？</span>`,
    options: [
      { key: "A", text: `<span class="math">4x + y + 2 = 0</span>` },
      { key: "B", text: `<span class="math">x + 4y + 8 = 0</span>` },
      { key: "C", text: `<span class="math">x - 4y - 8 = 0</span>` },
      { key: "D", text: `<span class="math">4x - y - 2 = 0</span>` }
    ],
    answer: "D",
    studentWrong: null,
    explanation: `與 <span class="math">4x - y - 6 = 0</span> 平行的直線可設為 <span class="math">4x - y + k = 0</span>。<br/>
      將點 <span class="math">P(0, -2)</span> 代入：<span class="math">4(0) - (-2) + k = 0 ⇒ 2 + k = 0 ⇒ k = -2</span>。<br/>
      故直線方程式為 <span class="math">4x - y - 2 = 0</span>。`
  },
  {
    id: "m-5",
    subject: "math",
    part: "part1",
    num: "單選 5",
    topic: "直線圖形判讀",
    stem: `<span class="math">已知坐標平面上有一直線 L，如圖所示，則下列敘述何者正確？</span>`,
    diagram: svgMathQ5,
    options: [
      { key: "A", text: `<span class="math">x 截距為 -3</span>` },
      { key: "B", text: `<span class="math">y 截距為 3</span>` },
      { key: "C", text: `<span class="math">L 的斜率為 1</span>` },
      { key: "D", text: `<span class="math">L 的方程式為 y = x + 3</span>` }
    ],
    answer: "C",
    studentWrong: null,
    explanation: `由圖可知直線過 <span class="math">(3, 0)</span> 與 <span class="math">(0, -3)</span>：<br/>
      • <span class="math">x</span> 截距為 <span class="math">3</span>（故 A 錯）、<span class="math">y</span> 截距為 <span class="math">-3</span>（故 B 錯）<br/>
      • 斜率 <span class="math">m = ${frac("0 - (-3)", "3 - 0")} = ${frac("3", "3")} = 1</span>（故 <b>C 正確</b>）<br/>
      • 直線方程式為 <span class="math">y = x - 3</span>（故 D 錯）。`
  },
  {
    id: "m-6",
    subject: "math",
    part: "part1",
    num: "單選 6",
    topic: "兩直線垂直",
    stem: `<span class="math">L₁: ax + 8y - b = 0 與 L₂: 4x - 3y + 5 = 0 垂直，則 a =</span>`,
    options: [
      { key: "A", text: `<span class="math">6</span>` },
      { key: "B", text: `<span class="math">-6</span>` },
      { key: "C", text: `<span class="math">3</span>` },
      { key: "D", text: `<span class="math">-3</span>` }
    ],
    answer: "A",
    studentWrong: null,
    explanation: `兩直線垂直 ⇔ 斜率乘積為 <span class="math">-1</span>（或法向量內積 <span class="math">a₁a₂ + b₁b₂ = 0</span>）：<br/>
      方法一（斜率）：<span class="math">m₁ = -${frac("a", "8")}</span>，<span class="math">m₂ = ${frac("4", "3")}</span>，故 <span class="math">(-${frac("a", "8")}) × ${frac("4", "3")} = -1 ⇒ -${frac("a", "6")} = -1 ⇒ a = 6</span>。<br/>
      方法二（係數法）：<span class="math">4a + 8(-3) = 0 ⇒ 4a = 24 ⇒ a = 6</span>。`
  },
  {
    id: "m-7",
    subject: "math",
    part: "part1",
    num: "單選 7",
    topic: "直角三角形與斜率垂直",
    stem: `<span class="math">若 A(1, -2)、B(7, 1)、C(k, 2) 為 △ABC 的三頂點，且 ∠A = 90°，則 k 之值為何？</span>`,
    options: [
      { key: "A", text: `<span class="math">${frac("15", "2")}</span>` },
      { key: "B", text: `<span class="math">${frac("13", "2")}</span>` },
      { key: "C", text: `<span class="math">3</span>` },
      { key: "D", text: `<span class="math">-1</span>` }
    ],
    answer: "D",
    studentWrong: null,
    explanation: `因為 <span class="math">∠A = 90°</span>，所以 <span class="math">${ov("AB")} ⊥ ${ov("AC")}</span>，即 <span class="math">m<sub>AB</sub> · m<sub>AC</sub> = -1</span>。<br/>
      <span class="math">m<sub>AB</sub> = ${frac("1 - (-2)", "7 - 1")} = ${frac("3", "6")} = ${frac("1", "2")}</span><br/>
      <span class="math">m<sub>AC</sub> = ${frac("2 - (-2)", "k - 1")} = ${frac("4", "k - 1")}</span><br/>
      <span class="math">${frac("1", "2")} × ${frac("4", "k - 1")} = -1 ⇒ ${frac("2", "k - 1")} = -1 ⇒ k - 1 = -2 ⇒ k = -1</span>。`
  },
  {
    id: "m-8",
    subject: "math",
    part: "part1",
    num: "單選 8",
    topic: "點到直線距離",
    stem: `<span class="math">已知直角坐標平面上有三點 A(3, 1)、B(5, -2)、C(-7, 3)，求點 A 到直線 BC 的距離。</span>`,
    options: [
      { key: "A", text: `<span class="math">1</span>` },
      { key: "B", text: `<span class="math">2</span>` },
      { key: "C", text: `<span class="math">3</span>` },
      { key: "D", text: `<span class="math">4</span>` }
    ],
    answer: "B",
    studentWrong: null,
    explanation: `1. 先求直線 <span class="math">BC</span> 方程式：<br/>
      斜率 <span class="math">m = ${frac("3 - (-2)", "-7 - 5")} = -${frac("5", "12")}</span>，點斜式：<span class="math">y - (-2) = -${frac("5", "12")}(x - 5)</span><br/>
      整理得 <span class="math">5x + 12y - 1 = 0</span>。<br/>
      2. 套用點到直線距離公式，求 <span class="math">A(3, 1)</span> 到 <span class="math">5x + 12y - 1 = 0</span> 的距離：<br/>
      <span class="math">d = ${frac("|5(3) + 12(1) - 1|", "√(5² + 12²)")} = ${frac("|15 + 12 - 1|", "13")} = ${frac("26", "13")} = 2</span>。`
  },
  {
    id: "m-9",
    subject: "math",
    part: "part1",
    num: "單選 9",
    topic: "三點共線",
    stem: `<span class="math">若 A(2, 1)、B(10, 5)、C(6, k) 三點在坐標平面上無法圍成一個三角形，則 k =？</span>`,
    options: [
      { key: "A", text: `<span class="math">2</span>` },
      { key: "B", text: `<span class="math">3</span>` },
      { key: "C", text: `<span class="math">4</span>` },
      { key: "D", text: `<span class="math">5</span>` }
    ],
    answer: "B",
    studentWrong: null,
    explanation: `三點無法圍成三角形 ⇔ <b>三點共線</b>（任意兩段斜率相等）：<br/>
      <span class="math">m<sub>AB</sub> = ${frac("5 - 1", "10 - 2")} = ${frac("4", "8")} = ${frac("1", "2")}</span><br/>
      <span class="math">m<sub>AC</sub> = ${frac("k - 1", "6 - 2")} = ${frac("k - 1", "4")} = ${frac("1", "2")} ⇒ k - 1 = 2 ⇒ k = 3</span>。`
  },
  {
    id: "m-10",
    subject: "math",
    part: "part1",
    num: "單選 10",
    topic: "斜率正負與乘積判別",
    stem: `<span class="math">如附圖，直線 L₁、L₂、L₃、L₄、L₅ 的斜率分別為 m₁、m₂、m₃、m₄、m₅，下列何者錯誤？</span>`,
    diagram: svgMathQ10,
    options: [
      { key: "A", text: `<span class="math">m₁ · m₂ · m₃ = 0</span>` },
      { key: "B", text: `<span class="math">m₂ · m₃ · m₄ &lt; 0</span>` },
      { key: "C", text: `<span class="math">m₁ · m₄ · m₅ &gt; 0</span>` },
      { key: "D", text: `<span class="math">m₁ · m₂ · m₄ &lt; 0</span>` }
    ],
    answer: "B",
    studentWrong: "A",
    wrongReason: "考卷誤選 (A)（被扣 4 分）。老師批註：L₃ 為水平線（平行 x 軸），故斜率 m₃ = 0！只要乘積裡有 m₃，結果一定等於 0，不可能小於 0！",
    explanation: `由圖形判讀各斜率正負：<br/>
      • 左下到右上（正斜率）：<span class="math">m₁ &gt; 0，m₂ &gt; 0</span><br/>
      • 水平線：<span class="math">m₃ = 0</span><br/>
      • 左上到右下（負斜率）：<span class="math">m₄ &lt; 0，m₅ &lt; 0</span><br/>
      逐項檢查：<br/>
      • (A) 含 <span class="math">m₃ = 0</span>，故乘積 <span class="math">= 0</span>（正確）<br/>
      • (B) 含 <span class="math">m₃ = 0</span>，故 <span class="math">m₂ · m₃ · m₄ = 0</span>，不可能 <span class="math">&lt; 0</span>（<b>錯誤，選 B</b>）<br/>
      • (C) <span class="math">(+)( - )( - ) = + &gt; 0</span>（正確）<br/>
      • (D) <span class="math">(+)(+)( - ) = - &lt; 0</span>（正確）。`
  },

  // ==========================
  // 數學 — 二、計算題 (1-10)
  // ==========================
  {
    id: "mc-1",
    subject: "math",
    part: "part2",
    num: "計算 1",
    topic: "兩直線平行",
    stem: `<span class="math">設兩直線 L₁: 3x + 2y - 5 = 0 與 L₂: kx - 4y + 2 = 0 相互平行，試求 k =？</span>`,
    answerText: `<span class="math">k = -6</span>`,
    studentWrong: null,
    explanation: `兩直線平行 ⇒ 斜率相等：<br/>
      <span class="math">m₁ = -${frac("3", "2")}</span>，<span class="math">m₂ = -${frac("k", "-4")} = ${frac("k", "4")}</span><br/>
      <span class="math">-${frac("3", "2")} = ${frac("k", "4")} ⇒ 2k = -12 ⇒ k = -6</span><br/>
      （驗算常數項不成比例：<span class="math">${frac("3", "-6")} = ${frac("2", "-4")} ≠ ${frac("-5", "2")}</span>，確實平行非重合。）`
  },
  {
    id: "mc-2",
    subject: "math",
    part: "part2",
    num: "計算 2",
    topic: "二元一次方程組判別",
    stem: `試判別下列各方程組為相容、相依或矛盾方程組：<br/>
      (1) ${sysEq("4x - y - 7 = 0", "12x - 3y + 21 = 0")}　　
      (2) ${sysEq("8x + 12y - 4 = 0", "2x + 3y - 1 = 0")}`,
    answerText: `(1) 矛盾方程組　(2) 相依方程組`,
    studentWrong: null,
    explanation: `比較係數比例 <span class="math">${frac("a₁", "a₂")}、${frac("b₁", "b₂")}、${frac("c₁", "c₂")}</span>：<br/>
      • (1) <span class="math">${frac("4", "12")} = ${frac("-1", "-3")} = ${frac("1", "3")} ≠ ${frac("-7", "21")}</span>（兩直線平行、無解）⇒ <b>矛盾方程組</b><br/>
      • (2) <span class="math">${frac("8", "2")} = ${frac("12", "3")} = ${frac("-4", "-1")} = 4</span>（兩直線重合、無限多組解）⇒ <b>相依方程組</b><br/>
      （補充：若 <span class="math">${frac("a₁", "a₂")} ≠ ${frac("b₁", "b₂")}</span> 恰有一解，則為相容／獨立方程組。）`
  },
  {
    id: "mc-3",
    subject: "math",
    part: "part2",
    num: "計算 3",
    topic: "斜截式",
    stem: `<span class="math">若直線 L 的斜率為 -${frac("2", "3")}，y 截距為 4，試求直線 L 的方程式。</span>`,
    answerText: `<span class="math">2x + 3y - 12 = 0</span>`,
    studentWrong: null,
    explanation: `<span class="math">y</span> 截距為 <span class="math">4</span> 表示直線過點 <span class="math">(0, 4)</span>，套用斜截式 <span class="math">y = mx + b</span>：<br/>
      <span class="math">y = -${frac("2", "3")}x + 4</span><br/>
      等號兩邊同乘 <span class="math">3</span>：<span class="math">3y = -2x + 12</span><br/>
      移項整理得：<span class="math">2x + 3y - 12 = 0</span>。`
  },
  {
    id: "mc-4",
    subject: "math",
    part: "part2",
    num: "計算 4",
    topic: "兩平行線距離",
    stem: `<span class="math">試求兩平行線 L₁: y = -2x - 3 與 L₂: 6x + 3y = 18 的距離為何？</span>`,
    answerText: `<span class="math">${frac("9", "√5")}</span>（或有理化 <span class="math">${frac("9√5", "5")}</span>）`,
    studentWrong: null,
    explanation: `使用兩平行線距離公式前，<b>務必先將 <span class="math">x, y</span> 係數化為相同</b>：<br/>
      <span class="math">L₁: 2x + y + 3 = 0</span>（同乘 3 得 <span class="math">6x + 3y + 9 = 0</span>）<br/>
      <span class="math">L₂: 6x + 3y - 18 = 0</span><br/>
      <span class="math">d = ${frac("|9 - (-18)|", "√(6² + 3²)")} = ${frac("27", "√45")} = ${frac("27", "3√5")} = ${frac("9", "√5")} = ${frac("9√5", "5")}</span>。`
  },
  {
    id: "mc-5",
    subject: "math",
    part: "part2",
    num: "計算 5",
    topic: "三點共線求未知數",
    stem: `<span class="math">平面上三點 A(9, -17)、B(2, -3)、C(-5, a)，若 C 點為直線 AB 上一點，則 a =？</span>`,
    answerText: `<span class="math">a = 11</span>`,
    studentWrong: null,
    explanation: `<span class="math">C</span> 在直線 <span class="math">AB</span> 上即三點共線，故 <span class="math">m<sub>AB</sub> = m<sub>BC</sub></span>：<br/>
      <span class="math">m<sub>AB</sub> = ${frac("-3 - (-17)", "2 - 9")} = ${frac("14", "-7")} = -2</span><br/>
      <span class="math">m<sub>BC</sub> = ${frac("-3 - a", "2 - (-5)")} = ${frac("-3 - a", "7")} = -2</span><br/>
      <span class="math">-3 - a = -14 ⇒ a = 11</span>。`
  },
  {
    id: "mc-6",
    subject: "math",
    part: "part2",
    num: "計算 6",
    topic: "點到直線距離公式",
    stem: `<span class="math">試求平面上一點 P(-5, -6) 到直線 L: 4x + 3y - 12 = 0 的距離。</span>`,
    answerText: `<span class="math">10</span>`,
    studentWrong: null,
    explanation: `套用點到直線距離公式 <span class="math">d = ${frac("|ax₀ + by₀ + c|", "√(a² + b²)")}</span>：<br/>
      <span class="math">d = ${frac("|4(-5) + 3(-6) - 12|", "√(4² + 3²)")} = ${frac("|-20 - 18 - 12|", "5")} = ${frac("|-50|", "5")} = 10</span>。`
  },
  {
    id: "mc-7",
    subject: "math",
    part: "part2",
    num: "計算 7",
    topic: "直線截距式",
    stem: `<span class="math">設直線 L: 3x - 7y + 21 = 0，求 L 的截距式。</span>`,
    answerText: `<span class="math">${frac("x", "-7")} + ${frac("y", "3")} = 1</span>`,
    studentWrong: null,
    explanation: `方法一（求截距）：<br/>
      • 令 <span class="math">y = 0 ⇒ 3x + 21 = 0 ⇒ x = -7</span>（<span class="math">x</span> 截距為 <span class="math">-7</span>）<br/>
      • 令 <span class="math">x = 0 ⇒ -7y + 21 = 0 ⇒ y = 3</span>（<span class="math">y</span> 截距為 <span class="math">3</span>）<br/>
      截距式：<span class="math">${frac("x", "-7")} + ${frac("y", "3")} = 1</span>。<br/>
      方法二（常數移項同除）：<span class="math">3x - 7y = -21</span>，兩邊同除 <span class="math">-21</span> 即得 <span class="math">${frac("x", "-7")} + ${frac("y", "3")} = 1</span>。`
  },
  {
    id: "mc-8",
    subject: "math",
    part: "part2",
    num: "計算 8",
    topic: "截距與兩軸三角形面積",
    stem: `<span class="math">設直線 L: 2x - 3y + 6 = 0，求：<br/>
      (1) x 截距　　(2) y 截距　　(3) 直線 L 與兩軸所圍成三角形面積</span>`,
    answerText: `<span class="math">(1) -3　(2) 2　(3) 3</span>`,
    studentWrong: null,
    explanation: `(1) 令 <span class="math">y = 0 ⇒ 2x + 6 = 0 ⇒ x = -3</span>，故 <span class="math">x</span> 截距為 <span class="math">-3</span>。<br/>
      (2) 令 <span class="math">x = 0 ⇒ -3y + 6 = 0 ⇒ y = 2</span>，故 <span class="math">y</span> 截距為 <span class="math">2</span>。<br/>
      (3) 三角形面積 <span class="math">= ${frac("1", "2")} × |x 截距| × |y 截距| = ${frac("1", "2")} × |-3| × |2| = ${frac("3 × 2", "2")} = 3</span>。`
  },
  {
    id: "mc-9",
    subject: "math",
    part: "part2",
    num: "計算 9",
    topic: "平行四邊形對邊斜率",
    stem: `<span class="math">設 A(5, 4)、B(-3, 5)、C(-1, -1) 為平行四邊形 ABCD 的三個頂點，試求 ${ov("CD")} 的斜率。</span>`,
    diagram: svgMathCalc9,
    answerText: `<span class="math">-${frac("1", "8")}</span>`,
    studentWrong: null,
    explanation: `不必先求出 <span class="math">D</span> 點！利用平行四邊形 <span class="math">ABCD</span> 對邊平行的性質：<span class="math">${ov("CD")} ∥ ${ov("AB")}</span>，因此兩邊斜率相等：<br/>
      <span class="math">m<sub>CD</sub> = m<sub>AB</sub> = ${frac("4 - 5", "5 - (-3)")} = ${frac("-1", "8")} = -${frac("1", "8")}</span>。`
  },
  {
    id: "mc-10",
    subject: "math",
    part: "part2",
    num: "計算 10",
    topic: "三角形中線方程式",
    stem: `<span class="math">若 A(1, -3)、B(2, 9)、C(-4, -5) 為 △ABC 三頂點，求 ${ov("BC")} 上中線的方程式。</span>`,
    diagram: svgMathCalc10,
    answerText: `<span class="math">5x + 2y + 1 = 0</span>`,
    studentWrong: null,
    explanation: `1. 先求 <span class="math">${ov("BC")}</span> 的中點 <span class="math">M</span>：<br/>
      <span class="math">M = (${frac("2 + (-4)", "2")}, ${frac("9 + (-5)", "2")}) = (-1, 2)</span><br/>
      2. <span class="math">${ov("BC")}</span> 上的中線即為過 <span class="math">A(1, -3)</span> 與 <span class="math">M(-1, 2)</span> 的直線：<br/>
      <span class="math">m<sub>AM</sub> = ${frac("2 - (-3)", "-1 - 1")} = ${frac("5", "-2")} = -${frac("5", "2")}</span><br/>
      3. 點斜式：<span class="math">y - (-3) = -${frac("5", "2")}(x - 1) ⇒ 2y + 6 = -5x + 5 ⇒ 5x + 2y + 1 = 0</span>。`
  }
];

// ==========================
// 狀態管理 (localStorage)
// ==========================
const STORAGE_KEY = "exam_review_115_1_v1";
const loadState = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { mastered: [], starred: [], dark: false };
  } catch {
    return { mastered: [], starred: [], dark: false };
  }
};
let state = loadState();
const saveState = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

let activeTab = "digitech"; // digitech | math | mistakes | cheatsheet
let activeMode = "study";   // study | quiz | flashcard
let hideAllAns = false;
let quizAnswers = {};
let quizSubmitted = false;
let quizSeededList = null;
let flashIndex = 0;
let flashFlipped = false;

// ==========================
// 工具函式
// ==========================
const stripHtml = (html) => {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent || div.innerText || "";
};

const getFilteredQuestions = (subjectOverride = null) => {
  const keyword = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  const typeVal = document.getElementById("typeFilter")?.value || "all";

  return QUESTIONS.filter((q) => {
    if (subjectOverride === "mistakes") {
      if (!q.studentWrong) return false;
    } else if (subjectOverride) {
      if (q.subject !== subjectOverride) return false;
    }

    if (!subjectOverride || subjectOverride !== "mistakes") {
      if (typeVal === "part1" && q.part !== "part1") return false;
      if (typeVal === "part2" && q.part !== "part2") return false;
      if (typeVal === "wrong" && !q.studentWrong) return false;
      if (typeVal === "starred" && !state.starred.includes(q.id)) return false;
      if (typeVal === "unmastered" && state.mastered.includes(q.id)) return false;
    }

    if (keyword) {
      const textBlob = [
        q.num,
        q.topic,
        stripHtml(q.stem),
        stripHtml(q.explanation || ""),
        ...(q.options ? q.options.map((o) => stripHtml(o.text)) : []),
        q.answerText ? stripHtml(q.answerText) : ""
      ]
        .join(" ")
        .toLowerCase();
      if (!textBlob.includes(keyword)) return false;
    }
    return true;
  });
};

const updateStats = () => {
  const total = QUESTIONS.length;
  const masteredCount = state.mastered.length;
  const starredCount = state.starred.length;
  const pct = Math.round((masteredCount / total) * 100);
  document.getElementById("statTotal").textContent = total;
  document.getElementById("statMastered").textContent = masteredCount;
  document.getElementById("statStarred").textContent = starredCount;
  document.getElementById("statPct").textContent = `${pct}%`;
  document.getElementById("progressFill").style.width = `${pct}%`;
  document.getElementById("mistakeCountBadge").textContent = QUESTIONS.filter((q) => q.studentWrong).length;
};

// ==========================
// 渲染：瀏覽詳解卡片
// ==========================
const renderQuestionCard = (q, forceShowWrongBanner = false) => {
  const isMastered = state.mastered.includes(q.id);
  const isStarred = state.starred.includes(q.id);
  const ansVisible = !hideAllAns;

  let optionsHtml = "";
  if (q.options) {
    optionsHtml = `<div class="options-grid">` +
      q.options.map((opt) => {
        let cls = "option-item";
        if (ansVisible && opt.key === q.answer) cls += " correct-opt";
        if (ansVisible && q.studentWrong === opt.key) cls += " student-wrong-opt";
        return `<div class="${cls}"><strong>(${opt.key})</strong><span>${opt.text}</span></div>`;
      }).join("") +
      `</div>`;
  }

  const wrongBanner = q.studentWrong
    ? `<div class="wrong-note">⚠️ 考卷錯題：${q.options ? `當時作答 (${q.studentWrong})，正解為 (${q.answer})` : q.studentWrong}${q.wrongReason ? ` — ${q.wrongReason}` : ""}</div>`
    : "";

  const ansTag = q.options
    ? `正解：(${q.answer})`
    : `參考解答：${q.answerText}`;

  return `
    <article class="q-card ${q.studentWrong ? "is-wrong" : ""} ${isMastered ? "is-mastered" : ""}" data-id="${q.id}">
      <div class="q-header">
        <div class="q-badges">
          <span class="pill pill-num">${q.subject === "digitech" ? "數概" : "數學"} · ${q.num}</span>
          <span class="pill pill-topic">${q.topic}</span>
          ${q.studentWrong ? `<span class="pill pill-wrong">⚠️ 錯題重點</span>` : ""}
        </div>
        <div class="q-actions">
          <button class="icon-btn ${isStarred ? "active-star" : ""}" onclick="toggleStar('${q.id}')" type="button">
            ${isStarred ? "★ 已收藏" : "☆ 收藏"}
          </button>
          <button class="icon-btn ${isMastered ? "active-master" : ""}" onclick="toggleMaster('${q.id}')" type="button">
            ${isMastered ? "✓ 已掌握" : "○ 標記掌握"}
          </button>
        </div>
      </div>

      <div class="q-stem">${q.stem}</div>
      ${q.diagram ? `<div class="q-diagram">${q.diagram}</div>` : ""}
      ${optionsHtml}

      ${hideAllAns ? `<button class="btn btn-outline reveal-btn" type="button" onclick="revealSingle(this)">顯示答案與詳解</button>` : ""}

      <div class="answer-box ${ansVisible ? "" : "hidden"}">
        <div class="answer-head">
          <span class="ans-tag">${ansTag}</span>
        </div>
        ${forceShowWrongBanner || ansVisible ? wrongBanner : ""}
        <div class="ans-exp">${q.explanation}</div>
      </div>
    </article>
  `;
};

const renderStudyView = (subjectKey) => {
  const list = getFilteredQuestions(subjectKey);
  if (list.length === 0) {
    return `<div class="quiz-panel"><p>找不到符合條件的題目，請試著清除搜尋或切換篩選條件。</p></div>`;
  }

  const part1 = list.filter((q) => q.part === "part1");
  const part2 = list.filter((q) => q.part === "part2");
  let html = "";

  if (part1.length > 0) {
    html += `<div class="section-heading"><h2>一、選擇題（${part1.length} 題）</h2></div>`;
    html += `<div class="question-list">${part1.map((q) => renderQuestionCard(q)).join("")}</div>`;
  }
  if (part2.length > 0) {
    const p2Title = subjectKey === "math" ? "二、計算題" : "二、填充題";
    html += `<div class="section-heading"><h2>${p2Title}（${part2.length} 題）</h2></div>`;
    html += `<div class="question-list">${part2.map((q) => renderQuestionCard(q)).join("")}</div>`;
  }
  return html;
};

// ==========================
// 渲染：互動測驗模式
// ==========================
const initQuiz = (subjectKey, onlyWrong = false) => {
  let pool = QUESTIONS.filter((q) => q.subject === subjectKey);
  if (onlyWrong) pool = pool.filter((q) => q.studentWrong);
  quizSeededList = [...pool];
  quizAnswers = {};
  quizSubmitted = false;
  render();
};

const selectQuizOpt = (qid, key) => {
  if (quizSubmitted) return;
  quizAnswers[qid] = key;
  render();
};

const setQuizBlank = (qid, idx, val) => {
  if (!quizAnswers[qid]) quizAnswers[qid] = {};
  quizAnswers[qid][idx] = val;
};

const submitQuiz = () => {
  quizSubmitted = true;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const renderQuizView = (subjectKey) => {
  if (!quizSeededList || quizSeededList.length === 0 || quizSeededList[0].subject !== subjectKey) {
    quizSeededList = QUESTIONS.filter((q) => q.subject === subjectKey);
    quizAnswers = {};
    quizSubmitted = false;
  }

  // 計算得分（支援選擇題與數位科技填充題自動對答案）
  let gradableCount = 0;
  let correctCount = 0;
  if (quizSubmitted) {
    quizSeededList.forEach((q) => {
      if (q.options) {
        gradableCount++;
        if (quizAnswers[q.id] === q.answer) correctCount++;
      } else if (q.blanks) {
        q.blanks.forEach((b) => {
          gradableCount++;
          const userVal = ((quizAnswers[q.id] && quizAnswers[q.id][b.idx]) || "").trim().toLowerCase();
          if (b.accept.some((acc) => acc.toLowerCase() === userVal)) correctCount++;
        });
      }
    });
  }

  const headerHtml = `
    <div class="quiz-panel" style="margin-bottom:16px">
      <div class="quiz-header">
        <div>
          <h2 style="margin:0;font-size:1.15rem">🎯 互動測驗（${subjectKey === "digitech" ? "數位科技概論" : "數學"}）</h2>
          <p class="subtitle" style="margin:4px 0 0">選擇題與填充題支援自動批改；數學計算題提交後可對照詳解自評。</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-outline" type="button" onclick="initQuiz('${subjectKey}', false)">↻ 全部重測</button>
          <button class="btn btn-outline" type="button" onclick="initQuiz('${subjectKey}', true)">⚠️ 只測考卷錯題</button>
          ${!quizSubmitted ? `<button class="btn btn-primary" type="button" onclick="submitQuiz()">✓ 交卷看成績</button>` : ""}
        </div>
      </div>
      ${quizSubmitted ? `
        <div class="answer-box" style="margin-top:0">
          <strong>測驗結果：自動批改題目共答對 ${correctCount} / ${gradableCount} 題（正確率 ${gradableCount ? Math.round((correctCount / gradableCount) * 100) : 0}%）</strong>
          <div style="margin-top:4px;font-size:0.88rem;color:var(--text-muted)">下方已標出每一題的對錯與解析，建議把答錯的題目按「☆ 收藏」加強！</div>
        </div>` : ""}
    </div>
  `;

  const bodyHtml = quizSeededList.map((q) => {
    let inner = "";
    if (q.options) {
      inner = `<div class="options-grid" style="grid-template-columns:1fr">` +
        q.options.map((opt) => {
          const picked = quizAnswers[q.id] === opt.key;
          let cls = "quiz-opt-btn";
          if (!quizSubmitted && picked) cls += " selected";
          if (quizSubmitted) {
            if (opt.key === q.answer) cls += " quiz-correct";
            else if (picked && opt.key !== q.answer) cls += " quiz-wrong";
          }
          return `<button class="${cls}" type="button" ${quizSubmitted ? "disabled" : ""} onclick="selectQuizOpt('${q.id}','${opt.key}')">
            <strong>(${opt.key})</strong><span>${opt.text}</span>
          </button>`;
        }).join("") +
        `</div>`;
    } else if (q.blanks) {
      inner = `<div style="display:grid;gap:8px;margin-bottom:10px">` +
        q.blanks.map((b) => {
          const val = (quizAnswers[q.id] && quizAnswers[q.id][b.idx]) || "";
          const ok = quizSubmitted && b.accept.some((acc) => acc.toLowerCase() === val.trim().toLowerCase());
          return `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <strong>(${b.idx})</strong>
            <input class="quiz-input" type="text" value="${val.replace(/"/g, "&quot;")}" ${quizSubmitted ? "disabled" : ""}
              placeholder="輸入第 (${b.idx}) 格答案"
              oninput="setQuizBlank('${q.id}', ${b.idx}, this.value)" />
            ${quizSubmitted ? `<span style="font-weight:700;color:${ok ? "var(--success)" : "var(--danger)"}">${ok ? "✓ 正確" : `✗ 正解：${b.ans}`}</span>` : ""}
          </div>`;
        }).join("") + `</div>`;
    } else {
      inner = `<p style="color:var(--text-muted);font-size:0.9rem">（計算題請在紙上動筆練習後，交卷對照下方完整步驟）</p>`;
    }

    return `
      <article class="q-card">
        <div class="q-header">
          <div class="q-badges">
            <span class="pill pill-num">${q.num}</span>
            <span class="pill pill-topic">${q.topic}</span>
          </div>
          <button class="icon-btn ${state.starred.includes(q.id) ? "active-star" : ""}" onclick="toggleStar('${q.id}')" type="button">
            ${state.starred.includes(q.id) ? "★ 已收藏" : "☆ 收藏"}
          </button>
        </div>
        <div class="q-stem">${q.stem}</div>
        ${q.diagram ? `<div class="q-diagram">${q.diagram}</div>` : ""}
        ${inner}
        ${quizSubmitted ? `<div class="answer-box"><div class="ans-tag">${q.options ? `正解：(${q.answer})` : q.answerText}</div><div style="margin-top:4px">${q.explanation}</div></div>` : ""}
      </article>
    `;
  }).join("");

  return headerHtml + `<div class="question-list">${bodyHtml}</div>`;
};

// ==========================
// 渲染：重點閃卡模式
// ==========================
const renderFlashcardView = (subjectKey) => {
  const list = QUESTIONS.filter((q) => q.subject === subjectKey);
  if (flashIndex >= list.length) flashIndex = 0;
  const q = list[flashIndex];
  const ansText = q.options
    ? `<strong>(${q.answer}) ${q.options.find((o) => o.key === q.answer)?.text || ""}</strong>`
    : `<strong>${q.answerText}</strong>`;

  return `
    <div class="flashcard-wrap">
      <div class="flashcard" onclick="flipCard()">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="flashcard-tag">${q.num} · ${q.topic}</span>
            <span class="subtitle">${flashIndex + 1} / ${list.length}</span>
          </div>
          <div class="flashcard-body">${q.stem}</div>
          ${q.diagram ? `<div class="q-diagram">${q.diagram}</div>` : ""}
        </div>
        <div>
          ${flashFlipped
            ? `<div class="flashcard-ans">
                <div>${ansText}</div>
                <div style="margin-top:6px;font-size:0.9rem">${q.explanation}</div>
              </div>`
            : `<div style="text-align:center;color:var(--text-muted);font-size:0.9rem;padding:12px 0">👆 點擊卡片翻面看答案與解析</div>`
          }
        </div>
      </div>
      <div class="flashcard-nav">
        <button class="btn btn-outline" type="button" onclick="moveFlash(-1, ${list.length})">← 上一題</button>
        <div style="display:flex;gap:8px">
          <button class="btn btn-outline" type="button" onclick="toggleStar('${q.id}')">${state.starred.includes(q.id) ? "★ 已收藏" : "☆ 收藏"}</button>
          <button class="btn btn-primary" type="button" onclick="toggleMaster('${q.id}'); moveFlash(1, ${list.length})">✓ 掌握並下一題</button>
        </div>
        <button class="btn btn-outline" type="button" onclick="moveFlash(1, ${list.length})">下一題 →</button>
      </div>
    </div>
  `;
};

// ==========================
// 渲染：錯題急救包
// ==========================
const renderMistakesView = () => {
  const wrongList = QUESTIONS.filter((q) => q.studentWrong);
  return `
    <div class="quiz-panel" style="margin-bottom:16px">
      <h2 style="margin:0 0 6px;font-size:1.15rem">🔥 考卷錯題急救包（共 ${wrongList.length} 題）</h2>
      <p class="subtitle" style="margin:0">這裡彙整兩份段考考卷中老師紅筆批改與扣分的題目，包含錯誤原因提醒，考前必再刷兩遍！</p>
    </div>
    <div class="question-list">${wrongList.map((q) => renderQuestionCard(q, true)).join("")}</div>
  `;
};

// ==========================
// 渲染：考前重點總整理
// ==========================
const renderCheatsheetView = () => `
  <div class="section-heading"><h2>💻 數位科技概論 — 考前必背重點</h2></div>
  <div class="cheat-grid">
    <div class="cheat-card">
      <h3>1. 電腦五大單元 & CPU 暫存器</h3>
      <ul>
        <li><b>五大單元</b>：輸入、輸出、記憶、算術邏輯（ALU）、控制（CU）。ALU + CU = <b>CPU</b>。</li>
        <li><b>機器週期（Machine Cycle）</b>：CPU 執行一個指令的完整過程（擷取 → 解碼 → 執行 → 回存）。</li>
        <li><b>累加器（AC）</b>：存放運算結果。</li>
        <li><b>程式計數器（PC）</b>：存放<b>「下一個要執行指令的位址」</b>（易錯！勿寫成指令暫存器）。</li>
      </ul>
    </div>
    <div class="cheat-card">
      <h3>2. 記憶體階層與揮發性比較</h3>
      <ul>
        <li><b>速度由快到慢</b>：暫存器 &gt; 快取記憶體（Cache） &gt; 主記憶體（RAM） &gt; 輔助記憶體（SSD/HDD）。</li>
        <li><b>揮發性（斷電資料消失）</b>：DRAM（主記憶體，需常充電更新）、SRAM（快取記憶體，快且貴）、暫存器。</li>
        <li><b>非揮發性（斷電資料保留）</b>：ROM、EEPROM（悠遊卡）、Flash Memory（BIOS、手機、記憶卡、隨身碟、SSD）。</li>
      </ul>
    </div>
    <div class="cheat-card">
      <h3>3. 作業系統、授權與排程</h3>
      <ul>
        <li><b>系統分類</b>：單人單工（MS-DOS）、單人多工（Windows/macOS/Android/iOS）、多人多工（Unix/Linux/Windows Server）。</li>
        <li><b>開放原始碼</b>：可自由檢視、複製與修改；Linux 屬之，多數授權要求修改後亦須公開。</li>
        <li><b>排程演算法</b>：先來先服務（FCFS）、最短工作優先（SJF）、優先排程（Priority）。</li>
        <li><b>印表機</b>：存摺補登有撞擊聲 → <b>點矩陣</b>；加熱加壓碳粉 → <b>雷射</b>。</li>
      </ul>
    </div>
    <div class="cheat-card">
      <h3>4. 雲端架構與網路規模</h3>
      <ul>
        <li><b>IaaS（基礎建設即服務）</b>：實體伺服器、儲存設備、網路光纖纜線、資安設備。</li>
        <li><b>PaaS（平台即服務）</b>：提供 OS、資料庫、開發環境（如 Azure、Oracle Cloud）。</li>
        <li><b>SaaS（軟體即服務）</b>：直接使用的線上服務（如 Google Map、YouTube、LINE、FB）。</li>
        <li><b>網路規模（大 → 小）</b>：網際網路（Internet） &gt; 廣域網路（WAN） &gt; 區域網路（LAN）。</li>
      </ul>
    </div>
  </div>

  <div class="section-heading" style="margin-top:28px"><h2>📐 數學 — 直線方程式與斜率公式包</h2></div>
  <div class="cheat-grid">
    <div class="cheat-card">
      <h3>1. 斜率與四種直線式</h3>
      <ul class="math">
        <li><b>兩點斜率</b>：<span class="math">m = ${frac("y₂ - y₁", "x₂ - x₁")}</span>（水平線 <span class="math">m = 0</span>；鉛垂線斜率無意義）</li>
        <li><b>點斜式</b>：<span class="math">y - y₁ = m(x - x₁)</span></li>
        <li><b>斜截式</b>：<span class="math">y = mx + b</span>（<span class="math">b</span> 為 <span class="math">y</span> 截距）</li>
        <li><b>截距式</b>：<span class="math">${frac("x", "a")} + ${frac("y", "b")} = 1</span>（<span class="math">a</span> 為 <span class="math">x</span> 截距，<span class="math">b</span> 為 <span class="math">y</span> 截距）</li>
        <li><b>與兩軸圍成面積</b>：<span class="math">Area = ${frac("1", "2")} |a| · |b|</span></li>
      </ul>
    </div>
    <div class="cheat-card">
      <h3>2. 平行、垂直與共線</h3>
      <ul>
        <li><b>平行（<span class="math">L₁ ∥ L₂</span>）</b>：<span class="math">m₁ = m₂</span>；或設為 <span class="math">ax + by + k = 0</span> 代點求 <span class="math">k</span>。</li>
        <li><b>垂直（<span class="math">L₁ ⊥ L₂</span>）</b>：<span class="math">m₁ · m₂ = -1</span>；一般式即 <span class="math">a₁a₂ + b₁b₂ = 0</span>。</li>
        <li><b>三點共線（無法圍成三角形）</b>：<span class="math">m<sub>AB</sub> = m<sub>BC</sub></span>。</li>
        <li><b>中點公式</b>：<span class="math">M = (${frac("x₁ + x₂", "2")}, ${frac("y₁ + y₂", "2")})</span>。</li>
      </ul>
    </div>
    <div class="cheat-card">
      <h3>3. 距離公式（段考必考！）</h3>
      <ul>
        <li><b>點 <span class="math">P(x₀, y₀)</span> 到直線 <span class="math">ax + by + c = 0</span></b>：<br/>
          <span class="math">d = ${frac("|ax₀ + by₀ + c|", "√(a² + b²)")}</span>
        </li>
        <li><b>兩平行線 <span class="math">ax + by + c₁ = 0</span> 與 <span class="math">ax + by + c₂ = 0</span></b>：<br/>
          （注意：<span class="math">x, y</span> 係數一定要先化為相同！）<br/>
          <span class="math">d = ${frac("|c₁ - c₂|", "√(a² + b²)")}</span>
        </li>
      </ul>
    </div>
    <div class="cheat-card">
      <h3>4. 二元一次方程組解的判別</h3>
      <ul>
        <li><b>相容（恰一解，兩線交於一點）</b>：<span class="math">${frac("a₁", "a₂")} ≠ ${frac("b₁", "b₂")}</span></li>
        <li><b>相依（無限多解，兩線重合）</b>：<span class="math">${frac("a₁", "a₂")} = ${frac("b₁", "b₂")} = ${frac("c₁", "c₂")}</span></li>
        <li><b>矛盾（無解，兩線平行）</b>：<span class="math">${frac("a₁", "a₂")} = ${frac("b₁", "b₂")} ≠ ${frac("c₁", "c₂")}</span></li>
      </ul>
    </div>
  </div>
`;

// ==========================
// 互動事件與主渲染
// ==========================
window.toggleStar = (id) => {
  if (state.starred.includes(id)) state.starred = state.starred.filter((x) => x !== id);
  else state.starred.push(id);
  saveState();
  render();
};

window.toggleMaster = (id) => {
  if (state.mastered.includes(id)) state.mastered = state.mastered.filter((x) => x !== id);
  else state.mastered.push(id);
  saveState();
  render();
};

window.revealSingle = (btn) => {
  const box = btn.nextElementSibling;
  box.classList.toggle("hidden");
  btn.textContent = box.classList.contains("hidden") ? "顯示答案與詳解" : "隱藏答案與詳解";
};

window.initQuiz = initQuiz;
window.selectQuizOpt = selectQuizOpt;
window.setQuizBlank = setQuizBlank;
window.submitQuiz = submitQuiz;

window.flipCard = () => {
  flashFlipped = !flashFlipped;
  render();
};

window.moveFlash = (delta, len) => {
  flashIndex = (flashIndex + delta + len) % len;
  flashFlipped = false;
  render();
};

const render = () => {
  updateStats();
  const controlsBar = document.getElementById("controlsBar");
  const studyFilters = document.getElementById("studyFilters");
  const contentArea = document.getElementById("contentArea");

  if (activeTab === "mistakes") {
    controlsBar.style.display = "none";
    contentArea.innerHTML = renderMistakesView();
    return;
  }
  if (activeTab === "cheatsheet") {
    controlsBar.style.display = "none";
    contentArea.innerHTML = renderCheatsheetView();
    return;
  }

  controlsBar.style.display = "flex";
  studyFilters.style.display = activeMode === "study" ? "flex" : "none";

  if (activeMode === "study") {
    contentArea.innerHTML = renderStudyView(activeTab);
  } else if (activeMode === "quiz") {
    contentArea.innerHTML = renderQuizView(activeTab);
  } else {
    contentArea.innerHTML = renderFlashcardView(activeTab);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  if (state.dark) {
    document.body.classList.add("dark");
    document.getElementById("themeToggle").textContent = "☀️ 淺色模式";
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeTab = btn.dataset.tab;
      flashIndex = 0;
      flashFlipped = false;
      render();
    });
  });

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeMode = btn.dataset.mode;
      render();
    });
  });

  document.getElementById("searchInput").addEventListener("input", render);
  document.getElementById("typeFilter").addEventListener("change", render);

  document.getElementById("toggleAllAnsBtn").addEventListener("click", (e) => {
    hideAllAns = !hideAllAns;
    e.target.textContent = hideAllAns ? "👁️ 全部顯示答案" : "👁️ 全部隱藏答案";
    render();
  });

  document.getElementById("themeToggle").addEventListener("click", (e) => {
    state.dark = !state.dark;
    document.body.classList.toggle("dark", state.dark);
    e.target.textContent = state.dark ? "☀️ 淺色模式" : "🌙 深色模式";
    saveState();
  });

  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    if (confirm("確定要重設「已掌握」與「收藏」的複習紀錄嗎？")) {
      state.mastered = [];
      state.starred = [];
      saveState();
      render();
    }
  });

  render();
});
