import React, { useEffect } from 'react';
import { Product } from '../types';
import { INITIAL_ARTICLES } from '../data/articles';
import { INITIAL_DID_YOU_KNOW } from '../data/didYouKnow';

interface SEOMetaControllerProps {
  currentRoute: string;
  selectedProduct?: Product | null;
  allProducts: Product[];
}

export const SEOMetaController: React.FC<SEOMetaControllerProps> = ({
  currentRoute,
  selectedProduct,
  allProducts
}) => {
  useEffect(() => {
    let title = 'پاشا | بررسی، انتخاب و خرید آنلاین با تضمین بهترین قیمت';
    let description = 'فروشگاه اینترنتی پاشا؛ مرجع تخصصی خرید گوشی موبایل، لپ‌تاپ، لوازم جانبی و کالای دیجیتال با ضمانت ۷ روزه و ارسال اکسپرس.';
    let schemaObj: any = null;
    let breadcrumbsSchema: any = null;

    const baseUrl = window.location.origin + window.location.pathname;

    if (currentRoute.startsWith('product/') || selectedProduct) {
      const prodId = currentRoute.replace('product/', '');
      const prod = selectedProduct || allProducts.find(p => p.id === prodId);
      if (prod) {
        title = `${prod.title} | قیمت و خرید آنلاین از پاشا`;
        description = prod.description.slice(0, 150) + '...';
        
        // Product Schema
        schemaObj = {
          '@context': 'https://schema.org/',
          '@type': 'Product',
          'name': prod.title,
          'image': [prod.image, ...(prod.images || [])],
          'description': prod.description,
          'sku': prod.id,
          'brand': { '@type': 'Brand', 'name': prod.brand || 'پاشا' },
          'offers': {
            '@type': 'Offer',
            'url': `${baseUrl}#product/${prod.id}`,
            'priceCurrency': 'IRT',
            'price': prod.price,
            'priceValidUntil': '2027-12-31',
            'itemCondition': 'https://schema.org/NewCondition',
            'availability': prod.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            'seller': { '@type': 'Organization', 'name': 'فروشگاه اینترنتی پاشا' }
          },
          'aggregateRating': {
            '@type': 'AggregateRating',
            'ratingValue': prod.rating,
            'reviewCount': prod.reviewsCount || 10
          }
        };

        // Breadcrumbs Schema for Product
        breadcrumbsSchema = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'صفحه اصلی', 'item': baseUrl },
            { '@type': 'ListItem', 'position': 2, 'name': `دسته ${prod.category}`, 'item': `${baseUrl}#catalog` },
            { '@type': 'ListItem', 'position': 3, 'name': prod.title, 'item': `${baseUrl}#product/${prod.id}` }
          ]
        };
      }
    } else if (currentRoute.startsWith('blog')) {
      const articleSlug = currentRoute.replace('blog/', '').replace('blog', '');
      const article = INITIAL_ARTICLES.find(a => a.slug === articleSlug || a.id === articleSlug);

      if (article) {
        title = `${article.title} | مجله پاشا`;
        description = article.summary;
        schemaObj = {
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          'headline': article.title,
          'image': [article.image],
          'datePublished': '2026-08-01T08:00:00+03:30',
          'author': [{ '@type': 'Person', 'name': article.author.name }],
          'publisher': {
            '@type': 'Organization',
            'name': 'مجله پاشا',
            'logo': { '@type': 'ImageObject', 'url': `${baseUrl}logo.png` }
          },
          'description': article.summary
        };

        breadcrumbsSchema = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'صفحه اصلی', 'item': baseUrl },
            { '@type': 'ListItem', 'position': 2, 'name': 'اتاق خبر و مجله', 'item': `${baseUrl}#blog` },
            { '@type': 'ListItem', 'position': 3, 'name': article.title, 'item': `${baseUrl}#blog/${article.slug}` }
          ]
        };
      } else {
        title = 'اتاق خبر و مجله تخصصی تکنولوژی | پاشا';
        description = 'جدیدترین اخبار، مقایسه سخت‌افزارها و تحلیل بازار کالای دیجیتال در مجله رسمی پاشا.';
        
        breadcrumbsSchema = {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'صفحه اصلی', 'item': baseUrl },
            { '@type': 'ListItem', 'position': 2, 'name': 'اتاق خبر و مجله', 'item': `${baseUrl}#blog` }
          ]
        };
      }
    } else if (currentRoute.startsWith('did-you-know')) {
      title = 'آیا می‌دانید؟ | پاسخ به سوالات متداول تکنولوژی در پاشا';
      description = 'دانستنی‌های جالب دنیای دیجیتال، طول عمر باتری، رم، پردازنده‌ها و راهنمای خرید هوشمندانه.';
      
      schemaObj = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': INITIAL_DID_YOU_KNOW.map(item => ({
          '@type': 'Question',
          'name': item.question,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': item.shortAnswer + ' ' + item.fullContent.slice(0, 200)
          }
        }))
      };

      breadcrumbsSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'صفحه اصلی', 'item': baseUrl },
          { '@type': 'ListItem', 'position': 2, 'name': 'آیا می‌دانید؟', 'item': `${baseUrl}#did-you-know` }
        ]
      };
    } else {
      // Default Store Organization Schema
      schemaObj = {
        '@context': 'https://schema.org',
        '@type': 'OnlineStore',
        'name': 'فروشگاه اینترنتی پاشا',
        'url': baseUrl,
        'description': description
      };
    }

    // Update document title
    document.title = title;

    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // Dynamic JSON-LD Schema
    let jsonLdScript = document.getElementById('dynamic-jsonld-schema');
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.id = 'dynamic-jsonld-schema';
      jsonLdScript.setAttribute('type', 'application/ld+json');
      document.head.appendChild(jsonLdScript);
    }
    jsonLdScript.textContent = JSON.stringify(schemaObj, null, 2);

    // Dynamic Breadcrumbs JSON-LD Schema
    let breadcrumbScript = document.getElementById('dynamic-breadcrumbs-schema');
    if (breadcrumbsSchema) {
      if (!breadcrumbScript) {
        breadcrumbScript = document.createElement('script');
        breadcrumbScript.id = 'dynamic-breadcrumbs-schema';
        breadcrumbScript.setAttribute('type', 'application/ld+json');
        document.head.appendChild(breadcrumbScript);
      }
      breadcrumbScript.textContent = JSON.stringify(breadcrumbsSchema, null, 2);
    }

  }, [currentRoute, selectedProduct, allProducts]);

  return null;
};

