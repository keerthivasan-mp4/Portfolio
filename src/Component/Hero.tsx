export default function Hero() {
  return (
    <header
      className="relative w-full min-h-[90vh] flex flex-col justify-end px-6 md:px-12 pb-12 mt-2 overflow-hidden  "
      id="about"
    >
      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-end w-full sm:mb-7">
        {/* Massive Title with fixed display blocks to prevent text reflow jumping */}
        <div
          id="Main-title"
          className="lg:col-span-8 flex flex-col justify-end   "
        >
          <span className="flex flex-col select-none">
            {/* Using a stable sizing approach with inline-block blocks */}
            <h1 className="text-8xl md:text-12xl lg:text-[14rem] font-medium tracking-tight leading-[.8] block">
              Web
            </h1>
            <h1 className="text-8xl md:text-12xl lg:text-[14rem] font-medium tracking-tight leading-none block mt-1 lg:mr-4">
              Developer
            </h1>
          </span>
        </div>

        {/* Tagline */}
        <div id="tagline" className="lg:col-span-4 max-w-md lg:mb-4">
          <p className="text-lg md:text-xl lg:text-xl text-black-400 font-light border border-red-600 ml-8">
            I create responsive, user-centric web interfaces powered by clean,
            scalable code.
          </p>
        </div>
      </div>
    </header>
  );
}