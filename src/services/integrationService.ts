import type { ProductInstanceDTO } from "@/types/domain";

type IntegrationInsight = {
  name: string;
  enabled: boolean;
  summary: string;
  data: Record<string, string | number>;
};

export function getIntegrationInsights(productInstance: ProductInstanceDTO): IntegrationInsight[] {
  const shopifyEnabled = productInstance.integrations.shopify;
  const crmEnabled = productInstance.integrations.crm;

  return [
    {
      name: "Shopify",
      enabled: shopifyEnabled,
      summary: shopifyEnabled
        ? "Shopify mock data found 18 abandoned carts and 7 high-intent product views."
        : "Shopify integration is disabled for this product instance.",
      data: shopifyEnabled
        ? { abandonedCarts: 18, topSku: "Starter Kit", revenueAtRisk: "₹42,000" }
        : {},
    },
    {
      name: "CRM",
      enabled: crmEnabled,
      summary: crmEnabled
        ? "CRM mock data found 11 warm leads, 4 stale deals, and 2 enterprise opportunities."
        : "CRM integration is disabled for this product instance.",
      data: crmEnabled ? { warmLeads: 11, staleDeals: 4, enterpriseOpportunities: 2 } : {},
    },
  ];
}
