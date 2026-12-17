'use client';

import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import TemplatesCatalog from '@/components/TemplatesCatalog';

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      <SiteHeader />
      <TemplatesCatalog />
      <SiteFooter />
    </div>
  );
}
