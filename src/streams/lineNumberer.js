import { Transform } from "node:stream";

class LineNumberer extends Transform {
  constructor() {
    super();
    this.line = 1;
    this.leftover = "";
  }

  _transform(chunk, _, cb) {
    const data = this.leftover + chunk.toString();
    const lines = data.split("\\n");

    this.leftover = lines.pop();

    for (const line of lines) {
      this.push(`${this.line++} | ${line}\n`);
    }

    cb();
  }

  _flush(cb) {
    if (this.leftover) {
      this.push(`${this.line++} | ${this.leftover}\n`);
    }

    cb();
  }
}

const lineNumberer = () => {
  // Write your code here
  // Read from process.stdin
  // Use Transform Stream to prepend line numbers
  // Write to process.stdout

  process.stdin.pipe(new LineNumberer()).pipe(process.stdout);
};

lineNumberer();
