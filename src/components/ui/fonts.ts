import { Lora, Inter } from 'next/font/google'
 
export const loraFont = Lora({
    weight: ['400', '700'],
  subsets: ["latin"],
  variable: '--font-lora'
})

export const interFont = Inter({
  weight: "400",
  subsets: ["latin"],
  variable: '--font-inter'
})