export function extractErrorMessage(errorResponse:any) {
    const res = errorResponse

    if (!res || typeof res !== "object") return "Unknown Error!";

    if (res.errors && typeof res.errors === "object") {
        const parts = [];

        for (const [field, val] of Object.entries(res.errors)) {
            if (Array.isArray(val) && val.length > 0) {
                parts.push(`${field}: ${val.join(", ")}`);
            } else if (typeof val === "string") {
                parts.push(`${field}: ${val}`);
            }
        }

        if (parts.length > 0) return parts.join(", ");
    }

    const possibleKeys = [
        "message",
        "detail",
        "error",
        "error_message",
        "msg",
        "non_field_errors",
    ];

    for (const key of possibleKeys) {
        const value = res[key];
        if (!value) continue;

        if (Array.isArray(value)) {
            if (value.length > 0) return value.join(", ");
        } else if (typeof value === "string") {
            return value;
        }
    }

    for (const [_, val] of Object.entries(res)) {
        if (typeof val === "string") return val;
        if (Array.isArray(val) && val.length > 0 && typeof val[0] === "string")
            return val[0];
    }

    return "Unknown Error!";
}
