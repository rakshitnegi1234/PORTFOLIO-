export default function BootScreen({ hidden }) {
  return (
    <section
      className={`fixed inset-0 z-20 flex flex-col items-center justify-center bg-black transition-opacity duration-700 ${
        hidden ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-hidden={hidden}
    >
      <div className="mb-10 text-center font-xp">
        <div className="text-4xl font-semibold tracking-normal text-white sm:text-5xl">
          Microsoft Windows XP
        </div>
        <div className="mt-2 text-sm text-[#b8c7ff]">Professional</div>
      </div>

      <div className="h-5 w-64 overflow-hidden rounded-sm border border-[#6f6f6f] bg-[#111] p-[3px] shadow-[0_0_18px_rgba(255,255,255,0.15)]">
        <div className="boot-loader flex h-full w-max gap-[3px]">
          {Array.from({ length: 15 }).map((_, index) => (
            <span
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              className="h-full w-4 rounded-[1px] bg-gradient-to-b from-[#79a8ff] via-[#3269e6] to-[#1645b5]"
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 text-xs text-[#9a9a9a]">
        Copyright Microsoft Corporation
      </div>
    </section>
  );
}
