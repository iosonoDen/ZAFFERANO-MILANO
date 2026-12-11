import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const execFileAsync = promisify(execFile);

function pdfResponse(bytes: Buffer, filename: string) {
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}

async function generateWithPython(scriptPath: string, outFile: string) {
  const commands =
    process.platform === "win32"
      ? [
          { cmd: "python", args: [scriptPath, outFile] },
          { cmd: "py", args: ["-3", scriptPath, outFile] },
        ]
      : [
          { cmd: "python3", args: [scriptPath, outFile] },
          { cmd: "python", args: [scriptPath, outFile] },
        ];

  let lastError: unknown;

  for (const command of commands) {
    try {
      await execFileAsync(command.cmd, command.args, {
        cwd: process.cwd(),
        timeout: 20_000,
        env: { ...process.env, PYTHONIOENCODING: "utf-8" },
      });
      return;
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError;
}

export async function GET() {
  const scriptPath = path.join(process.cwd(), "scripts", "generate_menu_pdf.py");
  const tempDir = await mkdtemp(path.join(tmpdir(), "zafferano-"));
  const outFile = path.join(tempDir, "Menu_Zafferano_Milano.pdf");

  try {
    await generateWithPython(scriptPath, outFile);
    const bytes = await readFile(outFile);
    return pdfResponse(bytes, "Menu_Zafferano_Milano.pdf");
  } catch (error) {
    console.error("PDF generation failed, serving the static file instead.", error);
    try {
      const fallback = await readFile(
        path.join(process.cwd(), "public", "menu", "menu-zafferano-milano.pdf"),
      );
      return pdfResponse(fallback, "Menu_Zafferano_Milano.pdf");
    } catch {
      return Response.json({ error: "Could not generate the menu." }, { status: 500 });
    }
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
}
