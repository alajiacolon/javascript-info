//Cargo Manifest
//In this lab, you will use JavaScript to normalize and validate cargo manifests. A cargo manifest is a document that typically lists goods being transported (for example, by ship or train) and includes details about those goods.

//You should implement a function named normalizeUnits with a manifest parameter.

//You should implement a function named validateManifest with a manifest parameter.

//You should implement a function named processManifest with a manifest parameter. 

let manifest = {
    containerId: 1,
    destination: "Monterey, California, USA",
    weight: 831,
    unit: "lb",
    hazmat: false
}

function Manifest() {
    this.containerId;
    this.destination;
    this.weight;
    this.unit;
    this.hazmat;
}

function normalizeUnits(manifest){
    let newManifest = structuredClone(manifest);
    if (manifest.unit == "lb"){
        newManifest.weight = manifest.weight * 0.45;
        newManifest.unit = "kg";
    }
    return newManifest
}

console.log(normalizeUnits(manifest));

function validateManifest(manifest) {
    const result = {};
    const requiredFields = ["containerId", "destination", "weight", "unit", "hazmat"];

    if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) {
        for (const field of requiredFields) {
            result[field] = "Missing";
        }
        return result;
    }

    for (const field of requiredFields) {
        const value = manifest[field];

        // Missing property
        if (!Object.prototype.hasOwnProperty.call(manifest, field)) {
            result[field] = "Missing";
            continue;
        }

        let invalid = false;

        switch (field) {
            case "containerId":
                invalid = !Number.isInteger(value) || value <= 0;
                break;

            case "destination":
                invalid = typeof value !== "string" || value.trim() === "";
                break;

            case "weight":
                invalid = typeof value !== "number" || !Number.isFinite(value) || value <= 0;
                break;

            case "unit":
                invalid = typeof value !== "string" || !["kg", "lb"].includes(value);
                break;

            case "hazmat":
                invalid = typeof value !== "boolean";
                break;
        }

        if (invalid) {
            result[field] = "Invalid";
        }
    }

    return result;
}
let test = {}
console.log(validateManifest(test));

function processManifest(manifest) {
    const validation = validateManifest(manifest);
    const containerId = manifest && manifest.containerId;

    if (Object.keys(validation).length === 0) {
        console.log(`Validation success: ${containerId}`);
        const normalized = normalizeUnits(manifest);
        console.log(`Total weight: ${normalized.weight} kg`);
    } else {
        console.log(`Validation error: ${containerId}`);
        console.log(validation);
    }
}

processManifest(manifest);
console.log("Now this is the invalid example:")
let inv_manifest = {
    containerId: 2,
    destination: "Monterey, California, USA",
    unit: "lb",
    hazmat: false
}
processManifest(inv_manifest);

let manifest55 = { containerId: 55, destination: "Carmel", weight: 400, unit: "lb", hazmat: false }
processManifest(manifest55);

let manifest88 = { containerId: -88, destination: "Soledad", weight: NaN };
processManifest(manifest88)