/**
 * 問題提起シーン - 100個のスキーマ定義が長すぎる
 */

import {
  AbsoluteFill,
  useCurrentFrame,
} from "remotion";
import { C, FONTS, lerp, EASE } from "../constants";

// 長いスキーマ定義のサンプル（MCP形式）
const SCHEMA_CODE = `{
  "tools": [
    {
      "name": "calendar_list",
      "description": "List calendar events",
      "inputSchema": {
        "type": "object",
        "properties": {
          "startDate": { "type": "string" },
          "endDate": { "type": "string" },
          "maxResults": { "type": "number" }
        }
      }
    },
    {
      "name": "calendar_create",
      "description": "Create a new event",
      "inputSchema": {
        "type": "object",
        "properties": {
          "title": { "type": "string" },
          "start": { "type": "string" },
          "end": { "type": "string" },
          "attendees": { "type": "array" }
        },
        "required": ["title", "start"]
      }
    },
    {
      "name": "calendar_update",
      "description": "Update an event",
      "inputSchema": { ... }
    },
    {
      "name": "calendar_delete",
      "description": "Delete an event",
      "inputSchema": { ... }
    },
    {
      "name": "drive_list",
      "description": "List files in Drive",
      "inputSchema": { ... }
    },
    {
      "name": "drive_upload",
      "description": "Upload a file",
      "inputSchema": { ... }
    },
    {
      "name": "drive_download",
      "inputSchema": { ... }
    },
    {
      "name": "gmail_send",
      "inputSchema": { ... }
    },
    {
      "name": "gmail_read",
      "inputSchema": { ... }
    },
    {
      "name": "gmail_search",
      "inputSchema": { ... }
    },
    // ... 90 more tools ...
  ]
}`;

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();

  // テキスト
  const titleOpacity = lerp(frame, [10, 30], [0, 1]);
  const titleX = lerp(frame, [10, 35], [40, 0], EASE.out);

  // コードスクロール（下から上へ）
  const codeOpacity = lerp(frame, [30, 50], [0, 0.9]);
  const scrollY = lerp(frame, [30, 250], [0, -600], EASE.linear);

  // 巨大な100
  const numberOpacity = lerp(frame, [80, 100], [0, 0.12]);

  // 下部メッセージ
  const msgOpacity = lerp(frame, [180, 200], [0, 1]);

  const lines = SCHEMA_CODE.split('\n');

  return (
    <AbsoluteFill style={{ background: C.black }}>
      {/* タイトル */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 60,
          opacity: titleOpacity,
          transform: `translateX(${titleX}px)`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 48,
            fontWeight: 600,
            color: C.white,
          }}
        >
          Traditional MCP
        </div>
        <div
          style={{
            fontFamily: FONTS.inter,
            fontSize: 22,
            color: C.gray[500],
            marginTop: 8,
          }}
        >
          100 tools = 100 schema definitions
        </div>
      </div>

      {/* スクロールするコード */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 180,
          width: 700,
          height: 450,
          overflow: "hidden",
          opacity: codeOpacity,
        }}
      >
        <div
          style={{
            transform: `translateY(${scrollY}px)`,
            fontFamily: FONTS.mono,
            fontSize: 13,
            lineHeight: 1.5,
            whiteSpace: "pre",
          }}
        >
          {lines.map((line, i) => (
            <div
              key={`code-${i}`}
              style={{
                color: line.includes('"name"') ? C.error :
                       line.includes('"description"') ? C.gray[500] :
                       line.includes('"type"') ? C.accent :
                       line.includes('...') ? C.gray[600] :
                       C.gray[400],
              }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>

      {/* 巨大な100 + メッセージ */}
      <div
        style={{
          position: "absolute",
          right: 100,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.poppins,
            fontSize: 350,
            fontWeight: 900,
            color: C.error,
            opacity: numberOpacity,
            lineHeight: 0.8,
          }}
        >
          100
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 16,
            color: C.error,
            opacity: msgOpacity,
            marginTop: 20,
          }}
        >
          → context window exhaustion
        </div>
      </div>
    </AbsoluteFill>
  );
};
