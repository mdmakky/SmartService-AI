import React from 'react'

export default function AITrustBadge({score=0}){
  let color = 'bg-red-500'
  if(score >= 85) color = 'bg-green-500'
  else if(score >= 70) color = 'bg-amber-500'

  return (
    <div className={`text-white px-2 py-1 rounded ${color}`}>
      AI Trust {score}
    </div>
  )
}
