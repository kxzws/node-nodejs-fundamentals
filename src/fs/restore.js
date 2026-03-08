import fs from "node:fs";
import path from "node:path";

const snapshotPath = "snapshot.json";
const workspacePath = "workspace_restored";

const restore = async () => {
  // Write your code here
  // Read snapshot.json
  // Treat snapshot.rootPath as metadata only
  // Recreate directory/file structure in workspace_restored

  try {
    const snapshotContent = await fs.promises.readFile(snapshotPath);
    const snapshot = JSON.parse(snapshotContent);

    await fs.promises.mkdir(workspacePath);

    for (const entry of snapshot.entries) {
      switch (entry.type) {
        case "file": {
          await fs.promises.writeFile(
            path.join(workspacePath, entry.path),
            entry.content,
            "base64"
          );

          break;
        }

        case "directory": {
          await fs.promises.mkdir(path.join(workspacePath, entry.path));

          break;
        }

        default:
          break;
      }
    }
  } catch {
    throw Error("FS operation failed");
  }
};

await restore();
