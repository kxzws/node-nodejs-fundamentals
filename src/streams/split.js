import fs from "node:fs";
import { Transform } from "node:stream";

const sourcePath = "source.txt";
const chunkPath = "chunk_0.txt";

class SplitStream extends Transform {
  constructor(maxLines) {
    super();
    this.maxLines = maxLines;
    this.currentLines = 0;
    this.chunkIndex = 1;
    this.buffer = "";
    this.currentStream = fs.createWriteStream(
      chunkPath.replace("0", this.chunkIndex)
    );
  }

  _transform(chunk, _, cb) {
    this.buffer += chunk.toString();

    const lines = this.buffer.split("\n");

    this.buffer = lines.pop();

    for (const line of lines) {
      if (this.currentLines >= this.maxLines) {
        this.currentStream.end();
        this.chunkIndex++;
        this.currentLines = 0;
        this.currentStream = fs.createWriteStream(
          chunkPath.replace("0", this.chunkIndex)
        );
      }

      this.currentStream.write(`${line}\n`);
      this.currentLines++;
    }

    cb();
  }

  _flush(cb) {
    if (this.buffer) {
      if (this.currentLines >= this.maxLines) {
        this.currentStream.end();
        this.chunkIndex++;
        this.currentStream = fs.createWriteStream(
          chunkPath.replace("0", this.chunkIndex)
        );
      }
      this.currentStream.write(`${this.buffer}\n`);
    }

    this.currentStream.end();

    cb();
  }
}

const split = async () => {
  // Write your code here
  // Read source.txt using Readable Stream
  // Split into chunk_1.txt, chunk_2.txt, etc.
  // Each chunk max N lines (--lines CLI argument, default: 10)

  const args = process.argv.slice(2);

  const maxLines =
    args.indexOf("--lines") !== -1
      ? parseInt(args[args.indexOf("--lines") + 1], 10)
      : 10;

  const readStream = fs.createReadStream(sourcePath);

  readStream.pipe(new SplitStream(maxLines));
};

await split();
