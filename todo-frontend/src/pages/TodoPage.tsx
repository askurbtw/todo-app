import { useEffect, useState } from "react"

export default function TodoPage() {
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [isVerified, setIsVerified] = useState<boolean>(false)
    useEffect(()=>{
        const verifyAuth = async ()=>{
            
        }
        verifyAuth()
    })
    return <>Todo</>
}