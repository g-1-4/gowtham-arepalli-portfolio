export default function Background() {
  const bgStyle = {
    backgroundImage:
      "linear-gradient(to right, #1f2937 1px, transparent 1px), linear-gradient(to bottom, #1f2937 1px, transparent 1px)",
    backgroundSize: "54px 54px",
    WebkitMaskImage:
      "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)",
    maskImage:
      "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)",
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
  };

  return (
    <>
      <div className="fixed inset-0 -z-20 bg-black" />
      <div className="fixed inset-0 -z-10 bg-transparent" style={bgStyle} />
    </>
  );
}
