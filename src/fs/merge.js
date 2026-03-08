import fs from "node:fs";
import path from "node:path";

const workspacePath = "workspace";
const partsPath = "workspace/parts";

const recursivelyReadFiles = async (files, contentsArr) => {
  if (!files.length) return;

  try {
    for (const file of files) {
      if (file.isDirectory()) {
        const files = await fs.promises.readdir(
          path.join(file.parentPath, file.name),
          { withFileTypes: true }
        );

        await recursivelyReadFiles(files, contentsArr);
      } else {
        if (path.extname(path.join(file.parentPath, file.name)) === ".txt") {
          const content = await fs.promises.readFile(
            path.join(file.parentPath, file.name)
          );

          contentsArr.push({
            path: path
              .join(file.parentPath, file.name)
              .replace(`${partsPath}\\`, ""),
            content,
          });
        }
      }
    }
  } catch (err) {
    throw Error(err);
  }
};

const merge = async () => {
  // Write your code here
  // Default: read all .txt files from workspace/parts in alphabetical order
  // Optional: support --files filename1,filename2,... to merge specific files in provided order
  // Concatenate content and write to workspace/merged.txt

  try {
    const files = await fs.promises.readdir(partsPath, {
      withFileTypes: true,
    });

    const contents = [];

    await recursivelyReadFiles(files, contents);

    const mergedContent = contents
      .sort((a, b) => a.path.localeCompare(b.path))
      .map((entry) => entry.content)
      .join("");

    fs.promises.writeFile(`${workspacePath}/merged.txt`, mergedContent);
  } catch {
    throw Error("FS operation failed");
  }
};

await merge();
