import { Container } from "@/src/components/ui/container";
import { ButtonLink } from "@/src/components/ui/button-link";

export function CtaSection() {
  return (
    <section className="py-16">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 text-center text-white shadow-2xl sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-90"
            style={{
              background:
                "radial-gradient(circle at 15% 20%, rgba(29,93,181,0.55), transparent 45%), radial-gradient(circle at 85% 80%, rgba(58,158,47,0.45), transparent 45%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl space-y-6">
            <h2 className="text-balance text-3xl font-black tracking-tight sm:text-4xl">
              جاهز لبدء رحلتك مع وظفني؟
            </h2>
            <p className="text-pretty leading-8 text-white/85">
              انضم إلى آلاف الباحثين عن العمل والشركات الذين يثقون بوظفني لتحقيق
              أهدافهم المهنية. التسجيل مجاني بالكامل.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/register">أنشئ حسابك الآن</ButtonLink>
              <ButtonLink href="/jobs" variant="accent">
                تصفّح الوظائف
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
