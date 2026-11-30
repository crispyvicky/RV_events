"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import QuoteForm from "@/components/admin/QuoteForm";

function NewQuoteInner() {
  const params = useSearchParams();
  const leadId = params.get("leadId") || "";
  return <QuoteForm leadId={leadId} />;
}

export default function NewQuotationPage() {
  return (
    <Suspense>
      <NewQuoteInner />
    </Suspense>
  );
}
