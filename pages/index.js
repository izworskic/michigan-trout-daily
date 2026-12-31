import Head from 'next/head';
import Link from 'next/link';
import { getPostSummaries, formatDate, siteSchema, SITE_URL, AUTHOR_NAME, AUTHOR_URL } from '../lib/seo';

const toolImage = { url: "https://chrisizworski.com/assets/outdoor-journal/chris-izworski-riverbank-catch.webp", width: 1600, height: 1200, alt: "Chris Izworski fishing along a wooded riverbank" };

const SEASON_NOTE = (() => {
  const m = new Date().getMonth() + 1;
  if (m <= 3)  return 'Early season: stoneflies and midges. Cold water.';
  if (m === 4) return 'April: Hendricksons emerging on warmer rivers. Season opening.';
  if (m === 5) return 'May: caddis and sulphurs. One of the best months on Michigan rivers.';
  if (m === 6) return 'June: Hex hatch season. The best fishing of the year on the right rivers.';
  if (m === 7) return 'July: terrestrials. Fish early and late. Hoppers, ants, beetles.';
  if (m === 8) return 'August: Trico mornings. Low, clear water. Stealth and small flies.';
  if (m === 9) return 'September: brown trout moving. Fewer anglers. Cooler water.';
  if (m === 10) return 'October: brown trout season. Streamers and egg patterns.';
  return 'Late season: cold mornings. The river belongs to whoever shows up.';
})();

export default function Home({ posts }) {
  const schema = siteSchema();

  return (
    <>
      <Head>
        <title>{`${AUTHOR_NAME} | Michigan Trout Daily: Daily Stream Conditions and Hatch Reports`}</title>
        <meta name="description" content={`${AUTHOR_NAME} publishes daily Michigan trout stream conditions, hatch reports, and fly fishing intelligence. Live USGS gauge data. One river, every morning.`} />
        <meta name="author" content={AUTHOR_NAME} />
        <meta name="creator" content={AUTHOR_NAME} />
        <meta name="keywords" content="Michigan trout fishing, fly fishing Michigan, Au Sable river conditions, Michigan trout streams, USGS stream gauge, hatch report, Chris Izworski" />
        <link rel="canonical" href={SITE_URL} />
        <link rel="alternate" type="application/rss+xml" title="Michigan Trout Daily" href={`${SITE_URL}/feed.xml`} />
        <link rel="author" href={AUTHOR_URL} />
        <meta name="robots" content="max-image-preview:large" />
        <meta property="og:image:alt" content={toolImage.alt} />
        <meta name="twitter:image:alt" content={"Chris Izworski fishing along a wooded riverbank"} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "WebPage", url: SITE_URL,
          primaryImageOfPage: { "@type": "ImageObject", url: toolImage.url, width: toolImage.width, height: toolImage.height, caption: toolImage.alt },
          author: { "@id": "https://chrisizworski.com/#person" }
        }) }} />
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`Michigan Trout Daily by ${AUTHOR_NAME}`} />
        <meta property="og:description" content="One Michigan river, every morning. Live USGS conditions, what's hatching, and whether it's worth the drive. By Chris Izworski." />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:site_name" content="Michigan Trout Daily | Chris Izworski" />
        <meta property="og:image" content={toolImage.url} />
        <meta property="og:image:width" content={String(toolImage.width)} />
        <meta property="og:image:height" content={String(toolImage.height)} />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Michigan Trout Daily by ${AUTHOR_NAME}`} />
        <meta name="twitter:description" content="One Michigan river, every morning. Live USGS conditions and hatch reports. By Chris Izworski." />
        <meta name="twitter:image" content={"https://chrisizworski.com/assets/x-cards/michigan-trout-daily-d33ae372-chris-izworski.jpg"} />
        {/* Structured Data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>

      {/* Masthead */}
      <div style={{ borderBottom: '1px solid #ddd' }}>
        <div className="masthead">
          <div className="masthead-kicker">Michigan &nbsp;&#183;&nbsp; Daily Trout Conditions &nbsp;&#183;&nbsp; By {AUTHOR_NAME}</div>
          <h1 className="masthead-title">Michigan Trout Daily by Chris Izworski</h1>
          <p className="masthead-desc">One Michigan river, every morning. Live USGS conditions, what's hatching, and whether it's worth the drive.</p>
          <div className="masthead-btns">
            <a href="https://michigantroutreport.com" target="_blank" rel="noopener" className="btn-primary">Live River Data &rarr;</a>
            <Link href="/about" className="btn-outline">About This Site</Link>
          </div>
        </div>
      </div>

      {/* Season band */}
      <div className="season-band">
        <div className="season-dot" />
        <span>{SEASON_NOTE}</span>
      </div>

      {/* Main content */}
      <div className="main-wrap">
        <main>
          <div className="posts-header">Latest Stream Reports</div>

          {posts.length === 0 ? (
            <p style={{ color: '#777', fontStyle: 'italic' }}>The first reports will appear here tomorrow morning.</p>
          ) : (
            posts.map(post => {
              return (
                <article key={post.slug} className="post-card">
                  <div className="post-meta">
                    <span className="post-date">{formatDate(post.date)}</span>
                    {post.region && <span className="post-region">{post.region}</span>}
                  </div>
                  <h2 className="post-title">
                    <Link href={`/post/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="post-excerpt">{post.excerpt}</p>
                  <Link href={`/post/${post.slug}`} className="read-more">Read the full report &rarr;</Link>
                </article>
              );
            })
          )}
          <figure style={{maxWidth:480, width:"92%", margin:"2rem auto", fontSize:"0.9rem", lineHeight:1.5}}>
        <img src={toolImage.url} width={1600} height={1200} loading="lazy" decoding="async"
          style={{display:"block", width:"100%", height:"auto", borderRadius:8, marginBottom:8}} alt="Chris Izworski fishing along a wooded riverbank" />
        <figcaption>Chris Izworski on the river. From his outdoor journal.</figcaption>
      </figure>
        </main>

        <aside>
          <div className="sidebar-box">
            <div className="sidebar-label">What This Is</div>
            <div className="sidebar-title">Before you load the truck, read this.</div>
            <div className="sidebar-text">Every morning a report covers one Michigan trout stream: real USGS flow and temperature, what insects are hatching, what to tie on, and where to park. Nothing invented.</div>
            <a href="https://michigantroutreport.com" target="_blank" rel="noopener" className="btn-primary" style={{ fontSize: '11px' }}>Full River Directory &rarr;</a>
          </div>

          <div className="sidebar-box">
            <div className="sidebar-label">Rivers in the Rotation</div>
            <ul className="rivers-list">
              {['Au Sable, Holy Waters','Au Sable, South Branch','Manistee River','Pere Marquette','Boardman River','Jordan River','Sturgeon River (UP)','Black River (UP)','Two-Hearted River','Rifle River','Muskegon River','+ 30 more'].map(r => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>

          <div className="sidebar-box-green">
            <div className="sidebar-label">Written By</div>
            <div className="sidebar-text"><a href={AUTHOR_URL} target="_blank" rel="noopener" style={{ color: '#7ec8a0', fontWeight: 600 }}>{AUTHOR_NAME}</a>, Michigan angler and founder of the Michigan Trout Report. Live data for 110+ rivers at <a href="https://michigantroutreport.com" target="_blank" rel="noopener">michigantroutreport.com</a>.</div>
          </div>
        </aside>
      </div>
    </>
  );
}

export async function getStaticProps() {
  const posts = await getPostSummaries(20, {
    excerptLength: 220,
    includeRegion: true,
  });
  return {
    props: { posts },
    revalidate: 3600, // Rebuild every hour to pick up new posts
  };
}
