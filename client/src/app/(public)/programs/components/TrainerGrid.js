import TrainerCard from "./TrainerCard";

export const TrainerGrid = () => {
  const trainers = [
    {
      id: 1,
      name: "Donna Eden",
      bio: "NYT bestselling author, speaker",
      thumbnail_url: "/imgs/head-shot_2.jpg",
      href: "/trainers/donna-eden",
    },
    {
      id: 2,
      name: "Michael Beckwith",
      bio: "Spiritual teacher, author",
      thumbnail_url: "/imgs/head-shot_4.jpg",
      href: "/trainers/michael-beckwith",
    },
    {
      id: 3,
      name: "Lisa Nichols",
      bio: "Motivational speaker, CEO",
      thumbnail_url: "/imgs/head-shot_2.jpg",
      href: "/trainers/lisa-nichols",
    },
    {
      id: 4,
      name: "Jon Kabat-Zinn",
      bio: "Mindfulness expert, professor",
      thumbnail_url: "/imgs/head-shot_2.jpg",
      href: "/trainers/jon-kabat-zinn",
    },
  ];
  return (
    <div className="box-border caret-transparent gap-x-3 grid grid-cols-[repeat(2,1fr)] justify-center gap-y-3 w-full md:gap-x-6 md:grid-cols-[repeat(4,minmax(0px,1fr))] md:gap-y-6">
      {trainers.map((trainer, index) => (
        <TrainerCard
          key={trainer.id}
          name={trainer.name}
          bio={trainer.bio}
          thumbnail_url={trainer.thumbnail_url}
          href={trainer.href}
          alt_text={`${trainer.name} photo`}
          priority={index < 4}
        />
      ))}

      {/* <TrainerCard
        name="Lisa Nichols"
        title="Motivational Speaker & Influence Expert"
        href="https://www.mindvalley.com/trainers/lisa-nichols?otag=top_navigation"
      />
      <TrainerCard
        name="Vishen Lakhiani"
        title="Founder of Mindvalley"
        href="https://www.mindvalley.com/trainers/vishen?otag=top_navigation"
      /> */}
    </div>
  );
};
