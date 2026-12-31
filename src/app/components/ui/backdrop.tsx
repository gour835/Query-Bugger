export default function AmbientBackdrop({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip text-white bg ">
      <div className="relative bg-black/65 backdrop-blur-sm  m-3 p-3 rounded-lg ">{children}</div>
    </div>
  );
}


