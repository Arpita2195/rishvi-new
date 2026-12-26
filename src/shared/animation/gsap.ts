'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

// The one place where GSAP plugins are registered. Import GSAP from here.
gsap.registerPlugin(useGSAP, MotionPathPlugin, ScrollTrigger, SplitText)

export { gsap, ScrollTrigger, SplitText, useGSAP }
