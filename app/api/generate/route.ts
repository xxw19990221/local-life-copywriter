import { NextRequest, NextResponse } from "next/server";
import { generateCopy } from "@/lib/ai";
import { STORE_TYPES, type GenerateRequest } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as GenerateRequest;

    if (!body.storeType || !STORE_TYPES.includes(body.storeType)) {
      return NextResponse.json(
        { error: "请选择有效的店铺类型" },
        { status: 400 }
      );
    }

    if (!body.productName?.trim()) {
      return NextResponse.json(
        { error: "请填写商品或套餐名称" },
        { status: 400 }
      );
    }

    const result = await generateCopy({
      storeType: body.storeType,
      productName: body.productName.trim(),
      price: body.price?.trim(),
      sellingPoints: body.sellingPoints?.trim(),
    });

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "生成失败，请稍后重试";
    console.error("[generate]", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
