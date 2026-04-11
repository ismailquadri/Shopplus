/**
 * Vite Plugin: Spec Editor
 * Dev-only middleware for saving design changes back to source files
 *
 * Endpoints:
 *   POST /api/spec-save  { type: "code"|"json", filePath, content?, changes? }
 *   POST /api/spec-read  { filePath }
 *   GET  /api/spec-list   — list available JSON spec files (component + widget)
 *   GET  /api/spec-load?name=Button  — load JSON spec by component name
 */

import type { Plugin, ViteDevServer } from "vite"
import fs from "fs/promises"
import path from "path"
import type { IncomingMessage, ServerResponse } from "http"

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let body = ""
    req.on("data", (chunk: Buffer) => (body += chunk.toString()))
    req.on("end", () => resolve(body))
    req.on("error", reject)
  })
}

export function specEditorPlugin(): Plugin {
  let projectRoot = ""

  return {
    name: "spec-editor",
    apply: "serve", // dev only

    configResolved(config) {
      projectRoot = config.root
    },

    configureServer(server: ViteDevServer) {
      // Read file content
      server.middlewares.use("/api/spec-read", async (req: IncomingMessage, res: ServerResponse) => {
        if (req.method !== "POST") { res.statusCode = 405; res.end(); return }
        try {
          const { filePath } = JSON.parse(await readBody(req))
          const absPath = path.resolve(projectRoot, filePath)

          // Safety: must be under project root
          if (!absPath.startsWith(projectRoot)) {
            res.statusCode = 403
            res.end(JSON.stringify({ error: "Path outside project root" }))
            return
          }

          const content = await fs.readFile(absPath, "utf-8")
          res.setHeader("Content-Type", "application/json")
          res.end(JSON.stringify({ ok: true, content, filePath: absPath }))
        } catch (e: any) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: e.message }))
        }
      })

      // List available JSON spec files
      server.middlewares.use("/api/spec-list", async (_req: IncomingMessage, res: ServerResponse) => {
        try {
          const specsRoot = path.resolve(projectRoot, "../../figma-specs/components")
          const specs: { name: string; path: string; category: string }[] = []

          async function scanDir(dir: string, category: string) {
            try {
              const entries = await fs.readdir(dir, { withFileTypes: true })
              for (const entry of entries) {
                if (entry.isDirectory()) {
                  await scanDir(path.join(dir, entry.name), entry.name)
                } else if (entry.name.endsWith(".json") && !entry.name.endsWith(".bak")) {
                  const content = await fs.readFile(path.join(dir, entry.name), "utf-8")
                  try {
                    const parsed = JSON.parse(content)
                    const components = parsed.components || [parsed]
                    for (const comp of components) {
                      if (comp.name) {
                        specs.push({
                          name: comp.name,
                          path: path.relative(projectRoot, path.join(dir, entry.name)),
                          category,
                        })
                      }
                    }
                  } catch { /* skip unparseable */ }
                }
              }
            } catch { /* dir doesn't exist */ }
          }

          await scanDir(specsRoot, "component")
          specs.sort((a, b) => a.name.localeCompare(b.name))

          res.setHeader("Content-Type", "application/json")
          res.end(JSON.stringify({ ok: true, specs }))
        } catch (e: any) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: e.message }))
        }
      })

      // Load JSON spec by component name
      server.middlewares.use("/api/spec-load", async (req: IncomingMessage, res: ServerResponse) => {
        try {
          const url = new URL(req.url || "", `http://localhost`)
          const name = url.searchParams.get("name")
          if (!name) {
            res.statusCode = 400
            res.end(JSON.stringify({ error: "Missing ?name= parameter" }))
            return
          }

          const specsRoot = path.resolve(projectRoot, "../../figma-specs/components")
          const nameLower = name.toLowerCase().replace(/\s+/g, "-")

          // Search all JSON files for matching component name
          async function findSpec(dir: string): Promise<any | null> {
            try {
              const entries = await fs.readdir(dir, { withFileTypes: true })
              for (const entry of entries) {
                if (entry.isDirectory()) {
                  const result = await findSpec(path.join(dir, entry.name))
                  if (result) return result
                } else if (entry.name.endsWith(".json") && !entry.name.endsWith(".bak")) {
                  const content = await fs.readFile(path.join(dir, entry.name), "utf-8")
                  try {
                    const parsed = JSON.parse(content)
                    const components = parsed.components || [parsed]
                    for (const comp of components) {
                      const compName = (comp.name || "").toLowerCase().replace(/\s+/g, "-")
                      if (compName === nameLower || compName.includes(nameLower) || nameLower.includes(compName)) {
                        return comp
                      }
                    }
                  } catch { /* skip */ }
                }
              }
            } catch { /* dir doesn't exist */ }
            return null
          }

          const spec = await findSpec(specsRoot)
          if (!spec) {
            res.statusCode = 404
            res.end(JSON.stringify({ error: `No spec found for "${name}"` }))
            return
          }

          res.setHeader("Content-Type", "application/json")
          res.end(JSON.stringify({ ok: true, spec }))
        } catch (e: any) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: e.message }))
        }
      })

      // Figma node fetch (proxy to Figma REST API)
      server.middlewares.use("/api/figma-node", async (req: IncomingMessage, res: ServerResponse) => {
        try {
          const url = new URL(req.url || "", `http://localhost`)
          const fileKey = url.searchParams.get("fileKey")
          const nodeId = url.searchParams.get("nodeId")
          if (!fileKey || !nodeId) {
            res.statusCode = 400
            res.end(JSON.stringify({ error: "Missing fileKey or nodeId" }))
            return
          }

          // Read Figma token from env or .env file
          let token = process.env.FIGMA_TOKEN || ""
          if (!token) {
            try {
              const envFile = await fs.readFile(path.resolve(projectRoot, ".env"), "utf-8")
              const match = envFile.match(/FIGMA_TOKEN=(.+)/)
              if (match) token = match[1].trim()
            } catch { /* no .env */ }
          }
          // Fallback to known token from memory
          if (!token) token = "figd_9d2-1rt1Y6htxOerzEaCSeB5d8-NC7cT7epzSFtI"

          const apiUrl = `https://api.figma.com/v1/files/${fileKey}/nodes?ids=${encodeURIComponent(nodeId)}`
          const apiRes = await fetch(apiUrl, {
            headers: { "X-Figma-Token": token },
          })

          if (!apiRes.ok) {
            const text = await apiRes.text()
            res.statusCode = apiRes.status
            res.end(JSON.stringify({ error: `Figma API: ${apiRes.status} ${text}` }))
            return
          }

          const data = await apiRes.json() as any
          const nodes = data.nodes || {}
          const nodeData = nodes[nodeId]?.document

          if (!nodeData) {
            res.statusCode = 404
            res.end(JSON.stringify({ error: `Node ${nodeId} not found in file` }))
            return
          }

          // Extract relevant properties
          const node = {
            id: nodeData.id,
            name: nodeData.name,
            type: nodeData.type,
            width: nodeData.absoluteBoundingBox?.width || 0,
            height: nodeData.absoluteBoundingBox?.height || 0,
            layoutMode: nodeData.layoutMode,
            itemSpacing: nodeData.itemSpacing,
            counterAxisSpacing: nodeData.counterAxisSpacing,
            primaryAxisAlignItems: nodeData.primaryAxisAlignItems,
            counterAxisAlignItems: nodeData.counterAxisAlignItems,
            layoutWrap: nodeData.layoutWrap,
            layoutSizingHorizontal: nodeData.layoutSizingHorizontal,
            layoutSizingVertical: nodeData.layoutSizingVertical,
            paddingLeft: nodeData.paddingLeft,
            paddingRight: nodeData.paddingRight,
            paddingTop: nodeData.paddingTop,
            paddingBottom: nodeData.paddingBottom,
            fills: nodeData.fills,
            strokes: nodeData.strokes,
            strokeWeight: nodeData.strokeWeight,
            cornerRadius: nodeData.cornerRadius,
            fontSize: nodeData.style?.fontSize,
            fontWeight: nodeData.style?.fontWeight,
            lineHeightPx: nodeData.style?.lineHeightPx,
            fontName: nodeData.style?.fontFamily ? { family: nodeData.style.fontFamily, style: nodeData.style.fontPostScriptName || "" } : undefined,
            textAlignHorizontal: nodeData.style?.textAlignHorizontal,
            effects: nodeData.effects,
            clipsContent: nodeData.clipsContent,
            opacity: nodeData.opacity,
          }

          res.setHeader("Content-Type", "application/json")
          res.end(JSON.stringify({ ok: true, node }))
        } catch (e: any) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: e.message }))
        }
      })

      // Save file
      server.middlewares.use("/api/spec-save", async (req: IncomingMessage, res: ServerResponse) => {
        if (req.method !== "POST") { res.statusCode = 405; res.end(); return }
        try {
          const body = JSON.parse(await readBody(req))
          const { type, filePath, content, replacements } = body

          const absPath = path.resolve(projectRoot, filePath)

          // Safety: only allow src/ and figma-specs/
          const rel = path.relative(projectRoot, absPath)
          if (rel.startsWith("..") || (!rel.startsWith("src") && !rel.includes("figma-specs"))) {
            res.statusCode = 403
            res.end(JSON.stringify({ error: `Not allowed: ${rel}` }))
            return
          }

          if (type === "json") {
            // Write JSON file directly
            await fs.mkdir(path.dirname(absPath), { recursive: true })
            await fs.writeFile(absPath, typeof content === "string" ? content : JSON.stringify(content, null, 2))
          } else if (type === "code") {
            if (replacements && Array.isArray(replacements)) {
              // Targeted replacements: [{ search, replace }]
              let source = await fs.readFile(absPath, "utf-8")
              for (const { search, replace } of replacements) {
                if (source.includes(search)) {
                  source = source.replace(search, replace)
                }
              }
              await fs.writeFile(absPath, source)
            } else if (content) {
              // Full file write
              await fs.writeFile(absPath, content)
            }
          }

          // No manual HMR trigger needed — Vite watches file changes automatically

          res.setHeader("Content-Type", "application/json")
          res.end(JSON.stringify({ ok: true, path: rel }))
        } catch (e: any) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: e.message }))
        }
      })
    },
  }
}
