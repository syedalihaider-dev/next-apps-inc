import { Bricolage_Grotesque } from "next/font/google";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";
import InquiryEntry from "@/components/common/InquiryEntry";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactScrollHandler from "@/components/common/ContactScrollHandler";
import Script from "next/script";
import ExitIntentPopup from "@/components/common/ExitIntentPopup";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL('https://www.nextappsinc.com'),
  alternates: {
    canonical: './',
  },
  title: "Next Apps | Mobile Apps, Web & Software Development Company",
  description: "Next Apps builds mobile apps, web applications, custom software and games for startups and enterprises. Get a free consultation today.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${bricolageGrotesque.className} antialiased`}>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17899557039"
          strategy="afterInteractive"
        />

        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17899557039');
          `}
        </Script>

        {/* OpenAI Ads Pixel */}
        <Script id="openai-ads-pixel" strategy="afterInteractive">
          {`
            (function (w, d, s, u) {
              if (w.oaiq) return;
              var q = function () { q.q.push(arguments); };
              q.q = [];
              w.oaiq = q;
              var js = d.createElement(s);
              js.async = true;
              js.src = u;
              var prev = d.getElementsByTagName(s)[0];
              prev.parentNode.insertBefore(js, prev);
            })(window, document, 'script', 'https://bzrcdn.openai.com/sdk/oaiq.min.js');

            oaiq('init', { pixelId: 'YCjBUCTHPao2uXwNfPBpU9' });
          `}
        </Script>

        <InquiryEntry />
        <Header />
        {children}
        <Footer />
        {/* Start of Chat Script */}
        <Script id="ze-snippet" src="https://static.zdassets.com/ekr/snippet.js?key=4338bf84-3cf8-46ef-9cd1-996399dc7b9d" strategy="afterInteractive" />
        <Script id="zopim-init" strategy="afterInteractive">
          {`
            window.$zopim || function (a, d) {
                var b = $zopim = function (a) {
                        b._.push(a)
                    },
                    c = b.s = a.createElement(d);
                a = a.getElementsByTagName(d)[0];
                b.set = function (a) {
                    b.set._.push(a)
                };
                b._ = [];
                b.set._ = [];
                c.async = !0;
                c.setAttribute("charset", "utf-8");
                c.src = "";
                b.t = +new Date;
                c.type = "text/javascript";
                a.parentNode.insertBefore(c, a)
            }(document, "script");

            $zopim(function () {
                function a(a) {
                    1 <= a && $zopim.livechat.window.show()
                }
                $zopim.livechat.setOnUnreadMsgs(a)
            });

            function setButtonURL() {
                $zopim.livechat.window.show();
            }

            function toggleChat() {
                if (window.$zopim && window.$zopim.livechat && window.$zopim.livechat.window) {
                    $zopim.livechat.window.toggle();
                }
            }

            // Global click handler for elements with 'chat' or 'chats' class
            document.addEventListener('click', function(e) {
                if (e.target.closest('.chat') || e.target.closest('.chats')) {
                    e.preventDefault();
                    toggleChat();
                }
            });
          `}
        </Script>
        {/* End of Chat Script */}
        <ExitIntentPopup />
      </body>
    </html>
  );
}
