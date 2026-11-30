"use client"

import dynamic from "next/dynamic"

// The robot lab is WebGL-only and depends on browser APIs, so it is loaded
// client-side after hydration.
const RobotWorld = dynamic(() => import("./robot/RobotWorld"), {
  ssr: false,
  loading: () => null,
})

export default function RobotWidget() {
  return <RobotWorld />
}
