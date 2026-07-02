const ZERO_WIDTH_0 = "\u200b";
const ZERO_WIDTH_1 = "\u200c";

const encodeTab = document.getElementById("encodeTab");
const decodeTab = document.getElementById("decodeTab");
const encodePanel = document.getElementById("encodePanel");
const decodePanel = document.getElementById("decodePanel");

const plainInput = document.getElementById("plainInput");
const encodedOutput = document.getElementById("encodedOutput");
const hiddenInput = document.getElementById("hiddenInput");
const decodedOutput = document.getElementById("decodedOutput");

const encodeBtn = document.getElementById("encodeBtn");
const decodeBtn = document.getElementById("decodeBtn");
const copyEncodedBtn = document.getElementById("copyEncodedBtn");
const copyDecodedBtn = document.getElementById("copyDecodedBtn");
const clearEncodeBtn = document.getElementById("clearEncodeBtn");
const clearDecodeBtn = document.getElementById("clearDecodeBtn");

const encodedCount = document.getElementById("encodedCount");
const decodedStatus = document.getElementById("decodedStatus");
const toast = document.getElementById("toast");

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 1400);
}

function switchTab(mode) {
  const isEncode = mode === "encode";

  encodeTab.classList.toggle("active", isEncode);
  decodeTab.classList.toggle("active", !isEncode);
  encodePanel.classList.toggle("active", isEncode);
  decodePanel.classList.toggle("active", !isEncode);
}

function encodeText(text) {
  const bytes = new TextEncoder().encode(text);
  let encoded = "";

  for (const byte of bytes) {
    const binary = byte.toString(2).padStart(8, "0");

    for (const bit of binary) {
      encoded += bit === "0" ? ZERO_WIDTH_0 : ZERO_WIDTH_1;
    }
  }

  return `>${encoded}<`;
}

function decodeHiddenText(rawText) {
  const cleanData = Array.from(rawText)
    .filter(char => char === ZERO_WIDTH_0 || char === ZERO_WIDTH_1)
    .join("");

  if (cleanData.length === 0) {
    return {
      ok: false,
      text: "",
      message: "錯誤：找不到可解密的隱形內容"
    };
  }

  if (cleanData.length % 8 !== 0) {
    return {
      ok: false,
      text: "",
      message: "警告：隱形字元長度異常，解密結果可能不完整"
    };
  }

  const bytes = [];

  for (let i = 0; i < cleanData.length; i += 8) {
    const chunk = cleanData.slice(i, i + 8);
    const binary = chunk
      .replaceAll(ZERO_WIDTH_0, "0")
      .replaceAll(ZERO_WIDTH_1, "1");

    bytes.push(parseInt(binary, 2));
  }

  try {
    const decoded = new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(bytes));

    return {
      ok: true,
      text: decoded,
      message: `解密成功：${cleanData.length} 個隱形字元`
    };
  } catch (error) {
    return {
      ok: false,
      text: "",
      message: "解密失敗：內容可能被截斷或毀損"
    };
  }
}

function runEncode() {
  const text = plainInput.value;

  if (!text) {
    encodedOutput.value = "";
    encodedCount.textContent = "0 個隱形字元";
    showToast("請先輸入文字");
    return;
  }

  const result = encodeText(text);
  encodedOutput.value = result;

  const hiddenLength = result.length - 2;
  encodedCount.textContent = `${hiddenLength} 個隱形字元`;
}

function runDecode() {
  const rawText = hiddenInput.value;

  if (!rawText) {
    decodedOutput.value = "";
    decodedStatus.textContent = "等待解密";
    showToast("請先貼上內容");
    return;
  }

  const result = decodeHiddenText(rawText);
  decodedOutput.value = result.text;
  decodedStatus.textContent = result.message;

  if (!result.ok) {
    showToast(result.message);
  }
}

async function copyText(text, emptyMessage) {
  if (!text) {
    showToast(emptyMessage);
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    showToast("已複製");
  } catch (error) {
    showToast("複製失敗，請手動複製");
  }
}

encodeTab.addEventListener("click", () => switchTab("encode"));
decodeTab.addEventListener("click", () => switchTab("decode"));

encodeBtn.addEventListener("click", runEncode);
decodeBtn.addEventListener("click", runDecode);

plainInput.addEventListener("input", runEncode);
hiddenInput.addEventListener("input", runDecode);

copyEncodedBtn.addEventListener("click", () => copyText(encodedOutput.value, "沒有可複製的加密結果"));
copyDecodedBtn.addEventListener("click", () => copyText(decodedOutput.value, "沒有可複製的解密結果"));

clearEncodeBtn.addEventListener("click", () => {
  plainInput.value = "";
  encodedOutput.value = "";
  encodedCount.textContent = "0 個隱形字元";
  showToast("已清空");
});

clearDecodeBtn.addEventListener("click", () => {
  hiddenInput.value = "";
  decodedOutput.value = "";
  decodedStatus.textContent = "等待解密";
  showToast("已清空");
});
