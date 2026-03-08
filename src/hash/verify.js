import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";

const verify = async () => {
  // Write your code here
  // Read checksums.json
  // Calculate SHA256 hash using Streams API
  // Print result: filename — OK/FAIL

  try {
    const content = await fs.promises.readFile("checksums.json");
    const checksums = JSON.parse(content);

    for (const [fileName, expectedHash] of Object.entries(checksums)) {
      try {
        const stream = fs.createReadStream(path.join("src/hash/", fileName));
        const hash = crypto.createHash("sha256");

        const actualHash = await new Promise((resolve, reject) => {
          stream.on("data", (chunk) => hash.update(chunk));
          stream.on("end", () => resolve(hash.digest("hex")));
          stream.on("error", (err) => reject(err));
        });

        const result = actualHash === expectedHash ? "OK" : "FAIL";
        console.log(`${fileName} — ${result}`);
      } catch {
        console.log(`${fileName} — FAIL`);
      }
    }
  } catch {
    throw Error("FS operation failed");
  }
};

await verify();
