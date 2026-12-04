import { RestablecerPage } from "../../../features/superadmin/pages/RestablecerPage";

export const metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

type PageProps = {
  searchParams: Promise<{
    token?: string | string[];
    error?: string | string[];
  }>;
};

export default async function Page({ searchParams }: PageProps) {
  const { token, error } = await searchParams;

  return <RestablecerPage token={!error && typeof token === "string" ? token : undefined} />;
}
