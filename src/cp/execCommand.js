import { spawn } from "node:child_process";

const execCommand = () => {
  // Write your code here
  // Take command from CLI argument
  // Spawn child process
  // Pipe child stdout/stderr to parent stdout/stderr
  // Pass environment variables
  // Exit with same code as child

  const commandString = process.argv[2];
  const [command, ...args] = commandString.split(" ");

  const child = spawn(command, args, {
    stdio: ["inherit", "pipe", "pipe"],
    env: process.env,
    shell: true,
  });

  child.stdout.pipe(process.stdout);
  child.stderr.pipe(process.stderr);

  child.on("close", (code) => {
    process.exit(code);
  });

  child.on("error", (err) => {
    console.error(err);
    process.exit(1);
  });
};

execCommand();
