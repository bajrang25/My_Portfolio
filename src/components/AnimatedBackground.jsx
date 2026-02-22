export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      
      {/* Purple Glow */}
      <div className="absolute w-[600px] h-[600px] bg-primary/30 blur-3xl rounded-full top-[-200px] left-[-200px] animate-pulse"></div>

      {/* Cyan Glow */}
      <div className="absolute w-[500px] h-[500px] bg-secondary/40 blur-3xl rounded-full bottom-[-200px] right-[-200px] animate-pulse"></div>

      {/* Extra Floating Orb */}
      <div className="absolute w-[300px] h-[300px] bg-purple-500 opacity-10 blur-2xl rounded-full top-[40%] left-[40%] animate-bounce"></div>

    </div>
  );
}