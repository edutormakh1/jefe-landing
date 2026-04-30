import type { CasoUsoContent, WhatsappDemoContent } from "@/i18n/types";
import type { Step } from "@/types";
import { SECTION_IDS } from "@/lib/constants";
import { SplitSection } from "./split-section";
import { WhatsAppDemo } from "./whatsapp-demo";

type Props = {
  content: CasoUsoContent;
  whatsappContent: WhatsappDemoContent;
  whatsappSteps: readonly Step[];
};

export function CasoUsoIA({ content, whatsappContent, whatsappSteps }: Props) {
  return (
    <SplitSection
      id={SECTION_IDS.producto}
      eyebrow={content.eyebrow}
      eyebrowColor="green"
      title={
        <>
          Un mozo digital que <span className="text-foreground/55">nunca</span> duerme y habla como
          vos.
        </>
      }
      description={content.description}
      bullets={[...content.bullets]}
      cta={content.cta}
      media={<WhatsAppDemo content={whatsappContent} steps={whatsappSteps} />}
    />
  );
}
