import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Worker } from "node:worker_threads";

const splitIntoChunks = (arr, size) => {
  const chunks = [];

  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }

  return chunks;
};

const mergeSortedArrays = (arrays) => {
  const result = [];
  const pointers = new Array(arrays.length).fill(0);

  while (true) {
    let minValue = Infinity;
    let minIndex = -1;

    for (let i = 0; i < arrays.length; i++) {
      const ptr = pointers[i];
      if (ptr < arrays[i].length && arrays[i][ptr] < minValue) {
        minValue = arrays[i][ptr];
        minIndex = i;
      }
    }

    if (minIndex === -1) break;

    result.push(minValue);

    pointers[minIndex]++;
  }

  return result;
};

const main = async () => {
  // Write your code here
  // Read data.json containing array of numbers
  // Split into N chunks (N = CPU cores)
  // Create N workers, send one chunk to each
  // Collect sorted chunks
  // Merge using k-way merge algorithm
  // Log final sorted array

  try {
    const rawData = await fs.promises.readFile("data.json");
    const data = JSON.parse(rawData);

    const cpuCount = os.cpus().length;
    const chunkSize = Math.ceil(data.length / cpuCount);

    const chunks = splitIntoChunks(data, chunkSize);

    const results = new Array(chunks.length);

    const promises = chunks.map((chunk, index) => {
      return new Promise((resolve, reject) => {
        const worker = new Worker(path.resolve("src", "wt", "worker.js"), {
          type: "module",
        });

        worker.postMessage(chunk);

        worker.on("message", (sortedChunk) => {
          results[index] = sortedChunk;

          resolve();
        });

        worker.on("error", reject);

        worker.on("exit", (code) => {
          if (code !== 0) reject(new Error(`Worker stopped with ${code}`));
        });
      });
    });

    await Promise.all(promises);

    const finalSorted = mergeSortedArrays(results);

    console.log(finalSorted);
  } catch (err) {
    throw Error(err);
  }
};

await main();
