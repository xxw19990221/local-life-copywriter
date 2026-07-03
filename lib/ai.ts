import type { GenerateRequest, GeneratedCopy } from "./types";

const SYSTEM_PROMPT = `你是一位资深本地生活电商文案专家，精通美团、大众点评、小红书三大平台的文案风格与算法偏好。

你的任务是根据商家提供的店铺信息，生成高质量、可直接上架使用的营销文案。

风格要求：
- 美团标题：突出性价比、套餐感、数字与限时感，简洁有力
- 大众点评标题：强调品质、口碑、体验感与信任感
- 小红书标题：种草感、情绪价值、emoji适度、引发好奇
- 卖点提炼：每条15字以内，直击痛点，可独立使用
- 小红书种草文案：200-350字，口语化、有场景、有代入感，适当使用emoji
- 大众点评推广文案：150-250字，专业可信，突出服务细节与用户利益

输出必须是合法 JSON，不要包含 markdown 代码块或其他文字。`;

function buildUserPrompt(input: GenerateRequest): string {
  const lines = [
    `店铺类型：${input.storeType}`,
    `商品/套餐/主推项目：${input.productName}`,
  ];
  if (input.price?.trim()) lines.push(`价格：${input.price.trim()}`);
  if (input.sellingPoints?.trim())
    lines.push(`已知卖点：${input.sellingPoints.trim()}`);

  return `${lines.join("\n")}

请生成以下 JSON 结构（所有内容为中文）：
{
  "titles": {
    "meituan": "美团风格标题",
    "dianping": "大众点评风格标题",
    "xiaohongshu": "小红书风格标题"
  },
  "sellingPoints": ["卖点1", "卖点2", "卖点3", "卖点4", "卖点5"],
  "xiaohongshuCopy": "小红书种草文案全文",
  "dianpingCopy": "大众点评商家推广文案全文"
}`;
}

function extractJson(text: string): GeneratedCopy {
  const trimmed = text.trim();
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("AI 返回格式无效");
  const parsed = JSON.parse(jsonMatch[0]) as GeneratedCopy;

  if (
    !parsed.titles?.meituan ||
    !parsed.titles?.dianping ||
    !parsed.titles?.xiaohongshu ||
    !Array.isArray(parsed.sellingPoints) ||
    parsed.sellingPoints.length < 5 ||
    !parsed.xiaohongshuCopy ||
    !parsed.dianpingCopy
  ) {
    throw new Error("AI 返回内容不完整");
  }

  return {
    titles: {
      meituan: parsed.titles.meituan,
      dianping: parsed.titles.dianping,
      xiaohongshu: parsed.titles.xiaohongshu,
    },
    sellingPoints: parsed.sellingPoints.slice(0, 5),
    xiaohongshuCopy: parsed.xiaohongshuCopy,
    dianpingCopy: parsed.dianpingCopy,
  };
}

export async function generateCopy(
  input: GenerateRequest
): Promise<GeneratedCopy> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("未配置 OPENAI_API_KEY 环境变量");
  }

  const baseUrl =
    process.env.OPENAI_BASE_URL?.replace(/\/$/, "") ||
    "https://api.openai.com/v1";
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.85,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(input) },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`AI 服务请求失败 (${response.status}): ${err}`);
  }

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("AI 未返回有效内容");

  return extractJson(content);
}
