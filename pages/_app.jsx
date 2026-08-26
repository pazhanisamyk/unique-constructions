import Head from 'next/head';
import { useRouter } from 'next/router';
import { Fragment, useEffect, useState } from 'react';
import ThemeProvider from 'theme/ThemeProvider';
import Layout from 'components/Layout';

// Import global styles and third-party CSS
import 'animate.css';
import 'styles/style.css';
import 'styles/responsive.css';
import 'plugins/scrollcue/scrollCue.css';
import 'assets/scss/style.scss';

function MyApp({ Component, pageProps }) {
  const { pathname } = useRouter();
  const [loading, setLoading] = useState(true);

  // Dynamically import Bootstrap JS on client-side only (to avoid SSR issues)
  useEffect(() => {
    if (typeof window !== 'undefined') import('bootstrap');
  }, []);

  // Initialize scrollCue plugin on route change
  useEffect(() => {
    (async () => {
      const scrollCue = (await import('plugins/scrollcue')).default;
      scrollCue.init({
        interval: -400,
        duration: 700,
        percentage: 0.8
      });
      scrollCue.update();
    })();
  }, [pathname]);

  // Disable loading state once component mounts with a delay for visual transition
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Fragment>
      <Head>
        {/* Basic meta tags */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        {/* TODO: Replace 'Location' and 'Construction' with your actual business info */}
        <title>Unique Constructions – Modern House Planning & Elevation Design</title>
        <meta
          name="description"
          content="Unique Constructions offers premium 2D House Plans, 3D Elevation Designs, Approval Drawings, Structural Design & MEP Planning."
        />

        {/* Open Graph tags for social sharing */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Unique Constructions – Modern House Planning & Elevation Design" />
        <meta
          property="og:description"
          content="Unique Constructions offers premium 2D House Plans, 3D Elevation Designs, Approval Drawings, Structural Design & MEP Planning."
        />
        {/* TODO: Replace with your actual website URL */}
        <meta property="og:url" content="https://uniqueconstructions.in" />
        {/* TODO: Replace with your actual image URL */}
        <meta property="og:image" content="/img/welcome-to-constructions.png" />
        <meta property="og:image:secure_url" content="/img/welcome-to-constructions.png" />

        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Unique Constructions – Modern House Planning & Elevation Design" />
        <meta
          name="twitter:description"
          content="Unique Constructions offers premium 2D House Plans, 3D Elevation Designs, Approval Drawings, Structural Design & MEP Planning."
        />
        {/* TODO: Replace with your actual image URL */}
        <meta name="twitter:image" content="/img/welcome-to-constructions.png" />
      </Head>
      <ThemeProvider>
        <Layout>
          {loading ? (
            <div className="page-loader">
              {/* #2d9add */}
              <img
                src="/img/loading.gif"
                alt="Loading..."
                style={{ width: '250px', height: '250px', objectFit: 'contain' }}
              />
            </div>
          ) : (
            <Component {...pageProps} />
          )}
        </Layout>
      </ThemeProvider>
    </Fragment>
  );
}

export default MyApp;
