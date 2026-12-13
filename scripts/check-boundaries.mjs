import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const readPackage = (name) => JSON.parse(readFileSync(join(root, "packages", name, "package.json"), "utf8"));
const clientNames = ["web", "mobile"];
const forbidden = /^(?:@orders\/server|pg|postgres|postgresql|mysql|mysql2|sqlite3|better-sqlite3|typeorm|prisma|@prisma\/client|sequelize|knex)$/;
const errors = [];

for (const name of clientNames) {
  const pkg = readPackage(name);
  for (const section of ["dependencies", "devDependencies", "peerDependencies"]) {
    for (const dependency of Object.keys(pkg[section] ?? {})) {
      if (forbidden.test(dependency)) errors.push(`${name} ${section} must not depend on ${dependency}`);
    }
  }
  const sourceRoot = join(root, "packages", name, "src");
  const visit = (directory) => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) visit(path);
      else if (/\.(?:[cm]?[jt]sx?)$/.test(entry.name)) {
        const source = readFileSync(path, "utf8");
        if (/(?:from\s*["']|import\s*["']|require\s*\(\s*["'])@orders\/server(?:\/|["'])/.test(source)) {
          errors.push(`${name} source must not import @orders/server (${path})`);
        }
        if (/(?:from\s*["']|import\s*["']|require\s*\(\s*["'])(?:pg|postgres|postgresql|mysql|mysql2|sqlite3|better-sqlite3|typeorm|prisma|@prisma\/client|sequelize|knex)(?:\/|["'])/.test(source)) {
          errors.push(`${name} source must not import a database driver (${path})`);
        }
      }
    }
  };
  visit(sourceRoot);
}

const expected = {
  catalog: "IMenu",
  delivery: "IDelivery",
  orders: "IOrders",
  customers: "ICustomers",
  access: "IAccess",
  notifications: "INotify",
  reports: "IReports"
};
for (const [module, contract] of Object.entries(expected)) {
  const file = join(root, "packages", "server", "src", module, "index.ts");
  try {
    const source = readFileSync(file, "utf8");
    if (!new RegExp(`export\\s+interface\\s+${contract}\\b`).test(source)) {
      errors.push(`${module} must declare exported interface ${contract}`);
    }
  } catch {
    errors.push(`${module} is missing its interface file`);
  }
}

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log("Boundary check passed: seven server interfaces exist; clients have no server or database dependencies.");
}
