import { loadEnvFile } from "node:process";
import { existsSync } from "node:fs";
import OpenAI from 'openai';

const envFile = new URL("../.env", import.meta.url);
if (existsSync(envFile)) loadEnvFile(envFile);

const client = new OpenAI();

const response = await client.responses.create({
  model: 'gpt-6.1-sol',
  input:
    '次の TypeScript 関数のレビューを返して: export const sum = (a: number, b: number) => a + b;',
  text: {
    format: {
      type: 'json_schema',
      name: 'code_review',
      strict: true,
      schema: {
        type: 'object',
        properties: {
          severity: { type: 'string', enum: ['info', 'warn', 'error'] },
          findings: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                line: { type: 'integer' },
                message: { type: 'string' },
                suggestion: { type: 'string' },
              },
              // strict モードでは全プロパティを required にし、追加プロパティを禁止する
              required: ['line', 'message', 'suggestion'],
              additionalProperties: false,
            },
          },
        },
        required: ['severity', 'findings'],
        additionalProperties: false,
      },
    },
  },
});

const review = JSON.parse(response.output_text);

