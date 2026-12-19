import Head from "next/head";
import { useRouter } from "next/router";
import UserMenu from "./user-menu";

export default function Layout({ children, title }) {
  const router = useRouter();

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
        <meta name="theme-color" content="#f9f9fb" />
        <meta
          name="description"
          content="Search Anime by ScreenShot. Lookup the exact moment and the episode."
        />
        <meta
          name="keywords"
          content="Anime Scene Search, Search by image, Anime Image Search, アニメのキャプ画像"
        />
        <title>{`${title} - trace.moe`}</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="alternate icon" type="image/png" sizes="32x32" href="/favicon32.png" />
        <link rel="apple-touch-icon" href="/favicon144.png" />
        <link rel="manifest" href="/manifest.json" />
      </Head>
      <UserMenu></UserMenu>
      <main>{children}</main>
      <script src="/js/pwa.js" defer></script>
    </>
  );
}
