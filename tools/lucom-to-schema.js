/* tools/lucom-to-schema.js */
const fs = require("fs");
const { XMLParser } = require("fast-xml-parser");

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

const formXml = fs.readFileSync(process.argv[2], "utf-8");
const layoutXml = fs.readFileSync(process.argv[3], "utf-8");

const formObj = parser.parse(formXml);
const layoutObj = parser.parse(layoutXml);

function asArray(x) {
  if (!x) return [];
  return Array.isArray(x) ? x : [x];
}

function localTagName(objKey) {
  // fast-xml-parser gibt i.d.R. die Tags ohne Namespace als Key zurück,
  // falls doch: { "ns:tag": ... } -> wir nehmen den Teil nach ":"
  const i = objKey.indexOf(":");
  return i >= 0 ? objKey.slice(i + 1) : objKey;
}

// ---- 1) Form elements map (nullable -> required, lookup dataset) ----
function collectElements(node, out = {}) {
  if (!node || typeof node !== "object") return out;

  for (const [k, v] of Object.entries(node)) {
    const name = localTagName(k);

    if (name === "element") {
      for (const el of asArray(v)) {
        const id = el?.["@_id"];
        if (id) {
          const required = el?.["@_nullable"] === "false";
          const elementType = el?.["@_xsi:type"] || el?.["@_type"] || null;

          // lookup dataset (wenn vorhanden)
          let dataset = null;
          const lookup = el?.lookup;
          if (lookup) {
            dataset = lookup?.dataset || lookup?.["ns:dataset"] || null;
          }

          out[id] = { required, elementType, dataset };
        }
        collectElements(el, out);
      }
      continue;
    }

    collectElements(v, out);
  }

  return out;
}

const elementMap = collectElements(formObj);

// ---- 2) Layout: Blöcke mit stepperGroup + Controls mit binding ----
function walkLayout(node, parentBlock = null, blocks = [], controls = []) {
  if (!node || typeof node !== "object") return { blocks, controls };

  for (const [k, v] of Object.entries(node)) {
    const name = localTagName(k);

    if (name === "block") {
      for (const b of asArray(v)) {
        const blockId = b?.["@_id"] || null;

        // stepperGroup param am Block
        let stepperGroup = null;
        for (const p of asArray(b?.param)) {
          if (p?.["@_name"] === "stepperGroup") stepperGroup = (p?.["#text"] || "").trim();
        }

        // visible script am Block
        let visibleIf = null;
        const vis = b?.visible;
        if (vis?.body) visibleIf = String(vis.body).trim();

        blocks.push({ blockId, stepperGroup, visibleIf });
        walkLayout(b, { blockId, stepperGroup, visibleIf }, blocks, controls);
      }
      continue;
    }

    if (name === "control") {
      for (const c of asArray(v)) {
        const type = c?.["@_xsi:type"] || c?.["@_type"] || null;
        const id = c?.["@_id"] || null;

        // binding path: /default/@fieldname
        const bindingPath = c?.binding?.["@_path"] || null;

        // editable/enabled script (readonly)
        let readOnlyIf = null;
        if (c?.editable?.body) readOnlyIf = String(c.editable.body).trim();
        if (c?.enabled?.body) readOnlyIf = String(c.enabled.body).trim();

        // select lookup (dataset oder query)
        let lookup = null;
        if (c?.select) {
          // query: value-binding / id-binding
          const q = c.select?.query;
          const valuePath = q?.["value-binding"]?.["@_path"] || null;
          const idPath = q?.["id-binding"]?.["@_path"] || null;
          if (valuePath || idPath) lookup = { kind: "query", valuePath, idPath };
          else lookup = { kind: "unknown" };
        }

        controls.push({
          type,
          id,
          bindingPath,
          readOnlyIf,
          lookup,
          block: parentBlock, // enthält stepperGroup
        });

        walkLayout(c, parentBlock, blocks, controls);
      }
      continue;
    }

    walkLayout(v, parentBlock, blocks, controls);
  }

  return { blocks, controls };
}

const { controls } = walkLayout(layoutObj);

// ---- 3) Aus Controls -> Fields + Steps bauen ----
function fieldNameFromBinding(bindingPath) {
  // /default/@applicant_title -> applicant_title
  if (!bindingPath) return null;
  const m = bindingPath.match(/@([^/\]]+)$/);
  return m ? m[1] : null;
}

function normalizeExpr(expr) {
  if (!expr) return null;
  let s = String(expr).trim();
  if (s.startsWith("=")) s = s.slice(1).trim();
  s = s.replace(/;+\s*$/, ""); // trailing ; entfernen
  return s || null;
}

const rawFields = [];
for (const c of controls) {
  if (c.type !== "Text" && c.type !== "Checkbox") continue;

  const name = fieldNameFromBinding(c.bindingPath);
  if (!name) continue;

  const el = elementMap[name] || {};
  const required = !!el.required;

  // Feldtyp bestimmen
  let fieldType = "string";
  if (c.type === "Checkbox") fieldType = "checkbox";
  else if (el.elementType && String(el.elementType).includes("Date")) fieldType = "date";
  else if (c.lookup || el.dataset) fieldType = "select";

  // lookup finalisieren
  let lookup = c.lookup;
  if (!lookup && el.dataset) lookup = { kind: "dataset", name: el.dataset };
  if (lookup && lookup.kind === "unknown" && el.dataset) lookup = { kind: "dataset", name: el.dataset };

  rawFields.push({
    name,
    label: name.replaceAll("_", " "),
    type: fieldType,
    required,
    visibleIf: normalizeExpr(c.block?.visibleIf),
    readOnlyIf: normalizeExpr(c.readOnlyIf),
    lookup: lookup && lookup.kind !== "unknown" ? lookup : undefined,
    stepperGroup: c.block?.stepperGroup || null,
  });
}

// Step-Reihenfolge: erste appearance in Layout-Reihenfolge
const stepOrder = [];
const seen = new Set();
for (const f of rawFields) {
  if (f.stepperGroup && !seen.has(f.stepperGroup)) {
    seen.add(f.stepperGroup);
    stepOrder.push(f.stepperGroup);
  }
}

// Steps bauen
const steps = stepOrder.map((g) => ({
  key: g,
  title: g.replaceAll("_", " ").replace(/\b\w/g, (m) => m.toUpperCase()),
  fields: rawFields.filter((f) => f.stepperGroup === g).map(({ stepperGroup, ...rest }) => rest),
}));

const schema = { version: 1, steps };

console.log(JSON.stringify(schema, null, 2));
