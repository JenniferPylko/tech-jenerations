import { readdir, readFile, writeFile, copyFile, rm, mkdir } from "node:fs/promises"
import { createHash } from "node:crypto"
import * as Path from "node:path"
import { exec, spawn } from "node:child_process"
import process from "node:process"

const server_blacklist = [
    "DOUdJVEm" 
]

const modfiles = await readdir("./mods")

const hashes = {}

for (const modfile of modfiles.filter((filename) => filename.endsWith("jar"))) {
    const buffer = await readFile(Path.join("./mods", modfile))
    const hash = createHash("sha512")
    hash.update(buffer)
    hashes[hash.digest("hex")] = modfile
}

const version_response = await fetch("https://api.modrinth.com/v2/version_files", {
    method: "POST",
    body: JSON.stringify({
        hashes: Object.keys(hashes),
        algorithm: "sha512"
    }),
    headers: {"content-type": "application/json"}
})

const version_info = await version_response.json()

await rm("./server/mods", {recursive: true, force: true})

await mkdir("./server/mods", {recursive: true})

for (const version_hash of Object.keys(hashes)) {
    try {
        const environment = version_info[version_hash]?.environment
        if (environment !== "client_only" && !server_blacklist.includes(version_info[version_hash].project_id)) {
            await copyFile(Path.join("./mods", hashes[version_hash]), Path.join("./server/mods", hashes[version_hash]))
        } else {
            console.warn(`Excluded ${hashes[version_hash]} because environment is ${environment} or it's blacklisted`)
        }
    } catch { console.log("Environment error: " + version_info[version_hash]?.environment)}
}

const child = spawn("java", ["-XX:+UseZGC", "-jar", "server.jar"], {cwd: Path.join(process.cwd(), "server")})

child.stdout.on("data", (chunk) => console.log(chunk.toString()))
child.stderr.on("data", (chunk) => console.error(chunk.toString()))