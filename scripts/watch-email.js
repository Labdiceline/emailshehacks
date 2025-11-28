import chokidar from "chokidar";
import { exec } from "child_process";

console.log("👀 Watching email components for changes...");

const watcher = chokidar.watch([
  "src/components/SheHacksEmail.js",
  "scripts/render-email.js"
]);

watcher.on("change", (path) => {
  console.log(`🔄 File changed: ${path}`);
  exec("npm run build:email", (err, stdout, stderr) => {
    if (err) {
      console.error("❌ Error building email:", stderr);
      return;
    }
    console.log(stdout);
    console.log("✅ Email rebuilt successfully!");
  });
});
