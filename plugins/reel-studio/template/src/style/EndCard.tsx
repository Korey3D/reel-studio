import { AbsoluteFill } from "remotion";
import { CAPTION_FONT, HEADING_FONT } from "./fonts";
import { LOOK } from "./look";

/** The last seconds: "Comment KEYWORD" (or "Follow"), with an optional line about what they get. */
export const EndCard: React.FC<{ lead: string; keyword: string; freebie?: string }> = ({ lead, keyword, freebie }) => (
  <AbsoluteFill
    style={{ backgroundColor: LOOK.colors.background, justifyContent: "center", alignItems: "center", gap: 28 }}
  >
    <div style={{ fontFamily: HEADING_FONT, fontWeight: LOOK.fonts.heading.weight, fontSize: 70, color: LOOK.colors.text }}>
      {lead}
    </div>
    {keyword ? (
      <div
        style={{
          fontFamily: HEADING_FONT,
          fontWeight: LOOK.fonts.heading.weight,
          fontSize: 130,
          color: LOOK.colors.accent,
          textTransform: "uppercase",
        }}
      >
        {keyword}
      </div>
    ) : null}
    {freebie ? (
      <div style={{ fontFamily: CAPTION_FONT, fontSize: 46, color: LOOK.colors.text, opacity: 0.8 }}>{freebie}</div>
    ) : null}
  </AbsoluteFill>
);
