const getProcessArgByName = (argName, defaultValue) => {
  const args = process.argv.slice(2);

  return args.indexOf(argName) !== -1
    ? args[args.indexOf(argName) + 1]
    : defaultValue;
};

const getColorCodeFromHex = (hex) => {
  if (!hex || !/^#[0-9A-F]{6}$/i.test(hex)) return "\x1b[0m";

  const cleanHex = hex.replace("#", "");

  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);

  const colorCode = `\x1b[38;2;${r};${g};${b}m`;

  return colorCode;
};

const progress = () => {
  // Write your code here
  // Simulate progress bar from 0% to 100% over ~5 seconds
  // Update in place using \r every 100ms
  // Format: [████████████████████          ] 67%

  const duration = parseInt(getProcessArgByName("--duration", 5000), 10);
  const interval = parseInt(getProcessArgByName("--interval", 100), 10);
  const length = parseInt(getProcessArgByName("--length", 30));
  const color = getProcessArgByName("--color", null);

  const drawProgressBar = (progress) => {
    const filledWidth = Math.ceil((progress / 100) * length);
    const emptyWidth = length - filledWidth;

    const filledPart = "█".repeat(filledWidth);
    const emptyPart = " ".repeat(emptyWidth);

    const colorCode = getColorCodeFromHex(color);

    return `[${colorCode}${filledPart}\x1b[0m${emptyPart}] ${progress}%`;
  };

  let currentTime = 0;

  const onIntervalTick = () => {
    currentTime += interval;

    const progressPercentage = Math.ceil((currentTime / duration) * 100);

    process.stdout.write(`\r${drawProgressBar(progressPercentage)}`);
  };

  const progressInterval = setInterval(onIntervalTick, interval);

  const onDurationEnd = () => {
    // in the case when setInterval API tick takes longer then provided interval value
    if (currentTime < duration) {
      setTimeout(onDurationEnd, interval);

      return;
    }

    clearInterval(progressInterval);

    console.log("\n\nDone!");
  };

  setTimeout(onDurationEnd, duration);
};

progress();
