const assumptions = Object.freeze({
  charactersPerToken: 3,
  millilitersPerThousandTokens: 0.32,
  millilitersPerAlmond: 12_000,
});

const promptInput = document.querySelector("#prompt");
const responseRatio = document.querySelector("#response-ratio");
const agentQuery = document.querySelector("#agent-query");
const shareButton = document.querySelector("#share-result");
const shareButtonLabel = shareButton.querySelector("span");
const shareFeedback = document.querySelector("#share-feedback");
const promptSuggestions = document.querySelectorAll("[data-prompt]");
const siteUrl = "https://howmanyalmonds.com/";
let presetCharacterCount = null;
let presetTokenCounts = null;

const randomPromptContent = {
  code: [
    `function findUser(users, id) {
  for (let i = 0; i <= users.length; i++) {
    if (users[i].id === id) return users[i];
  }
}`,
    `async function loadProfile() {
  const response = fetch("/api/profile");
  const profile = await response.json();
  return profile;
}`,
    `def average(values):
    total = sum(values)
    return total / len(value)`,
    `.card {
  display: flex;
  width: 100%;
  padding: 24px;
  box-sizing: content-box;
}`,
    `const prices = [19, 24, 8, 41];
const lowest = prices.sort()[0];
console.log(lowest);`,
  ],
  technology: [
    "the practical impact of post-quantum cryptography on everyday web security",
    "how edge AI chips are changing on-device computing",
    "the current challenges facing solid-state battery technology",
    "how WebAssembly is being used beyond the browser",
    "whether liquid cooling can reduce the environmental cost of data centers",
    "the opportunities and risks of open-source large language models",
  ],
  simpleChat: [
    "Hello! How are you today?",
    "What’s the weather like today?",
    "How is the stock market doing?",
    "Tell me a quick joke.",
    "What should I cook for dinner tonight?",
    "Recommend a good movie for tonight.",
    "Tell me one interesting fact.",
  ],
};

const lastRandomSelection = {};

const responseModes = [
  { label: "short", standard: 1, agent: 10 },
  { label: "medium", standard: 2, agent: 15 },
  { label: "detailed", standard: 3, agent: 20 },
  { label: "long", standard: 4, agent: 35 },
  { label: "very long", standard: 5, agent: 50 },
];

const outputs = {
  characters: document.querySelector("#character-count"),
  inputTokens: document.querySelector("#input-tokens"),
  outputTokens: document.querySelector("#output-tokens"),
  totalTokens: document.querySelector("#total-tokens"),
  water: document.querySelector("#water-value"),
  liters: document.querySelector("#liter-value"),
  almond: document.querySelector("#almond-value"),
  almondDetail: document.querySelector("#almond-detail"),
};

const integerFormat = new Intl.NumberFormat("en-US");
const waterFormat = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
});
const literFormat = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 6,
  maximumFractionDigits: 6,
});
const almondFormat = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 6,
});

function estimate() {
  const characterCount =
    presetCharacterCount ?? Array.from(promptInput.value).length;
  const selectedMode = responseModes[Number(responseRatio.value)];
  const ratio = agentQuery.checked ? selectedMode.agent : selectedMode.standard;
  const calculatedInputTokens = Math.ceil(
    characterCount / assumptions.charactersPerToken,
  );
  const estimatedOutputCharacters = Math.round(characterCount * ratio);
  const calculatedOutputTokens = Math.ceil(
    estimatedOutputCharacters / assumptions.charactersPerToken,
  );
  const inputTokens = presetTokenCounts?.input ?? calculatedInputTokens;
  const outputTokens = presetTokenCounts?.output ?? calculatedOutputTokens;
  const totalTokens = inputTokens + outputTokens;
  const waterMilliliters =
    (totalTokens / 1000) * assumptions.millilitersPerThousandTokens;
  const waterLiters = waterMilliliters / 1000;
  const almondEquivalent = waterMilliliters / assumptions.millilitersPerAlmond;

  outputs.characters.textContent = `${presetCharacterCount === null ? "" : "≈"}${integerFormat.format(characterCount)}`;
  outputs.inputTokens.textContent = `${integerFormat.format(inputTokens)} ${inputTokens === 1 ? "token" : "tokens"}`;
  outputs.outputTokens.textContent = `${integerFormat.format(outputTokens)} ${outputTokens === 1 ? "token" : "tokens"}`;
  outputs.totalTokens.textContent = `${integerFormat.format(totalTokens)} ${totalTokens === 1 ? "token" : "tokens"}`;
  outputs.water.textContent = waterFormat.format(waterMilliliters);
  outputs.liters.textContent = `${literFormat.format(waterLiters)} liters`;

  if (totalTokens === 0) {
    outputs.almond.textContent = "No almonds yet";
    outputs.almondDetail.textContent = "Write something to run the estimate.";
    return;
  }

  const conversationsPerAlmond = Math.round(1 / almondEquivalent);
  outputs.almond.textContent = `${almondFormat.format(almondEquivalent)} ${almondEquivalent === 1 ? "almond" : "almonds"}`;
  outputs.almondDetail.textContent = `About 1/${integerFormat.format(conversationsPerAlmond)} of an almond.`;
}

function updateResponseOptions() {
  const modeKey = agentQuery.checked ? "agent" : "standard";

  Array.from(responseRatio.options).forEach((option, index) => {
    const mode = responseModes[index];
    option.textContent = `${mode[modeKey]}× — ${mode.label}`;
  });

  estimate();
}

function getRandomPromptContent(category) {
  const options = randomPromptContent[category];
  let nextIndex = Math.floor(Math.random() * options.length);

  if (options.length > 1 && nextIndex === lastRandomSelection[category]) {
    nextIndex = (nextIndex + 1) % options.length;
  }

  lastRandomSelection[category] = nextIndex;
  return options[nextIndex];
}

function getSuggestionPrompt(suggestion) {
  const basePrompt = suggestion.dataset.prompt;
  const randomCategory = suggestion.dataset.random;

  if (!randomCategory) return basePrompt;

  if (randomCategory === "simpleChat") {
    return getRandomPromptContent(randomCategory);
  }

  const separator = randomCategory === "code" ? "\n\n" : " ";
  return `${basePrompt}${separator}${getRandomPromptContent(randomCategory)}`;
}

function getShareContent() {
  const hasResult = promptInput.value.trim().length > 0;
  const text = hasResult
    ? `My AI chat is estimated to use ${outputs.water.textContent} ml of water—equivalent to ${outputs.almond.textContent}. How many almonds is yours worth?`
    : "How many almonds is your AI chat worth? Estimate its token count and water use.";

  return {
    title: "AI Water Usage Calculator",
    text,
    url: siteUrl,
  };
}

function roundedRectangle(context, x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}

function drawCardLabel(context, text, x, y) {
  context.fillStyle = "#68766f";
  context.font = '700 22px "Manrope", sans-serif';
  context.textAlign = "center";
  context.fillText(text.toUpperCase(), x, y);
}

function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = source;
  });
}

function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("The result card could not be created."));
    }, "image/png");
  });
}

async function createShareCard() {
  await document.fonts.ready;
  const almondImage = await loadImage("assets/almonds.png");
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const context = canvas.getContext("2d");

  context.fillStyle = "#f5f0e3";
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = "rgba(133, 200, 207, 0.24)";
  context.beginPath();
  context.arc(95, 105, 255, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "rgba(198, 143, 95, 0.15)";
  context.beginPath();
  context.arc(1010, 1250, 320, 0, Math.PI * 2);
  context.fill();

  context.save();
  context.shadowColor = "rgba(39, 54, 43, 0.14)";
  context.shadowBlur = 55;
  context.shadowOffsetY = 22;
  context.fillStyle = "#fffdf7";
  roundedRectangle(context, 54, 54, 972, 1242, 48);
  context.fill();
  context.restore();

  const imageBox = { x: 305, y: 92, width: 470, height: 315 };
  const imageScale = Math.min(
    imageBox.width / almondImage.width,
    imageBox.height / almondImage.height,
  );
  const imageWidth = almondImage.width * imageScale;
  const imageHeight = almondImage.height * imageScale;
  context.save();
  context.globalCompositeOperation = "multiply";
  context.drawImage(
    almondImage,
    imageBox.x + (imageBox.width - imageWidth) / 2,
    imageBox.y + (imageBox.height - imageHeight) / 2,
    imageWidth,
    imageHeight,
  );
  context.restore();

  drawCardLabel(context, "Almond equivalent", 540, 447);
  context.fillStyle = "#20352b";
  context.font = `700 ${outputs.almond.textContent.length > 18 ? 48 : 58}px "Manrope", sans-serif`;
  context.textAlign = "center";
  context.fillText(outputs.almond.textContent, 540, 518);
  context.fillStyle = "#786650";
  context.font = '500 22px "Manrope", sans-serif';
  context.fillText(outputs.almondDetail.textContent, 540, 558);

  context.fillStyle = "#e5f1ef";
  roundedRectangle(context, 124, 600, 832, 210, 30);
  context.fill();
  drawCardLabel(context, "Estimated water use", 540, 660);
  context.fillStyle = "#2c737a";
  context.font = '700 76px "Manrope", sans-serif';
  context.fillText(`${outputs.water.textContent} ml`, 540, 750);
  context.fillStyle = "#68766f";
  context.font = '500 20px "DM Mono", monospace';
  context.fillText(outputs.liters.textContent, 540, 784);

  const stats = [
    ["Input", outputs.inputTokens.textContent],
    ["Estimated output", outputs.outputTokens.textContent],
    ["Total", outputs.totalTokens.textContent],
  ];
  stats.forEach(([label, value], index) => {
    const centerX = 210 + index * 330;
    if (index > 0) {
      context.strokeStyle = "#d9ddce";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(centerX - 165, 870);
      context.lineTo(centerX - 165, 1015);
      context.stroke();
    }
    drawCardLabel(context, label, centerX, 914);
    context.fillStyle = "#20352b";
    context.font = '500 29px "DM Mono", monospace';
    context.fillText(value, centerX, 970);
  });

  context.strokeStyle = "#d9ddce";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(124, 1085);
  context.lineTo(956, 1085);
  context.stroke();

  context.fillStyle = "#68766f";
  context.font = '700 20px "DM Mono", monospace';
  context.fillText("A NOT-SO-SCIENTIFIC AI WATER CALCULATOR", 540, 1153);
  context.fillStyle = "#2c737a";
  context.font = '700 38px "Manrope", sans-serif';
  context.fillText("howmanyalmonds.com", 540, 1222);

  return canvasToBlob(canvas);
}

async function downloadShareCard(blob, shareContent) {
  const downloadUrl = URL.createObjectURL(blob);
  const downloadLink = document.createElement("a");
  downloadLink.href = downloadUrl;
  downloadLink.download = "how-many-almonds-result.png";
  document.body.appendChild(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);

  if (navigator.clipboard) {
    await navigator.clipboard.writeText(
      `${shareContent.text} ${shareContent.url}`,
    );
  }
  shareFeedback.textContent = "Card downloaded—ready to share!";
}

async function shareResult() {
  const shareContent = getShareContent();
  shareButton.disabled = true;
  shareButtonLabel.textContent = "Creating card…";

  try {
    const cardBlob = await createShareCard();
    const cardFile = new File([cardBlob], "how-many-almonds-result.png", {
      type: "image/png",
    });

    if (navigator.share && navigator.canShare?.({ files: [cardFile] })) {
      await navigator.share({ ...shareContent, files: [cardFile] });
      shareFeedback.textContent = "Shared!";
    } else {
      await downloadShareCard(cardBlob, shareContent);
    }
  } catch (error) {
    if (error.name === "AbortError") return;
    shareFeedback.textContent = "Couldn’t share. Please try again.";
  } finally {
    shareButton.disabled = false;
    shareButtonLabel.textContent = "Share result";
  }

  window.setTimeout(() => {
    shareFeedback.textContent = "";
  }, 3000);
}

promptInput.addEventListener("input", () => {
  presetCharacterCount = null;
  presetTokenCounts = null;
  estimate();
});
responseRatio.addEventListener("change", estimate);
agentQuery.addEventListener("change", updateResponseOptions);
shareButton.addEventListener("click", shareResult);
promptSuggestions.forEach((suggestion) => {
  suggestion.addEventListener("click", () => {
    promptInput.value = getSuggestionPrompt(suggestion);
    presetCharacterCount = Number(suggestion.dataset.characterCount);
    presetTokenCounts = suggestion.dataset.inputTokens
      ? {
          input: Number(suggestion.dataset.inputTokens),
          output: Number(suggestion.dataset.outputTokens),
        }
      : null;
    responseRatio.value = suggestion.dataset.responseMode;
    agentQuery.checked = suggestion.dataset.agent === "true";
    updateResponseOptions();
    promptInput.focus();
  });
});

updateResponseOptions();
