import MembershipVariant from "../components/MembershipVariant";

export const MembershipSection = () => {
  return (
    <section className="box-border caret-transparent min-h-fit mt-20 md:mt-32">
      <span className="box-border caret-transparent hidden"></span>
      <div className="box-border caret-transparent min-h-fit">
        <section className="box-border caret-transparent min-h-fit">
          <span className="box-border caret-transparent hidden"></span>
          <div className="box-border caret-transparent">
            <MembershipVariant
              variant="blackfriday"
              title="Get 50% off Mindvalley Membership This Black Friday"
              description="Discover all programs in Mind, Body, Soul, Career, Entrepreneurship, and Relationship. Access over 110 Programs covering a wide array of topics, from Parenting, Health to Work to Yoga."
              listItems={[
                { text: "Mindvalley’s entire curriculum of 110+ Quests" },
                { text: "1000+ immersive Mindvalley meditations " },
                {
                  text: "Unlimited access to our private social network to build life-long connections",
                },
                {
                  text: "A.I. guided curriculum that customizes to you and your interests",
                },
                {
                  text: "Accessible everywhere: Apple, Android, Desktop, iPad, Apple TV, and many more. ",
                },
                {
                  text: "15-day money-back guarantee so your purchase is 100% safe.",
                },
              ]}
              ctaText="Claim This Offer"
              ctaUrl="https://www.mindvalley.com/membership/blackfriday?itm_source=mv.com&itm_campaign=qaap_evergreen&otag=mv.com_qaap%2Ctop_navigation"
              image1Url="https://c.animaapp.com/mimv2r72ZptMLs/assets/68.png"
              image1Alt="Mindvalley Connections app, Mindvalley app and Omvana app on mobile phones"
              image2Url="https://c.animaapp.com/mimv2r72ZptMLs/assets/59.png"
              image2Alt="Mindvalley App, Omvana app and Mindvalley Connections app on mobile phone and tablet"
              playStoreUrl="https://c.animaapp.com/mimv2r72ZptMLs/assets/badge_play_store-2020.svg"
              appStoreUrl="https://c.animaapp.com/mimv2r72ZptMLs/assets/badge_app_store-2020.svg"
            />
          </div>
          <MembershipVariant
            variant=""
            title="Upgrade to Membership Pro Today"
            description="Membership Pro adds an advanced layer over your Mindvalley Membership. It gives you a selection of additional features designed to accelerate your transformation. Amplify your focus and accountability as you grow towards your goals."
            listItems={[
              {
                text: "Monthly Group Coaching & Embodiment sessions with Vishen Lakhiani and Special Guests",
              },
              { text: "Exclusive Peer Mastermind Group", isHighlighted: true },
            ]}
            ctaText="Upgrade Your Membership"
            ctaUrl="https://www.mindvalley.com/pro?itm_source=storefront&itm_campaign=mvpr_evergreen&otag=storefront_bottombanner%2Ctop_navigation"
            image1Url="https://c.animaapp.com/mimv2r72ZptMLs/assets/60.png"
            image1Alt="Group coaching, Mindvalley Connections app, Mindvalley app and Omvana app on mobile phones"
            image2Url="https://c.animaapp.com/mimv2r72ZptMLs/assets/61.png"
            image2Alt="Mindvalley App, Omvana app and Mindvalley Connections app on mobile phone and tablet"
            playStoreUrl="https://c.animaapp.com/mimv2r72ZptMLs/assets/badge_play_store-2020.svg"
            appStoreUrl="https://c.animaapp.com/mimv2r72ZptMLs/assets/badge_app_store-2020.svg"
            introText="You'll unlock access to:"
            additionalText="Wherever you are in your membership and no matter how many months you have left, the special upgrade renews your plan for a whole new year."
          />
        </section>
      </div>
    </section>
  );
};
