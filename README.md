## test-ajv-workers-code

ajv 8.x.x doesnt work in Workers but misleadingly with works with @cloudflare/vitest-pool-workers

## Repro

```bash
npm install && npm test
```

this passes.

Now running

```bash
npm run dev -- --port 4000
```

and CURLing the endpoints

```json
curl -X POST http://localhost:4000/validate \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "age": 25,
  }'
```

Fails with errors:

```text
EvalError: Code generation from strings disallowed for this context
    at [object Object]
    at Ajv2.compileSchema
```

## Config

I tried a bunch of different options for AJV including:         

```typescript
code: { source: false },
```

as recommended [here](https://github.com/modelcontextprotocol/typescript-sdk/issues/689) 