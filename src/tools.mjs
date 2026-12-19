export const TOOLS = [
  {
    "name": "cad_create_from_template",
    "description": "Generates a parametric 3D B-Rep CAD solid via build123d + Open CASCADE from industrial templates (mounting_bracket, iso_metric_thread, swept_section_link, std_rail_profiles) with geometric audit.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "template": {
          "type": "string",
          "description": "string"
        },
        "parameters": {
          "type": "object",
          "description": "Record<string, number>"
        },
        "outDirName": {
          "type": "string",
          "description": "string"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cad_create_from_script",
    "description": "Executes arbitrary Python build123d scripts (with assembly_parts and assembly_groups), verifies watertight B-Rep topology, and exports verified STEP + manifest.json artifacts.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "script": {
          "type": "string",
          "description": "string"
        },
        "name": {
          "type": "string",
          "description": "string"
        },
        "outDirName": {
          "type": "string",
          "description": "string"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cad_duplicate_bodies",
    "description": "Duplicates one or more CAD bodies or assembly groups with optional translation delta, rotation angle and axis around a pivot point, and target naming.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "targets": {
          "type": "array",
          "description": "string | string[]"
        },
        "delta": {
          "type": "array",
          "description": "[number, number, number]"
        },
        "rotateDeg": {
          "type": "number",
          "description": "number"
        },
        "axis": {
          "type": "array",
          "description": "[number, number, number]"
        },
        "at": {
          "type": "array",
          "description": "[number, number, number]"
        },
        "name": {
          "type": "string",
          "description": "string"
        },
        "groupName": {
          "type": "string",
          "description": "string"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cad_rename_body",
    "description": "Assigns meaningful engineering names to a single CAD body (target + name) or batch-renames multiple assembly parts.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "target": {
          "type": "string",
          "description": "string"
        },
        "name": {
          "type": "string",
          "description": "string }>"
        },
        "renames": {
          "type": "array",
          "description": "Array<{ target: string"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cad_measure",
    "description": "Computes volume, surface area, center of gravity (COG), bounding box, minimum wall thickness, and assembly interference/gap checks with optional boolean overlap cut.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "targets": {
          "type": "string",
          "description": "string | number | Array<string | number>"
        },
        "checkInterference": {
          "type": "boolean",
          "description": "boolean"
        },
        "gapToleranceMm": {
          "type": "number",
          "description": "number"
        },
        "resolveOverlap": {
          "type": "object",
          "description": "{ keepBody, cutBody }"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cad_align_mate",
    "description": "Aligns or mates two assembly faces (coincident, concentric, parallel, perpendicular, distance, or angle) addressed strictly via 'surface number N'.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "mode": {
          "type": "string",
          "description": "'align' | 'mate'"
        },
        "sourceSurface": {
          "type": "string",
          "description": "string"
        },
        "targetSurface": {
          "type": "string",
          "description": "string"
        },
        "body": {
          "type": "string",
          "description": "string | number"
        },
        "mateKind": {
          "type": "string",
          "description": "'coincident' | 'concentric' | 'parallel' | 'perpendicular' | 'distance' | 'angle'"
        },
        "value": {
          "type": "number",
          "description": "number"
        },
        "offsetVectorMm": {
          "type": "array",
          "description": "[number, number, number]"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cad_pipe",
    "description": "Builds a parametric 3D CAD solid via a Pipe-DSL expression or built-in template (flange, bracket, enclosure, stepped_shaft) using the WebCAE Dual CAD Engine: occt (exact B-Rep with STEP export) or manifold (fast WASM mesh generation).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "engine": {
          "type": "string",
          "enum": [
            "occt",
            "manifold"
          ],
          "default": "occt",
          "description": "CAD engine: occt (B-Rep) or manifold (fast WASM)"
        },
        "segments": {
          "type": "integer",
          "minimum": 16,
          "maximum": 256,
          "default": 64,
          "description": "Number of circular segments for manifold (16..256)"
        },
        "template": {
          "type": "string",
          "enum": [
            "flange",
            "bracket",
            "enclosure",
            "stepped_shaft"
          ],
          "description": "Parametric template name"
        },
        "params": {
          "type": "object",
          "additionalProperties": true,
          "description": "Template parameters"
        },
        "expr": {
          "type": "string",
          "description": "Pipe-DSL expression (used when template is omitted)"
        },
        "outDirName": {
          "type": "string",
          "description": "Subdirectory name for the STEP artifact (occt only)"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_import_step_artifact",
    "description": "Imports a STEP B-Rep file or base64 payload directly into the active WebCAE 3D canvas with automatic topology numbering journal alignment and optional manifest metadata.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "stepPath": {
          "type": "string",
          "description": "string"
        },
        "stepBase64": {
          "type": "string",
          "description": "string"
        },
        "manifestPath": {
          "type": "string",
          "description": "string"
        },
        "manifest": {
          "type": "object",
          "description": "object"
        },
        "replace": {
          "type": "boolean",
          "description": "boolean"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_inspect_surfaces",
    "description": "Inspects all 3D B-Rep faces with persistent entity numbering, unit normals, centroids, surface areas (mm²), and geometric bounding boxes.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "bodyId": {
          "type": "string",
          "description": "string"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_inspect_edges",
    "description": "Lists all edges with length, curve type (line, circle, spline), and adjacent surface numbers for fillets, chamfers, and beam extraction.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "bodyId": {
          "type": "string",
          "description": "string"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_get_state",
    "description": "Returns the complete JSON state snapshot of the active WebCAE session: bodies, mesh readiness, boundary conditions, contacts, and solver status.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "full": {
          "type": "boolean",
          "description": "boolean"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_get_model_context",
    "description": "High-level engineering summary: B-Rep CAD validity, mesh statistics, and automated mapping of functional zones to surface numbers.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "cae_define_coord_system",
    "description": "Defines a local Cartesian, cylindrical, or spherical coordinate system with origin=[x, y, z] and optional Euler angles (eulerDeg) or axisZ/axisX vectors.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "id": {
          "type": "string",
          "description": "string"
        },
        "type": {
          "type": "string",
          "description": "'cartesian' | 'cylindrical' | 'spherical'"
        },
        "origin": {
          "type": "array",
          "description": "[number, number, number]"
        },
        "eulerDeg": {
          "type": "array",
          "description": "[number, number, number]"
        },
        "axisZ": {
          "type": "array",
          "description": "[number, number, number]"
        },
        "axisX": {
          "type": "array",
          "description": "[number, number, number]"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_mesh_advanced",
    "description": "Configures and builds TET4/TET10/hex meshes, assembly bonding/contact coupling, local zones, hotspot adaptation, virtual layers, virtual imprints, thin-seam WEDGE6 prisms, and midsurfaces.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "operation": {
          "type": "string",
          "description": "string"
        },
        "meshType": {
          "type": "string",
          "description": "'tet' | 'hex'"
        },
        "elementOrder": {
          "type": "number",
          "description": "1 | 2"
        },
        "globalSizeMm": {
          "type": "number",
          "description": "number"
        },
        "autoFix": {
          "type": "boolean",
          "description": "boolean"
        },
        "bondMode": {
          "type": "string",
          "description": "string"
        },
        "bondTolerance": {
          "type": "number",
          "description": "number"
        },
        "contactMode": {
          "type": "string",
          "description": "string"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_inspect_mesh",
    "description": "Audits the active FEA mesh without solving: P1/P2 corner and midside node counts, element counts, edge lengths, aspect ratio, inverted elements per body, shared conformal nodes, and unmeshed bodies.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "cae_refine_mesh",
    "description": "Applies local mesh sizing on numbered entities (entitySizes), spatial zones, point/line attractors, or point clouds, with optional immediate remeshing.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entitySizes": {
          "type": "array",
          "description": "array"
        },
        "zones": {
          "type": "array",
          "description": "array"
        },
        "points": {
          "type": "array",
          "description": "array"
        },
        "lines": {
          "type": "array",
          "description": "array"
        },
        "pointCloudName": {
          "type": "string",
          "description": "string"
        },
        "pointCloudTarget": {
          "type": "string",
          "description": "string"
        },
        "clearExisting": {
          "type": "boolean",
          "description": "boolean"
        },
        "remesh": {
          "type": "boolean",
          "description": "boolean"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_set_material",
    "description": "Assigns material presets or custom properties (E in Pa, ν, density in kg/m³, yieldStrength in Pa) globally, to specific bodies by 'solid number N'/ID/name, or via batch assembly assignments.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "target": {
          "type": "string",
          "description": "string | number"
        },
        "preset": {
          "type": "string",
          "description": "string"
        },
        "name": {
          "type": "string",
          "description": "string"
        },
        "E": {
          "type": "number",
          "description": "number"
        },
        "nu": {
          "type": "number",
          "description": "number"
        },
        "density": {
          "type": "number",
          "description": "number"
        },
        "yieldStrength": {
          "type": "number",
          "description": "number"
        },
        "assignments": {
          "type": "array",
          "description": "array"
        },
        "bodies": {
          "type": "array",
          "description": "array"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_set_fgm_material",
    "description": "Defines functionally graded materials (FGM), curvilinear orthotropy in a local coordinate system, or nonlinear constitutive laws (Chaboche, Norton-Bailey, Arrhenius, Bergstrom-Boyce, GTN).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "target": {
          "type": "string",
          "description": "string"
        },
        "id": {
          "type": "string",
          "description": "string"
        },
        "law": {
          "type": "string",
          "description": "'fgm' | 'orthotropic' | 'chaboche' | 'norton_bailey' | 'arrhenius' | 'bergstrom_boyce' | 'gtn'"
        },
        "cs": {
          "type": "string",
          "description": "string"
        },
        "E_expr": {
          "type": "string",
          "description": "string"
        },
        "nu_expr": {
          "type": "string",
          "description": "string"
        },
        "k_expr": {
          "type": "string",
          "description": "string"
        },
        "alpha_expr": {
          "type": "string",
          "description": "string"
        },
        "rho_expr": {
          "type": "string",
          "description": "string"
        },
        "parameters": {
          "type": "object",
          "description": "object"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_add_boundary_condition",
    "description": "Applies kinematic constraints (fix) or loads (force, pressure, acceleration) onto surfaces strictly by numbered entity IDs, with area-weighted total force distribution across faces.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "targetNumbers": {
          "type": "number",
          "description": "number | number[]"
        },
        "targetRefs": {
          "type": "array",
          "description": "string[]"
        },
        "type": {
          "type": "string",
          "description": "'fix' | 'force' | 'pressure' | 'acceleration'"
        },
        "value": {
          "type": "number",
          "description": "number"
        },
        "distribution": {
          "type": "string",
          "description": "'total' | 'per_surface'"
        },
        "component": {
          "type": "string",
          "description": "'all' | 'x' | 'y' | 'z'"
        },
        "fx": {
          "type": "number",
          "description": "number"
        },
        "fy": {
          "type": "number",
          "description": "number"
        },
        "fz": {
          "type": "number",
          "description": "number"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_add_spatial_bc",
    "description": "Applies spatially varying loads (pressure, force), kinematic displacements, or thermal/electric conditions (temperature, convection, heat_source, voltage, current) by math expression on numbered entities.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "kind": {
          "type": "string",
          "description": "'pressure' | 'force' | 'displacement' | 'temperature' | 'convection' | 'heat_source' | 'electric_voltage' | 'electric_current'"
        },
        "target": {
          "type": "string",
          "description": "string"
        },
        "expr": {
          "type": "string",
          "description": "string"
        },
        "value": {
          "type": "number",
          "description": "number"
        },
        "component": {
          "type": "string",
          "description": "'all' | 'x' | 'y' | 'z' | 'r' | 'theta' | 'phi'"
        },
        "cs": {
          "type": "string",
          "description": "string"
        },
        "ux_expr": {
          "type": "string",
          "description": "string"
        },
        "uy_expr": {
          "type": "string",
          "description": "string"
        },
        "uz_expr": {
          "type": "string",
          "description": "string"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_contacts",
    "description": "Detects, lists, removes, clears, or configures multi-body contact pairs (bonded, tied, penalty, frictionless, frictional with μ, thermal conductance hc, cohesive) with penalty/augmented/Mortar formulations.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "operation": {
          "type": "string",
          "description": "'detect' | 'set' | 'list' | 'remove' | 'clear'"
        },
        "bodyA": {
          "type": "string",
          "description": "string | number"
        },
        "bodyB": {
          "type": "string",
          "description": "string | number"
        },
        "mode": {
          "type": "string",
          "description": "'bonded' | 'tied' | 'penalty' | 'frictionless' | 'frictional' | 'thermal' | 'cohesive' | 'none'"
        },
        "formulation": {
          "type": "string",
          "description": "'penalty' | 'augmented' | 'mortar'"
        },
        "mu": {
          "type": "number",
          "description": "number"
        },
        "hc": {
          "type": "number",
          "description": "number"
        },
        "toleranceMm": {
          "type": "number",
          "description": "number"
        },
        "accept": {
          "type": "boolean",
          "description": "boolean"
        },
        "includeDiagnostics": {
          "type": "boolean",
          "description": "boolean"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_validate_setup",
    "description": "Runs pre-solve setup validation: checks missing bodies, invalid materials, inverted elements, disconnected assembly parts, faulty contact pairs (sliver, stiffness bypass, high offset), orphaned BCs, and missing restraints/loads.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "cae_solve",
    "description": "Executes the full finite-element analysis (builds mesh if needed, solves the system, computes peak von Mises stress, max displacement, and minimum Factor of Safety).",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": true
    }
  },
  {
    "name": "cae_solve_multiphysics",
    "description": "Runs coupled multiphysics and advanced solvers: 1-way/2-way FSI, electro-thermo-mechanics (ETM), vibroacoustics, 3D J/K fracture mechanics, Padé harmonic ROM, ZZ adaptive refinement, or WebGPU/AMG mixed solve.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "mode": {
          "type": "string",
          "description": "'fsi_one_way' | 'fsi_two_way' | 'etm' | 'vibroacoustic' | 'fracture_3d' | 'rom_harmonic' | 'zz_adaptive' | 'gpu_mixed'"
        },
        "parameters": {
          "type": "object",
          "description": "object"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_run_script",
    "description": "Runs WebCAE DSL scripts for parametric 1D/2D/3D modeling, beam/shell sections, modal/buckling/CFD runs, batch automation, and verification loops.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "script": {
          "type": "string",
          "description": "string"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_probe_results",
    "description": "Extracts min/max/avg/p95/p99 field statistics, peak coordinates, support reactions, modal frequencies, and buckling factors, with cornerNodesOnly P2 mode for 1:1 CalculiX/Ansys comparison.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "quantity": {
          "type": "string",
          "description": "'von_mises' | 'displacement' | 'ux' | 'uy' | 'uz' | 'temperature' | 'contact_pressure' | 'safety_factor'"
        },
        "target": {
          "type": "string",
          "description": "string"
        },
        "at": {
          "type": "array",
          "description": "[number, number, number]"
        },
        "tolMm": {
          "type": "number",
          "description": "number"
        },
        "cornerNodesOnly": {
          "type": "boolean",
          "description": "boolean"
        },
        "includeReactions": {
          "type": "boolean",
          "description": "boolean"
        },
        "includeModal": {
          "type": "boolean",
          "description": "boolean"
        },
        "includeBuckling": {
          "type": "boolean",
          "description": "boolean"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_viewport_control",
    "description": "Controls 3D camera presets, fit, transparency, section cut planes, body visibility (hide/show/isolate/show_all), body deletion, and undo/redo, with optional immediate PNG capture.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "operation": {
          "type": "string",
          "description": "'view' | 'section' | 'visibility' | 'remove_body' | 'undo' | 'redo'"
        },
        "preset": {
          "type": "string",
          "description": "'front' | 'back' | 'left' | 'right' | 'top' | 'bottom' | 'iso'"
        },
        "fit": {
          "type": "boolean",
          "description": "boolean"
        },
        "transparency": {
          "type": "number",
          "description": "number"
        },
        "section": {
          "type": "object",
          "description": "object"
        },
        "visibilityMode": {
          "type": "string",
          "description": "'hide' | 'show' | 'isolate' | 'show_all'"
        },
        "targets": {
          "type": "string",
          "description": "any"
        },
        "captureScreenshot": {
          "type": "boolean",
          "description": "boolean"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_screenshot",
    "description": "Captures a high-resolution PNG snapshot of the current WebCAE 3D viewport (with optional camera preset, fit, and section plane) for multimodal visual verification.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "viewPreset": {
          "type": "string",
          "description": "'front' | 'back' | 'left' | 'right' | 'top' | 'bottom' | 'iso'"
        },
        "fit": {
          "type": "boolean",
          "description": "boolean"
        },
        "section": {
          "type": "object",
          "description": "object"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_open_project",
    "description": "Loads and opens a saved WebCAE project (.wce or legacy .caeweb) from an absolute disk path with automatic content-based format detection.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "filePath": {
          "type": "string",
          "description": "string"
        }
      },
      "additionalProperties": true
    }
  },
  {
    "name": "cae_save_project",
    "description": "Saves the current WebCAE project (geometry, mesh, materials, contacts, boundary conditions, and optional results) to a compressed .wce file without a file dialog.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "filePath": {
          "type": "string",
          "description": "string"
        },
        "includeResults": {
          "type": "boolean",
          "description": "boolean"
        }
      },
      "additionalProperties": true
    }
  }
];
