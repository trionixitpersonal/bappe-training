export default function TrainerCard({ name, title, href }) {
  return (
    <div className="bg-white shadow-[rgba(89,94,103,0.07)_0px_5px_12px_0px,rgba(89,94,103,0.086)_0px_10px_30px_0px] box-border caret-transparent border border-zinc-200 overflow-hidden rounded-2xl border-solid">
      <a href={href} className="box-border caret-transparent">
        <div className="box-border caret-transparent">
          <div className="box-border caret-transparent"></div>
        </div>
        <div className="box-border caret-transparent gap-x-2 flex pt-3 pb-4 px-3 md:pt-4 md:pb-6 md:px-4">
          <div className="box-border caret-transparent gap-x-px grid grow gap-y-px">
            <p className="box-border caret-transparent tracking-[0.25px] leading-5 font-grotesk_medium">
              {name}
            </p>
            <p className="text-gray-600 text-xs box-border caret-transparent tracking-[0.35px] leading-4 font-grotesk_medium">
              {title}
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}
