#!/usr/bin/env node
// Lists the content types in the Contentful space (name, ID, number of published entries)
// as GitHub notices, so the right CONTENT_TYPE_ID can be picked. Reads only names and counts.
const space = process.env.CONTENTFUL_SPACE_ID, token = process.env.CONTENTFUL_DELIVERY_TOKEN;
const envId = process.env.CONTENTFUL_ENVIRONMENT || 'master';
const base = `https://cdn.contentful.com/spaces/${space}/environments/${envId}`;
const get = async path => { const r = await fetch(base + path, { headers: { Authorization: `Bearer ${token}` } }); if (!r.ok) throw new Error(`${r.status} ${await r.text()}`); return r.json(); };
const types = await get('/content_types?limit=200');
for (const t of types.items) {
  const n = await get(`/entries?content_type=${t.sys.id}&limit=1`);
  const fields = t.fields.map(f => f.id).join(',');
  let sample = '';
  if (n.items[0]) { const f = n.items[0].fields; sample = String(f.slug || f.title || f.name || '').slice(0, 60); }
  console.log(`::notice title=Content type::name="${t.name}" id=${t.sys.id} entries=${n.total} sample="${sample}" fields=${fields}`);
}
