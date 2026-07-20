import { NextRequest, NextResponse } from "next/server";
import { AGAIN_OPTIONS, getDatabaseId, getNotionClient } from "@/lib/notion";

function todayInJST(): string {
  // en-CA locale formats as YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo" }).format(
    new Date()
  );
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "リクエストの形式が不正です" },
      { status: 400 }
    );
  }

  const { storeName, area, memo, again } = (body ?? {}) as {
    storeName?: unknown;
    area?: unknown;
    memo?: unknown;
    again?: unknown;
  };

  if (typeof storeName !== "string" || storeName.trim() === "") {
    return NextResponse.json(
      { error: "店名を入力してください" },
      { status: 400 }
    );
  }

  if (
    again !== undefined &&
    again !== null &&
    again !== "" &&
    !AGAIN_OPTIONS.includes(again as (typeof AGAIN_OPTIONS)[number])
  ) {
    return NextResponse.json(
      { error: "「また行く」の値が不正です" },
      { status: 400 }
    );
  }

  try {
    const notion = getNotionClient();
    const databaseId = getDatabaseId();

    const properties: Record<string, unknown> = {
      店名: {
        title: [{ text: { content: storeName.trim() } }],
      },
      日付: {
        date: { start: todayInJST() },
      },
    };

    if (typeof area === "string" && area.trim() !== "") {
      properties["エリア"] = {
        rich_text: [{ text: { content: area.trim() } }],
      };
    }

    if (typeof memo === "string" && memo.trim() !== "") {
      properties["メモ"] = {
        rich_text: [{ text: { content: memo.trim() } }],
      };
    }

    if (typeof again === "string" && again !== "") {
      properties["再訪"] = {
        select: { name: again },
      };
    }

    const page = await notion.pages.create({
      parent: { database_id: databaseId },
      properties: properties as never,
    });

    return NextResponse.json({ id: page.id }, { status: 201 });
  } catch (error) {
    console.error("Notionへの送信に失敗しました", error);
    return NextResponse.json(
      { error: "Notionへの送信に失敗しました" },
      { status: 500 }
    );
  }
}
