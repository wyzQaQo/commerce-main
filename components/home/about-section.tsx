import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';

export async function AboutSection() {
  const t = await getTranslations('home');

  return (
    <section className="section-padding">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-card">
            <Image
              src="/images/factory/factory-01.jpg"
              alt="PalmGrass Pro synthetic thatch manufacturing workshop"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">{t('aboutTitle')}</h2>
            <p className="mb-6 leading-relaxed text-muted-foreground">{t('aboutText')}</p>
            <Button variant="gold" asChild>
              <Link href="/about">{t('aboutLink')}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
