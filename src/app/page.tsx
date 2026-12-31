import { GradientText } from "@/components/kryptonite/GradientText";
import { Pacifico } from "next/font/google";

const pacifico = Pacifico({
weight: "400",
variable: "--font-pacifico",
subsets: ["latin"],
})
export default function Home() {
  return (
   <>
   <div className="min-h-screen">

    <GradientText>
      hello
    </GradientText>
    <GradientText colors={['#ec4899', '#8b5cf6']} animate={false} className={`${pacifico.className} uppercase text-5xl px-5 pt-12 pb-6 relative inline-block after:content-[''] after:absolute after:left-6 after:-bottom-3 after:h-1 hover:after:bg-green-300 after:transition-all  after:bg-white after:duration-500 after:w-full`}>
    query-bugger
    </GradientText>

    <div>

    </div>
   </div>
   </>
  );
}
