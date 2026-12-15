import { getPostData, getSortedPostsData } from "@/lib/blog";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { redirect, RedirectType } from "next/navigation";
import { PRODUCTS_REGISTRY } from "@/lib/productsRegistry";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BlogConversionWidgets } from "@/components/BlogConversionWidgets";

export const revalidate = 0;
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const postData = await getPostData(slug);
    return {
      title: `${postData.title} | Nano Signs Blog`,
      description: postData.description,
      openGraph: {
        title: `${postData.title} | Nano Signs Blog`,
        description: postData.description,
        url: `https://led-sign.ca/blog/${slug}`,
      },
      alternates: {
        canonical: `https://led-sign.ca/blog/${slug}`,
      },
    };
  } catch (e) {
    return {
      title: "Blog & News | Nano Signs",
    };
  }
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let postData;
  try {
    postData = await getPostData(slug);
  } catch (error) {
    // Automatically redirect deleted/missing blog URLs to main blog page with 301/308 redirect for SEO
    redirect("/blog", RedirectType.replace);
  }


  // Extract all products
  const allProducts = Object.values(PRODUCTS_REGISTRY).map(c => c.products).flat();
  
  // Smart Recommendation Algorithm based on the FULL blog post content
  const fullText = `${postData.title} ${postData.description || ""} ${postData.contentHtml || ""}`.toLowerCase();
  
  // Score products based on matching keywords
  const scoredProducts = allProducts.map(product => {
    let score = 0;
    const productName = product.name.toLowerCase();
    const productDesc = product.description.toLowerCase();
    const productId = product.id.toLowerCase();
    
    // 1. Exact phrase matches get massive scores
    if (fullText.includes(productId.replace(/-/g, " "))) score += 20;
    if (fullText.includes(productName)) score += 15;
    
    // 2. Dynamic word matching (count how many times unique product words appear in the article)
    const ignoreWords = ["custom", "signs", "sign", "printing", "full", "color", "display", "screen", "the", "and", "for"];
    const productWords = productName.replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter(w => w.length > 2 && !ignoreWords.includes(w));
    
    productWords.forEach(word => {
      const regex = new RegExp(`\\b${word}\\b`, 'g');
      const matches = fullText.match(regex);
      if (matches) {
        score += matches.length * 2; // +2 points for every time the word is mentioned
      }
    });

    // 3. Category/Broad keyword overlaps
    const keywords = ["neon", "channel", "led", "banner", "coroplast", "acrylic", "window", "vehicle", "magnet", "flag", "pylon", "canvas", "t-shirt", "card", "flyer", "box", "decal", "sticker", "wrap", "metal"];
    keywords.forEach(kw => {
      if (fullText.includes(kw) && (productName.includes(kw) || productId.includes(kw) || productDesc.includes(kw))) {
        score += 5;
      }
    });

    // 4. Add a tiny bit of random to shuffle equal scores (e.g. 0 scores)
    score += Math.random();

    return { product, score };
  });

  // Sort by highest score first, take top 4
  const relatedProducts = scoredProducts
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ product }) => {
      const catId =
        Object.keys(PRODUCTS_REGISTRY).find((key) =>
          PRODUCTS_REGISTRY[key].products.some((p) => p.id === product.id)
        ) || "custom-signs";
      return {
        id: product.id,
        catId,
        name: product.name,
        description: product.description,
        image: product.image,
      };
    });

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 pt-8 pb-24 md:pb-20">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <Link href="/blog" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-pink-500 transition-colors mb-6">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
        </Link>
        
        <article className="bg-white rounded-3xl shadow-sm border border-slate-200/80 overflow-hidden">
          {slug === "programmable-led-display-boards-vs-traditional-printed-banners" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950 p-4 md:p-6">
              <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden bg-slate-900 flex flex-col items-center justify-center">
                <Image
                  src="/images/products/main-page/programmable_led_sign-toronto-printing-ca.jpeg"
                  alt="Programmable LED Display Board"
                  fill
                  priority
                  unoptimized
                  className="object-contain p-3"
                />
                <span className="relative z-10 mt-auto mb-2 px-3 py-1 rounded-full bg-slate-900/85 text-white text-xs font-semibold">
                  Programmable LED Display Board
                </span>
              </div>
              <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden bg-slate-900 flex flex-col items-center justify-center">
                <Image
                  src="/images/products/main-page/retractable_roll_up_banner-toronto-printing-ca.png"
                  alt="Traditional Printed Banner"
                  fill
                  priority
                  unoptimized
                  className="object-contain p-3"
                />
                <span className="relative z-10 mt-auto mb-2 px-3 py-1 rounded-full bg-slate-900/85 text-white text-xs font-semibold">
                  Traditional Printed Banner
                </span>
              </div>
            </div>
          ) : postData.image ? (
            <div className="relative w-full h-72 md:h-[450px] bg-slate-950 overflow-hidden flex items-center justify-center">
              <Image
                src={postData.image}
                alt=""
                fill
                priority
                unoptimized
                className="object-cover opacity-25 blur-xl scale-110"
              />
              <Image
                src={postData.image}
                alt={postData.title}
                fill
                priority
                unoptimized
                className="object-contain relative z-10 p-4 max-h-full"
              />
            </div>
          ) : null}


          
          <div className="p-6 sm:p-10 md:p-14 w-full">
            <header className="mb-10 text-center">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-semibold text-pink-500 mb-4 uppercase tracking-wider">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  Published: {new Date(postData.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500">
                  Updated: December 14, 2026
                </span>
              </div>
              <h1 className="text-3xl md:text-[38px] font-extrabold text-slate-900 font-poppins leading-tight tracking-tight mb-6">
                {postData.title}
              </h1>
              {postData.description && postData.description.replace(/\s*from our archive\.?/i, "").trim() && (
                <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
                  {postData.description.replace(/\s*from our archive\.?/i, "").trim()}
                </p>
              )}
            </header>

            <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-[#b020ff] mx-auto rounded-full mb-10"></div>

            <div 
              className="prose prose-lg w-full max-w-none prose-headings:font-poppins prose-headings:font-bold prose-h2:text-2xl md:prose-h2:text-[28px] prose-h2:text-slate-900 prose-h2:mt-12 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-slate-200 prose-h3:text-xl md:prose-h3:text-[21px] prose-h3:text-slate-800 prose-h3:mt-8 prose-h3:mb-3 prose-p:text-base md:prose-p:text-[17px] prose-p:text-slate-700 prose-p:leading-[1.75] prose-p:mb-5 prose-a:text-pink-600 hover:prose-a:text-pink-700 prose-img:rounded-xl prose-img:shadow-sm prose-li:text-slate-700 prose-li:my-1.5 prose-table:block prose-table:overflow-x-auto md:prose-table:table prose-table:w-full prose-table:border-collapse prose-table:my-8 prose-th:bg-slate-900 prose-th:text-white prose-th:p-3 prose-th:text-left prose-td:p-3 prose-td:border-b prose-td:border-slate-200 prose-blockquote:border-l-4 prose-blockquote:border-pink-500 prose-blockquote:bg-pink-50/50 prose-blockquote:py-3 prose-blockquote:px-5 prose-blockquote:rounded-r-xl prose-blockquote:not-italic"
              dangerouslySetInnerHTML={{ __html: postData.contentHtml || "" }} 
            />

            <BlogConversionWidgets slug={slug} relatedProducts={relatedProducts} />

          </div>
        </article>
      </div>
    </main>
    <Footer />
  </>
  );
}
