/** The contract from the hero's example call, v1 → v2. `+` lines are new in v2. */
export const contractFile = 'contracts/orders/openapi.yaml';

export const contractDiff: { text: string; added?: boolean }[] = [
  { text: 'openapi: 3.1.0' },
  { text: 'info: { title: Orders, version: 1.0.0 }' },
  { text: 'paths:' },
  { text: '  /orders/{id}:' },
  { text: '    get:' },
  { text: '      parameters:' },
  { text: '        - { name: id, in: path, required: true, schema: { type: string } }' },
  { text: '        - { name: If-None-Match, in: header, schema: { type: string } }', added: true },
  { text: '      responses:' },
  { text: "        '200':" },
  { text: '          headers: { ETag: { schema: { type: string } } }' },
  { text: '          content:' },
  { text: '            application/json:' },
  { text: "              schema: { $ref: '#/components/schemas/Order' }" },
  { text: "        '304': { description: Not modified }", added: true },
  { text: '# components.schemas.Order left out here' },
];
