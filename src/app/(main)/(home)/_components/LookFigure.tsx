import type { FormLook } from "@/types/site";
import DeelArt from "./DeelArt";
import FormFigure from "./FormFigure";

/** A carousel look: a traditional deel on its form, or a European cut with deel details on the dress form. */
export default function LookFigure({ id, look }: { id: string; look: FormLook }) {
  if (look.tag === "traditional") return <DeelArt id={id} colour={look.colour} hat={look.hat} backdrop={false} />;
  return <FormFigure id={id} look={look.look} />;
}
