import fs from "node:fs";
import path from "node:path";

const workspacePath = "workspace";

const recursivelyReadFiles = async (files, entriesArr) => {
  if (!files.length) return;

  try {
    for (const file of files) {
      if (file.isDirectory()) {
        entriesArr.push({
          path: path
            .join(file.parentPath, file.name)
            .replace(`${workspacePath}\\`, ""),
          type: "directory",
        });

        const files = await fs.promises.readdir(
          path.join(file.parentPath, file.name),
          { withFileTypes: true }
        );

        await recursivelyReadFiles(files, entriesArr);
      } else {
        const content = await fs.promises.readFile(
          path.join(file.parentPath, file.name),
          "base64"
        );
        const stats = await fs.promises.stat(
          path.join(file.parentPath, file.name)
        );

        entriesArr.push({
          path: path
            .join(file.parentPath, file.name)
            .replace(`${workspacePath}\\`, ""),
          type: "file",
          size: stats.size,
          content,
        });
      }
    }
  } catch (err) {
    throw Error(err);
  }
};

const snapshot = async () => {
  // Write your code here
  // Recursively scan workspace directory
  // Write snapshot.json with:
  // - rootPath: absolute path to workspace
  // - entries: flat array of relative paths and metadata

  try {
    const files = await fs.promises.readdir(workspacePath, {
      withFileTypes: true,
    });

    const resultData = {
      rootPath: path.resolve(workspacePath),
      entries: [],
    };

    await recursivelyReadFiles(files, resultData.entries);

    const jsonFilesReport = JSON.stringify(resultData ?? "");

    fs.promises.writeFile("snapshot.json", jsonFilesReport);
  } catch {
    throw Error("FS operation failed");
  }
};

await snapshot();
