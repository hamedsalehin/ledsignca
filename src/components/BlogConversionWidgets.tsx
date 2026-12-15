"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Mail, FileText } from "lucide-react";

export interface RelatedProductItem {
  id: string;
  catId: string;
  name: string;
  description: string;
  image: string;
}

function trackBlogEvent(eventName: string, params: Record<string, string>) {
  try {
    if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
      (window as any).gtag("event", eventName, params);
    }
  } catch {
    // Ignore tracking errors
  }
}

export function BlogConversionWidgets({
  slug,
  relatedProducts,
}: {
  slug: string;
  relatedProducts: RelatedProductItem[];
}) {
  return (
    <>
      {/* Contextual Request a Quote CTA */}
      <section className="mt-14 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 p-6 md:p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h3 className="text-xl md:text-2xl font-bold font-poppins">
            Request a Custom Signage Quote
          </h3>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed">
            Looking for a custom sign for your business? Tell us what you need and request a quote from Nano Signs.
          </p>
        </div>
        <Link
          href="/get-a-quote"
          onClick={() => trackBlogEvent("blog_quote_click", { blog_slug: slug, location: "mid_article_cta" })}
          className="inline-flex items-center gap-2 bg-[#f7f82d] hover:opacity-90 text-gray-900 font-bold py-3.5 px-7 rounded-full transition-opacity whitespace-nowrap shadow-md"
        >
          <FileText className="w-4 h-4" />
          Request a Quote
        </Link>
      </section>

      {/* Related Products Section */}
      <section id="related-products" className="mt-16 pt-12 border-t border-gray-100">
        <h3 className="text-2xl font-bold font-poppins text-gray-900 mb-2 text-center">
          Related Products for Your Project
        </h3>
        <p className="text-sm text-gray-500 text-center mb-8">
          Explore custom signage and display solutions from Nano Signs in Toronto, Ontario.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((product) => (
            <Link
              key={`${product.catId}-${product.id}`}
              href={`/${product.catId}/${product.id}`}
              onClick={() =>
                trackBlogEvent("blog_product_click", {
                  blog_slug: slug,
                  product_id: product.id,
                  product_name: product.name,
                })
              }
              className="group flex flex-col bg-gray-50 rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-pink-200"
            >
              <div className="relative h-40 w-full overflow-hidden bg-white">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <h4 className="font-bold text-gray-900 mb-1.5">{product.name}</h4>
                <p className="text-xs text-gray-500 line-clamp-2 flex-grow">
                  {product.description}
                </p>
                <div className="flex items-center text-pink-500 text-sm font-semibold mt-4 group-hover:text-pink-600">
                  View Product <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact & Phone CTA Section */}
      <section className="mt-14 rounded-2xl bg-slate-50 border border-slate-200 p-6 md:p-8 text-center">
        <h3 className="text-xl md:text-2xl font-bold font-poppins text-gray-900 mb-2">
          Need Help Choosing the Right Sign?
        </h3>
        <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto mb-6">
          Contact Nano Signs to discuss your project, product options, and custom signage requirements.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="tel:+14168388994"
            onClick={() => trackBlogEvent("blog_phone_click", { blog_slug: slug, location: "contact_section" })}
            className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold py-3 px-6 rounded-full text-sm transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
          <Link
            href="/get-a-quote"
            onClick={() => trackBlogEvent("blog_quote_click", { blog_slug: slug, location: "contact_section" })}
            className="inline-flex items-center gap-2 bg-[#f7f82d] hover:opacity-90 text-gray-900 font-bold py-3 px-6 rounded-full text-sm transition-opacity"
          >
            <FileText className="w-4 h-4" />
            Request a Quote
          </Link>
          <a
            href="#related-products"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-gray-900 border border-gray-300 font-bold py-3 px-6 rounded-full text-sm transition-colors"
          >
            View Related Products
          </a>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500">
          <span>Nano Signs — Toronto, Ontario, Canada</span>
          <span>•</span>
          <a
            href="mailto:info@led-sign.ca"
            onClick={() => trackBlogEvent("blog_email_click", { blog_slug: slug, location: "contact_section" })}
            className="inline-flex items-center gap-1 hover:text-gray-900 underline"
          >
            <Mail className="w-3.5 h-3.5" />
            info@led-sign.ca
          </a>
        </div>
      </section>

      {/* Mobile Sticky Contact Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-900/95 backdrop-blur border-t border-slate-800 px-3 py-2.5 flex items-center gap-2 shadow-lg">
        <a
          href="tel:+14168388994"
          onClick={() => trackBlogEvent("blog_phone_click", { blog_slug: slug, location: "mobile_sticky_bar" })}
          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white text-gray-900 font-bold py-2.5 px-3 rounded-full text-xs"
        >
          <Phone className="w-3.5 h-3.5" />
          Call Now
        </a>
        <Link
          href="/get-a-quote"
          onClick={() => trackBlogEvent("blog_quote_click", { blog_slug: slug, location: "mobile_sticky_bar" })}
          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#f7f82d] text-gray-900 font-bold py-2.5 px-3 rounded-full text-xs"
        >
          <FileText className="w-3.5 h-3.5" />
          Request a Quote
        </Link>
      </div>
    </>
  );
}
