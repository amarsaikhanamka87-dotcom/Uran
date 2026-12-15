import type { Dictionary } from "@/types/i18n";
import type { PieceRow } from "@/types/site";

type PieceTableProps = { rows: PieceRow[]; text: Dictionary["siteStudio"] };

/** The pieces to cut: name, quantity, and width × height in cm (tabular figures). */
export default function PieceTable({ rows, text }: PieceTableProps) {
  return (
    <table className="w-full border-collapse text-[14px]">
      <tbody>
        {rows.map((row) => (
          <tr key={row.key} className="border-t border-sg-line">
            <td className="py-[9px] pr-3">{text.pieces[row.key]}</td>
            <td className="w-12 py-[9px] pr-3 text-sg-mute tabular-nums">×{row.qty}</td>
            <td className="w-[120px] py-[9px] text-right tabular-nums">
              {row.width} × {row.height} {text.unit}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
