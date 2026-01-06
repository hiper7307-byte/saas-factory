export {};
export function validateBlueprintStructure(input) {
    if (typeof input !== "object" || input === null || Array.isArray(input)) {
        return {
            valid: false,
            errors: [
                {
                    path: "",
                    message: "Blueprint must be a JSON object",
                },
            ],
        };
    }
    const blueprint = input;
    const allowedSections = [
        "metadata",
        "data_models",
        "roles",
        "permissions",
        "screens",
        "workflows",
        "ai_features",
    ];
    const errors = [];
    // Unknown sections
    for (const key of Object.keys(blueprint)) {
        if (!allowedSections.includes(key)) {
            errors.push({
                path: key,
                message: `Unknown top-level section: ${key}`,
            });
        }
    }
    // Missing sections
    for (const section of allowedSections) {
        if (!(section in blueprint)) {
            errors.push({
                path: section,
                message: `Missing required top-level section: ${section}`,
            });
        }
    }
    const sectionTypes = {
        metadata: "object",
        data_models: "array",
        roles: "array",
        permissions: "array",
        screens: "array",
        workflows: "array",
        ai_features: "array",
    };
    for (const [section, expectedType] of Object.entries(sectionTypes)) {
        const value = blueprint[section];
        if (expectedType === "object") {
            if (typeof value !== "object" || value === null || Array.isArray(value)) {
                errors.push({
                    path: section,
                    message: `${section} must be an object`,
                });
            }
        }
        if (expectedType === "array") {
            if (!Array.isArray(value)) {
                errors.push({
                    path: section,
                    message: `${section} must be an array`,
                });
            }
        }
    }
    // Metadata validation
    const metadata = blueprint["metadata"];
    const requiredMetadataFields = {
        blueprint_id: "string",
        blueprint_version: "number",
        created_at: "string",
        updated_at: "string",
        owner_user_id: "string",
        description: "string",
    };
    // Unknown metadata fields
    for (const key of Object.keys(metadata)) {
        if (!(key in requiredMetadataFields)) {
            errors.push({
                path: `metadata.${key}`,
                message: `Unknown metadata field: ${key}`,
            });
        }
    }
    // Missing or invalid metadata fields
    for (const [field, expectedType] of Object.entries(requiredMetadataFields)) {
        const value = metadata[field];
        if (value === undefined) {
            errors.push({
                path: `metadata.${field}`,
                message: `Missing required metadata field: ${field}`,
            });
            continue;
        }
        if (typeof value !== expectedType) {
            errors.push({
                path: `metadata.${field}`,
                message: `metadata.${field} must be of type ${expectedType}`,
            });
        }
    }
    // Array section item validation
    const arraySections = [
        "data_models",
        "roles",
        "permissions",
        "screens",
        "workflows",
        "ai_features",
    ];
    for (const section of arraySections) {
        const value = blueprint[section];
        if (!Array.isArray(value)) {
            continue; // type error already handled earlier
        }
        value.forEach((item, index) => {
            if (typeof item !== "object" || item === null || Array.isArray(item)) {
                errors.push({
                    path: `${section}[${index}]`,
                    message: `${section} items must be objects`,
                });
            }
        });
    }
    if (errors.length > 0) {
        return { valid: false, errors };
    }
    return { valid: true };
}
//# sourceMappingURL=validateBlueprint.js.map