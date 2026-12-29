// Serialise an object for use inside an HTML attribute built by string
// concatenation. JSON alone is not safe there: an apostrophe in the data
// (Ng'andu, O'Brien, a description containing a quote) closes a single-quoted
// attribute early and the handler is never parsed, so the button does nothing.
window.attrJson = function (obj) {
    return JSON.stringify(obj)
        .replace(/&/g, '&amp;')
        .replace(/'/g, '&#39;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
};
