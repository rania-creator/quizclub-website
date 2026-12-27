# 001 Tests en startcommando

- **Beslissing**: `npm start` start de server met `node --env-file=.env app.js` en `npm test` draait `node tests/test.js`.
- **Waarom**: Het oude `start.js` bestond niet en er waren geen tests.
- **Andere mogelijkheid**: Handmatig `node --env-file=.env app.js` typen.
- **Wie en wanneer**: Rania, 27 december 2026.