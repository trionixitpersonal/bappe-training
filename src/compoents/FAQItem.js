export default function FAQItem(props) {
  return (
    <div
      className={`box-border caret-transparent ${props.containerClassName || "mb-10"}`}
    >
      <div className="box-border caret-transparent flex rounded-lg">
        <div className="box-border caret-transparent shrink-0">
          <div className="box-border caret-transparent">
            <div className="relative bg-[url(data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2720%27%20height=%2721%27%20fill=%27none%27%3E%3Cpath%20fill=%27%23000%27%20fill-rule=%27evenodd%27%20d=%27M10%204.063a1.04%201.04%200%200%200-1.042%201.042v4.792H4.167a1.04%201.04%200%201%200%200%202.083h4.792v4.792a1.04%201.04%200%201%200%202.083%200V11.98h4.792a1.04%201.04%200%201%200%200-2.083h-4.792V5.104A1.04%201.04%200%200%200%2010%204.063%27/%3E%3C/svg%3E)] bg-no-repeat box-border caret-transparent h-5 w-5 top-0"></div>
          </div>
        </div>
        <div className="text-lg box-border caret-transparent tracking-[0.25px] leading-[22px] ml-3 font-grotesk_medium md:text-xl md:leading-6 md:ml-5">
          <h3 className="text-lg box-border caret-transparent leading-[22px] md:text-xl md:leading-6">
            {props.question}
          </h3>
        </div>
      </div>
      <div className="text-gray-800 box-border caret-transparent hidden tracking-[0.35px] mt-2 pl-8 md:pl-10">
        <div className="box-border caret-transparent">{props.answer}</div>
      </div>
    </div>
  );
}