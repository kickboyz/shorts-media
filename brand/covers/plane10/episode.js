// Cover picture: the sets from the video plus cover.js, drawn at 1 second.
const get = f => fetch(f).then(r => { if (!r.ok) throw Error('missing ' + f); return r.text(); });
const code = (await get('/episodes/plane10/p1.js') + await get('/ep/cover.js')).replaceAll("'/kit/lib.js'", "'" + location.origin + "/kit/lib.js'");
await import(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
