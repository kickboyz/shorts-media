// Long episodes come in parts. They share one scope, so join them and run them as one module.
const parts = await Promise.all(['p1.js', 'p2.js', 'p3.js'].map(f => fetch('/ep/' + f).then(r => { if (!r.ok) throw Error('missing ' + f); return r.text(); })));
const code = parts.join('').replaceAll("'/kit/lib.js'", "'" + location.origin + "/kit/lib.js'");
await import(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
