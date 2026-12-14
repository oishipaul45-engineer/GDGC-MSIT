import './social.css'

const linkedin =
  'https://www.linkedin.com/company/google-developer-group-on-campus-msit/'

const twitter = 'https://x.com/gdg_msit'

export default function SocialHighlights() {
  return (
    <section id="social-highlights" className="social-highlights">
      <div className="social-inner">

        <div className="social-kicker">
          <span>THE COMMUNITY CHRONICLES</span>
          <span>REAL PEOPLE / REAL MOMENTS</span>
        </div>

        <div className="social-heading">
          <div>
            <span className="social-tag">From our social feeds</span>
            <h2>Beyond the<br/><em>screen.</em></h2>
          </div>

          <p>
            Behind every project, workshop and idea
            are people who make it happen.
            Explore moments from the GDGC MSIT community.
          </p>
        </div>

        <div className="social-grid">

          <article className="social-story social-main">
            <div className="social-photo-pair">
              <a href="/social/open-day.jpg"
                 target="_blank" rel="noreferrer">
                <img src="/social/open-day.jpg"
                  alt="Students attending the GDSC MSIT Open Day"
                  loading="lazy"/>
              </a>
              <a href="/social/speaker.jpg"
                 target="_blank" rel="noreferrer">
                <img src="/social/speaker.jpg"
                  alt="Guest speaker presenting data science and AI"
                  loading="lazy"/>
              </a>
            </div>

            <div className="social-copy">
              <span className="social-date">AUGUST 2023</span>
              <h3>Where it all began.</h3>
              <p>
                The chapter's early Open Day brought
                students and guest speakers together
                to begin a journey of learning and collaboration.
              </p>

              <a href={twitter} target="_blank" rel="noreferrer">
                Source: GDGC MSIT on X &#8599;
              </a>
            </div>
          </article>

          <article className="social-story social-cloud">
            <a href="/social/cloud-day.jpg"
               target="_blank" rel="noreferrer">
              <img src="/social/cloud-day.jpg"
                alt="Community appreciation postcard at Google Cloud Community Day Kolkata 2024"
                loading="lazy"/>
            </a>

            <div className="social-copy">
              <span className="social-date">2024 / KOLKATA</span>
              <h3>Beyond the campus.</h3>
              <p>
                An appreciation moment celebrating the
                chapter's contribution to Google Cloud
                Community Day Kolkata.
              </p>

              <a href={twitter} target="_blank" rel="noreferrer">
                Source: GDGC MSIT on X &#8599;
              </a>
            </div>
          </article>

        </div>

        <article className="social-dispatch">
          <div className="social-platform">in</div>

          <div>
            <span className="social-date">
              LINKEDIN / 2-4 DECEMBER 2026
            </span>

            <h3>A new chapter begins.</h3>

            <p>
              GDGC Open Day 2026 introduced students
              to community opportunities, technical
              domains and workshops, including a
              beginner-focused application security session.
            </p>

            <a href={linkedin}
               target="_blank" rel="noreferrer">
              Explore official LinkedIn updates &#8599;
            </a>
          </div>
        </article>

        <div className="social-follow">
          <h3>The story continues.</h3>

          <a href={linkedin}
             target="_blank"
             rel="noreferrer">
            Follow GDGC MSIT on LinkedIn &#8599;
          </a>
        </div>

        <p className="social-credit">
          Photograph credits: GDGC MSIT social media archive.
          Community updates: official GDGC MSIT LinkedIn page.
        </p>

      </div>
    </section>
  )
}
