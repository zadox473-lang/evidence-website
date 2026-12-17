// escapes database text before it is placed into HTML
const esc = s => s.replace(/[&<>"'`]/g, c => "&#" + c.charCodeAt(0) + ";");
export function safe(data){
    const out = {};
    for (const [k, v] of Object.entries(data || {})) {
        if (typeof v !== "string") out[k] = v;
        else if (/link|channel|url/i.test(k)) out[k] = v.startsWith("https://") ? esc(v) : "";
        else out[k] = esc(v);
    }
    return out;
}
