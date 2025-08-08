import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export const Signup=()=>{
    return(
        <div className="pt-20 pb-10 text-white ">
            <div className="flex flex-col gap-6 justify-center items-center align-middle">
                <h1 className="text-4xl sm:text-6xl md:text-7xl 
                tracking-tighter bg-gradient-to-b from-white via-[#b8a9da] to-[#240372] text-transparent bg-clip-text">
                    SignUp for free
                </h1>
                <p>celebrate your joy of progress with an app designed to track your progress and efforts</p>
                <div className="flex  gap-4">
                    <Button className="border-2 border-white"> get Started</Button>
                    <Button className="border-2 border-white">Learn<ArrowRight/></Button>
                </div>
            </div>
        </div>
    )
}