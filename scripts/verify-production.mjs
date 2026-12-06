import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { setTimeout } from "node:timers/promises";

const port = 3101;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)], {
  windowsHide: true, stdio: "pipe", env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
});
let output = "";
server.stdout.on("data", (data) => { output += data.toString(); });
server.stderr.on("data", (data) => { output += data.toString(); });
try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null) throw new Error(`Production server exited: ${output}`);
    try { await fetch(`http://127.0.0.1:${port}`); ready = true; break; } catch { await setTimeout(250); }
  }
  assert.ok(ready, "Production server must start");
  for (const path of ["/", "/preview/coordinator", "/preview/coordinator?preview_state=error", "/preview/coordinator?preview_state=loading", "/preview/teacher", "/preview/teacher/attendance", "/preview/student", "/preview/student/scan", "/preview/student?period=2026-10", "/preview/login", "/preview/reports/coordinator", "/preview/reports/teacher", "/preview/reports/student"]) {
    const response = await fetch(`http://127.0.0.1:${port}${path}`);
    assert.equal(response.status, 404, `${path} must not expose a preview in production`);
    const body = await response.text();
    assert.ok(!body.includes("Demo Student") && !body.includes("DEMO-S1-01") && !body.includes("off-1-1"), "No fixture payload may be serialized");
    console.log(`PASS ${path}: 404, no fixture payload`);
  }
} finally {
  server.kill();
}
