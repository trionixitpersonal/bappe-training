import FAQItem from "@/components/ui/FAQItem";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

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
                https://support.bappe-training.com
              </a>
              and we’ll get back to you ASAP.{" "}
            </p>
          </div>
        </div>
        <div className="box-border caret-transparent col-end-auto col-start-auto md:col-end-[span_3] md:col-start-[span_3]">
          <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue="item-1"
          >
            <AccordionItem value="item-1">
              <AccordionTrigger>What does Bappe Training do?</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  Bappe Training is an online learning platform dedicated to
                  helping individuals unlock their full potential and live
                  extraordinary lives. At our core, we offer a wide range of
                  programs.
                </p>
                <Link href="/progrm">
                  <Button variant="outline" size="sm">
                    Programs <ArrowUpRight />
                  </Button>
                </Link>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>
                How much does the Bappe Training Course cost?
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  The courses are free to download and offers a selection of
                  complimentary content. However, to unlock the full library of
                  Quests, programs, meditations, and features, you'll need a
                  Bappe Training Membership. Bappe Training offers both monthly and
                  annual membership options, with the annual plan typically
                  providing the best value. Specific pricing for the Bappe Training
                  app membership can vary, so it's always best to check the
                  official Bappe Training website directly for the most current and
                  accurate pricing details.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>
                What does Bappe Training Membership get you?
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  unlocks access to Bappe Training&#39;s entire library of
                  Quests – over 110 immersive programs taught by world-renowned
                  experts in personal growth, well-being, and professional
                  development. You&#39;ll also gain entry to our advanced AI
                  coach, global community, guided meditations, and exclusive
                  events. It&#39;s a comprehensive platform designed to help you
                  transform various aspects of your life, from health and
                  fitness to career and relationships, all under one convenient
                  subscription.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>
                Which Bappe Training program is best?
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  The &quot;best&quot; Bappe Training program really depends on
                  your personal goals and interests. With over 110 programs
                  covering areas like mind, body, soul, entrepreneurship, and
                  relationships, there&#39;s a perfect fit for everyone. To find
                  your ideal program, we recommend exploring the different
                  categories on our website. You can also take our free{" "}
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* <div className="box-border caret-transparent">
            <FAQItem
              question="What does Bappe Training do?"
              answer={
                <p className="box-border caret-transparent">
                  Bappe Training is an online learning platform dedicated to helping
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
                  relationships, entrepreneurship, and spirituality.                   Through
                  world-class instructors and a unique learning methodology,
                  Bappe Training aims to transform people&#39;s minds, bodies, and
                  souls, fostering personal mastery and global impact.
                  Essentially, what is Bappe Training? It&#39;s a platform for
                  accelerated personal and professional development.
                </p>
              }
            />
          </div>
          <div className="box-border caret-transparent">
            <FAQItem
              question="How much does the Bappe Training app cost?"
              answer={
                <p className="box-border caret-transparent">
                  The{" "}
                  <a
                    href="https://www.mindvalley.com/apps?otag=top_navigation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-700 box-border caret-transparent hover:underline transition-colors duration-200"
                  >
                    Bappe Training app
                  </a>{" "}
                  itself is free to download and offers a selection of
                  complimentary content. However, to unlock the full library of
                  Quests, programs, meditations, and features, you'll need a
                  Bappe Training Membership. Bappe Training offers both monthly and
                  annual membership options, with the annual plan typically
                  providing the best value. Specific pricing for the Bappe Training
                  app membership can vary, so it's always best to check the
                  official Bappe Training website directly for the most current and
                  accurate pricing details.
                </p>
              }
            />
          </div>
          <div className="box-border caret-transparent">
            <FAQItem
              question="How much does Bappe Training cost?"
              answer={
                <p className="box-border caret-transparent">
                  For the most updated pricing details and to explore all the
                  benefits of Bappe Training's rich library of products, please
                  visit the official Bappe Training website at{" "}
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
                  from the Membership, Bappe Training offers specialized degrees
                  (called "Mastery") and coaching certifications.
                </p>
              }
            />
          </div>
          <div className="box-border caret-transparent">
            <FAQItem
              question="What does Bappe Training Membership get you?"
              answer={
                <p className="box-border caret-transparent">
                  <a
                    href="https://www.mindvalley.com/membership?otag=top_navigation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-700 box-border caret-transparent hover:underline transition-colors duration-200"
                  >
                    Bappe Training Membership
                  </a>{" "}
                  unlocks access to Bappe Training&#39;s entire library of Quests –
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
              question="Which Bappe Training program is best?"
              answer={
                <p className="box-border caret-transparent">
                  The &quot;best&quot; Bappe Training program really depends on your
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
                  you&#39;ve chosen, you&#39;ll use your Bappe Training login to
                  access all your transformative content.
                </p>
              }
            />
          </div>
          <div className="box-border caret-transparent">
            <FAQItem
              question="Who is CEO of Bappe Training?"
              answer={
                <p className="box-border caret-transparent">
                  The CEO of Bappe Training is{" "}
                  <a
                    href="https://www.mindvalley.com/trainers/vishen?otag=top_navigation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-700 box-border caret-transparent hover:underline transition-colors duration-200"
                  >
                    Vishen Lakhiani
                  </a>
                  . He is also the founder of the company. Vishen started
                  Bappe Training with a vision to revolutionize education and
                  personal growth, offering programs that cover a wide range of
                  topics from mindfulness and meditation to entrepreneurship and
                  fitness. Under his leadership, Bappe Training has grown into a
                  global learning platform empowering millions of people
                  worldwide.
                </p>
              }
            />
          </div> */}
        </div>
      </div>
    </section>
  );
}
