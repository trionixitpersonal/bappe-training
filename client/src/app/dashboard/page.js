import ActiveProgram from "./components/ActiveProgram";

export default function UserDasboard() {
  return (
    <>
      <div>
        <div>
          <h1 className="scroll-m-20 text-start text-4xl font-extrabold tracking-tight text-balance">
            Continue Learning
          </h1>
          <div className="flex ">
            <ActiveProgram />
            <ActiveProgram />
            <ActiveProgram />
            <ActiveProgram />
          </div>
        </div>
        <div>
          <div>
                
          </div>
        </div>
      </div>
    </>
  );
}
