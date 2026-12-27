import { Check, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  CHECKOUT_BASICO,
  UPGRADE_BASIC_PRICE,
  UPGRADE_CHECKOUT_URL,
  UPGRADE_ORIGINAL_PRICE,
  UPGRADE_SERVICE_FEE,
  UPGRADE_SPECIAL_PRICE,
} from "@/config/links";
import premiumPlanImage from "@/assets/uploads/39017.png";

type UpgradePopupProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAccept: () => void;
  onDecline: () => void;
};

function formatPrice(value: number) {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function hasValidCheckoutUrl(value: string) {
  if (!value.trim() || value.trim() === "#") return false;

  try {
    const url = new URL(value, window.location.origin);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export default function UpgradePopup({
  open,
  onOpenChange,
  onAccept,
  onDecline,
}: UpgradePopupProps) {
  const specialCheckoutAvailable = hasValidCheckoutUrl(UPGRADE_CHECKOUT_URL);
  const basicCheckoutAvailable = hasValidCheckoutUrl(CHECKOUT_BASICO);
  const basicTotal = Math.round((UPGRADE_BASIC_PRICE + UPGRADE_SERVICE_FEE) * 100) / 100;
  const extraToUpgrade = Math.round((UPGRADE_SPECIAL_PRICE - UPGRADE_BASIC_PRICE) * 100) / 100;
  const savings = Math.round((UPGRADE_ORIGINAL_PRICE - UPGRADE_SPECIAL_PRICE) * 100) / 100;
  const specialTotal = Math.round((UPGRADE_SPECIAL_PRICE + UPGRADE_SERVICE_FEE) * 100) / 100;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-describedby="upgrade-popup-description"
        className="block max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-[580px] overflow-y-auto overscroll-contain rounded-2xl border-0 bg-[#FAFAF7] p-0 text-[#0B192C] shadow-2xl duration-200 motion-reduce:animate-none motion-reduce:transition-none sm:w-[calc(100vw-32px)] [&>button]:hidden"
      >
        <header className="relative bg-[#0B192C] px-5 pb-5 pt-5 text-center text-white sm:px-8 sm:pb-6 sm:pt-6">
          <DialogClose
            aria-label="Fechar oferta"
            className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAC65E]"
          >
            <X aria-hidden="true" className="size-5" />
          </DialogClose>

          <p className="pr-10 text-[11px] font-bold uppercase tracking-[0.14em] text-[#EAC65E]">
            CONDIÇÃO ESPECIAL PARA VOCÊ
          </p>
          <DialogTitle className="mx-auto mt-2 max-w-[470px] text-balance text-[22px] font-extrabold leading-tight text-white sm:text-[28px]">
            Por apenas{" "}
            <span className="text-[#EAC65E]">R$ {formatPrice(extraToUpgrade)} a mais</span>, leve o Pacote Completo!
          </DialogTitle>
        </header>

        <div className="px-4 pb-5 pt-4 sm:px-7 sm:pb-6 sm:pt-5">
          <DialogDescription
            id="upgrade-popup-description"
            className="mx-auto max-w-lg text-center text-sm leading-relaxed text-[#526071] sm:text-base"
          >
            Não apenas revise. Pratique, identifique seus erros e chegue mais preparado à prova.
          </DialogDescription>

          <div className="mt-4 grid items-center gap-3 min-[400px]:grid-cols-[96px_minmax(0,1fr)] sm:mt-5 sm:grid-cols-[132px_minmax(0,1fr)] sm:gap-5">
            <img
              src={premiumPlanImage}
              alt="Mockup do Pacote Completo Mapa da Aprovação TJ 2027"
              loading="eager"
              decoding="async"
              className="mx-auto block h-auto max-h-24 w-full max-w-[112px] object-contain min-[400px]:max-h-28 sm:max-h-40 sm:max-w-none"
            />

            <div className="min-w-0 rounded-xl border border-[#E7E8E5] bg-white p-3.5 sm:p-4">
              <h3 className="text-sm font-bold text-[#0B192C] sm:text-base">Tudo do Básico, mais:</h3>
              <ul className="mt-2.5 space-y-2">
                {[
                  "Caderno de Treino — 120 questões",
                  "Simulado de Tribunais — 80 questões",
                  "Gabarito Comentado — 200 questões",
                  "Roteiro de Revisão — 14 dias",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[13px] leading-snug text-[#0B192C] sm:text-sm">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#237A49]" strokeWidth={2.8} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-[#EAC65E]/50 bg-white px-4 py-3.5 text-center sm:mt-5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#237A49]">
              ECONOMIZE R$ {formatPrice(savings)}
            </p>
            <p className="mt-1.5 text-xs text-[#526071]">
              De <span className="line-through">R$ {formatPrice(UPGRADE_ORIGINAL_PRICE)}</span>
            </p>
            <p className="mt-0.5 text-[34px] font-extrabold leading-none tracking-tight text-[#0B192C] sm:text-[38px]">
              R$ {formatPrice(UPGRADE_SPECIAL_PRICE)}
            </p>
            <p className="mt-1.5 text-xs text-[#526071]">Pagamento único, sem mensalidades.</p>
            <p className="mt-2 text-[11px] leading-relaxed text-[#526071] sm:text-xs">
              Com taxa de serviço de R$ {formatPrice(UPGRADE_SERVICE_FEE)}: R$ {formatPrice(specialTotal)} à vista.
            </p>
          </div>

          <div className="mt-4 space-y-2.5 sm:mt-5">
            <Button
              type="button"
              disabled={!specialCheckoutAvailable}
              onClick={onAccept}
              className="min-h-12 w-full rounded-xl bg-[#237A49] px-4 py-3 text-sm font-extrabold tracking-wide text-white shadow-sm hover:bg-[#1d663d] disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
            >
              QUERO O PACOTE COMPLETO
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={!basicCheckoutAvailable}
              onClick={onDecline}
              className="min-h-12 w-full rounded-xl border-[#D8DCE0] bg-white px-3 py-3 text-sm font-semibold leading-snug text-[#0B192C] hover:bg-[#F3F4F1] disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
            >
              <span>
                Continuar com o Básico por R$ {formatPrice(UPGRADE_BASIC_PRICE)}
                <span className="mt-0.5 block text-[11px] font-normal text-[#526071]">
                  R$ {formatPrice(basicTotal)} à vista, com taxa de serviço.
                </span>
              </span>
            </Button>
          </div>

          <p className="mt-3 text-center text-xs font-medium text-[#526071]">
            Compra segura <span className="px-1 text-[#EAC65E]">•</span> 7 dias de garantia
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}