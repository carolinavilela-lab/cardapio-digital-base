export function LoadingScreen({ text }) {
  return (
    <div className="max-w-[440px] mx-auto bg-white min-h-screen flex flex-col items-center justify-center gap-7 px-8">
      <div className="relative w-32 h-32 flex items-center justify-center">
        <span
          className="absolute inset-0 rounded-full border border-primary/20 animate-ping"
          style={{ animationDuration: '1.8s' }}
        />
        <span
          className="absolute inset-5 rounded-full border border-primary/30 animate-ping"
          style={{ animationDuration: '1.8s', animationDelay: '0.4s' }}
        />
        <span className="w-14 h-14 rounded-full border-[5px] border-primary" />
      </div>
      <p className="font-brand font-bold text-[16px] leading-none text-neutral-900 text-center">{text}</p>
    </div>
  )
}
