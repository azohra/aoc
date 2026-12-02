const folder = Deno.args[0];

if (!folder) {
  console.error("Usage: deno task run <year>/<day>, e.g. 2024/1");
  Deno.exit(1);
}

try {
  await Deno.stat(`${folder}/main.ts`);
} catch {
  console.error(`No solution at ${folder}/main.ts`);
  Deno.exit(1);
}

const { code } = await new Deno.Command("deno", {
  args: ["run", "--allow-read", "main.ts"],
  cwd: folder,
}).spawn().status;

Deno.exit(code);
