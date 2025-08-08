import Image from "next/image"
export const  LogoTicker=()=>{
    return(
<div className="flex  justify-center bg-gray-500 overflow-clip gap-10 mt-20 py-4">
    <Image src={"/logo-acme.png" } alt=" " width={200 } height={20}/>
    <Image src={"/logo-celestial.png" } alt=" " width={200 } height={20}/>
    <Image src={ "/logo-echo.png"} alt=" "  width={200 } height={20}/>
    <Image src={ "/logo-pulse.png"} alt=" " width={200} height={20}/>
    <Image src={"/logo-quantum.png" } alt=" "  width={200 } height={20}/>
</div>
    )
}