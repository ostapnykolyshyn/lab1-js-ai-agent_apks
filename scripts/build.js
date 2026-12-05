const fs = require("fs");
const { execFileSync } = require("child_process");

const output =
  process.platform === "win32" ? "build/hello.exe" : "build/hello";

fs.mkdirSync("build", { recursive: true });
fs.writeFileSync(
  "build/sea-config.json",
  JSON.stringify(
    {
      main: "src/hello.js",
      output,
      disableExperimentalSEAWarning: true,
    },
    null,
    2
  )
);

execFileSync(process.execPath, ["--build-sea", "build/sea-config.json"], {
  stdio: "inherit",
});

if (process.platform === "darwin") {
  execFileSync("codesign", ["--sign", "-", output], { stdio: "inherit" });
}

const result = execFileSync(output, { encoding: "utf8" }).trim();
if (result !== "Hello, World!") {
  throw new Error(`Unexpected executable output: ${result}`);
}

console.log(result);
