import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import styles from "./recap.module.css";

const title = "What I built this fall.";
const description = "How I used AI to help get Theta-Xi going again, build tools for class and student government, and rethink what I could start.";
const shareImage = {
  url: "/images/fall-2026-share.png",
  width: 1200,
  height: 630,
  alt: "What I built this fall. Three illustrated stories from Max Bassler’s fall at Arkansas.",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/fall-2026" },
  openGraph: {
    title,
    description,
    url: "/fall-2026",
    siteName: "Max Bassler",
    type: "website",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
};

export default function FallRecapPage() {
  return (
    <article className={styles.recap} aria-labelledby="recap-title">
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>Fall 2026 <span aria-hidden="true">/</span> University of Arkansas</p>
          <h1 id="recap-title" className={styles.title}>What I built<br />{" "}this fall.</h1>
        </div>
        <p className={styles.intro}>
          This fall I used AI to help get a fraternity chapter going again. At
          Theta-Xi, I could start putting things in place while we were still
          figuring out how we wanted the chapter to run.
        </p>
      </header>

      <section id="theta-xi" className={`${styles.story} ${styles.chapterFeature}`} aria-labelledby="chapter-title">
        <div className={`${styles.banner} ${styles.chapterBanner}`}>
          <p className={styles.eyebrow}>One chapter</p>
          <div className={styles.checklist} aria-hidden="true">
            <span /><span /><span />
          </div>
        </div>
        <div className={`${styles.storyBody} ${styles.chapterBody}`}>
          <div className={styles.chapterNarrative}>
            <h2 id="chapter-title">Getting Theta-Xi going again</h2>
            <p>
              Between chapter meetings, I wanted to be able to answer a basic
              question when an officer sent me an update. What does this change
              about what we’re doing next? I kept our meeting notes, working
              drafts, and open questions in one ChatGPT project so I could check
              the update against what we’d already decided and use it to prepare
              the next agenda or weekly member update.
            </p>
            <p>
              We used our recruitment CRM to track candidates from the start,
              all in one place. That gave our recruitment chair a system he
              could teach his committee to use. The first version was a lot to
              take in, so I asked for a one-page map we could share in GroupMe.
              I wanted everyone to see who owned each follow-up and what they
              needed to do next.
            </p>
            <p>
              Our officers, members, and advisors made the decisions and
              carried out the work. I could bring them something to start from,
              hear what needed to change, and pick it up again the next week.
            </p>
          </div>

          <aside className={styles.chapterDetails} aria-label="Rechartering and chapter progress">
            <figure className={styles.chapterQuote}>
              <figcaption className={styles.eyebrow}>November 30 prompt</figcaption>
              <p className={styles.promptQuestion}>
                What’s missing from our chartering packet, and what can we
                complete now?
              </p>
            </figure>
            <p className={styles.chapterNote}>
              I brought the meeting records and draft petition back into the
              project. The response helped me see what still needed evidence
              and which questions to take back to our officers and advisors.
            </p>
            <p className={styles.chapterResult}>
              As a chapter, we ranked No. 1 nationally in Key Result Areas with
              a 123% score on December 2.{" "}
              <a href="https://tke.org/about-us/tke-today/chapter-rankings/">TKE chapter rankings</a>
            </p>
          </aside>
        </div>
      </section>

      <div className={styles.stories}>
        <section className={styles.story} aria-labelledby="class-title">
          <div className={`${styles.banner} ${styles.classBanner}`}>
            <p className={styles.eyebrow}>One class</p>
            <div className={styles.plane} aria-hidden="true">
              <span className={styles.planeSurface} />
              <span className={styles.planeAxis} />
              <span className={styles.planePoint} />
            </div>
          </div>
          <div className={styles.storyBody}>
            <h2 id="class-title">See the Span</h2>
            <p>
              I could follow the steps in linear algebra, but I had a hard time
              understanding why I was doing them in the first place. What did
              these equations do? I built See the Span so I could turn the
              plane around, change a number, and see what moved. Using AI to
              build a way to see the math made the coursework a lot more
              enjoyable for me.
            </p>

            <div className={styles.tryIt}>
              <h3>Try it</h3>
              <p>
                Drag the 3D view to rotate the plane, then move one slider to
                scale a vector. The sum moves to a different point on the same plane.
              </p>
              <a className={styles.tryLink} href="https://see-the-span.hog.chatgpt.site/">
                Open See the Span <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className={styles.story} aria-labelledby="room-title">
          <div className={`${styles.banner} ${styles.roomBanner}`}>
            <p className={styles.eyebrow}>One room</p>
            <div className={styles.board} aria-hidden="true">
              <span /><span /><span />
              <span /><span /><span />
            </div>
          </div>
          <div className={styles.storyBody}>
            <h2 id="room-title">ASG retreat</h2>
            <p>
              At our student government retreat, we wanted a room full of senators
              to work through the material together. I built a Jeopardy board
              around what we needed to cover so we could go one clue at a time.
            </p>

            <h3 className={styles.demoHeading}>Two more retreat projects</h3>
            <ul className={styles.demoList}>
              <li>
                <a className={styles.demoLink} href="https://senate-shark-tank.hog.chatgpt.site/">
                  <span>
                    <strong>Senate Shark Tank</strong>
                    <span>Draft a bill from a scenario and prepare a pitch.</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
              <li>
                <a className={styles.demoLink} href="https://asg-survey-showdown.hog.chatgpt.site/">
                  <span>
                    <strong>ASG Survey Showdown</strong>
                    <span>Open a question board to see how a Family Feud–style round works.</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </section>
      </div>

      <section id="asg-infrastructure" className={styles.committee} aria-labelledby="committee-title">
        <div>
          <h2 id="committee-title">ASG Infrastructure Committee</h2>
          <p>
            At Theta-Xi, I’d sometimes get caught up in the details and end up
            micromanaging. As ASG Infrastructure chair, I wanted to see how
            much I could hand off while still knowing where we stood. Outreach
            was a good test. My instinct was to do it myself or work right
            alongside the senator to make sure it got done.
          </p>
          <p>
            I started giving senators more room to handle their own outreach,
            research, and benchmarking. I built the initiative tracker with
            ChatGPT so I could review progress each week, check updates against
            their sources, and see who had the next action.
          </p>
        </div>
        <figure className={styles.trackerExample}>
          <figcaption className={styles.eyebrow}>Sample tracker entry</figcaption>
          <dl>
            <div>
              <dt>Initiative</dt>
              <dd>Campus accessibility</dd>
            </div>
            <div>
              <dt>Last verified update</dt>
              <dd>Student feedback collected</dd>
            </div>
            <div>
              <dt>Evidence</dt>
              <dd>Committee meeting notes</dd>
            </div>
            <div>
              <dt>Open question</dt>
              <dd>Which locations should we review first?</dd>
            </div>
            <div>
              <dt>Next action</dt>
              <dd>Review proposed locations with campus partners</dd>
            </div>
            <div>
              <dt>Person responsible</dt>
              <dd>Committee lead</dd>
            </div>
          </dl>
        </figure>
        <p className={styles.trackerReflection}>
          I used the tracker to give my update at Senate Leadership Council.
          From there, my chair would tell me what to follow up on. Keeping the
          updates in one place helped me stay on top of the committee’s work
          while I was leading the digital student ID and AI initiatives.
        </p>
      </section>

      <section id="looking-ahead" className={styles.takeaway} aria-labelledby="takeaway-title">
        <h2 id="takeaway-title">What I’m taking into next semester</h2>
        <p>
          Getting a chapter going again made me wonder what else a small group
          could start. This semester, AI helped me get a few pieces of the work
          into shape. I’m curious what people will take on as these tools get
          better at carrying a whole process from one step to the next.
        </p>
        <p>
          If there’s something you’ve been meaning to start, pick one piece
          another person could use this week. Put your notes and decisions in
          one place. Ask AI for a first version, check it against what you know,
          and try it with the person doing the work. Bring what you learn back
          into the next version.
        </p>
      </section>
    </article>
  );
}
