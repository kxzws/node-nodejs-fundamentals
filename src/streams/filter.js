import { Transform } from "node:stream";

class PatternFilter extends Transform {
  constructor(pattern) {
    super();
    this.pattern = pattern;
    this.leftover = "";
  }

  _transform(chunk, _, cb) {
    const data = this.leftover + chunk.toString();
    const lines = data.split("\\n");

    this.leftover = lines.pop();

    for (const line of lines) {
      if (line.includes(this.pattern)) {
        this.push(`${line}\n`);
      }
    }

    cb();
  }

  _flush(cb) {
    if (this.leftover && this.leftover.includes(this.pattern)) {
      this.push(`${this.leftover}\n`);
    }

    cb();
  }
}

const filter = () => {
  // Write your code here
  // Read from process.stdin
  // Filter lines by --pattern CLI argument
  // Use Transform Stream
  // Write to process.stdout

  const args = process.argv.slice(2);

  const pattern =
    args.indexOf("--pattern") !== -1 ? args[args.indexOf("--pattern") + 1] : "";

  process.stdin.pipe(new PatternFilter(pattern)).pipe(process.stdout);
};

filter();
