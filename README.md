# WebCAE MCP Server — AI-Native FEA, CAD & 3D CFD Simulation

[![Website](https://img.shields.io/badge/Website-webcae.com-0ea5e9)](https://www.webcae.com/en)
[![MCP Docs](https://img.shields.io/badge/MCP%20Docs-30%20Tools-10b981)](https://www.webcae.com/en/docs/mcp)
[![Web App](https://img.shields.io/badge/Web%20App-app.webcae.com-6366f1)](https://app.webcae.com)
[![Verification](https://img.shields.io/badge/Benchmarks-40%20NAFEMS%2FAnalytical-f59e0b)](https://www.webcae.com/en/verification)

**WebCAE MCP Server** exposes **30 strictly typed Model Context Protocol (MCP) tools** that let AI agents (**Claude Desktop**, **Cursor**, **Claude Code**, **Google Antigravity**) autonomously author parametric 3D CAD, import STEP assemblies, inspect persistent B-Rep topology, generate FEA meshes, configure materials and Mortar contacts, validate setups, run structural/thermal/modal/multiphysics solvers, probe peak stresses, and capture 3D viewport screenshots.

> **Why WebCAE?**
> WebCAE compiles its C++ finite-element engine to **WebAssembly (WASM)** so models solve locally in the browser with zero install and full CAD privacy — and scales to offline **Native Desktop Pro** (Windows, macOS, Linux, 1.5M+ DOFs) and 3D CFD (SU2 FVM).

---

## Capabilities at a Glance

- **CAD & Topology:** STEP, IGES, Parasolid import (Open CASCADE), Python `build123d` parametric scripting, assembly alignment/mates, interference checks, and deterministic persistent entity numbering (`surface number N`, `edge number N`).
- **Meshing & Elements:** Netgen tetrahedral (`Tet4`, `Tet10`), structured hexahedral (`Hex8`, `Hex20`, `Hex27`), `Wedge6`/`Pyr5`, 2D shells (`MITC4`, Mindlin–Reissner), 1D Timoshenko beams, local hotspot refinement, and mesh quality audits.
- **Structural & Multiphysics Solvers:** Linear & nonlinear statics, large deformations, plasticity, hyperelasticity, Mortar multi-body contact (bonded, tied, frictionless, frictional with Coulomb $\mu$, thermal, cohesive), modal vibration, eigenvalue buckling, thermal & thermoelasticity, composites (CLT/Tsai-Wu), geomechanics, explicit dynamics, 1-way/2-way FSI, electro-thermo-mechanics (ETM), vibroacoustics, 3D fracture ($J/K$).
- **3D CFD (SU2 FVM):** Incompressible & compressible RANS ($k\text{-}\omega$ SST, Spalart–Allmaras, laminar), Sliding Mesh rotating zones, Free Rotor 1-DOF FSI, elastic ALE.
- **Verified Engineering Proof:** [40 NAFEMS & analytical benchmarks](https://www.webcae.com/en/verification) and [134 interactive pre-solved 3D showcase cases](https://www.webcae.com/en/showcase).

---

## Quick Configuration

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "webcae": {
      "command": "node",
      "args": ["/path/to/webcae/mcp-bridge/server.mjs"]
    }
  }
}
```

### Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "webcae": {
      "command": "node",
      "args": ["/path/to/webcae/mcp-bridge/server.mjs"]
    }
  }
}
```

Full setup guides for each client:
- [MCP Server Overview & Architecture](https://www.webcae.com/en/docs/mcp)
- [Claude Desktop Integration Guide](https://www.webcae.com/en/docs/mcp/claude-desktop)
- [Cursor IDE Integration Guide](https://www.webcae.com/en/docs/mcp/cursor)
- [Google Antigravity Integration Guide](https://www.webcae.com/en/docs/mcp/antigravity)

---

## Complete 30-Tool MCP Reference

### 1. CAD Authoring & Assembly (7 tools)
| Tool | Description |
|---|---|
| `cad_create_from_template` | Generate parametric 3D B-Rep CAD solids via `build123d` + Open CASCADE from industrial templates. |
| `cad_create_from_script` | Execute Python `build123d` scripts, verify watertight B-Rep topology, and export STEP + manifest artifacts. |
| `cad_duplicate_bodies` | Duplicate CAD bodies or assembly groups with translation, rotation, and target naming. |
| `cad_rename_body` | Assign engineering names to single or multiple assembly parts. |
| `cad_measure` | Compute volume, surface area, COG, bounding box, min wall thickness, and assembly interference/gaps. |
| `cad_align_mate` | Align or mate assembly faces (`coincident`, `concentric`, `parallel`, `perpendicular`, `distance`, `angle`) via `surface number N`. |
| `cad_pipe` | Build a parametric 3D CAD solid via a Pipe-DSL expression or template (`flange`, `bracket`, `enclosure`, `stepped_shaft`) on `occt` (B-Rep + STEP) or `manifold` (fast WASM). |

### 2. Import, State & Topology (6 tools)
| Tool | Description |
|---|---|
| `cae_import_step_artifact` | Import STEP B-Rep files into the WebCAE 3D canvas with persistent entity numbering. |
| `cae_inspect_surfaces` | List numbered B-Rep faces with unit normals, centroids, surface areas ($\text{mm}^2$), and bounding boxes. |
| `cae_inspect_edges` | List numbered edges with lengths, curve types, and adjacent surface numbers. |
| `cae_get_state` | Return full JSON snapshot of active bodies, mesh status, boundary conditions, contacts, and solver state. |
| `cae_get_model_context` | High-level summary of B-Rep validity, mesh statistics, and tagged functional zones. |
| `cae_define_coord_system` | Define local Cartesian, cylindrical, or spherical coordinate systems. |

### 3. Meshing & Refinement (3 tools)
| Tool | Description |
|---|---|
| `cae_mesh_advanced` | Build Tet4/Tet10/Hex meshes, assembly contact coupling, local zones, hotspot adaptation, and midsurfaces. |
| `cae_inspect_mesh` | Audit mesh node/element counts, aspect ratio, Jacobian quality, and P1/P2 midside nodes. |
| `cae_refine_mesh` | Apply targeted local mesh refinement on specific bodies, surfaces, or stress-concentration zones. |

### 4. Materials, Loads & Contacts (5 tools)
| Tool | Description |
|---|---|
| `cae_set_material` | Assign engineering materials (Steel, Al 6061, Ti-6Al-4V, SS 304, Copper, or custom $E, \nu, \rho, \sigma_y$). |
| `cae_set_fgm_material` | Define Functionally Graded Materials (FGM) with spatially varying property expressions. |
| `cae_add_boundary_condition` | Apply kinematic fixes, forces, pressures, moments, or accelerations by `surface number N`. |
| `cae_add_spatial_bc` | Apply spatially varying structural, thermal, or electrical boundary conditions by math expression. |
| `cae_contacts` | Detect, configure, and diagnose multi-body contact pairs (`bonded`, `tied`, `frictionless`, `frictional`, `thermal`, `cohesive`) with Penalty/Augmented/Mortar formulations. |

### 5. Validation, Solving & Multiphysics (4 tools)
| Tool | Description |
|---|---|
| `cae_validate_setup` | Pre-solve audit for missing restraints/loads, inverted elements, disconnected bodies, and faulty contacts. |
| `cae_solve` | Mesh (if needed), solve FEA, and return peak von Mises stress, max displacement, and Factor of Safety verdict. |
| `cae_solve_multiphysics` | Run coupled solvers: 1-way/2-way FSI, electro-thermo-mechanics (ETM), vibroacoustics, 3D fracture ($J/K$), harmonic ROM, ZZ adaptive refinement, WebGPU/AMG. |
| `cae_run_script` | Execute WebCAE DSL scripts for parametric 1D/2D/3D sweeps, modal/buckling/CFD runs, and batch verification. |

### 6. Postprocessing, Viewport & Projects (5 tools)
| Tool | Description |
|---|---|
| `cae_probe_results` | Extract min/max/avg/p95/p99 field statistics, peak coordinates, support reactions, modal frequencies, and buckling factors. |
| `cae_viewport_control` | Control 3D camera presets, section planes, transparency, body visibility, and undo/redo. |
| `cae_screenshot` | Capture high-resolution PNG viewport snapshots for visual verification by multimodal LLMs. |
| `cae_open_project` | Open saved `.wce` unified project archives from disk. |
| `cae_save_project` | Save geometry, mesh, setup, and solved 3D fields into a compressed `.wce` archive. |

---

## Example Autonomous Agent Workflow

> **Prompt to Claude / Cursor:**
> *"Create a 6061-T6 aluminum mounting bracket (120×60×10 mm, 2×M8 bolt holes), import into WebCAE, fix the bolt holes, apply a 2,500 N downward load on the cantilever flange, validate the setup, solve with Tet10 mesh, report peak von Mises stress and Factor of Safety, and capture an isometric screenshot."*

The agent executes a deterministic loop:
`cad_create_from_script` → `cae_import_step_artifact` → `cae_inspect_surfaces` → `cae_set_material` → `cae_add_boundary_condition` → `cae_validate_setup` → `cae_solve` → `cae_probe_results` → `cae_screenshot`.

---

## Links & Resources

- **Platform Home:** https://www.webcae.com/en
- **Browser Web App (Free WASM Sandbox):** https://app.webcae.com
- **MCP Documentation (30 Tools & 13 Guides):** https://www.webcae.com/en/docs/mcp
- **Interactive Showcase (134 FEA & CFD Cases):** https://www.webcae.com/en/showcase
- **Verification Matrix (40 Benchmarks):** https://www.webcae.com/en/verification
- **Free WebCAE Academy & Certifications:** https://www.webcae.com/en/academy
- **LLM Technical Index:** https://www.webcae.com/llms.txt | https://www.webcae.com/llms-full.txt
