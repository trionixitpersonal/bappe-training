import FAQItem from "@/compoents/FAQItem";

export default function FAQ() {
  return (
    <section className="bg-gray-100 box-border caret-transparent min-h-fit mt-20 py-10 md:mt-32 md:py-24">
      <div className="box-border caret-transparent gap-x-6 grid grid-cols-none max-w-none gap-y-6 w-full mx-auto px-4 md:grid-cols-[repeat(5,minmax(0px,1fr))] md:max-w-[1200px] md:px-0">
        <div className="box-border caret-transparent flex flex-col col-end-auto col-start-auto md:col-end-[span_2] md:col-start-[span_2]">
          <h2 className="text-[28px] box-border caret-transparent tracking-[0.25px] leading-[34px] font-grotesk_medium md:text-4xl md:leading-[44px]">
            Frequently asked questions
          </h2>
          <div className="text-gray-800 box-border caret-transparent hidden tracking-[0.35px] min-h-0 min-w-0 mt-2 md:block md:min-h-[auto] md:min-w-[auto]">
            <p className="box-border caret-transparent">
              Browse answers to the frequently asked questions. Need more help?
              Reach out to us at our Support Centre  
              <a
                href="https://support.mindvalley.com/?otag=top_navigation"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-700 box-border caret-transparent hover:underline transition-colors duration-200"
              >
                https://support.mindvalley.com
              </a>
              and we’ll get back to you ASAP.{" "}
            </p>
          </div>
        </div>
        <div className="box-border caret-transparent col-end-auto col-start-auto md:col-end-[span_3] md:col-start-[span_3]">
          <div className="box-border caret-transparent">
            <FAQItem
              question="What does Mindvalley do?"
              answer={
                <p className="box-border caret-transparent">
                  Mindvalley is an online learning platform dedicated to helping
                  individuals unlock their full potential and live extraordinary
                  lives. At our core, we offer a wide range of{" "}
                  <a
                    href="https://www.mindvalley.com/programs?otag=top_navigation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-700 box-border caret-transparent hover:underline transition-colors duration-200"
                  >
                    programs
                  </a>{" "}
                  (&quot;Quests&quot;), specialized degrees (“Masteries”),
                  meditations, events, and coaching certifications across
                  various categories like personal growth, health and fitness,
                  relationships, entrepreneurship, and spirituality. Through
                  world-class instructors and a unique learning methodology,
                  Mindvalley aims to transform people&#39;s minds, bodies, and
                  souls, fostering personal mastery and global impact.
                  Essentially, what is Mindvalley? It&#39;s a platform for
                  accelerated personal and professional development.
                </p>
              }
            />
          </div>
          <div className="box-border caret-transparent">
            <FAQItem
              question="How much does the Mindvalley app cost?"
              answer={
                <p className="box-border caret-transparent">
                  The{" "}
                  <a
                    href="https://www.mindvalley.com/apps?otag=top_navigation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-700 box-border caret-transparent hover:underline transition-colors duration-200"
                  >
                    Mindvalley app
                  </a>{" "}
                  itself is free to download and offers a selection of
                  complimentary content. However, to unlock the full library of
                  Quests, programs, meditations, and features, you'll need a
                  Mindvalley Membership. Mindvalley offers both monthly and
                  annual membership options, with the annual plan typically
                  providing the best value. Specific pricing for the Mindvalley
                  app membership can vary, so it's always best to check the
                  official Mindvalley website directly for the most current and
                  accurate pricing details.
                </p>
              }
            />
          </div>
          <div className="box-border caret-transparent">
            <FAQItem
              question="How much does Mindvalley cost?"
              answer={
                <p className="box-border caret-transparent">
                  For the most updated pricing details and to explore all the
                  benefits of Mindvalley’s rich library of products, please
                  visit the official Mindvalley website at{" "}
                  <a
                    href="http://mindvalley.com/?otag=top_navigation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-700 box-border caret-transparent hover:underline transition-colors duration-200"
                  >
                    mindvalley.com
                  </a>
                  . The Membership (subscription) gives you unlimited access to
                  all our programs (Quests), meditations, and communities. Apart
                  from the Membership, Mindvalley offers specialized degrees
                  (called “Mastery”) and coaching certifications.
                </p>
              }
            />
          </div>
          <div className="box-border caret-transparent">
            <FAQItem
              question="What does Mindvalley Membership get you?"
              answer={
                <p className="box-border caret-transparent">
                  <a
                    href="https://www.mindvalley.com/membership?otag=top_navigation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-700 box-border caret-transparent hover:underline transition-colors duration-200"
                  >
                    Mindvalley Membership
                  </a>{" "}
                  unlocks access to Mindvalley&#39;s entire library of Quests –
                  over 110 immersive programs taught by world-renowned experts
                  in personal growth, well-being, and professional development.
                  You&#39;ll also gain entry to our advanced AI coach, global
                  community, guided meditations, and exclusive events. It&#39;s
                  a comprehensive platform designed to help you transform
                  various aspects of your life, from health and fitness to
                  career and relationships, all under one convenient
                  subscription.
                </p>
              }
            />
          </div>
          <div className="box-border caret-transparent">
            <FAQItem
              question="Which Mindvalley program is best?"
              answer={
                <p className="box-border caret-transparent">
                  The &quot;best&quot; Mindvalley program really depends on your
                  personal goals and interests. With over 110 programs covering
                  areas like mind, body, soul, entrepreneurship, and
                  relationships, there&#39;s a perfect fit for everyone. To find
                  your ideal program, we recommend exploring the different
                  categories on our website. You can also take our free{" "}
                  <a
                    href="https://www.mindvalley.com/quiz?otag=top_navigation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-700 box-border caret-transparent hover:underline transition-colors duration-200"
                  >
                    Life Mastery Score quiz
                  </a>{" "}
                  to discover programs tailored to your specific needs. Once
                  you&#39;ve chosen, you&#39;ll use your Mindvalley login to
                  access all your transformative content.
                </p>
              }
            />
          </div>
          <div className="box-border caret-transparent">
            <FAQItem
              question="Who is CEO of Mindvalley?"
              answer={
                <p className="box-border caret-transparent">
                  The CEO of Mindvalley is{" "}
                  <a
                    href="https://www.mindvalley.com/trainers/vishen?otag=top_navigation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-700 box-border caret-transparent hover:underline transition-colors duration-200"
                  >
                    Vishen Lakhiani
                  </a>
                  . He is also the founder of the company. Vishen started
                  Mindvalley with a vision to revolutionize education and
                  personal growth, offering programs that cover a wide range of
                  topics from mindfulness and meditation to entrepreneurship and
                  fitness. Under his leadership, Mindvalley has grown into a
                  global learning platform empowering millions of people
                  worldwide.
                </p>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
