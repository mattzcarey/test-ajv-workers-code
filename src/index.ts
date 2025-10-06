import { Ajv }  from "ajv";

export default {
  async fetch(
    request: Request,
    _env: Record<string, unknown>,
    _ctx: ExecutionContext
  ) {
    const { pathname } = new URL(request.url);

    if (pathname === "/validate" && request.method === "POST") {
      const ajv = new Ajv({
        allErrors: true,
        strict: false,
        validateFormats: true,
        code: { source: false },
      });
      const schema = {
        type: "object",
        properties: {
          name: { type: "string" },
          age: { type: "integer", minimum: 0 },
        },
        required: ["name", "age"],
        additionalProperties: false,
      };
      const validate = ajv.compile(schema);

      try {
        const data = await request.json();
        const valid = validate(data);

        if (valid) {
          return new Response("Valid data", { status: 200 });
        } else {
          return new Response(JSON.stringify(validate.errors), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }
      } catch (e) {
        return new Response("Invalid JSON", { status: 400 });
      }
    }

    return new Response("Hello from the worker");
  },
};
