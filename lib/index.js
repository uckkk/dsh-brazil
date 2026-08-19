import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "巴西国家";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "country_info",
    description: "返回 巴西（Brazil）的首都、人口（万）、货币、电话区号、顶级域与大洲。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Brazil（巴西）", capital: "巴西利亚", population_wan: 215310, currency: "BRL", phone_code: "55", tld: ".br", continent: "南美洲" } }))(args),
  }));
}

export { apply, inject, name };
