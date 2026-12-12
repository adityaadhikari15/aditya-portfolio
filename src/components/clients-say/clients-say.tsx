import { SectionHeading } from "@/components/section-heading/section-heading";
import ComponentStyles from "./clients-say.module.scss";

const profile = "https://www.upwork.com/freelancers/adityaadhikari";

// Copied word for word from the public Upwork profile (December 2026).
// Do not edit a client's words; add or remove whole reviews.
const Reviews = [
  {
    text: "I hired Aditya to do some Angylar UI work for our team. He was an excellent communicator and technically very good. He delivered B all the requirements that were given to him within the expected timeframe. He is the best Upwork hire we have ever had. I would have no hesitation in recommending him to you.",
    who: "Ian E., Director, The Development Company",
    when: "Mar 2024",
  },
  {
    text: "This was the best front end dev I've worked with; outstanding quality of delivery and excellent communication through the process.",
    who: "Angular UI / UX Developer",
    when: "Feb 2024",
    rating: "5.0",
  },
  {
    text: "Aditya completed the scope of the contract and maintained professional communication throughout the engagement. It was a pleasure working with him.",
    who: "Sr. Angular Front-End Developer",
    when: "Apr 2024 - May 2025",
    rating: "5.0",
  },
  {
    text: "Great work, A++. Aditya is very cooperative and skilled. Highly recommended.",
    who: "Front End Development",
    when: "Dec 2023 - Sep 2024",
    rating: "5.0",
  },
  {
    text: "Aditya was very fast and flexible. Would hire again for any future Angular development work. Aditya delivered exactly what we asked for.",
    who: "Redesign Angular frontend for an event planning app",
    when: "Oct 2023",
    rating: "5.0",
  },
  {
    text: "Very professional and dedicated. Very responsive and did a great job!",
    who: "Upgrade Angular 5.2 to version 15",
    when: "Nov - Dec 2023",
    rating: "5.0",
  },
  {
    text: "Aditya is an amazing front engineer and has plenty of knowledge with Next js!",
    who: "Next.js developer",
    when: "Mar 2024",
    rating: "5.0",
  },
  {
    text: "highly responsive and effective on feedback! also he has great critical point of view to improve.",
    who: "Convert to responsive landing page",
    when: "Feb - Mar 2024",
    rating: "5.0",
  },
  {
    text: "We had a perfect time working with Aditya. He completed my work on time and was well-versed in technical aspects. Thanks.",
    who: "Angular 12 developer for API integration",
    when: "Apr - Aug 2023",
    rating: "5.0",
  },
  {
    text: "Impressive Angular work! Your skill and commitment were evident in every project. Your reliability is a testament to your expertise; anyone can trust your abilities. Great job !!",
    who: "Angular developer",
    when: "May - Jun 2023",
    rating: "5.0",
  },
];

// The list is drawn twice so the row can loop without a gap.
const Row = ({ copy = false }: { copy?: boolean }) => (
  <ul aria-hidden={copy || undefined}>
    {Reviews.map((review) => {
      // Only the testimonial is signed; Upwork job reviews carry no name.
      const signed = !review.rating;
      return (
        <li key={review.who}>
          <figure>
            <span className={ComponentStyles.mark} aria-hidden="true">
              ”
            </span>
            {review.rating ? (
              <p
                className={ComponentStyles.stars}
                aria-label={`${review.rating} out of 5`}
              >
                ★★★★★
              </p>
            ) : (
              <p className={ComponentStyles.verified}>Verified testimonial</p>
            )}
            <blockquote>&ldquo;{review.text}&rdquo;</blockquote>
            <figcaption>
              <span className={ComponentStyles.avatar} aria-hidden="true">
                {signed ? (
                  review.who.charAt(0)
                ) : (
                  <img src="/assets/images/upwork.svg" alt="" width={24} />
                )}
              </span>
              <span>
                <strong>{review.who}</strong>
                <small>
                  {review.when} · {signed ? "via Upwork" : "Upwork client"}
                </small>
              </span>
            </figcaption>
          </figure>
        </li>
      );
    })}
  </ul>
);

export const ClientsSay = () => (
  <div>
    <SectionHeading
      title="What my clients say"
      text="100% Job Success across 11 jobs on Upwork. Do not just take my word for it."
    />
    <div
      className={ComponentStyles.marquee}
      tabIndex={0}
      aria-label="Client reviews"
    >
      <div className={ComponentStyles.track}>
        <Row />
        <Row copy />
      </div>
    </div>
    <div className={ComponentStyles.more}>
      <a href={profile} target="_blank" rel="noopener noreferrer">
        See all my reviews on Upwork →
      </a>
    </div>
  </div>
);
