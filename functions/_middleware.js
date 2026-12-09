function slugifyArticleTitle(title) {
  return (title || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);

  // Only intercept page requests (/, /index.html) that include ?article=<slug>
  if (url.pathname !== '/' && url.pathname !== '/index.html') {
    return next();
  }

  const targetSlug = (url.searchParams.get('article') || '').trim().toLowerCase();
  if (!targetSlug) {
    return next();
  }

  const response = await next();
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/html')) {
    return response;
  }

  try {
    const articlesUrl = new URL('/data/articles.json', url.origin);
    const articlesRes = await context.env.ASSETS.fetch(new Request(articlesUrl));
    if (!articlesRes.ok) {
      return response;
    }

    const data = await articlesRes.json();
    const articles = Array.isArray(data) ? data : (Array.isArray(data.articles) ? data.articles : []);
    const match = articles.find(
      (a) =>
        slugifyArticleTitle(a.title) === targetSlug ||
        (a.id && a.id.toLowerCase() === targetSlug)
    );

    if (!match) {
      return response;
    }

    const pageTitle = `${match.title} — 3DeepLAMedia`;
    const pageDesc =
      match.summary ||
      'Independent Louisiana high school sports coverage from 3DeepLAMedia.';
    const shareUrl = `${url.origin}/?article=${encodeURIComponent(
      slugifyArticleTitle(match.title) || match.id
    )}`;

    let imageUrl = `${url.origin}/3deeplamediamainlogo.jpg`;
    if (match.image) {
      imageUrl = match.image.startsWith('http')
        ? match.image
        : `${url.origin}${match.image.startsWith('/') ? '' : '/'}${match.image}`;
    }

    return new HTMLRewriter()
      .on('title', {
        element(el) {
          el.setInnerContent(pageTitle);
        },
      })
      .on('meta[name="description"]', {
        element(el) {
          el.setAttribute('content', pageDesc);
        },
      })
      .on('meta[property="og:type"]', {
        element(el) {
          el.setAttribute('content', 'article');
        },
      })
      .on('meta[property="og:url"]', {
        element(el) {
          el.setAttribute('content', shareUrl);
        },
      })
      .on('meta[property="og:title"]', {
        element(el) {
          el.setAttribute('content', pageTitle);
        },
      })
      .on('meta[property="og:description"]', {
        element(el) {
          el.setAttribute('content', pageDesc);
        },
      })
      .on('meta[property="og:image"]', {
        element(el) {
          el.setAttribute('content', imageUrl);
        },
      })
      .on('meta[property="og:image:alt"]', {
        element(el) {
          el.setAttribute('content', match.title || '3DeepLAMedia');
        },
      })
      .on('meta[name="twitter:title"]', {
        element(el) {
          el.setAttribute('content', pageTitle);
        },
      })
      .on('meta[name="twitter:description"]', {
        element(el) {
          el.setAttribute('content', pageDesc);
        },
      })
      .on('meta[name="twitter:image"]', {
        element(el) {
          el.setAttribute('content', imageUrl);
        },
      })
      .transform(response);
  } catch (e) {
    return response;
  }
}
