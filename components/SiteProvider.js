'use client';
import { createContext, useContext } from 'react';
import { siteDefaults, fullAddressOf, telHref } from '@/lib/site';

// Brokerage details for browser components. The root layout reads them from the
// database (Settings in the admin) and passes them down, so browser code never
// loads the database itself. Extra fields: fullAddress, happyClients, reviewCount.
const fallback = { ...siteDefaults, phoneHref: telHref(siteDefaults.phone), fullAddress: fullAddressOf(siteDefaults) };
const SiteContext = createContext(fallback);

export default function SiteProvider({ value, children }) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);
