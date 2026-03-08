import fs from "node:fs";
import path from "node:path";

const workspacePath = "workspace";

const recursivelyReadFiles = async (files, pathsArr, ext) => {
  if (!files.length) return;

  try {
    for (const file of files) {
      if (file.isDirectory()) {
        const files = await fs.promises.readdir(
          path.join(file.parentPath, file.name),
          { withFileTypes: true }
        );

        await recursivelyReadFiles(files, pathsArr, ext);
      } else {
        if (
          path
            .extname(path.join(file.parentPath, file.name))
            .replace(".", "") === ext.replace(".", "")
        ) {
          pathsArr.push(
            path
              .join(file.parentPath, file.name)
              .replace(`${workspacePath}\\`, "")
          );
        }
      }
    }
  } catch (err) {
    throw Error(err);
  }
};

const findByExt = async () => {
  // Write your code here
  // Recursively find all files with specific extension
  // Parse --ext CLI argument (default: .txt)

  try {
    const args = process.argv.slice(2);
    const ext =
      args.indexOf("--ext") !== -1 ? args[args.indexOf("--ext") + 1] : ".txt";

    const files = await fs.promises.readdir(workspacePath, {
      withFileTypes: true,
    });

    const targetsPaths = [];

    await recursivelyReadFiles(files, targetsPaths, ext);

    targetsPaths
      .sort((a, b) => a.localeCompare(b))
      .forEach((path) => {
        console.log(path);
      });
  } catch {
    throw Error("FS operation failed");
  }
};

await findByExt();
