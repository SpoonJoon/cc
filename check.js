// Chums club: checks members.json: valid JSON, and every site has a unique id, a name and a web address.
// GitHub runs this on every pull request (.github/workflows/check.yml). To run it yourself: node check.js

const fs = require('fs');

let members;
try {
    members = JSON.parse(fs.readFileSync('members.json', 'utf8'));
} catch (e) {
    console.error(`members.json isn't valid JSON: ${e.message}`);
    console.error('(Usually a missing comma between two entries, or an extra one after the last entry.)');
    process.exit(1);
}

const problems = [];
if (!Array.isArray(members)) {
    problems.push('members.json should be a list: [ {...}, {...} ]');
    members = [];
}

const ids = new Set();
members.forEach((m, k) => {
    const where = `Entry ${k + 1}` + (m && typeof m.id === 'string' ? ` ("${m.id}")` : '');
    if (!m || typeof m !== 'object' || Array.isArray(m)) {
        problems.push(`${where}: should look like { "id": ..., "name": ..., "url": ... }`);
        return;
    }
    const extra = Object.keys(m).filter(key => !['id', 'name', 'url'].includes(key));
    if (extra.length) problems.push(`${where}: unexpected field ${extra.join(', ')} (only id, name and url)`);

    if (typeof m.id !== 'string' || !/^[a-z0-9-]{1,40}$/.test(m.id)) {
        problems.push(`${where}: id should be lowercase letters, numbers and dashes`);
    } else if (ids.has(m.id)) {
        problems.push(`${where}: the id "${m.id}" is already taken, pick another`);
    } else {
        ids.add(m.id);
    }

    if (typeof m.name !== 'string' || !m.name.trim() || m.name.length > 60) {
        problems.push(`${where}: name should be your name (or your site's), at most 60 characters`);
    }

    let url;
    try { url = new URL(m.url); } catch {}
    if (typeof m.url !== 'string' || !/^https?:\/\//.test(m.url) || !url) {
        problems.push(`${where}: url should be your site's full address, starting with https://`);
    }
});

if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
}
console.log(`members.json looks good: ${members.length} site${members.length === 1 ? '' : 's'}.`);
